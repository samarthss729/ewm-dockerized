 const express = require('express');
 const db = require('../db');
 const router = express.Router();

 router.post('/', (req, res) => {
   const { name, email, password, mobno, addr } = req.body;

   if (!name || !email || !password || !mobno || !addr) {
     return res.status(400).json({ message: 'All fields are required' });
   }

   const sql = 'INSERT INTO userdata (name, email, password, mobno, addr) VALUES (?, ?, ?, ?, ?)';
   db.query(sql, [name, email, password, mobno, addr], (err, result) => {
     if (err) {
       console.error('Error inserting user:', err);
       return res.status(500).json({ message: 'Error registering user' });
     }
     console.log('User registered:', result);
     res.status(200).json({ message: 'Registration successful' });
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
