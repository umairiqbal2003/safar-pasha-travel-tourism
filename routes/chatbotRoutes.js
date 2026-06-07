const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const Transport = require('../models/Transport');

function cleanText(text = '') {
  return String(text).trim().replace(/\s+/g, ' ');
}

function getGuestName(message) {
  const patterns = [
    /(?:my name is|i am|i'm|this is|call me)\s+([a-zA-Z ]{2,30})/i,
    /(?:mera naam|mera nam|mujhe)\s+([a-zA-Z ]{2,30})/i
  ];

  for (const pattern of patterns) {
    const match = message.match(pattern);
    if (match && match[1]) {
      return cleanText(match[1]).split(' ').slice(0, 3).join(' ');
    }
  }

  return null;
}

function detectCity(message) {
  const cities = ['karachi', 'lahore', 'islamabad', 'hunza', 'skardu', 'swat', 'naran', 'murree', 'rawalpindi', 'kaghan'];
  return cities.find(city => message.toLowerCase().includes(city));
}

function money(value) {
  return `PKR ${Number(value || 0).toLocaleString('en-PK')}`;
}

function professionalGreeting(name) {
  return name ? `${name}, ` : '';
}

router.post('/', async (req, res) => {
  try {
    const originalMessage = cleanText(req.body.message || '');
    const message = originalMessage.toLowerCase();

    const detectedName = getGuestName(originalMessage);
    if (detectedName) {
      req.session.chatName = detectedName;
    }

    const userName = req.session?.user?.name || req.session.chatName || '';
    const prefix = professionalGreeting(userName);
    const city = detectCity(message);

    const quickReplies = [
      'Show packages',
      'Find hotels',
      'Flight options',
      'Car rentals',
      'How to book?'
    ];

    if (!originalMessage) {
      return res.json({
        reply: 'Welcome to Safar Pasha. I can help you find Pakistan tour packages, hotels, flights, buses, cars, booking steps, portal information, and prices.',
        quickReplies
      });
    }

    if (detectedName) {
      return res.json({
        reply: `Nice to meet you, ${detectedName}. I will address you by name. How may I assist you today — packages, hotels, transport reservations, or booking guidance?`,
        quickReplies
      });
    }

    if (message.includes('payment') || message.includes('card') || message.includes('pay') || message.includes('paid')) {
      return res.json({
        reply: `${prefix}Safar Pasha supports demo card payment in this project. After you book a hotel, package, flight, bus, car, or jeep, the system opens a payment page. Once card payment is completed, all reservations under your one Trip Tracking ID become confirmed automatically.`,
        quickReplies: ['How to book?', 'Track trip', 'Show packages']
      });
    }

    if (message.includes('track') || message.includes('tracking') || message.includes('tracking id') || message.includes('reservation id')) {
      return res.json({
        reply: `${prefix}you can track your complete trip without login. Open the Track page from the navbar and enter your Trip Tracking ID, for example SP-20260607-A1B2C3. The system will show all reservations linked to that one ID, including hotel, package, flight, bus, car, jeep, payment status, and confirmation status.`,
        quickReplies: ['How to book?', 'Payment information', 'Show packages']
      });
    }

    if (message.includes('hello') || message.includes('hi') || message.includes('salam') || message.includes('assalam')) {
      return res.json({
        reply: `Assalam o Alaikum ${userName || 'and welcome'}! I am the Safar Pasha virtual travel assistant. I can guide you about hotels, tour packages, flight/bus/car reservations, customer portal, hotel owner portal, admin portal, and booking status.`,
        quickReplies
      });
    }

    if (message.includes('website') || message.includes('about') || message.includes('safar pasha')) {
      return res.json({
        reply: `${prefix}Safar Pasha – Travel Beyond Boundaries is a Pakistan-focused travel and tourism platform. Customers can reserve flights, buses, private cars, book hotels, choose tour packages, and manage bookings through their customer portal. Hotel owners can add hotels through their portal, while admins manage packages, transport, users, and booking statuses.`,
        quickReplies
      });
    }

    if (message.includes('how to book') || message.includes('booking process') || message.includes('book kaise') || message.includes('reserve kaise')) {
      return res.json({
        reply: `${prefix}booking is simple: 1) create a customer account or login, 2) open Hotels, Packages, or Travel page, 3) choose your date and number of people, 4) click Book/Reserve, and 5) complete card payment, and 6) check your confirmed booking status in My Portal or through the Track page.`,
        quickReplies: ['Create account', 'Show packages', 'Find hotels', 'Travel reservations']
      });
    }

    if (message.includes('login') || message.includes('signup') || message.includes('account') || message.includes('portal')) {
      return res.json({
        reply: `${prefix}Safar Pasha has three portals: Customer Portal for bookings and booking status, Hotel Owner Portal for hotel listing management, and Admin Portal for managing the full system. You can use Signup to create a customer or hotel owner account. Demo customer login is customer@safarpasha.com with password 123456.`,
        quickReplies: ['Customer portal', 'Hotel owner portal', 'Admin portal']
      });
    }

    if (message.includes('admin')) {
      return res.json({
        reply: `${prefix}the Admin Portal is used to manage the Safar Pasha system. Admin can view dashboard statistics, add tour packages, add transport options, and update booking statuses such as pending, confirmed, or cancelled.`,
        quickReplies
      });
    }

    if (message.includes('hotel owner') || message.includes('owner portal') || message.includes('add hotel')) {
      return res.json({
        reply: `${prefix}the Hotel Owner Portal allows registered hotel owners to add hotel details such as hotel name, city, location, price per night, rooms available, rating, amenities, description, and image path. Hotel owners can also view bookings related to their hotels.`,
        quickReplies: ['Find hotels', 'How to book?', 'Hotel prices']
      });
    }

    if (message.includes('hotel') || message.includes('room') || message.includes('stay')) {
      const query = city ? { city: new RegExp(city, 'i') } : {};
      const hotels = await Hotel.find(query).limit(5);

      if (!hotels.length) {
        return res.json({
          reply: `${prefix}I could not find hotel listings for that city right now. Please try searching Hunza, Lahore, Karachi, Islamabad, Murree, Swat, Naran, or Skardu.`,
          quickReplies
        });
      }

      const hotelList = hotels.map(hotel => `• ${hotel.name} in ${hotel.city}: ${money(hotel.pricePerNight)} per night, rating ${hotel.rating}★`).join('\n');
      return res.json({
        reply: `${prefix}here are suitable hotel options:\n${hotelList}\n\nYou can open the Hotels page, choose your travel date and number of people, then submit your booking request.`,
        quickReplies: ['Show packages', 'How to book?', 'Hotel owner portal']
      });
    }

    if (message.includes('package') || message.includes('tour') || message.includes('trip') || message.includes('hunza') || message.includes('skardu') || message.includes('naran') || message.includes('swat') || message.includes('murree') || message.includes('lahore') || message.includes('karachi') || message.includes('islamabad')) {
      const query = city ? { city: new RegExp(city, 'i') } : {};
      const packages = await Package.find(query).limit(5);

      if (!packages.length) {
        return res.json({
          reply: `${prefix}I could not find tour packages for that location right now. Available popular destinations include Hunza, Skardu, Lahore, Karachi, Swat, Naran, Murree, and Islamabad.`,
          quickReplies
        });
      }

      const packageList = packages.map(pkg => `• ${pkg.title}: ${pkg.duration}, ${money(pkg.price)} per person. Includes: ${pkg.includes.join(', ')}`).join('\n');
      return res.json({
        reply: `${prefix}these are our recommended package options:\n${packageList}\n\nFor booking, login as a customer, open Packages, select date and people, then submit your request.`,
        quickReplies: ['Find hotels', 'Travel reservations', 'How to book?']
      });
    }

    if (message.includes('flight') || message.includes('bus') || message.includes('car') || message.includes('jeep') || message.includes('transport') || message.includes('ticket') || message.includes('reservation')) {
      let type = null;
      if (message.includes('flight')) type = 'flight';
      if (message.includes('bus')) type = 'bus';
      if (message.includes('car') || message.includes('jeep')) type = 'car';

      const query = {};
      if (type) query.type = type;
      if (city) {
        query.$or = [
          { from: new RegExp(city, 'i') },
          { to: new RegExp(city, 'i') }
        ];
      }

      const transports = await Transport.find(query).limit(6);
      if (!transports.length) {
        return res.json({
          reply: `${prefix}I could not find that transport option right now. You can check the Travel page for flights, buses, private cars, and northern jeep services.`,
          quickReplies
        });
      }

      const transportList = transports.map(t => `• ${t.company} (${t.type.toUpperCase()}): ${t.from} → ${t.to}, ${t.departureTime}, ${money(t.price)} per person`).join('\n');
      return res.json({
        reply: `${prefix}available travel reservation options are:\n${transportList}\n\nTo reserve, login as a customer, open Travel, select your date and number of people, then click Reserve Ticket.`,
        quickReplies: ['Show packages', 'Find hotels', 'How to book?']
      });
    }

    if (message.includes('price') || message.includes('cost') || message.includes('charges') || message.includes('rate')) {
      const cheapestPackage = await Package.findOne().sort({ price: 1 });
      const cheapestHotel = await Hotel.findOne().sort({ pricePerNight: 1 });
      const cheapestTransport = await Transport.findOne().sort({ price: 1 });

      return res.json({
        reply: `${prefix}prices depend on destination, travel date, hotel category, transport type, and number of people. Current starting examples are: package from ${money(cheapestPackage?.price)} per person, hotel from ${money(cheapestHotel?.pricePerNight)} per night, and transport from ${money(cheapestTransport?.price)} per person.`,
        quickReplies: ['Show packages', 'Find hotels', 'Travel reservations']
      });
    }

    if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('support')) {
      return res.json({
        reply: `${prefix}you can contact Safar Pasha from the Contact page. Demo contact details are support@safarpasha.com, +92 300 1234567, Office: Karachi, Pakistan.`,
        quickReplies
      });
    }

    return res.json({
      reply: `${prefix}I can help with Pakistan tour packages, hotel bookings, flights, buses, car rentals, portal guidance, pricing, and booking steps. Please tell me your destination or service, for example: “Hunza package”, “hotel in Lahore”, “flight Karachi to Islamabad”, or “how to book”.`,
      quickReplies
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    return res.status(500).json({
      reply: 'I apologize, the Safar Pasha assistant is temporarily unable to process this request. Please try again in a moment.',
      quickReplies: ['Show packages', 'Find hotels', 'Travel reservations']
    });
  }
});

module.exports = router;
