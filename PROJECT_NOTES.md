# Project Notes

## Selected Option

Consultation Recording Manager.

I chose this option because it naturally demonstrates data modeling, workflow state, search/filtering, editable review notes, file handling, and export behavior without requiring a production backend.

## Architecture

The app is a Vite + React + TypeScript single-page application.

- `src/types.ts` defines the core recording domain model.
- `src/data.ts` contains seeded demo records and controlled options.
- `src/storage.ts` isolates browser persistence.
- `src/utils.ts` contains formatting and export helpers.
- `src/App.tsx` owns UI state and workflow actions.

State is kept in React and synchronized to `localStorage`, which keeps the demo simple while still showing persistence across refreshes.

## Key Engineering Decisions

- A typed `Recording` model keeps the UI predictable and makes future API integration straightforward.
- Status values are constrained to a small workflow: `New`, `In Review`, `Action Needed`, and `Archived`.
- Filtering searches across operationally useful fields instead of only the client name.
- The review desk lets users edit notes inline because that is the highest-frequency task for this product.
- Export generates a text file in-browser to demonstrate a realistic handoff artifact without backend dependencies.

## Assumptions

- Consultation audio is sensitive, so a production build would need authentication, access control, and secure storage.
- Browser object URLs are acceptable for a demo upload flow, but they are not a substitute for real file persistence.
- Seed data represents an astrology consultation team reviewing recordings after sessions.
- The challenge values clarity and completeness over production infrastructure.

## Future Improvements

- Add a backend with database records and object storage for audio files.
- Add transcript upload or automated transcription.
- Add reviewer assignment and due dates.
- Add activity logs for compliance and auditability.
- Add tests around filtering, status transitions, and export formatting.
