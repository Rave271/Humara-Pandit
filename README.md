# Consultation Recording Manager

A lightweight challenge project for managing astrology consultation recordings, review notes, follow-up actions, and exportable summaries.

## Features

- Dashboard metrics for total recordings, review load, action items, and recorded hours
- Search and status filtering across clients, astrologers, consultation type, tags, and notes
- Review desk with editable summary, transcript notes, follow-up, and status workflow
- New recording intake form with audio upload support
- Local browser persistence with seeded demo data
- Plain-text export for client/session notes

## Tech Stack

- React 19
- TypeScript
- Vite
- Lucide React icons
- Browser `localStorage` for demo persistence

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Build

```bash
npm run build
```

## Demo Flow

1. Start on the dashboard and explain the consultation review queue.
2. Search or filter by status to show operational workflow.
3. Open a recording, edit the summary/follow-up, and change status.
4. Add a new consultation with tags and an optional audio file.
5. Export a selected recording as a text note.

## Assumptions

- This is a limited-time challenge, so the app is intentionally frontend-only.
- Uploaded audio is previewed with browser object URLs and not permanently stored.
- Authentication, server storage, transcription, and role permissions are out of scope for this version.

## Future Improvements

- Backend API with persistent file storage
- User roles for astrologers, reviewers, and admins
- Automated transcription and speaker diarization
- Audit history for note and status changes
- Calendar integration for follow-up scheduling
