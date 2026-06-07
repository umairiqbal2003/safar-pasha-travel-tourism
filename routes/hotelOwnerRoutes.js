const express = require('express');
const router = express.Router();
const { ensureRole } = require('../middleware/auth');
const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking');

router.use(ensureRole('hotelOwner'));

router.get('/dashboard', async (req, res) => {
  const hotels = await Hotel.find({ owner: req.session.user.id });
  const hotelIds = hotels.map(hotel => hotel._id);
  const bookings = await Booking.find({ bookingType: 'hotel', itemId: { $in: hotelIds } }).sort({ createdAt: -1 });
  res.render('hotel-owner-dashboard', { title: 'Hotel Owner Dashboard', hotels, bookings });
});

router.post('/hotels', async (req, res) => {
  const amenities = req.body.amenities ? req.body.amenities.split(',').map(item => item.trim()) : [];

  await Hotel.create({
    owner: req.session.user.id,
    name: req.body.name,
    city: req.body.city,
    location: req.body.location,
    pricePerNight: req.body.pricePerNight,
    roomsAvailable: req.body.roomsAvailable,
    rating: req.body.rating || 4,
    image: req.body.image || '/images/hotel-default.svg',
    description: req.body.description,
    amenities
  });

  req.flash('success', 'Hotel added successfully.');
  res.redirect('/hotel-owner/dashboard');
});

module.exports = router;
