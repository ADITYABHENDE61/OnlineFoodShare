const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// Receiver Page - Show all available donations
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.render('receiver/donations', { 
      title: 'Receiver - Available Donations',
      donations 
    });
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.render('receiver/donations', { 
      title: 'Receiver - Available Donations',
      donations: [],
      error: 'Failed to load donations'
    });
  }
});

// Claim a donation
router.post('/claim/:id', async (req, res) => {
  try {
    const { receiverName, receiverContact } = req.body;
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'Claimed',
        receiverName,
        receiverContact
      },
      { new: true }
    );

    if (!donation) {
      return res.status(404).send('Donation not found');
    }

    res.redirect('/receiver');
  } catch (error) {
    console.error('Error claiming donation:', error);
    res.status(500).send('Failed to claim donation');
  }
});

// Rate a donation/donor
router.post('/rate/:id', async (req, res) => {
  try {
    const { rating, review } = req.body;
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).send('Donation not found');
    }

    donation.ratings.push({
      receiverName: donation.receiverName || 'Anonymous',
      rating: parseInt(rating),
      review: review || ''
    });

    // Calculate average rating
    const totalRating = donation.ratings.reduce((sum, r) => sum + r.rating, 0);
    donation.averageRating = totalRating / donation.ratings.length;

    await donation.save();
    res.redirect('/receiver');
  } catch (error) {
    console.error('Error rating donation:', error);
    res.status(500).send('Failed to submit rating');
  }
});

module.exports = router;

