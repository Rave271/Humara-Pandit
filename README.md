# Consultation Recording Manager

A lightweight challenge project for managing astrology consultation recordings, review notes, follow-up actions, and exportable summaries.

## Features

- Dashboard metrics for total recordings, review load, action items, and recorded hours
- Search and status filtering across clients, astrologers, consultation type, tags, and notes
- Review desk with editable summary, transcript notes, follow-up, and status workflow
- New recording intake form with audio upload support
- Optional Groq Whisper transcription for newly uploaded audio
- Local browser persistence with seeded demo data
- Plain-text export for client/session notes

## Tech Stack

- React 19
- TypeScript
- Vite
- Lucide React icons
- Express + Multer local transcription proxy
- Groq Whisper API for optional speech-to-text
- Browser `localStorage` for demo persistence

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Optional Transcription Setup

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Add your Groq key:

```bash
GROQ_API_KEY=your_key_here
```

Run the API proxy in a second terminal:

```bash
set -a
source .env
set +a
npm run dev:server
```

Keep `npm run dev` running in the first terminal. After adding a recording with an audio file, open it in the review panel and click `Transcribe Audio`.

## Build

```bash
npm run build
```

## Deploy On Render

This project can be deployed as one Render Web Service. The Express server serves the built Vite app and also handles `/api/transcribe`.

1. Push this repository to GitHub.
2. In Render, create a new **Web Service** from the GitHub repository.
3. Use these settings:

```text
Runtime: Node
Build Command: npm install && npm run build
Start Command: npm start
```

4. Add this environment variable in Render:

```text
GROQ_API_KEY=your_groq_key_here
```

5. Deploy the service. Render will provide a public URL after the deploy finishes.

Do not commit `.env`; add secrets only through Render's environment variable settings.

## Demo Flow

1. Start on the dashboard and explain the consultation review queue.
2. Search or filter by status to show operational workflow.
3. Open a recording, edit the summary/follow-up, and change status.
4. Add a new consultation with tags and an optional audio file.
5. If the local transcription server is running, click `Transcribe Audio`.
6. Export a selected recording as a text note.

## Assumptions

- This is a limited-time challenge, so the app is intentionally frontend-only.
- Uploaded audio is previewed with browser object URLs and not permanently stored.
- Groq transcription is optional and only works for audio uploaded during the active browser session.
- Authentication, server storage, and role permissions are out of scope for this version.

## Future Improvements

- Backend API with persistent file storage
- User roles for astrologers, reviewers, and admins
- Speaker diarization and transcript confidence scoring
- Audit history for note and status changes
- Calendar integration for follow-up scheduling
