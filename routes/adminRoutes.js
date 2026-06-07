const express = require('express');
const router = express.Router();
const { ensureRole } = require('../middleware/auth');
const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const Transport = require('../models/Transport');
const Booking = require('../models/Booking');

router.use(ensureRole('admin'));

router.get('/dashboard', async (req, res) => {
  const stats = {
    users: await User.countDocuments(),
    hotels: await Hotel.countDocuments(),
    packages: await Package.countDocuments(),
    transports: await Transport.countDocuments(),
    bookings: await Booking.countDocuments()
  };

  const bookings = await Booking.find().populate('customer').sort({ createdAt: -1 }).limit(10);
  res.render('admin-dashboard', { title: 'Admin Dashboard', stats, bookings });
});

router.post('/packages', async (req, res) => {
  const includes = req.body.includes ? req.body.includes.split(',').map(item => item.trim()) : [];
  await Package.create({ ...req.body, includes });
  req.flash('success', 'Package added successfully.');
  res.redirect('/admin/dashboard');
});

router.post('/transport', async (req, res) => {
  await Transport.create(req.body);
  req.flash('success', 'Transport option added successfully.');
  res.redirect('/admin/dashboard');
});

router.post('/booking/:id/status', async (req, res) => {
  await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status });
  req.flash('success', 'Booking status updated.');
  res.redirect('/admin/dashboard');
});

module.exports = router;
