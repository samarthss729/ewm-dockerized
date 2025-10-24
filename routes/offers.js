const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all offers
router.get('/admin/offers', (req, res) => {
  db.query('SELECT * FROM offers_discounts', (err, results) => {
    if (err) return res.status(500).json({ message: 'Error fetching offers' });
    res.json(results);
  });
});

// Add a new offer
router.post('/admin/offers', (req, res) => {
  const { title, description, image_url } = req.body;
  db.query('INSERT INTO offers_discounts (title, description, image_url) VALUES (?, ?, ?)',
    [title, description, image_url],
    (err) => {
      if (err) return res.status(500).json({ message: 'Error adding offer' });
      res.json({ message: 'Offer added successfully' });
    }
  );
});

// Update offer
router.put('/admin/offers/:id', (req, res) => {
  const { title, description, image_url } = req.body;
  db.query('UPDATE offers_discounts SET title=?, description=?, image_url=? WHERE id=?',
    [title, description, image_url, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Error updating offer' });
      res.json({ message: 'Offer updated successfully' });
    }
  );
});

// Delete offer
router.delete('/admin/offers/:id', (req, res) => {
  db.query('DELETE FROM offers_discounts WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: 'Error deleting offer' });
    res.json({ message: 'Offer deleted successfully' });
  });
});

module.exports = router;
