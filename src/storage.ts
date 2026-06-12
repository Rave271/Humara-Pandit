import { seedRecordings } from './data';
import type { Recording } from './types';

const storageKey = 'consultation-recording-manager:v1';

export function loadRecordings(): Recording[] {
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) {
    return seedRecordings;
  }

  try {
    const parsed = JSON.parse(raw) as Recording[];
    return Array.isArray(parsed) ? parsed : seedRecordings;
  } catch {
    return seedRecordings;
  }
}

export function saveRecordings(recordings: Recording[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(recordings));
}

export function resetRecordings() {
  window.localStorage.removeItem(storageKey);
}
