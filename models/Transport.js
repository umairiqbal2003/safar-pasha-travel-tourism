const mongoose = require('mongoose');

const transportSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['flight', 'bus', 'car'],
    required: true
  },
  from: {
    type: String,
    required: true
  },
  to: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  departureTime: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true
  },
  seatsAvailable: {
    type: Number,
    default: 20
  },
  image: {
    type: String,
    default: '/images/transport/car.jpg'
  }
}, { timestamps: true });

module.exports = mongoose.model('Transport', transportSchema);
