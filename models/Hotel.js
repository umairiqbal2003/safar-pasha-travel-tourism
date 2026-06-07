const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  name: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  location: {
    type: String,
    default: ''
  },
  pricePerNight: {
    type: Number,
    required: true
  },
  roomsAvailable: {
    type: Number,
    default: 10
  },
  rating: {
    type: Number,
    default: 4
  },
  image: {
    type: String,
    default: '/images/hotel-default.svg'
  },
  description: {
    type: String,
    default: ''
  },
  amenities: [{
    type: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);
