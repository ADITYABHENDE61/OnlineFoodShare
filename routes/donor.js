const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Donation = require('../models/Donation');

// Multer Setup for Image Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'food-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed!'));
  }
});

// Donor Form Page
router.get('/donor', (req, res) => {
  res.render('donor/form', { title: 'Donor - Food Donation' });
});

// Submit Donation
router.post('/donor', upload.array('foodImages', 5), async (req, res) => {
  try {
    const { donorName, foodName, foodType, quantity, location, district, latitude, longitude, expiryDate } = req.body;
    
    const images = req.files ? req.files.map(file => '/uploads/' + file.filename) : [];
    
    // Calculate environmental impact
    // Estimate meals: parse quantity or default to 2
    let estimatedMeals = 2;
    const qtyMatch = quantity.match(/(\d+(?:\.\d+)?)/);
    if (qtyMatch) {
      const qtyNum = parseFloat(qtyMatch[1]);
      if (quantity.toLowerCase().includes('kg')) {
        estimatedMeals = Math.round(qtyNum * 3); // ~3 meals per kg
      } else if (quantity.toLowerCase().includes('meal') || quantity.toLowerCase().includes('plate')) {
        estimatedMeals = Math.round(qtyNum);
      } else if (quantity.toLowerCase().includes('box') || quantity.toLowerCase().includes('packet')) {
        estimatedMeals = Math.round(qtyNum * 2);
      }
    }
    
    // Carbon saved: ~0.9 kg CO2 per kg of food waste prevented
    let carbonSaved = estimatedMeals * 0.7; // ~0.7 kg CO2 per meal
    
    const donation = new Donation({
      donorName,
      foodName,
      foodType,
      quantity,
      location,
      district: district || '',
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      expiryDate: new Date(expiryDate),
      images,
      carbonSaved: parseFloat(carbonSaved.toFixed(2)),
      mealsProvided: estimatedMeals
    });

    await donation.save();
    res.render('donor/success', { 
      title: 'Donation Submitted',
      donation 
    });
  } catch (error) {
    console.error('Error saving donation:', error);
    res.render('donor/form', { 
      title: 'Donor - Food Donation',
      error: 'Failed to submit donation. Please try again.',
      formData: req.body
    });
  }
});

module.exports = router;

