const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const User = require('../models/User');

router.post('/signup', async (req, res) => {
  try {
    const { name, email, phone, password, role, city } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash('error', 'Email already registered.');
      return res.redirect('/signup');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: role || 'customer',
      city
    });

    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    req.flash('success', 'Account created successfully.');

    if (user.role === 'admin') return res.redirect('/admin/dashboard');
    if (user.role === 'hotelOwner') return res.redirect('/hotel-owner/dashboard');
    return res.redirect('/customer/dashboard');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Signup failed.');
    res.redirect('/signup');
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.flash('error', 'Invalid email or password.');
      return res.redirect('/login');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash('error', 'Invalid email or password.');
      return res.redirect('/login');
    }

    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    if (user.role === 'admin') return res.redirect('/admin/dashboard');
    if (user.role === 'hotelOwner') return res.redirect('/hotel-owner/dashboard');
    return res.redirect('/customer/dashboard');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Login failed.');
    res.redirect('/login');
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
