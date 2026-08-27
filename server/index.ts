import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { getStylePicks } from './aiStylist';
import type { StyleAnswers } from '../src/types/ai';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/ai-stylist', async (req, res) => {
  const answers = req.body?.answers as StyleAnswers | undefined;
  if (!answers) {
    res.status(400).json({ error: 'Missing answers' });
    return;
  }
  const result = await getStylePicks(answers);
  res.json(result);
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(process.env.ANTHROPIC_API_KEY) });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 8787;
app.listen(PORT, () => {
  console.log(`Zenikly AI backend listening on http://localhost:${PORT}`);
});
