const express = require('express');
const router = express.Router();
const events = require('../data/events');

const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

router.get('/today', (req, res) => {
  const today = DAYS[new Date().getDay()];
  const todayEvents = events
    .filter(e => e.days.includes(today))
    .sort((a, b) => a.time.localeCompare(b.time));
  res.json(todayEvents);
});

router.get('/', (req, res) => {
  res.json(events);
});

module.exports = router;
