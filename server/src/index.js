import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import routes from './routes.js';
import aiRoutes from './ai.js';

const app = express();
app.set('trust proxy', 1);

// Allowed frontend origins (hardcoded + optional extras from CLIENT_URL)
const allowedOrigins = [
  'http://localhost:5173',
  'https://catvora.vercel.app',
  'https://veyranta.in',
  'https://www.veyranta.in',
  ...(process.env.CLIENT_URL || '')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean),
];

console.log('Allowed origins:', allowedOrigins);

// CORS first, so every response (even errors) carries the headers
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(
  helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }),
  compression(),
  morgan('dev'),
  express.json({ limit: '1mb' }),
  cookieParser()
);

// Open https://catvora.onrender.com/health to confirm this version is live
app.get('/health', (_req, res) => {
  res.json({ ok: true, version: 'ai-chat-v1', allowedOrigins });
});

// AI chat: tighter limit (30 messages per visitor per hour)
const aiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 30,
  message: { message: 'You have sent a lot of messages. Please try again later or book a call.' },
});
app.use(['/api/ai', '/ai'], aiLimiter, aiRoutes);

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 });

// Routes work both with and without the /api prefix
app.use('/api', limiter, routes);
app.use('/', limiter, routes);

app.use((err, _q, res, _n) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    app.listen(process.env.PORT || 5000, () => console.log('API running'))
  )
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });