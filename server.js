import express from 'express';
import multer from 'multer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, 'dist');
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024,
  },
});

app.post('/api/transcribe', upload.single('audio'), async (req, res) => {
  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'Missing GROQ_API_KEY in server environment.' });
  }

  if (!req.file) {
    return res.status(400).json({ error: 'Audio file is required.' });
  }

  try {
    const form = new FormData();
    form.append('model', 'whisper-large-v3-turbo');
    form.append('response_format', 'json');
    form.append('file', new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname);

    const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: form,
    });

    const payload = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: payload.error?.message ?? 'Groq transcription failed.',
      });
    }

    return res.json({ text: payload.text ?? '' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Unable to transcribe audio.' });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(distPath));

  app.get(/.*/, (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const port = Number(process.env.PORT ?? 8787);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
