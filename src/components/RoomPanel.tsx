import type { ActiveRoomId } from '../content/rooms';
import { roomById, rooms } from '../content/rooms';

interface RoomPanelProps {
  activeRoom: ActiveRoomId;
  onNext: () => void;
  onOpenIndex: () => void;
}

export function RoomPanel({ activeRoom, onNext, onOpenIndex }: RoomPanelProps) {
  if (activeRoom === 'finale') return null;

  const room = roomById.get(activeRoom);
  if (!room) return null;

  const isLast = rooms[rooms.length - 1]?.id === room.id;
  const total = String(rooms.length).padStart(2, '0');

  return (
    <article
      className="room-panel"
      aria-labelledby={`room-title-${room.id}`}
      key={room.id}
      role="main"
      tabIndex={-1}
    >
      <header className="room-panel__header">
        <p className="room-panel__eyebrow">
          Room {room.number} / {total} <span>· Prototype narrative</span>
        </p>
        <button type="button" className="room-panel__index" onClick={onOpenIndex}>
          Index
        </button>
      </header>

      <h2 id={`room-title-${room.id}`} className="room-panel__title">
        {room.title}
      </h2>
      <p className="room-panel__subtitle">{room.subtitle}</p>
      <p className="room-panel__summary">{room.summary}</p>

      <dl className="room-panel__meta">
        <div>
          <dt>Year</dt>
          <dd>{room.year}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{room.role}</dd>
        </div>
      </dl>

      <p className="room-panel__stack">{room.technologies.join(' · ')}</p>

      <div className="room-panel__sections">
        <section>
          <h3>Challenge</h3>
          <p>{room.challenge}</p>
        </section>
        <section>
          <h3>Approach</h3>
          <p>{room.approach}</p>
        </section>
        <section>
          <h3>Outcome</h3>
          <p>{room.outcome}</p>
        </section>
      </div>

      {room.details ? (
        <section className="room-panel__details" aria-label="Architecture and scaling">
          <h3>Stack</h3>
          <p>{room.details.stack.join(' · ')}</p>
          <h3>Architecture</h3>
          <p>{room.details.architecture}</p>
          <h3>Full picture</h3>
          <p>{room.details.fullPicture}</p>
          <h3>Puzzle pieces</h3>
          <ul>{room.details.puzzlePieces.map((piece) => <li key={piece}>{piece}</li>)}</ul>
          <h3>Scaling readiness</h3>
          <p>{room.details.scalingReadiness}</p>
        </section>
      ) : null}

      <div className="room-panel__actions">
        {room.websiteUrl ? (
          <a className="btn btn--primary" href={room.websiteUrl} rel="noopener noreferrer">
            {room.websiteLabel ?? 'Visit website'} <span aria-hidden="true">→</span>
          </a>
        ) : (
          <button type="button" className="btn btn--disabled" disabled>
            Visit project — content pending
          </button>
        )}
        <button type="button" className="room-panel__next" onClick={onNext}>
          {isLast ? 'Enter the finale' : 'Next room'} <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
