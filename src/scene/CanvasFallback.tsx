import type { ActiveRoomId } from '../content/rooms';

export function CanvasFallback({
  activeRoom,
  loading = false,
}: {
  activeRoom: ActiveRoomId;
  loading?: boolean;
}) {
  return (
    <div
      className="canvas-layer canvas-layer--fallback"
      data-room={activeRoom}
      aria-hidden={loading ? undefined : true}
    >
      {loading ? (
        <p className="scene-loading" role="status">
          Preparing world…
        </p>
      ) : null}
    </div>
  );
}
