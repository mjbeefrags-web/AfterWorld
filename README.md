# AFTERWORLD

An original, scroll-driven cinematic website: a lightweight entrance, four distinct rooms (**CREW**, **Tidal**, **Circuit**, **Bloom**), and a finale. Built as a static frontend; no backend, CMS, telemetry, account, or secret is required.

> **Content status:** current narratives and procedural visuals are original prototypes. No real client work, production CREW URL, contact/social destination, licensed soundtrack, or protected ASTROWORLD/CREWWW asset is implied. Contact links are omitted until real destinations are supplied.

## Run

**Requirements:** Node.js 20.19+ or 22.12+ (current stable LTS recommended), npm, a WebGL-capable browser for full 3D. No Docker. No `.env` required.

```bash
npm start
```

One command performs a lockfile-respecting `npm ci`, then starts Vite. Open **http://localhost:5180/**. AFTERWORLD uses **5180**, not CREWWW ports; it does not modify or start CREWWW. Stop with `Ctrl+C`. Local CREWWW links, when present, are optional and only followed by explicit user click.

### Separate commands

```bash
npm ci
npm run dev          # http://localhost:5180
npm run build        # typecheck + production dist/
npm run preview      # http://localhost:4180
```

## Quality

```bash
npm run typecheck
npm run build
npm test             # Playwright journey tests
npm run test:e2e
```

Playwright uses bundled Chromium. If browsers are not installed:

```bash
npx playwright install chromium
```

Production checks used **Node 20.19+**, `npm ci`, `npm run typecheck`, `npm run build`, and `npm test`. No additional environment variables are needed. No secrets belong in `VITE_*`, source, commits, or CI logs.

## Experience

- Enter silently or with synthesized ambience (explicit opt-in; no audible autoplay).
- Scroll, keyboard, Room Index, direct hashes, next-room navigation, finale, replay.
- **CREW:** `#room-monolith`
- **Tidal:** `#room-tidal`
- **Circuit:** `#room-circuit`
- **Bloom:** `#room-bloom`
- **Finale:** `#finale`
- First-class reduced motion; static atmosphere without WebGL; progressive `Suspense` + error boundaries + lazy 3D/worlds.
- SEO metadata, `robots.txt`, no fabricated contact/project links; `websiteUrl` only when real.

## Structure

```text
src/
  App.tsx                 shell, scroll, hashes, focus, replay
  components/             gate, navigation, panels, sound, finale
  scene/
    ExperienceCanvas.tsx  Three.js/R3F canvas, camera, quality, fallback
    worlds.tsx            lazy per-room world registry + next-room preload
    world-parts/          one lazy module per world + procedural art
    SceneBoundary.tsx     outer error boundary
    CanvasFallback.tsx    non-blank DOM atmosphere
  content/rooms.ts        typed room registry; no fake project claims
  audio/                  synthesized opt-in ambience
  store.ts                Zustand state
public/                   static assets + robots
tests/                    Playwright regression journey
```

## Static deployment

`npm run build` emits **`dist/`**. No SPA backend is required; current deep links are **`#room-*` / `#finale` hash routes**. Preserve hashed assets. Cloudflare Pages project `afterworld` is used; `public/_headers` provides security/caching where supported. **Cloudflare Pages** deployment is separate; do not use this repository to modify CREWWW. Production tested at `https://afterworld-et7.pages.dev`.

## Agent/local files

Only real project source, docs, lockfile, and `.env.example` are published. `AGENTS.md`, `CLAUDE.md`, `.opencode`, `.agents`, `.claude`, `.wrangler`, `.vercel`, local `.env`, logs, `node_modules`, `dist`, test artifacts, and secrets are **not** Git content.

No license is asserted; project owners should add one intentionally before public distribution.
