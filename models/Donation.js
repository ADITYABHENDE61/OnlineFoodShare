const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  receiverName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  review: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now }
});

const donationSchema = new mongoose.Schema({
  donorName: {
    type: String,
    required: [true, 'Donor name is required'],
    trim: true
  },
  foodName: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true
  },
  foodType: {
    type: String,
    required: [true, 'Food type is required'],
    enum: ['Veg', 'Non-Veg']
  },
  quantity: {
    type: String,
    required: [true, 'Quantity is required'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  expiryDate: {
    type: Date,
    required: [true, 'Expiry date is required']
  },
  images: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['Available', 'Claimed', 'In Delivery', 'Delivered'],
    default: 'Available'
  },
  receiverName: {
    type: String,
    trim: true,
    default: ''
  },
  receiverContact: {
    type: String,
    trim: true,
    default: ''
  },
  volunteerName: {
    type: String,
    trim: true,
    default: ''
  },
  volunteerContact: {
    type: String,
    trim: true,
    default: ''
  },
  ratings: [ratingSchema],
  averageRating: {
    type: Number,
    default: 0
  },
  carbonSaved: {
    type: Number,
    default: 0
  },
  mealsProvided: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Donation', donationSchema);

