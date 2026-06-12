import type { Recording } from './types';

export const statusOptions = ['New', 'In Review', 'Action Needed', 'Archived'] as const;

export const consultationTypes = [
  'Career',
  'Relationship',
  'Gemstone',
  'Health',
  'Finance',
  'General',
];

export const seedRecordings: Recording[] = [
  {
    id: 'rec-101',
    clientName: 'Aarav Mehta',
    astrologerName: 'Dr. Kavita Rao',
    consultationType: 'Career',
    status: 'In Review',
    date: '2026-06-09T10:30',
    durationMinutes: 42,
    audioUrl: '',
    tags: ['promotion', 'saturn-period', 'follow-up'],
    summary:
      'Client is evaluating a role change and needs a concise written action plan after transcript review.',
    transcript:
      'The consultation focused on timing for a career transition, current responsibilities, and practical next steps for the next quarter.',
    followUp: 'Share written summary by Friday and schedule a 20-minute follow-up call.',
    createdAt: '2026-06-09T11:18:00.000Z',
  },
  {
    id: 'rec-102',
    clientName: 'Nisha Kapoor',
    astrologerName: 'Acharya Dev',
    consultationType: 'Gemstone',
    status: 'Action Needed',
    date: '2026-06-10T16:00',
    durationMinutes: 28,
    audioUrl: '',
    tags: ['blue-sapphire', 'verification'],
    summary:
      'Potential gemstone recommendation requires birth-time verification before final advice is sent.',
    transcript:
      'The recording includes a gemstone discussion, current concerns, and a request to validate the provided birth details.',
    followUp: 'Ask client for hospital birth certificate or alternate documented birth-time source.',
    createdAt: '2026-06-10T16:42:00.000Z',
  },
  {
    id: 'rec-103',
    clientName: 'Rohan Sethi',
    astrologerName: 'Dr. Kavita Rao',
    consultationType: 'Relationship',
    status: 'New',
    date: '2026-06-11T12:15',
    durationMinutes: 35,
    audioUrl: '',
    tags: ['compatibility', 'first-session'],
    summary:
      'New client session needs transcript cleanup and relationship compatibility notes.',
    transcript:
      'The client described a relationship timeline, family context, and areas where they want a compatibility reading.',
    followUp: 'Prepare compatibility highlights and send intake questions for partner details.',
    createdAt: '2026-06-11T13:00:00.000Z',
  },
  {
    id: 'rec-104',
    clientName: 'Meera Iyer',
    astrologerName: 'Acharya Dev',
    consultationType: 'Finance',
    status: 'Archived',
    date: '2026-06-03T09:45',
    durationMinutes: 51,
    audioUrl: '',
    tags: ['business', 'completed'],
    summary:
      'Finance consultation was reviewed, summarized, and closed after client confirmation.',
    transcript:
      'The session covered business planning windows, current constraints, and specific dates the client wanted checked.',
    followUp: 'No pending follow-up.',
    createdAt: '2026-06-03T10:48:00.000Z',
  },
];
