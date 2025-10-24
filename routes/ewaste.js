const express = require('express');
const db = require('../db');
const router = express.Router();

// Handle POST request to save e-waste details
router.post("/", (req, res) => {
  const { email, type, quantity } = req.body;

  if (!email || !type || !quantity) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = "INSERT INTO user_ewaste_details (email, descrip, quant) VALUES (?, ?, ?)";
  db.query(sql, [email, type, quantity], (err, result) => {
    if (err) {
      console.error("Error inserting e-waste details:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(201).json({ message: "E-Waste details saved successfully" });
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