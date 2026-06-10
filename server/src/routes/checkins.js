const express = require('express');
const router = express.Router();
const animalsRouter = require('./animals');

// Record a QR scan / enclosure check-in — increments the Top 5 counter
router.post('/', (req, res) => {
  const { animalId } = req.body;
  if (!animalId) return res.status(400).json({ error: 'animalId required' });

  const counts = animalsRouter.checkinCounts;
  counts[animalId] = (counts[animalId] || 0) + 1;

  res.json({ animalId, total: counts[animalId] });
});

module.exports = router;
