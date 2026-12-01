import type { ActiveRoomId } from '../content/rooms';
import { rooms } from '../content/rooms';

interface ProgressRailProps {
  activeRoom: ActiveRoomId;
  onSelect: (room: ActiveRoomId) => void;
}

export function ProgressRail({ activeRoom, onSelect }: ProgressRailProps) {
  return (
    <nav className="rail" aria-label="Room navigation">
      {rooms.map((room) => {
        const active = activeRoom === room.id;
        return (
          <button
            key={room.id}
            type="button"
            className={`rail__item${active ? ' is-active' : ''}`}
            onClick={() => onSelect(room.id)}
            aria-current={active ? 'true' : undefined}
            aria-label={`Room ${room.number}: ${room.title}`}
          >
            <span className="rail__number">{room.number}</span>
            <span className="rail__name">{room.title}</span>
          </button>
        );
      })}
    </nav>
  );
}
