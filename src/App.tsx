import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Trash2,
  Download,
  FileAudio,
  Filter,
  Headphones,
  Mic2,
  Plus,
  RefreshCcw,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { consultationTypes, statusOptions } from './data';
import { loadRecordings, resetRecordings, saveRecordings } from './storage';
import type { Recording, RecordingDraft, RecordingStatus } from './types';
import { exportRecording, formatDate, formatDuration, statusClass } from './utils';

const emptyDraft: RecordingDraft = {
  clientName: '',
  astrologerName: '',
  consultationType: consultationTypes[0],
  status: 'New',
  date: new Date().toISOString().slice(0, 16),
  durationMinutes: 30,
  audioUrl: '',
  tags: [],
  summary: '',
  transcript: '',
  followUp: '',
};

export function App() {
  const [recordings, setRecordings] = useState<Recording[]>(() => loadRecordings());
  const [selectedId, setSelectedId] = useState(recordings[0]?.id ?? '');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<RecordingStatus | 'All'>('All');
  const [draft, setDraft] = useState<RecordingDraft>(emptyDraft);
  const [tagInput, setTagInput] = useState('');
  const [draftAudioFile, setDraftAudioFile] = useState<File | null>(null);
  const [audioFiles, setAudioFiles] = useState<Record<string, File>>({});
  const [transcribingId, setTranscribingId] = useState('');
  const [transcriptionError, setTranscriptionError] = useState('');

  useEffect(() => {
    saveRecordings(recordings);
  }, [recordings]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return recordings.filter((recording) => {
      const matchesStatus = statusFilter === 'All' || recording.status === statusFilter;
      const searchable = [
        recording.clientName,
        recording.astrologerName,
        recording.consultationType,
        recording.summary,
        recording.followUp,
        recording.tags.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return matchesStatus && (!normalized || searchable.includes(normalized));
    });
  }, [query, recordings, statusFilter]);

  const selected = recordings.find((recording) => recording.id === selectedId) ?? filtered[0] ?? recordings[0];

  const metrics = useMemo(() => {
    const totalMinutes = recordings.reduce((sum, recording) => sum + recording.durationMinutes, 0);
    return {
      total: recordings.length,
      actionNeeded: recordings.filter((recording) => recording.status === 'Action Needed').length,
      review: recordings.filter((recording) => recording.status === 'In Review').length,
      hours: Math.round((totalMinutes / 60) * 10) / 10,
    };
  }, [recordings]);

  function updateStatus(id: string, status: RecordingStatus) {
    setRecordings((current) =>
      current.map((recording) => (recording.id === id ? { ...recording, status } : recording)),
    );
  }

  function updateSelectedField<K extends keyof Recording>(field: K, value: Recording[K]) {
    if (!selected) {
      return;
    }
    setRecordings((current) =>
      current.map((recording) =>
        recording.id === selected.id ? { ...recording, [field]: value } : recording,
      ),
    );
  }

  function deleteRecording(id: string) {
    setRecordings((current) => {
      const next = current.filter((recording) => recording.id !== id);
      setSelectedId(next[0]?.id ?? '');
      return next;
    });
    setAudioFiles((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  function handleFile(file: File | null) {
    if (!file) {
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setDraftAudioFile(file);
    setDraft((current) => ({
      ...current,
      audioUrl: objectUrl,
      summary: current.summary || `Uploaded ${file.name}. Ready for review and notes.`,
    }));
  }

  function addRecording(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const tags = tagInput
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    const newRecording: Recording = {
      ...draft,
      id: crypto.randomUUID(),
      tags,
      durationMinutes: Number(draft.durationMinutes),
      createdAt: new Date().toISOString(),
    };

    setRecordings((current) => [newRecording, ...current]);
    if (draftAudioFile) {
      setAudioFiles((current) => ({ ...current, [newRecording.id]: draftAudioFile }));
    }
    setSelectedId(newRecording.id);
    setDraft({ ...emptyDraft, date: new Date().toISOString().slice(0, 16) });
    setDraftAudioFile(null);
    setTagInput('');
  }

  async function transcribeRecording(recording: Recording) {
    const audioFile = audioFiles[recording.id];
    if (!audioFile) {
      setTranscriptionError('Upload audio for this recording before transcribing.');
      return;
    }

    setTranscribingId(recording.id);
    setTranscriptionError('');

    try {
      const form = new FormData();
      form.append('audio', audioFile);

      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: form,
      });
      const payload = (await response.json()) as { text?: string; error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? 'Transcription failed.');
      }

      updateSelectedField('transcript', payload.text || 'No speech detected in the uploaded audio.');
      updateSelectedField('summary', `${recording.summary}\n\nAI transcript generated from uploaded audio.`.trim());
    } catch (error) {
      setTranscriptionError(error instanceof Error ? error.message : 'Transcription failed.');
    } finally {
      setTranscribingId('');
    }
  }

  function handleReset() {
    resetRecordings();
    const restored = loadRecordings();
    setRecordings(restored);
    setSelectedId(restored[0]?.id ?? '');
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <Headphones size={22} />
          </span>
          <div>
            <strong>ConsultLog</strong>
            <span>Recording Manager</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary">
          <a className="active" href="#queue">
            <FileAudio size={18} /> Recordings
          </a>
          <a href="#intake">
            <Plus size={18} /> New Upload
          </a>
          <a href="#review">
            <CheckCircle2 size={18} /> Review Desk
          </a>
        </nav>

        <div className="sidebar-panel">
          <Sparkles size={18} />
          <p>Designed for small astrology teams that need a reliable queue for consultation audio, notes, and follow-ups.</p>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Challenge Project</p>
            <h1>Consultation Recording Manager</h1>
          </div>
          <button className="icon-button" type="button" onClick={handleReset} title="Reset demo data">
            <RefreshCcw size={18} />
          </button>
        </header>

        <section className="metrics-grid" aria-label="Overview metrics">
          <Metric label="Recordings" value={metrics.total.toString()} icon={<FileAudio size={19} />} />
          <Metric label="Needs Action" value={metrics.actionNeeded.toString()} icon={<Filter size={19} />} />
          <Metric label="In Review" value={metrics.review.toString()} icon={<Mic2 size={19} />} />
          <Metric label="Recorded Hours" value={metrics.hours.toString()} icon={<CalendarDays size={19} />} />
        </section>

        <section className="content-grid">
          <section className="queue" id="queue">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Work Queue</p>
                <h2>Recordings</h2>
              </div>
              <span>{filtered.length} shown</span>
            </div>

            <div className="toolbar">
              <label className="search-box">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search client, tag, notes"
                />
              </label>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as RecordingStatus | 'All')}
                aria-label="Filter by status"
              >
                <option>All</option>
                {statusOptions.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="recording-list">
              {filtered.map((recording) => (
                <button
                  className={`recording-row ${selected?.id === recording.id ? 'selected' : ''}`}
                  type="button"
                  key={recording.id}
                  onClick={() => setSelectedId(recording.id)}
                >
                  <span className={`status-dot ${statusClass(recording.status)}`} />
                  <span>
                    <strong>{recording.clientName}</strong>
                    <small>{recording.consultationType} with {recording.astrologerName}</small>
                  </span>
                  <em>{formatDuration(recording.durationMinutes)}</em>
                </button>
              ))}
            </div>
          </section>

          <section className="review" id="review">
            {selected ? (
              <>
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">{formatDate(selected.date)}</p>
                    <h2>{selected.clientName}</h2>
                  </div>
                  <div className="action-group">
                    <button className="danger-button" type="button" onClick={() => deleteRecording(selected.id)}>
                      <Trash2 size={17} /> Delete
                    </button>
                    <button className="secondary-button" type="button" onClick={() => exportRecording(selected)}>
                      <Download size={17} /> Export
                    </button>
                  </div>
                </div>

                <div className="status-strip">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={selected.status === status ? 'active' : ''}
                      onClick={() => updateStatus(selected.id, status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="audio-panel">
                  <div>
                    <FileAudio size={22} />
                    <span>{selected.audioUrl ? 'Attached recording' : 'Demo metadata only'}</span>
                  </div>
                  {selected.audioUrl ? <audio controls src={selected.audioUrl} /> : <div className="audio-placeholder">Audio upload available for new records</div>}
                </div>

                <div className="transcribe-row">
                  <button
                    className="secondary-button"
                    type="button"
                    disabled={!audioFiles[selected.id] || transcribingId === selected.id}
                    onClick={() => transcribeRecording(selected)}
                  >
                    <Wand2 size={17} />
                    {transcribingId === selected.id ? 'Transcribing...' : 'Transcribe Audio'}
                  </button>
                  <span>
                    {audioFiles[selected.id]
                      ? 'Uses Groq Whisper through the local server.'
                      : 'Available after adding a recording with audio in this session.'}
                  </span>
                </div>
                {transcriptionError ? <p className="error-text">{transcriptionError}</p> : null}

                <div className="field-grid">
                  <label>
                    Summary
                    <textarea
                      value={selected.summary}
                      onChange={(event) => updateSelectedField('summary', event.target.value)}
                    />
                  </label>
                  <label>
                    Follow-up
                    <textarea
                      value={selected.followUp}
                      onChange={(event) => updateSelectedField('followUp', event.target.value)}
                    />
                  </label>
                </div>

                <label className="transcript-field">
                  Transcript Notes
                  <textarea
                    value={selected.transcript}
                    onChange={(event) => updateSelectedField('transcript', event.target.value)}
                  />
                </label>

                <div className="tag-row">
                  {selected.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-state">No recordings match the current filters.</div>
            )}
          </section>
        </section>

        <section className="intake" id="intake">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Intake</p>
              <h2>Add Consultation</h2>
            </div>
          </div>

          <form className="intake-form" onSubmit={addRecording}>
            <label>
              Client
              <input
                required
                value={draft.clientName}
                onChange={(event) => setDraft((current) => ({ ...current, clientName: event.target.value }))}
                placeholder="Client name"
              />
            </label>
            <label>
              Astrologer
              <input
                required
                value={draft.astrologerName}
                onChange={(event) => setDraft((current) => ({ ...current, astrologerName: event.target.value }))}
                placeholder="Astrologer name"
              />
            </label>
            <label>
              Type
              <select
                value={draft.consultationType}
                onChange={(event) => setDraft((current) => ({ ...current, consultationType: event.target.value }))}
              >
                {consultationTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label>
              Date
              <input
                type="datetime-local"
                value={draft.date}
                onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))}
              />
            </label>
            <label>
              Minutes
              <input
                min="1"
                type="number"
                value={draft.durationMinutes}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, durationMinutes: Number(event.target.value) }))
                }
              />
            </label>
            <label>
              Tags
              <input value={tagInput} onChange={(event) => setTagInput(event.target.value)} placeholder="urgent, follow-up" />
            </label>
            <label className="file-field">
              Audio
              <input type="file" accept="audio/*" onChange={(event) => handleFile(event.target.files?.[0] ?? null)} />
            </label>
            <label className="wide">
              Summary
              <textarea
                required
                value={draft.summary}
                onChange={(event) => setDraft((current) => ({ ...current, summary: event.target.value }))}
                placeholder="What should the team know before review?"
              />
            </label>
            <label className="wide">
              Follow-up
              <textarea
                value={draft.followUp}
                onChange={(event) => setDraft((current) => ({ ...current, followUp: event.target.value }))}
                placeholder="Next action for the team"
              />
            </label>
            <button className="primary-button" type="submit">
              <Plus size={18} /> Add Recording
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}

function Metric({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="metric">
      <span>{icon}</span>
      <strong>{value}</strong>
      <small>{label}</small>
    </div>
  );
}
