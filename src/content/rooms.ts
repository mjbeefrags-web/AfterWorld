export type RoomId = 'monolith' | 'tidal' | 'circuit' | 'bloom';
export type ActiveRoomId = RoomId | 'finale';

export interface RoomDetails {
  stack: string[];
  architecture: string;
  fullPicture: string;
  puzzlePieces: string[];
  scalingReadiness: string;
}

export interface Room {
  id: RoomId;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  technologies: string[];
  accents: [string, string];
  soundBase: number;
  /** Real destination for the project. Omitted while the project is still being made. */
  websiteUrl?: string;
  /** Visible CTA label; defaults to "Visit website". */
  websiteLabel?: string;
  /** Optional premium exhibition details; no claims without source. */
  details?: RoomDetails;
}

export const DEFAULT_ROOM_ID: RoomId = 'tidal';
export const CREW_WEBSITE_URL = 'https://crewww-storefront.crewww-storefront.workers.dev/';

export const CREWWW_ART_IMPROVEMENTS = [
  'Slot 01 — original gold/bronze material pass',
  'Slot 02 — original sacred-geometry reveal',
  'Slot 03 — original psychedelic atmosphere',
  'Slot 04 — original solar-system depth',
  'Slot 05 — original CREWWW editorial detail',
] as const;

/**
 * Prototype narratives only. These are placeholders for real project content
 * and intentionally say so in the UI. Do not treat them as real case studies.
 */
export const rooms: Room[] = [
  {
    id: 'monolith',
    number: '01',
    title: 'CREWWW',
    subtitle: 'A movement for the crew.',
    year: '2026',
    role: 'Concept · design · development',
    summary:
      'A premium clothing brand built for the next generation. More than fashion, a lifestyle, a community, a movement. Original surreal architecture; no protected assets or invented merchandise. Open the live CREWWW storefront from the room.',
    challenge:
      'Make an interface feel like a place without hiding the work behind spectacle. The entrance had to be memorable in ten seconds and still be skippable.',
    approach:
      'A low camera, a monumental silhouette, original procedural art, a warm rim light, and slow breathing do the work. Copy stays in a quiet layer while the world supplies the scale.',
    outcome:
      'A first room that sets the visual and sonic grammar for the other three, with a clear dossier and a path to the work.',
    technologies: ['React', 'Three.js', 'Web Audio'],
    accents: ['#d07a45', '#8aa4b8'],
    soundBase: 55,
    // Real live CREWWW production storefront. Separate project; never modify or deploy CREWWW from here.
    websiteUrl: CREW_WEBSITE_URL,
    websiteLabel: 'Explore the experience',
    details: {
      stack: ['React 19', 'Vite 8', 'TypeScript', 'React Router 7', 'TanStack Query 5', 'Zustand 5', 'Zod 4', 'Tailwind 4', 'Three.js', 'Cloudflare', 'FastAPI + PostgreSQL + Redis backend'],
      architecture:
        'AFTERWORLD uses a lazy 3D room registry; the CREWWW room links to a separate live CREWWW app. CREWWW itself is a React/Vite storefront over FastAPI, PostgreSQL, Redis, Cloudflare, CI, and observability; no production modifications.',
      fullPicture:
        'One public creative world: entrance → CREWWW exhibition → original portal → real storefront. Original art + honest content; no fake merchandise, contact, or project claims.',
      puzzlePieces: ['shell/router', 'room registry', 'Three.js scene', 'editorial dossier', 'golden portal', 'real CTA', 'loading/error fallback', 'reduced motion', 'audio opt-in', 'tests', 'measured performance', 'separate CREWWW app', 'CREWWW API', 'database/cache', 'deployment'],
      scalingReadiness: 'Lazy rooms, next-room preload, no all-world load, `SceneBoundary`, no-WebGL fallback, disposal, no secrets, separate CREWWW services, CI, measured budgets. Scaling readiness not a measured capacity claim.',
    },
  },
  {
    id: 'tidal',
    number: '02',
    title: 'LEAGUE-OF-LEGENDS AI ASSISTANT',
    subtitle: 'Original nostalgia for the rift.',
    year: '2026',
    role: 'Concept · design · development',
    summary:
      'Supplied project direction: a League-of-Legends-style AI assistant. Original nostalgic room; no Riot/League-of-Legends logo, champion, map, sound, copied UI, protected asset, fake AI capability, or fake URL. Real project details pending.',
    challenge:
      'Change the physics of the experience without losing legibility. Underwater scenes easily become murky, low-contrast, and heavy.',
    approach:
      'A restrained teal palette, one strong focal light, and slow parallax keep the space readable. Text sits on scrims tested against the brightest frame.',
    outcome:
      'A slower, more intimate room that proves the journey can shift pace and pressure without breaking the shared navigation contract.',
    technologies: ['React', 'Three.js', 'GLSL'],
    accents: ['#63c7cf', '#1d5c66'],
    soundBase: 43.65,
  },
  {
    id: 'circuit',
    number: '03',
    title: 'METFLEX',
    subtitle: 'A cinematic universe, not unlicensed streaming.',
    year: '2026',
    role: 'Concept · design · development',
    summary:
      'Supplied project direction: a Metflex room. Original cinematic exhibition; no “every movie free,” no unlicensed streaming, no fake premium catalog, no protected film assets. Real licensed project URL/content pending.',
    challenge:
      'Raise the pulse without turning the room into a strobe. The glitch language had to stay within the three-flash limit and remain usable under reduced motion.',
    approach:
      'A lateral camera, a driving low end, and short emissive accents create speed. Motion is concentrated in the tower and rain, not in the text layer.',
    outcome:
      'A high-energy room with a clear off-ramp: reduced motion replaces the tracking shot with cuts and keeps the narrative intact.',
    technologies: ['React', 'Three.js', 'Web Audio'],
    accents: ['#ff5c35', '#4fd8e8'],
    soundBase: 65.41,
  },
  {
    id: 'bloom',
    number: '04',
    title: 'BLOOM',
    subtitle: 'A sanctuary after the signal',
    year: '2026',
    role: 'Concept · design · development',
    summary:
      'An overgrown sanctuary lit from within. The final room opens upward, releases the tension of the journey, and hands the visitor to the finale.',
    challenge:
      'Make organic abundance affordable on a phone. Foliage is expensive, and the room still had to hold a stable frame rate.',
    approach:
      'A small set of glowing forms, instanced pollen, and a warm-cool light mix suggest a larger ecosystem than the geometry contains.',
    outcome:
      'A resolved, generous room that makes the finale feel earned and keeps the project links in reach.',
    technologies: ['React', 'Three.js', 'Web Audio'],
    accents: ['#b8e08a', '#a06ad6'],
    soundBase: 73.42,
  },
];

export const roomById = new Map<RoomId, Room>(rooms.map((room) => [room.id, room]));

export function isRoomId(value: string): value is RoomId {
  return roomById.has(value as RoomId);
}

export function displayIndex(room: ActiveRoomId): string {
  if (room === 'finale') return '05';
  return roomById.get(room)?.number ?? '01';
}
