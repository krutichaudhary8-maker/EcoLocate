import 'dotenv/config';
import dns from 'node:dns';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import facilitiesRouter from './routes/facilities.js';
import authRouter from './routes/auth.js';
import usersRouter from './routes/users.js';
import recyclingRequestsRouter from './routes/recyclingRequests.js';
import assistantRouter from './routes/assistant.js';
import { initKnowledgeBase } from './services/knowledgeBase.js';

// Some routers/ISPs fail to resolve the DNS SRV record MongoDB Atlas needs
// for its mongodb+srv:// connection strings. Pointing Node's own resolver
// at Google's DNS sidesteps that, without touching Windows network settings.
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI in .env — see .env.example.');
  process.exit(1);
}

// Allows the provider web app (running on a different port, e.g. 5173)
// to call this API from the browser.
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'EcoLocate backend is running.' });
});

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/facilities', facilitiesRouter);
app.use('/api/recycling-requests', recyclingRequestsRouter);
app.use('/api/assistant', assistantRouter);

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    // Doesn't block server startup - if GEMINI_API_KEY is missing or the
    // API call fails, the server still runs; only /api/assistant/ask will
    // error until it's fixed.
    initKnowledgeBase().catch((err) => {
      console.error('Could not initialize AI assistant knowledge base:', err.message);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });