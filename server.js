import express from 'express';
import multer from 'multer';

const app = express();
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

const port = Number(process.env.PORT ?? 8787);

app.listen(port, () => {
  console.log(`Transcription server listening on http://localhost:${port}`);
});
