import { useEffect, useRef } from 'react';
import type { ActiveRoomId } from '../content/rooms';
import { rooms } from '../content/rooms';

interface RoomIndexProps {
  open: boolean;
  activeRoom: ActiveRoomId;
  reducedMotion: boolean;
  onClose: () => void;
  onSelect: (room: ActiveRoomId) => void;
  onToggleReducedMotion: () => void;
}

export function RoomIndex({
  open,
  activeRoom,
  reducedMotion,
  onClose,
  onSelect,
  onToggleReducedMotion,
}: RoomIndexProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="index-dialog"
      aria-labelledby="index-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="index-dialog__panel">
        <header className="index-dialog__header">
          <div>
            <p className="eyebrow">Navigation</p>
            <h2 id="index-title">Room index</h2>
          </div>
          <button type="button" className="index-dialog__close" onClick={onClose}>
            Close
          </button>
        </header>

        <ul className="index-dialog__list">
          {rooms.map((room) => {
            const active = activeRoom === room.id;
            return (
              <li key={room.id}>
                <button
                  type="button"
                  className={`index-row${active ? ' is-active' : ''}`}
                  onClick={() => onSelect(room.id)}
                  aria-current={active ? 'true' : undefined}
                >
                  <span className="index-row__number">{room.number}</span>
                  <span className="index-row__text">
                    <strong>{room.title}</strong>
                    <small>{room.subtitle}</small>
                  </span>
                  <span className="index-row__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            );
          })}

          <li>
            <button
              type="button"
              className={`index-row${activeRoom === 'finale' ? ' is-active' : ''}`}
              onClick={() => onSelect('finale')}
              aria-current={activeRoom === 'finale' ? 'true' : undefined}
            >
              <span className="index-row__number">05</span>
              <span className="index-row__text">
                <strong>THE AFTERWORLD</strong>
                <small>Finale and project index</small>
              </span>
              <span className="index-row__arrow" aria-hidden="true">
                →
              </span>
            </button>
          </li>
        </ul>

        <footer className="index-dialog__footer">
          <span>Prototype · four placeholder narratives · project links pending</span>
          <button
            type="button"
            className="index-dialog__motion"
            aria-pressed={reducedMotion}
            onClick={onToggleReducedMotion}
          >
            Reduce motion: {reducedMotion ? 'on' : 'off'}
          </button>
        </footer>
      </div>
    </dialog>
  );
}
