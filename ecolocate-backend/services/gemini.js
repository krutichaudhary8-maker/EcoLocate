const API_KEY = process.env.GEMINI_API_KEY;
const EMBEDDING_MODEL = 'gemini-embedding-001';
const GENERATION_MODEL = 'gemini-3.6-flash';
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

function requireKey() {
  if (!API_KEY) {
    throw new Error('GEMINI_API_KEY is not set in .env — the AI assistant cannot run without it.');
  }
}

// Returns a numeric embedding vector for a piece of text.
export async function embedText(text) {
  requireKey();

  const res = await fetch(`${BASE_URL}/${EMBEDDING_MODEL}:embedContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      content: { parts: [{ text }] },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || `Embedding request failed (${res.status})`);
  }

  return data.embedding.values;
}

// Generates a grounded answer from the question plus retrieved context chunks.
export async function generateAnswer(question, contextChunks) {
  requireKey();

  const contextText = contextChunks
    .map((c) => `[${c.topic}]\n${c.text}`)
    .join('\n\n');

  const prompt = `You are EcoLocate's e-waste assistant. Answer the user's question using ONLY the reference material below. Keep the answer conversational and concise (3-5 sentences unless the question needs more). If the reference material doesn't cover the question, say so honestly instead of guessing — don't invent facts about materials, quantities, or regulations.

Reference material:
${contextText}

Question: ${question}`;

  const res = await fetch(`${BASE_URL}/${GENERATION_MODEL}:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || `Generation request failed (${res.status})`);
  }

  const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!answer) {
    throw new Error('Gemini returned no answer text.');
  }

  return answer.trim();
}
