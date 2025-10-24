const express = require('express');
const router = express.Router();
const db = require('../db');

// Admin login (mock logic)
router.post('/admin-login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@ewaste.com' && password === 'admin123') {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// CRUD APIs
router.get('/pickup-parties', (req, res) => {
  db.query('SELECT * FROM pickup_parties', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/pickup-parties', (req, res) => {
  const { id, name, contact, email, location } = req.body;
  db.query('INSERT INTO pickup_parties VALUES (?, ?, ?, ?, ?)', [id, name, contact, email, location], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Inserted successfully' });
  });
});

router.put('/pickup-parties/:id', (req, res) => {
  const { name, contact, email, location } = req.body;
  db.query('UPDATE pickup_parties SET name=?, contact=?, email=?, location=? WHERE id=?',
    [name, contact, email, location, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Updated successfully' });
    }
  );
});

router.delete('/pickup-parties/:id', (req, res) => {
  db.query('DELETE FROM pickup_parties WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Deleted successfully' });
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
  