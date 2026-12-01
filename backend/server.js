import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import inquiryRoutes from './routes/inquiryRoutes.js';
import { ensureInquiriesTable } from './config/database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'balaji-impex-api' });
});

app.use('/api', inquiryRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

async function startServer() {
  if (process.env.DATABASE_URL) {
    try {
      await ensureInquiriesTable();
      console.log('PostgreSQL inquiries table verified.');
    } catch (err) {
      console.warn('Warning: Could not verify PostgreSQL table on startup:', err.message);
    }
  } else {
    console.warn('Warning: DATABASE_URL is not set. Configure .env before accepting live inquiries.');
  }

  app.listen(PORT, () => {
    console.log(`Balaji Impex API listening on http://localhost:${PORT}`);
  });
}

startServer();
