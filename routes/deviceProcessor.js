const express = require('express');
const router = express.Router();

router.post('/process-device', (req, res) => {
  const { description } = req.body;
  let rec = 'Sorry, we couldn’t identify the device. Please describe it more clearly.';

  const lowerDesc = description.toLowerCase();

  if (lowerDesc.includes('battery')) {
    rec = 'Battery should be taken to a certified hazardous waste facility or recycling center.';
  } else if (lowerDesc.includes('mobile') || lowerDesc.includes('smartphone') || lowerDesc.includes('phone')) {
    rec = 'Mobile phones can be recycled via manufacturer take-back programs or donated if functional.';
  } else if (lowerDesc.includes('laptop') || lowerDesc.includes('computer')) {
    rec = 'Laptops and computers should be formatted, and sent to certified e-waste recyclers.';
  } else if (lowerDesc.includes('printer')) {
    rec = 'Printers can be returned to office supply stores with recycling programs.';
  } else if (lowerDesc.includes('tv') || lowerDesc.includes('television')) {
    rec = 'Old TVs should be collected via municipal bulky waste programs or e-waste pickup services.';
  }

  res.json({ recommendation: rec });
});

module.exports = router;
