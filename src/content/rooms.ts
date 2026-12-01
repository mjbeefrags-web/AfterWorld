export type RoomId = 'monolith' | 'tidal' | 'circuit' | 'bloom';
export type ActiveRoomId = RoomId | 'finale';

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
}

/**
 * Prototype narratives only. These are placeholders for real project content
 * and intentionally say so in the UI. Do not treat them as real case studies.
 */
export const rooms: Room[] = [
  {
    id: 'monolith',
    number: '01',
    title: 'CREW',
    subtitle: 'A monument for the crew',
    year: '2026',
    role: 'Concept · design · development',
    summary:
      'A single monument on an empty plain for CREW. The first world establishes the rules of the journey: distance is time, scroll is the only way forward, and silence makes the scale legible. Original concept inspired by large-scale monumental sculpture; no protected assets. Real CREW project content is pending.',
    challenge:
      'Make an interface feel like a place without hiding the work behind spectacle. The entrance had to be memorable in ten seconds and still be skippable.',
    approach:
      'A low camera, a monumental silhouette, original procedural art, a warm rim light, and slow breathing do the work. Copy stays in a quiet layer while the world supplies the scale.',
    outcome:
      'A first room that sets the visual and sonic grammar for the other three, with a clear dossier and a path to the work.',
    technologies: ['React', 'Three.js', 'Web Audio'],
    accents: ['#d07a45', '#8aa4b8'],
    soundBase: 55,
    // Local CREWWW storefront for development only; never ship a localhost link publicly.
    // A real production CREW HTTPS URL must be supplied explicitly before public content launch.
    websiteUrl: import.meta.env.DEV ? 'http://127.0.0.1:8080/' : undefined,
  },
  {
    id: 'tidal',
    number: '02',
    title: 'TIDAL',
    subtitle: 'A submerged archive',
    year: '2026',
    role: 'Concept · design · development',
    summary:
      'A hall beneath the waterline. Caustic light moves across suspended architecture while the camera descends through the second world.',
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
    title: 'CIRCUIT',
    subtitle: 'A transmission in the rain',
    year: '2026',
    role: 'Concept · design · development',
    summary:
      'A neon tower in wet concrete. Signal, weather, and electricity turn the third world into the fastest and most kinetic chapter.',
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
