import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Gate } from './components/Gate';
import { TopBar } from './components/TopBar';
import { ProgressRail } from './components/ProgressRail';
import { RoomPanel } from './components/RoomPanel';
import { Finale } from './components/Finale';
import { SoundControl } from './components/SoundControl';
import { RoomIndex } from './components/RoomIndex';
import { useAmbientAudio } from './audio/useAmbientAudio';
import { useExperience } from './store';
import { DEFAULT_ROOM_ID, displayIndex, roomById, rooms, type ActiveRoomId } from './content/rooms';
import { SceneBoundary } from './scene/SceneBoundary';
import { CanvasFallback } from './scene/CanvasFallback';
import { RoomTransition } from './scene/RoomTransition';
import { nextWorld, preloadWorld } from './scene/worlds';

// 3D engine is not part of the lightweight entrance shell.
const LazyExperienceCanvas = lazy(() =>
  import('./scene/ExperienceCanvas').then((module) => ({ default: module.ExperienceCanvas })),
);

function ProgressBar() {
  const journeyProgress = useExperience((state) => state.journeyProgress);
  return (
    <div className="journey-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${journeyProgress})` }} />
    </div>
  );
}

function initialTargetFromHash(): ActiveRoomId | null {
  if (typeof window === 'undefined') return null;
  if (window.location.hash === '#finale') return 'finale';
  const match = rooms.find((room) => window.location.hash === `#room-${room.id}`);
  return match?.id ?? null;
}

export function App() {
  const entered = useExperience((state) => state.entered);
  const activeRoom = useExperience((state) => state.activeRoom);
  const reducedMotion = useExperience((state) => state.reducedMotion);
  const indexOpen = useExperience((state) => state.indexOpen);
  const setEntered = useExperience((state) => state.setEntered);
  const setReducedMotion = useExperience((state) => state.setReducedMotion);
  const setIndexOpen = useExperience((state) => state.setIndexOpen);

  const { status, volume, muted, start, toggle, setVolume, stop } = useAmbientAudio(activeRoom);

  const [transitioning, setTransitioning] = useState(false);
  const previousRoom = useRef(activeRoom);
  const wasEntered = useRef(false);
  const everEntered = useRef(false);
  const pendingFocus = useRef<ActiveRoomId | null>(null);
  const initialTarget = useRef<ActiveRoomId | null>(initialTargetFromHash());

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !entered);
    return () => document.documentElement.classList.remove('is-locked');
  }, [entered]);

  useEffect(() => {
    if (entered && !wasEntered.current) {
      wasEntered.current = true;
      everEntered.current = true;

      if (initialTarget.current) {
        return undefined;
      }

      const timer = window.setTimeout(
        () => {
          document
            .querySelector<HTMLElement>('.room-panel, .finale')
            ?.focus({ preventScroll: true });
        },
        reducedMotion ? 80 : 700,
      );
      return () => window.clearTimeout(timer);
    }

    if (!entered) {
      wasEntered.current = false;
      if (everEntered.current) {
        const timer = window.setTimeout(
          () => {
            document.querySelector<HTMLElement>('.gate')?.focus({ preventScroll: true });
          },
          160,
        );
        return () => window.clearTimeout(timer);
      }
    }
    return undefined;
  }, [entered, reducedMotion]);

  useEffect(() => {
    if (!entered) {
      stop();
    }
  }, [entered, stop]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [setReducedMotion]);

  useEffect(() => {
    if (!entered) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const sections = document.querySelectorAll<HTMLElement>('.journey-section');

      let bestRoom: ActiveRoomId = DEFAULT_ROOM_ID;
      let bestProgress = 0;
      let bestVisible = 0;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const visible = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);

        if (visible > bestVisible) {
          bestVisible = visible;
          bestRoom = (section.dataset.room as ActiveRoomId | undefined) ?? DEFAULT_ROOM_ID;
          const range = Math.max(1, rect.height - viewportHeight);
          bestProgress = Math.min(1, Math.max(0, -rect.top / range));
        }
      });

      const state = useExperience.getState();
      state.setActiveRoom(bestRoom, bestProgress);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
      state.setJourneyProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [entered]);

  useEffect(() => {
    if (previousRoom.current === activeRoom) return;
    previousRoom.current = activeRoom;
    setTransitioning(true);
    const timer = window.setTimeout(() => setTransitioning(false), reducedMotion ? 180 : 720);
    return () => window.clearTimeout(timer);
  }, [activeRoom, reducedMotion]);

  useEffect(() => {
    if (!entered) return;

    const next = nextWorld(activeRoom);
    if (!next) return;

    // Preload only the next room, only after entry; current room remains lazy-loaded.
    const timer = window.setTimeout(() => preloadWorld(next), 350);
    return () => window.clearTimeout(timer);
  }, [activeRoom, entered]);

  useEffect(() => {
    if (!entered) return;
    const hash = activeRoom === 'finale' ? '#finale' : `#room-${activeRoom}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  }, [activeRoom, entered]);

  const goToRoom = useCallback((id: ActiveRoomId, options?: { focus?: boolean }) => {
    const state = useExperience.getState();
    if (!state.entered) {
      state.setEntered(true);
    }
    state.setIndexOpen(false);

    if (options?.focus) {
      if (state.activeRoom === id) {
        window.setTimeout(() => {
          document
            .querySelector<HTMLElement>('.room-panel, .finale')
            ?.focus({ preventScroll: true });
        }, 140);
      } else {
        pendingFocus.current = id;
      }
    }

    window.setTimeout(() => {
      const section = document.querySelector<HTMLElement>(`.journey-section[data-room="${id}"]`);
      if (!section) return;
      const range = Math.max(1, section.offsetHeight - window.innerHeight);
      const target = section.offsetTop + range * (id === 'finale' ? 0.08 : 0.18);
      window.scrollTo({ top: target, behavior: 'auto' });
    }, 90);
  }, []);

  useEffect(() => {
    if (!entered) return;

    const onHashChange = () => {
      const target = initialTargetFromHash();
      if (target) goToRoom(target, { focus: true });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [entered, goToRoom]);

  useEffect(() => {
    if (!entered || !pendingFocus.current) return;
    if (activeRoom !== pendingFocus.current) return;

    const timer = window.setTimeout(() => {
      document
        .querySelector<HTMLElement>('.room-panel, .finale')
        ?.focus({ preventScroll: true });
    }, 80);
    pendingFocus.current = null;
    return () => window.clearTimeout(timer);
  }, [activeRoom, entered]);

  useEffect(() => {
    if (!entered) return;
    const target = initialTarget.current;
    if (!target) return;
    initialTarget.current = null;
    const timer = window.setTimeout(() => goToRoom(target, { focus: true }), 120);
    return () => window.clearTimeout(timer);
  }, [entered, goToRoom]);

  const handleEnter = (withSound: boolean) => {
    setEntered(true);
    setTransitioning(true);
    window.setTimeout(() => setTransitioning(false), reducedMotion ? 160 : 720);
    if (!window.location.hash) {
      goToRoom(DEFAULT_ROOM_ID, { focus: true });
    }
    if (withSound) {
      void start();
    }
  };

  const handleSkip = () => {
    setEntered(true);
    setTransitioning(true);
    window.setTimeout(() => setTransitioning(false), reducedMotion ? 160 : 520);
    setIndexOpen(true);
  };

  const handleNext = () => {
    const index = rooms.findIndex((room) => room.id === activeRoom);
    const next = index >= 0 ? rooms[index + 1] : undefined;
    goToRoom(next ? next.id : 'finale', { focus: true });
  };

  const handleReplay = () => {
    stop();
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    const state = useExperience.getState();
    state.setActiveRoom(DEFAULT_ROOM_ID, 0);
    state.setJourneyProgress(0);
    state.setEntered(false);
  };

  const handleWordmark = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div
      className={`app${reducedMotion ? ' is-reduced' : ''}${entered ? ' is-entered' : ''}`}
      data-room={activeRoom}
    >
      {entered ? (
        <SceneBoundary key={activeRoom} activeRoom={activeRoom}>
          <Suspense fallback={<CanvasFallback activeRoom={activeRoom} loading />}>
            <LazyExperienceCanvas activeRoom={activeRoom} reducedMotion={reducedMotion} entered={entered} />
          </Suspense>
        </SceneBoundary>
      ) : (
        <CanvasFallback activeRoom={activeRoom} />
      )}

      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className={`scene-wipe${transitioning ? ' is-active' : ''}`} aria-hidden="true" />
      <RoomTransition activeRoom={activeRoom} transitioning={transitioning} reducedMotion={reducedMotion} />

      <div className="scroll-track" aria-hidden="true">
        {rooms.map((room) => (
          <section key={room.id} data-room={room.id} className="journey-section" />
        ))}
        <section data-room="finale" className="journey-section journey-section--finale" />
      </div>

      {!entered && (
        <Gate
          reducedMotion={reducedMotion}
          onEnter={handleEnter}
          onSkip={handleSkip}
          onToggleReducedMotion={() => setReducedMotion(!reducedMotion)}
        />
      )}

      {entered && (
        <>
          <TopBar
            activeRoom={activeRoom}
            onOpenIndex={() => setIndexOpen(true)}
            onWordmark={handleWordmark}
          />
          {activeRoom !== 'finale' && (
            <ProgressRail activeRoom={activeRoom} onSelect={goToRoom} />
          )}

          {activeRoom === 'finale' ? (
            <Finale
              onReplay={handleReplay}
              onSelect={(room) => goToRoom(room, { focus: true })}
              onOpenIndex={() => setIndexOpen(true)}
            />
          ) : (
            <RoomPanel
              activeRoom={activeRoom}
              onNext={handleNext}
              onOpenIndex={() => setIndexOpen(true)}
            />
          )}

          <SoundControl
            status={status}
            volume={volume}
            muted={muted}
            onToggle={() => void toggle()}
            onVolume={setVolume}
          />

          {activeRoom !== 'finale' && (
            <p className="scroll-hint" aria-hidden="true">
              Scroll to travel
            </p>
          )}

          <ProgressBar />
        </>
      )}

      <div className="sr-only" role="status" aria-live="polite">
        {entered
          ? activeRoom === 'finale'
            ? 'Finale. The AFTERWORLD.'
            : `Room ${displayIndex(activeRoom)} of ${rooms.length}. ${
                roomById.get(activeRoom)?.title ?? ''
              }.`
          : ''}
      </div>

      <RoomIndex
        open={indexOpen}
        activeRoom={activeRoom}
        reducedMotion={reducedMotion}
        onClose={() => setIndexOpen(false)}
        onSelect={(room) => goToRoom(room, { focus: true })}
        onToggleReducedMotion={() => setReducedMotion(!reducedMotion)}
      />
    </div>
  );
}
