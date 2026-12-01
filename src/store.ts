import { create } from 'zustand';
import type { ActiveRoomId } from './content/rooms';

interface ExperienceState {
  entered: boolean;
  activeRoom: ActiveRoomId;
  roomProgress: number;
  journeyProgress: number;
  reducedMotion: boolean;
  indexOpen: boolean;
  setEntered: (entered: boolean) => void;
  setActiveRoom: (room: ActiveRoomId, progress: number) => void;
  setJourneyProgress: (progress: number) => void;
  setReducedMotion: (reduced: boolean) => void;
  setIndexOpen: (open: boolean) => void;
}

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useExperience = create<ExperienceState>((set) => ({
  entered: false,
  activeRoom: 'monolith',
  roomProgress: 0,
  journeyProgress: 0,
  reducedMotion: prefersReducedMotion,
  indexOpen: false,
  setEntered: (entered) => set({ entered }),
  setActiveRoom: (activeRoom, roomProgress) => set({ activeRoom, roomProgress }),
  setJourneyProgress: (journeyProgress) => set({ journeyProgress }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setIndexOpen: (indexOpen) => set({ indexOpen }),
}));
