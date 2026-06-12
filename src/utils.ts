import type { Recording, RecordingStatus } from './types';

export function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

export function statusClass(status: RecordingStatus) {
  return status.toLowerCase().replace(/\s+/g, '-');
}

export function exportRecording(recording: Recording) {
  const body = [
    `Client: ${recording.clientName}`,
    `Astrologer: ${recording.astrologerName}`,
    `Consultation: ${recording.consultationType}`,
    `Status: ${recording.status}`,
    `Date: ${formatDate(recording.date)}`,
    `Duration: ${formatDuration(recording.durationMinutes)}`,
    `Tags: ${recording.tags.join(', ') || 'None'}`,
    '',
    'Summary',
    recording.summary,
    '',
    'Transcript',
    recording.transcript,
    '',
    'Follow-up',
    recording.followUp,
  ].join('\n');

  const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${recording.clientName.toLowerCase().replace(/\s+/g, '-')}-notes.txt`;
  link.click();
  URL.revokeObjectURL(url);
}
