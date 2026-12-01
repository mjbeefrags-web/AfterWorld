import type { ActiveRoomId } from '../content/rooms';
import { rooms } from '../content/rooms';

interface FinaleProps {
  onReplay: () => void;
  onSelect: (room: ActiveRoomId) => void;
  onOpenIndex: () => void;
}

export function Finale({ onReplay, onSelect, onOpenIndex }: FinaleProps) {
  return (
    <main className="finale" aria-labelledby="finale-title" tabIndex={-1}>
      <div className="finale__inner">
        <p className="eyebrow">The journey resolves</p>
        <h2 id="finale-title" className="finale__title">
          THE AFTERWORLD
        </h2>
        <p className="finale__lede">
          Four worlds, one body of work. The real projects, live links, and credits will live here.
        </p>

        <div className="finale__grid">
          {rooms.map((room) => (
            <article key={room.id} className="finale-card">
              <span className="finale-card__number">{room.number}</span>
              <h3>{room.title}</h3>
              <p>{room.subtitle}</p>
              <button
                type="button"
                className="finale-card__link"
                onClick={() => onSelect(room.id)}
                aria-label={`Return to room ${room.number}, ${room.title}`}
              >
                Return to room <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>

        <div className="finale__actions">
          <button type="button" className="btn btn--primary" onClick={onReplay}>
            Return to the gate
          </button>
          <button type="button" className="btn btn--ghost" onClick={onOpenIndex}>
            Project index
          </button>
          <button type="button" className="btn btn--disabled" disabled>
            Contact — content pending
          </button>
        </div>

        <p className="finale__note">
          Prototype build · placeholder narratives · synthesized development ambience. Project links
          are intentionally disabled until real content and licensed music are supplied.
        </p>
      </div>
    </main>
  );
}
