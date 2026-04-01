const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const scoreRoutes = require('./routes/score');
const progressRoutes = require('./routes/progress');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    name: 'PlayVerse API',
    status: 'ok',
  });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy' });
});

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/score', scoreRoutes);
app.use('/progress', progressRoutes);

module.exports = app;