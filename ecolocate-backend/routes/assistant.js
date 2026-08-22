import { Router } from 'express';
import { retrieveRelevantChunks } from '../services/knowledgeBase.js';
import { generateAnswer } from '../services/gemini.js';

const router = Router();

// POST /api/assistant/ask
// Public endpoint - any consumer can ask the e-waste assistant a question.
router.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || typeof question !== 'string' || !question.trim()) {
      return res.status(400).json({ message: 'question is required.' });
    }

    const relevantChunks = await retrieveRelevantChunks(question.trim(), 4);
    const answer = await generateAnswer(question.trim(), relevantChunks);

    res.json({
      answer,
      sources: relevantChunks.map((c) => c.topic),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Could not answer the question.' });
  }
});

export default router;
