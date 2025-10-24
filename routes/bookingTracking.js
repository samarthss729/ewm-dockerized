const express = require('express');
const db = require('../db');
const router = express.Router();
// Booking Tracking Route
router.post('/', (req, res) => {
  const { email, pickupDate, partyId } = req.body;

  // Check if email exists in user_ewaste_details table
  const checkUserQuery = 'SELECT descrip, quant FROM user_ewaste_details WHERE email = ?';

  db.query(checkUserQuery, [email], (err, results) => {
    if (err) {
      console.error('Error querying user:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(400).json({ message: 'Invalid User' });
    }

    // Fetch description and quantity from user_ewaste_details
    const { descrip, quant } = results[0];

    // Insert into user_ewaste_pickups table
    const insertQuery = `
      INSERT INTO user_ewaste_pickups (email, pickup_date, pickup_party_id, descrip, quant)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(insertQuery, [email, pickupDate, partyId, descrip, quant], (err, insertResult) => {
      if (err) {
        console.error('Error inserting booking details:', err);
        return res.status(500).json({ message: 'Database error' });
      }

      res.json({ message: 'Booking successfully recorded!' });
    });
  });
});

module.exports = router;

//var express = require('express');
//var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.send('respond with a resource');
  });
  
  
  module.exports = router;