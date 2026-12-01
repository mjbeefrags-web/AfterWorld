import type { ActiveRoomId } from '../content/rooms';

interface RoomTransitionProps {
  activeRoom: ActiveRoomId;
  transitioning: boolean;
  reducedMotion: boolean;
}

/** Original shared transition; no copying protected eyes/sharingan artwork. */
export function RoomTransition({ activeRoom, transitioning, reducedMotion }: RoomTransitionProps) {
  if (!transitioning) return null;

  return (
    <div
      className={`room-transition room-transition--${activeRoom}${reducedMotion ? ' is-reduced' : ''}`}
      aria-hidden="true"
    >
      <div className="room-transition__black-hole" />
      <div className="room-transition__eye">
        <span className="room-transition__iris" />
        <span className="room-transition__pupil" />
      </div>
      <div className="room-transition__rings" />
    </div>
  );
}
