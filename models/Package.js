const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    default: '/images/package-default.svg'
  },
  description: {
    type: String,
    default: ''
  },
  includes: [{
    type: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Package', packageSchema);
