const express = require('express');
const cors = require('cors');
const courseRouter = require('./routes/courseRouter');

const app = express();

const clientUrl = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.replace(/\/$/, '')
  : undefined;

app.use(cors(clientUrl ? { origin: clientUrl } : undefined));
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Course Management API (CSE343 Lab 10)',
    health: '/api/health',
    courses: '/api/courses',
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/courses', courseRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Page not found' });
});

module.exports = app;
