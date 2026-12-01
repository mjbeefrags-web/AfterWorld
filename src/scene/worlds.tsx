import { lazy, Suspense, type ComponentType } from 'react';
import type { ActiveRoomId } from '../content/rooms';

interface WorldComponentProps {
  reducedMotion: boolean;
}

interface WorldModule {
  default: ComponentType<WorldComponentProps>;
}

/** One dynamic import per world; never load all rooms simultaneously. */
const LOADERS: Record<ActiveRoomId, () => Promise<WorldModule>> = {
  monolith: () => import('./world-parts/MonolithWorld'),
  tidal: () => import('./world-parts/TidalWorld'),
  circuit: () => import('./world-parts/CircuitWorld'),
  bloom: () => import('./world-parts/BloomWorld'),
  finale: () => import('./world-parts/FinaleWorld'),
};

const LazyWorlds: Record<ActiveRoomId, ComponentType<WorldComponentProps>> = {
  monolith: lazy(LOADERS.monolith),
  tidal: lazy(LOADERS.tidal),
  circuit: lazy(LOADERS.circuit),
  bloom: lazy(LOADERS.bloom),
  finale: lazy(LOADERS.finale),
};

const WORLD_ORDER: ActiveRoomId[] = ['monolith', 'tidal', 'circuit', 'bloom', 'finale'];

export function preloadWorld(room: ActiveRoomId): void {
  void LOADERS[room]?.();
}

export function nextWorld(room: ActiveRoomId): ActiveRoomId | null {
  const index = WORLD_ORDER.indexOf(room);
  return index >= 0 ? (WORLD_ORDER[index + 1] ?? null) : null;
}

export function World({
  activeRoom,
  reducedMotion,
}: {
  activeRoom: ActiveRoomId;
  reducedMotion: boolean;
}) {
  const Component = LazyWorlds[activeRoom];
  return (
    <Suspense fallback={<group />}>
      <Component reducedMotion={reducedMotion} />
    </Suspense>
  );
}
