import type { ActiveRoomId } from '../content/rooms';
import { displayIndex, rooms } from '../content/rooms';

interface TopBarProps {
  activeRoom: ActiveRoomId;
  onOpenIndex: () => void;
  onWordmark: () => void;
}

export function TopBar({ activeRoom, onOpenIndex, onWordmark }: TopBarProps) {
  const status =
    activeRoom === 'finale'
      ? 'Finale'
      : `Room ${displayIndex(activeRoom)} / ${String(rooms.length).padStart(2, '0')}`;

  return (
    <header className="topbar">
      <button type="button" className="topbar__wordmark" onClick={onWordmark}>
        AFTERWORLD
      </button>
      <div className="topbar__right">
        <span className="topbar__status">{status}</span>
        <button type="button" className="topbar__index" onClick={onOpenIndex}>
          Index
        </button>
      </div>
    </header>
  );
}
