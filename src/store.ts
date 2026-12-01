import { create } from 'zustand';
import { DEFAULT_ROOM_ID, type ActiveRoomId } from './content/rooms';

interface ExperienceState {
  entered: boolean;
  activeRoom: ActiveRoomId;
  roomProgress: number;
  journeyProgress: number;
  reducedMotion: boolean;
  indexOpen: boolean;
  setEntered: (entered: boolean) => void;
  setActiveRoom: (activeRoom: ActiveRoomId, progress: number) => void;
  setJourneyProgress: (progress: number) => void;
  setReducedMotion: (reduced: boolean) => void;
  setIndexOpen: (open: boolean) => void;
}

const REDUCED_MOTION_KEY = 'afterworld.reducedMotion';

function readInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const saved = window.localStorage.getItem(REDUCED_MOTION_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch {
    // Storage can be disabled; OS preference still works.
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const useExperience = create<ExperienceState>((set) => ({
  entered: false,
  activeRoom: DEFAULT_ROOM_ID,
  roomProgress: 0,
  journeyProgress: 0,
  reducedMotion: readInitialReducedMotion(),
  indexOpen: false,
  setEntered: (entered) => set({ entered }),
  setActiveRoom: (activeRoom, roomProgress) => set({ activeRoom, roomProgress }),
  setJourneyProgress: (journeyProgress) => set({ journeyProgress }),
  setReducedMotion: (reducedMotion) => {
    try {
      window.localStorage.setItem(REDUCED_MOTION_KEY, String(reducedMotion));
    } catch {
      // Non-fatal; reduced motion still applies for this session.
    }
    set({ reducedMotion });
  },
  setIndexOpen: (indexOpen) => set({ indexOpen }),
}));
