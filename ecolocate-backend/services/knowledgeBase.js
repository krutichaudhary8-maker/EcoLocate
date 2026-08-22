import { readFile, writeFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { KNOWLEDGE_CHUNKS } from '../knowledge/ewasteKnowledge.js';
import { embedText } from './gemini.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_PATH = path.join(__dirname, '..', 'data', 'knowledge-embeddings.json');

// In-memory once loaded: [{ id, topic, text, embedding }]
let indexedChunks = null;

function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Builds embeddings for every knowledge chunk (calls the Gemini API once per
// chunk) and caches the result to disk, so restarts don't re-spend quota
// unless the knowledge base content actually changed.
async function buildIndex() {
  const cacheKey = JSON.stringify(KNOWLEDGE_CHUNKS.map((c) => c.id + c.text.length));

  if (existsSync(CACHE_PATH)) {
    try {
      const cached = JSON.parse(await readFile(CACHE_PATH, 'utf-8'));
      if (cached.cacheKey === cacheKey) {
        indexedChunks = cached.chunks;
        console.log(`Loaded ${indexedChunks.length} knowledge embeddings from cache.`);
        return;
      }
      console.log('Knowledge base changed — rebuilding embeddings...');
    } catch {
      console.log('Embedding cache unreadable — rebuilding...');
    }
  } else {
    console.log('No embedding cache found — building knowledge base index...');
  }

  const chunks = [];
  for (const chunk of KNOWLEDGE_CHUNKS) {
    const embedding = await embedText(`${chunk.topic}: ${chunk.text}`);
    chunks.push({ ...chunk, embedding });
  }

  indexedChunks = chunks;
  await writeFile(CACHE_PATH, JSON.stringify({ cacheKey, chunks }), 'utf-8');
  console.log(`Built and cached ${chunks.length} knowledge embeddings.`);
}

// Call this once at server startup.
export async function initKnowledgeBase() {
  await buildIndex();
}

// Returns the top-k most relevant chunks for a question.
export async function retrieveRelevantChunks(question, k = 4) {
  if (!indexedChunks) {
    throw new Error('Knowledge base not initialized yet.');
  }

  const questionEmbedding = await embedText(question);

  const scored = indexedChunks.map((chunk) => ({
    ...chunk,
    score: cosineSimilarity(questionEmbedding, chunk.embedding),
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, k);
}
