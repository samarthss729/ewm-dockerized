const express = require('express');
const router = express.Router();
const connection = require('../db'); // MySQL connection

// POST: Add a new business pickup party
router.post('/business/apply', (req, res) => {
  const { name, contact, email, location } = req.body;
  const query = 'INSERT INTO pickup_parties_app (name, contact, email, location) VALUES (?, ?, ?, ?)';
  connection.query(query, [name, contact, email, location], (err) => {
    if (err) {
      console.error('Error inserting business application:', err);
      return res.status(500).json({ message: 'Failed to submit application.' });
    }
    res.json({ message: 'Application submitted successfully!' });
  });
});

// GET: View business pickup party applications
router.get('/admin/pickup-parties-app', (req, res) => {
  connection.query('SELECT * FROM pickup_parties_app', (err, results) => {
    if (err) {
      console.error('Error fetching applications:', err);
      return res.status(500).json({ message: 'Failed to fetch applications.' });
    }
    res.json(results);
  });
});

module.exports = router;
