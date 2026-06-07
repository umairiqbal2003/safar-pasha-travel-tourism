const mongoose = require('mongoose');

function generateTrackingId() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `SP-${datePart}-${randomPart}`;
}

function generatePaymentReference() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `PAY-${datePart}-${randomPart}`;
}

const bookingSchema = new mongoose.Schema({
  trackingId: {
    type: String,
    index: true,
    uppercase: true,
    trim: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  bookingType: {
    type: String,
    enum: ['hotel', 'package', 'transport'],
    required: true
  },
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  itemName: {
    type: String,
    required: true
  },
  travelDate: {
    type: String,
    default: ''
  },
  people: {
    type: Number,
    default: 1
  },
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'failed', 'refunded'],
    default: 'unpaid'
  },
  paymentMethod: {
    type: String,
    enum: ['none', 'card'],
    default: 'none'
  },
  paymentReference: {
    type: String,
    default: ''
  },
  cardHolderName: {
    type: String,
    default: ''
  },
  cardLast4: {
    type: String,
    default: ''
  },
  paidAt: {
    type: Date
  }
}, { timestamps: true });

bookingSchema.pre('validate', function(next) {
  if (!this.trackingId) {
    this.trackingId = generateTrackingId();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
module.exports.generateTrackingId = generateTrackingId;
module.exports.generatePaymentReference = generatePaymentReference;
