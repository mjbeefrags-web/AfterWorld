import type { SoundStatus } from '../audio/useAmbientAudio';

interface SoundControlProps {
  status: SoundStatus;
  volume: number;
  muted: boolean;
  onToggle: () => void;
  onVolume: (volume: number) => void;
}

const LABEL: Record<SoundStatus, string> = {
  off: 'Sound off',
  starting: 'Starting…',
  playing: 'Sound on',
  muted: 'Muted',
  paused: 'Paused',
  error: 'Audio unavailable',
};

const ACTION: Record<SoundStatus, string> = {
  off: 'Start audio',
  starting: 'Starting audio',
  playing: 'Mute audio',
  muted: 'Unmute audio',
  paused: 'Resume audio',
  error: 'Retry audio',
};

function SpeakerIcon({ status }: { status: SoundStatus }) {
  const muted = status === 'muted' || status === 'off' || status === 'error';

  return (
    <svg
      className="sound__icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" />
      {muted ? (
        <>
          <path d="M16 9l5 6" />
          <path d="M21 9l-5 6" />
        </>
      ) : status === 'paused' ? (
        <>
          <path d="M16.5 9.5v5" />
          <path d="M19.5 9.5v5" />
        </>
      ) : (
        <>
          <path d="M15.5 9.2a4 4 0 0 1 0 5.6" />
          <path d="M18.2 7a7.2 7.2 0 0 1 0 10" />
        </>
      )}
    </svg>
  );
}

export function SoundControl({ status, volume, muted, onToggle, onVolume }: SoundControlProps) {
  const pressed = status === 'playing' ? false : status === 'muted' ? true : undefined;

  return (
    <div className="sound" role="group" aria-label="Soundtrack controls">
      <button
        type="button"
        className="sound__toggle"
        onClick={onToggle}
        disabled={status === 'starting'}
        aria-pressed={pressed}
        aria-label={`${ACTION[status]}. Current state: ${LABEL[status]}.`}
        title="Prototype ambience — not the final soundtrack"
      >
        <SpeakerIcon status={status} />
        <span aria-hidden="true">{LABEL[status]}</span>
      </button>

      <label className="sound__volume">
        <span className="sr-only">Volume</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => onVolume(Number(event.target.value))}
          aria-label="Volume"
        />
      </label>

      <span className="sr-only" role="status" aria-live="polite">
        {LABEL[status]}
        {muted && status !== 'muted' ? ', muted' : ''}
      </span>
    </div>
  );
}
