const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const Transport = require('../models/Transport');
const Booking = require('../models/Booking');

router.get('/', async (req, res) => {
  const hotels = await Hotel.find().limit(3);
  const packages = await Package.find().limit(3);
  res.render('index', { title: 'Home', hotels, packages });
});

router.get('/about', (req, res) => {
  res.render('about', { title: 'About Us' });
});

router.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

router.get('/hotels', async (req, res) => {
  const city = req.query.city || '';
  const query = city ? { city: new RegExp(city, 'i') } : {};
  const hotels = await Hotel.find(query);
  res.render('hotels', { title: 'Hotels', hotels, city });
});

router.get('/packages', async (req, res) => {
  const city = req.query.city || '';
  const query = city ? { city: new RegExp(city, 'i') } : {};
  const packages = await Package.find(query);
  res.render('packages', { title: 'Tour Packages', packages, city });
});

router.get('/transport', async (req, res) => {
  const type = req.query.type || '';
  const query = type ? { type } : {};
  const transports = await Transport.find(query);
  res.render('transport', { title: 'Travel Reservations', transports, type });
});


router.get('/track', (req, res) => {
  res.render('track', { title: 'Track Trip', bookings: [], searched: false, trackingId: '', totalAmount: 0, customer: null });
});

router.post('/track', async (req, res) => {
  const trackingId = (req.body.trackingId || '').trim().toUpperCase();
  const bookings = await Booking.find({ trackingId }).populate('customer', 'name email phone city').sort({ createdAt: 1 });
  const totalAmount = bookings.reduce((sum, booking) => sum + booking.totalPrice, 0);
  const customer = bookings.length > 0 ? bookings[0].customer : null;
  res.render('track', { title: 'Track Trip', bookings, searched: true, trackingId, totalAmount, customer });
});

router.get('/login', (req, res) => {
  res.render('login', { title: 'Login' });
});

router.get('/signup', (req, res) => {
  res.render('signup', { title: 'Signup' });
});

module.exports = router;
