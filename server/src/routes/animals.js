const express = require('express');
const router = express.Router();
const animals = require('../data/animals');

// In-memory checkin counts — replaced by DB in production
const checkinCounts = {};

router.get('/', (req, res) => {
  const { category, habitat, search } = req.query;
  let result = animals;

  if (category) result = result.filter(a => a.category === category);
  if (habitat) result = result.filter(a => a.habitat.toLowerCase().includes(habitat.toLowerCase()));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.scientificName.toLowerCase().includes(q) ||
      a.enclosure.toLowerCase().includes(q)
    );
  }

  res.json(result);
});

router.get('/top5', (req, res) => {
  const ranked = animals
    .map(a => ({ ...a, checkins: checkinCounts[a.id] || 0 }))
    .sort((a, b) => b.checkins - a.checkins)
    .slice(0, 5);
  res.json(ranked);
});

router.get('/:id', (req, res) => {
  const animal = animals.find(a => a.id === req.params.id);
  if (!animal) return res.status(404).json({ error: 'Animal not found' });
  res.json({ ...animal, checkins: checkinCounts[animal.id] || 0 });
});

// Export checkinCounts so the checkins route can update it
router.checkinCounts = checkinCounts;

module.exports = router;
