const express = require('express');
const router = express.Router();
const Request = require('../models/Request');

// Request Board Page
router.get('/', async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });
    res.render('request/board', {
      title: 'Food Request Board',
      requests
    });
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.render('request/board', {
      title: 'Food Request Board',
      requests: [],
      error: 'Failed to load requests'
    });
  }
});

// New Request Form
router.get('/new', (req, res) => {
  res.render('request/form', { title: 'Post a Food Request' });
});

// Submit Request
router.post('/', async (req, res) => {
  try {
    const { receiverName, contact, foodNeeded, quantity, location, urgency } = req.body;

    const request = new Request({
      receiverName,
      contact,
      foodNeeded,
      quantity,
      location,
      urgency
    });

    await request.save();
    res.redirect('/requests');
  } catch (error) {
    console.error('Error saving request:', error);
    res.render('request/form', {
      title: 'Post a Food Request',
      error: 'Failed to submit request. Please try again.',
      formData: req.body
    });
  }
});

// Fulfill a request
router.post('/fulfill/:id', async (req, res) => {
  try {
    const { fulfilledBy } = req.body;
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      {
        status: 'Fulfilled',
        fulfilledBy: fulfilledBy || 'Anonymous Donor'
      },
      { new: true }
    );

    if (!request) {
      return res.status(404).send('Request not found');
    }

    res.redirect('/requests');
  } catch (error) {
    console.error('Error fulfilling request:', error);
    res.status(500).send('Failed to fulfill request');
  }
});

// Delete a request
router.delete('/:id', async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Request deleted successfully' });
  } catch (error) {
    console.error('Error deleting request:', error);
    res.status(500).json({ success: false, message: 'Failed to delete request' });
  }
});

module.exports = router;

