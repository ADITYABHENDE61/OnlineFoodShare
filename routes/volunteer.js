const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// Volunteer Dashboard
router.get('/', async (req, res) => {
  try {
    const availableDonations = await Donation.find({ 
      status: { $in: ['Claimed', 'In Delivery'] } 
    }).sort({ createdAt: -1 });
    
    res.render('volunteer/dashboard', {
      title: 'Volunteer - Delivery Dashboard',
      donations: availableDonations
    });
  } catch (error) {
    console.error('Error fetching volunteer data:', error);
    res.render('volunteer/dashboard', {
      title: 'Volunteer - Delivery Dashboard',
      donations: [],
      error: 'Failed to load deliveries'
    });
  }
});

// Accept delivery
router.post('/accept/:id', async (req, res) => {
  try {
    const { volunteerName, volunteerContact } = req.body;
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        status: 'In Delivery',
        volunteerName,
        volunteerContact
      },
      { new: true }
    );

    if (!donation) {
      return res.status(404).send('Donation not found');
    }

    res.redirect('/volunteer');
  } catch (error) {
    console.error('Error accepting delivery:', error);
    res.status(500).send('Failed to accept delivery');
  }
});

// Mark as delivered
router.post('/deliver/:id', async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { status: 'Delivered' },
      { new: true }
    );

    if (!donation) {
      return res.status(404).send('Donation not found');
    }

    res.redirect('/volunteer');
  } catch (error) {
    console.error('Error marking as delivered:', error);
    res.status(500).send('Failed to update delivery status');
  }
});

module.exports = router;

