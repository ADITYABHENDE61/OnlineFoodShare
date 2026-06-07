const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// Impact Dashboard
router.get('/', async (req, res) => {
  try {
    const allDonations = await Donation.find();
    
    // Calculate stats
    const totalDonations = allDonations.length;
    const totalDelivered = allDonations.filter(d => d.status === 'Delivered').length;
    const totalClaimed = allDonations.filter(d => d.status === 'Claimed' || d.status === 'In Delivery' || d.status === 'Delivered').length;
    const totalAvailable = allDonations.filter(d => d.status === 'Available').length;
    
    // Carbon and meals impact
    const totalCarbonSaved = allDonations.reduce((sum, d) => sum + (d.carbonSaved || 0), 0);
    const totalMealsProvided = allDonations.reduce((sum, d) => sum + (d.mealsProvided || 0), 0);
    const totalMealsDelivered = allDonations.filter(d => d.status === 'Delivered').reduce((sum, d) => sum + (d.mealsProvided || 0), 0);
    
    // Top donors (by number of donations)
    const donorStats = {};
    allDonations.forEach(d => {
      if (!donorStats[d.donorName]) {
        donorStats[d.donorName] = {
          name: d.donorName,
          donations: 0,
          delivered: 0,
          ratings: [],
          carbonSaved: 0,
          mealsProvided: 0
        };
      }
      donorStats[d.donorName].donations++;
      donorStats[d.donorName].carbonSaved += (d.carbonSaved || 0);
      donorStats[d.donorName].mealsProvided += (d.mealsProvided || 0);
      if (d.status === 'Delivered') {
        donorStats[d.donorName].delivered++;
      }
      if (d.averageRating > 0) {
        donorStats[d.donorName].ratings.push(d.averageRating);
      }
    });
    
    const topDonors = Object.values(donorStats)
      .map(d => ({
        ...d,
        averageRating: d.ratings.length > 0 
          ? (d.ratings.reduce((a, b) => a + b, 0) / d.ratings.length).toFixed(1)
          : 0,
        carbonSaved: d.carbonSaved.toFixed(2),
        mealsProvided: d.mealsProvided
      }))
      .sort((a, b) => b.donations - a.donations)
      .slice(0, 10);
    
    // Recent activity
    const recentDonations = await Donation.find()
      .sort({ createdAt: -1 })
      .limit(10);
    
    // Food type distribution
    const vegCount = allDonations.filter(d => d.foodType === 'Veg').length;
    const nonVegCount = allDonations.filter(d => d.foodType === 'Non-Veg').length;
    
    res.render('impact', {
      title: 'Impact Dashboard',
      stats: {
        totalDonations,
        totalDelivered,
        totalClaimed,
        totalAvailable,
        mealsProvided: totalMealsDelivered,
        totalCarbonSaved: parseFloat(totalCarbonSaved.toFixed(2)),
        totalMealsProvided
      },
      topDonors,
      recentDonations,
      foodDistribution: { veg: vegCount, nonVeg: nonVegCount }
    });
  } catch (error) {
    console.error('Error fetching impact data:', error);
    res.render('impact', {
      title: 'Impact Dashboard',
      stats: {},
      topDonors: [],
      recentDonations: [],
      foodDistribution: { veg: 0, nonVeg: 0 }
    });
  }
});

module.exports = router;

