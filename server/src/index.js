const express = require('express');
const cors = require('cors');
const path = require('path');

const animalsRouter = require('./routes/animals');
const eventsRouter = require('./routes/events');
const checkinsRouter = require('./routes/checkins');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/animals', animalsRouter);
app.use('/api/events', eventsRouter);
app.use('/api/checkins', checkinsRouter);
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Serve the React build in production
const CLIENT_BUILD = path.join(__dirname, '../../client/dist');
app.use(express.static(CLIENT_BUILD));
app.get('*', (req, res) => res.sendFile(path.join(CLIENT_BUILD, 'index.html')));

app.listen(PORT, () => console.log(`JoZoo server running on http://localhost:${PORT}`));
