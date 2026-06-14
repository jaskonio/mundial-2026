import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { matchesRouter } from './routes/matches.js';
import { standingsRouter } from './routes/standings.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/matches', matchesRouter);
app.use('/api/standings', standingsRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`\n  ⚽ Mundial 2026 API Server`);
  console.log(`  → http://localhost:${PORT}`);
  console.log(`  → API Key: ${process.env.FOOTBALL_DATA_API_KEY && process.env.FOOTBALL_DATA_API_KEY !== 'your_api_key_here' ? '✓ configured' : '✗ NOT SET — edit .env file'}\n`);
});
