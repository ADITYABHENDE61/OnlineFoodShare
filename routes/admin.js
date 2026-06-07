const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// Admin Dashboard
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    const totalDonations = donations.length;
    const availableDonations = donations.filter(d => d.status === 'Available').length;
    const claimedDonations = donations.filter(d => d.status === 'Claimed').length;
    
    res.render('admin/dashboard', { 
      title: 'Admin Dashboard',
      donations,
      stats: {
        total: totalDonations,
        available: availableDonations,
        claimed: claimedDonations
      }
    });
  } catch (error) {
    console.error('Error fetching admin data:', error);
    res.render('admin/dashboard', { 
      title: 'Admin Dashboard',
      donations: [],
      stats: { total: 0, available: 0, claimed: 0 },
      error: 'Failed to load dashboard data'
    });
  }
});

// Delete a donation
router.delete('/donation/:id', async (req, res) => {
  try {
    await Donation.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Donation deleted successfully' });
  } catch (error) {
    console.error('Error deleting donation:', error);
    res.status(500).json({ success: false, message: 'Failed to delete donation' });
  }
});

// Update donation status
router.patch('/donation/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, donation });
  } catch (error) {
    console.error('Error updating donation:', error);
    res.status(500).json({ success: false, message: 'Failed to update donation' });
  }
});

module.exports = router;

