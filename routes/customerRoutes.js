const express = require('express');
const router = express.Router();
const { ensureRole } = require('../middleware/auth');
const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const Transport = require('../models/Transport');

async function getCustomerTripTrackingId(customerId) {
  // One Trip Tracking ID is reused for the customer, so hotel, package,
  // flight, bus, car, and jeep reservations can be viewed together.
  const latestBooking = await Booking.findOne({ customer: customerId }).sort({ createdAt: -1 });
  if (latestBooking && latestBooking.trackingId) {
    return latestBooking.trackingId;
  }
  return Booking.generateTrackingId();
}

function getPaymentSummary(bookings) {
  const totalTripAmount = bookings.reduce((sum, booking) => sum + booking.totalPrice, 0);
  const unpaidAmount = bookings
    .filter(booking => booking.paymentStatus !== 'paid')
    .reduce((sum, booking) => sum + booking.totalPrice, 0);
  const paidAmount = totalTripAmount - unpaidAmount;
  return { totalTripAmount, unpaidAmount, paidAmount };
}

function validateDemoCard({ cardHolderName, cardNumber, expiry, cvv }) {
  const cleanCard = String(cardNumber || '').replace(/\s|-/g, '');
  const cleanCvv = String(cvv || '').trim();
  const cleanExpiry = String(expiry || '').trim();

  if (!String(cardHolderName || '').trim()) return 'Card holder name is required.';
  if (!/^\d{16}$/.test(cleanCard)) return 'Card number must contain 16 digits.';
  if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(cleanExpiry)) return 'Expiry must be in MM/YY format.';
  if (!/^\d{3,4}$/.test(cleanCvv)) return 'CVV must contain 3 or 4 digits.';

  const [month, year] = cleanExpiry.split('/').map(Number);
  const expiryDate = new Date(2000 + year, month, 1);
  const now = new Date();
  const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  if (expiryDate < currentMonth) return 'Card expiry date is invalid or expired.';

  return null;
}

router.use(ensureRole('customer'));

router.get('/dashboard', async (req, res) => {
  const bookings = await Booking.find({ customer: req.session.user.id }).sort({ createdAt: -1 });
  const tripTrackingId = bookings.length > 0 ? bookings[0].trackingId : null;
  const { totalTripAmount, unpaidAmount, paidAmount } = getPaymentSummary(bookings);
  res.render('customer-dashboard', { title: 'Customer Dashboard', bookings, tripTrackingId, totalTripAmount, unpaidAmount, paidAmount });
});

router.get('/payment/:trackingId', async (req, res) => {
  const trackingId = String(req.params.trackingId || '').trim().toUpperCase();
  const bookings = await Booking.find({ customer: req.session.user.id, trackingId }).sort({ createdAt: 1 });

  if (!bookings.length) {
    req.flash('error', 'No reservations found for this tracking ID.');
    return res.redirect('/customer/dashboard');
  }

  const { totalTripAmount, unpaidAmount, paidAmount } = getPaymentSummary(bookings);
  res.render('payment', { title: 'Complete Payment', bookings, trackingId, totalTripAmount, unpaidAmount, paidAmount });
});

router.post('/payment/:trackingId', async (req, res) => {
  const trackingId = String(req.params.trackingId || '').trim().toUpperCase();
  const bookings = await Booking.find({ customer: req.session.user.id, trackingId });

  if (!bookings.length) {
    req.flash('error', 'No reservations found for this tracking ID.');
    return res.redirect('/customer/dashboard');
  }

  const { unpaidAmount } = getPaymentSummary(bookings);
  if (unpaidAmount <= 0) {
    req.flash('success', 'This trip is already paid and confirmed.');
    return res.redirect('/customer/dashboard');
  }

  const error = validateDemoCard(req.body);
  if (error) {
    req.flash('error', error);
    return res.redirect(`/customer/payment/${trackingId}`);
  }

  const cleanCard = String(req.body.cardNumber || '').replace(/\s|-/g, '');
  const paymentReference = Booking.generatePaymentReference();

  await Booking.updateMany(
    { customer: req.session.user.id, trackingId, paymentStatus: { $ne: 'paid' } },
    {
      $set: {
        paymentStatus: 'paid',
        paymentMethod: 'card',
        paymentReference,
        cardHolderName: String(req.body.cardHolderName || '').trim(),
        cardLast4: cleanCard.slice(-4),
        paidAt: new Date(),
        status: 'confirmed'
      }
    }
  );

  req.flash('success', `Payment successful. Your complete trip is confirmed. Payment Reference: ${paymentReference}`);
  res.redirect('/customer/dashboard');
});

router.post('/book/hotel/:id', async (req, res) => {
  const hotel = await Hotel.findById(req.params.id);
  if (!hotel) {
    req.flash('error', 'Hotel not found.');
    return res.redirect('/hotels');
  }

  const people = Number(req.body.people || 1);
  const trackingId = await getCustomerTripTrackingId(req.session.user.id);

  const booking = await Booking.create({
    trackingId,
    customer: req.session.user.id,
    bookingType: 'hotel',
    itemId: hotel._id,
    itemName: hotel.name,
    travelDate: req.body.travelDate,
    people,
    totalPrice: hotel.pricePerNight * people,
    status: 'pending',
    paymentStatus: 'unpaid'
  });

  req.flash('success', `Hotel booking added to your trip. Your Trip Tracking ID is ${booking.trackingId}. Complete card payment to confirm the booking.`);
  res.redirect(`/customer/payment/${booking.trackingId}`);
});

router.post('/book/package/:id', async (req, res) => {
  const tourPackage = await Package.findById(req.params.id);
  if (!tourPackage) {
    req.flash('error', 'Package not found.');
    return res.redirect('/packages');
  }

  const people = Number(req.body.people || 1);
  const trackingId = await getCustomerTripTrackingId(req.session.user.id);

  const booking = await Booking.create({
    trackingId,
    customer: req.session.user.id,
    bookingType: 'package',
    itemId: tourPackage._id,
    itemName: tourPackage.title,
    travelDate: req.body.travelDate,
    people,
    totalPrice: tourPackage.price * people,
    status: 'pending',
    paymentStatus: 'unpaid'
  });

  req.flash('success', `Package booking added to your trip. Your Trip Tracking ID is ${booking.trackingId}. Complete card payment to confirm the booking.`);
  res.redirect(`/customer/payment/${booking.trackingId}`);
});

router.post('/book/transport/:id', async (req, res) => {
  const transport = await Transport.findById(req.params.id);
  if (!transport) {
    req.flash('error', 'Transport option not found.');
    return res.redirect('/transport');
  }

  const people = Number(req.body.people || 1);
  const trackingId = await getCustomerTripTrackingId(req.session.user.id);

  const booking = await Booking.create({
    trackingId,
    customer: req.session.user.id,
    bookingType: 'transport',
    itemId: transport._id,
    itemName: `${transport.company} ${transport.from} to ${transport.to}`,
    travelDate: req.body.travelDate,
    people,
    totalPrice: transport.price * people,
    status: 'pending',
    paymentStatus: 'unpaid'
  });

  req.flash('success', `Travel reservation added to your trip. Your Trip Tracking ID is ${booking.trackingId}. Complete card payment to confirm the booking.`);
  res.redirect(`/customer/payment/${booking.trackingId}`);
});

module.exports = router;
