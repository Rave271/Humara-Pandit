export type RecordingStatus = 'New' | 'In Review' | 'Action Needed' | 'Archived';

export type Recording = {
  id: string;
  clientName: string;
  astrologerName: string;
  consultationType: string;
  status: RecordingStatus;
  date: string;
  durationMinutes: number;
  audioUrl: string;
  tags: string[];
  summary: string;
  transcript: string;
  followUp: string;
  createdAt: string;
};

export type RecordingDraft = Omit<Recording, 'id' | 'createdAt'>;
