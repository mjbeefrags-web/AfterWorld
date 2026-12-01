# AFTERWORLD — Functional Requirements

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Implementation status | Not started |
| Normative language | "Must" = P0, "Should" = P1, "May" = P2 |

---

## 1. Conventions

### 1.1 Priority

| Priority | Meaning | Release rule |
|---|---|---|
| P0 | Required for a usable, shippable v1 | Cannot launch without it |
| P1 | Important for the intended experience | Can ship with a documented limitation only with approval |
| P2 | Valuable enhancement | May be deferred without weakening the core promise |

### 1.2 Requirement format

Each requirement has:

- **ID** — stable identifier.
- **Statement** — observable behavior.
- **Priority** — P0/P1/P2.
- **Acceptance** — how the behavior is verified.
- **Depends** — related requirements or inputs.

### 1.3 Status

All requirements are **proposed**. None are implemented or verified. Acceptance criteria in this document are behavioral contracts for later phases; they are not test results.

---

## 2. Actors and context

| Actor | Description | Primary needs |
|---|---|---|
| Visitor | First-time or returning guest | Understand the work, enjoy the journey, control sound and motion |
| Keyboard visitor | Uses Tab, Enter, Space, Escape, arrow keys where expected | Reach every control, see focus, skip the spectacle |
| Screen reader visitor | Uses a screen reader and semantic navigation | Read project content, navigate rooms, control audio |
| Reduced-motion visitor | Has `prefers-reduced-motion: reduce` or selects the in-app option | Avoid camera flights and continuous motion |
| Low-bandwidth / low-power visitor | Slow network or weak GPU | Reach content quickly, use lite/static mode |
| Content maintainer | Developer or owner updating projects | Add or edit a room without rewriting core systems |
| Reviewer | Creative director, accessibility reviewer, performance reviewer | Inspect evidence, reproduce states, verify budgets |

### System context

- Static frontend, no backend, no authentication, no database.
- Content is bundled from a typed local registry.
- Assets are served from the same origin or an approved CDN.
- Project links are external and open in a new tab.
- Audio files are served from the same origin.
- No user-generated content.
- No analytics by default.

---

## 3. Experience states

The experience must behave as an explicit state machine. The exact implementation is a Phase 02 decision; the states and transitions are requirements.

```text
boot
  -> gate                  (essential entrance assets ready)
  -> entering              (user chooses sound / silent / skip)
  -> exploring(roomId)     (scroll-driven room)
  -> transitioning(from,to)
  -> exploring(roomId)
  -> finale
  -> complete

Any state
  -> fallback              (WebGL unavailable, context lost, fatal asset error)
  -> gate                  (reload / retry)

Exploring
  -> index                 (room index overlay)
  -> credits               (credits overlay)
  -> lite                  (user-selected reduced experience)
```

### 3.1 State requirements

| State | Required behavior |
|---|---|
| `boot` | Render semantic shell and poster immediately; load essential entrance assets; show real progress, not a fake timer |
| `gate` | Show the entrance and the sound choice; do not play audible audio |
| `entering` | Resume/create `AudioContext` inside the user gesture if sound chosen; start the entrance timeline |
| `exploring` | Map scroll progress to the room timeline; expose room content in the DOM; preload the next room near the end |
| `transitioning` | Crossfade visual and audio; prevent conflicting room timelines; keep navigation responsive |
| `finale` | Resolve the journey, show the project index and contact path, offer replay |
| `complete` | Remain operable; do not trap the visitor; allow returning to any room |
| `fallback` | Preserve content and links; explain what happened; offer retry and lite mode |
| `lite` | Static images and HTML content; optional audio; no WebGL dependency |

### 3.2 Audio states

```text
idle -> requesting -> playing -> muted
                  -> suspended
                  -> error
playing -> paused (tab hidden / user pause)
paused  -> playing (only after a user action if the context was suspended)
```

The UI must always reflect the true state. It must not show "Sound on" when the context is suspended or playback failed.

---

## 4. Requirements

### 4.1 FR-100 — Boot and entrance

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-101 | The page must render a semantic HTML shell with the portfolio title, a short description, and project links before JavaScript or WebGL is required. | P0 | Disable JS; the title and four project links are readable. | — |
| FR-102 | The boot sequence must show real asset progress and must not use a fake percentage or an arbitrary delay. | P0 | Progress reflects loaded/total essential bytes or asset count; no timer-based 100%. | FR-701 |
| FR-103 | The gate must present two equally valid choices: "Enter with sound" and "Enter silently." | P0 | Both are keyboard focusable and produce the entrance; no audible audio before either is activated. | FR-401 |
| FR-104 | Activating "Enter with sound" must create or resume the audio context inside the user gesture and start the entrance audio without a second click. | P0 | On iOS Safari and Chrome Android, audio starts after the tap; `play()` rejection is handled. | FR-401, FR-402 |
| FR-105 | The entrance must be skippable at any time after the first frame. | P0 | A visible "Skip entrance" control moves to Room 01 or the room index. | FR-306 |
| FR-106 | The entrance must become interactive within the Phase 02 prototype budget on the reference devices, even if later rooms are still loading. | P1 | Measured entrance interactive time meets the budget in `NON_FUNCTIONAL_REQUIREMENTS.md`. | NFR-P01 |
| FR-107 | The site must support direct entry to a room via a stable URL fragment or query parameter. | P1 | Opening `#room-02` (or approved equivalent) lands on Room 02 with the sound choice still required. | FR-307 |
| FR-108 | A returning visitor must not hear audio automatically, even if they previously enabled sound. | P0 | Reload after sound was on; no audible playback before a gesture; UI offers "Resume sound." | FR-409 |
| FR-109 | The entrance must not block on the full four-room asset set. | P0 | Room 01 renders while Rooms 02–04 continue loading. | FR-705 |

### 4.2 FR-200 — Rooms and project content

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-201 | The experience must render exactly the rooms defined in the typed room registry, in registry order. | P0 | Changing the registry changes navigation, scroll sections, audio plan, and finale markers without editing core components. | FR-801 |
| FR-202 | Each room must provide: id, number, title, subtitle, year, role, summary, challenge, approach, outcome, technologies, achievements, live URL, URL label, poster, alt text, theme, soundtrack, and SEO metadata. | P0 | Build-time validation fails if any required field is missing or invalid. | FR-804 |
| FR-203 | Each room must present a readable project dossier with, at minimum: what it is, the visitor's role, the challenge, the approach, the outcome, and the technology. | P0 | A visitor can answer those six questions from the room's DOM content without viewing the canvas. | FR-604 |
| FR-204 | Each room must include a primary "Visit [Project]" link that opens the live project in a new tab. | P0 | Link is visible, keyboard focusable, has an accessible name, and uses `rel="noopener noreferrer"`. | FR-202 |
| FR-205 | Each room must offer a way to go to the next room and the previous room without relying on scroll position. | P1 | Buttons or links are keyboard operable and update the URL/state. | FR-306 |
| FR-206 | A persistent room index must list all rooms with number, title, and current state. | P0 | Opening the index, selecting a room, and closing it works with keyboard and pointer. | FR-305 |
| FR-207 | Every image and poster must have meaningful alternative text, or be marked decorative when it conveys no information. | P0 | Automated and manual checks find no missing-alt violations for informative images. | FR-601 |
| FR-208 | Credits and asset licenses must be available from the finale or a persistent credits panel. | P0 | Music, fonts, 3D assets, and tools are credited with license names. | FR-603, FR-410 |
| FR-209 | A project index view must list all projects with title, summary, year, role, and live link, independent of the 3D experience. | P0 | Reachable from the skip link, the finale, and the no-JS fallback. | FR-101, FR-701 |
| FR-210 | Room copy must be stored as content, not hardcoded inside visual components. | P0 | A copy change requires editing only the content registry, not scene or animation code. | FR-801 |
| FR-211 | The room order and numbering must be data-driven and must not assume exactly four rooms in UI layout. | P1 | A five-room fixture renders without overlapping or clipped navigation. | FR-803 |

### 4.3 FR-300 — Scroll and navigation

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-301 | The experience must use native document scroll as the source of truth. | P0 | Keyboard PageDown/Home/End, scrollbar, trackpad, and touch all move the page; disabling Lenis leaves the page usable. | FR-302 |
| FR-302 | Each room must map its scroll progress to a deterministic visual/audio timeline with a defined start, middle, and end. | P0 | At 0%, 50%, and 100% room progress, the expected state is reproducible; reversing scroll reverses the timeline. | FR-303 |
| FR-303 | The 3D canvas should remain visually stable while the document scrolls, using sticky positioning or an equivalent non-hijacking technique. | P1 | No scroll trap; content remains selectable; browser find-in-page works. | FR-301 |
| FR-304 | A persistent progress indicator must show the current room and overall journey progress. | P1 | Indicator updates on room change; does not announce every scroll tick to assistive technology. | FR-605 |
| FR-305 | All navigation controls must be operable by keyboard with a visible focus indicator. | P0 | Tab reaches every control; Enter/Space activate; Escape closes overlays; focus returns to the trigger. | FR-601, FR-602 |
| FR-306 | Selecting a room from the index or next/previous controls must move to that room and update the URL. | P0 | Works with smooth scroll on, reduced motion, and lite mode. | FR-307 |
| FR-307 | The current room must be reflected in the URL without creating an unusable back-button history. | P1 | Reload restores the room; back/forward does not trap the visitor in a loop. | FR-107 |
| FR-308 | The experience must not hijack, lock, or artificially delay scroll. | P0 | A user can scroll to the footer at any time; no "scroll to continue" dead end. | FR-301 |
| FR-309 | Scroll-linked animations must not block the main thread for more than the INP budget during ordinary scrolling. | P0 | Measured INP meets the budget on reference devices; long tasks are investigated. | NFR-P02 |
| FR-310 | Under reduced motion, camera flights and parallax must be replaced by crossfades or cuts, and smooth scrolling must be disabled. | P0 | With the preference enabled, no continuous camera travel occurs; content still advances. | FR-606 |
| FR-311 | The finale must be reachable by scrolling from Room 04 and by a direct "Skip to finale" control. | P1 | Both paths work; the direct path is keyboard operable. | FR-501 |

### 4.4 FR-400 — Audio

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-401 | No audible audio may play before an explicit user gesture. | P0 | On first load, the page is silent; the audio context is created/resumed only from the gate or sound control. | FR-103 |
| FR-402 | Each room must have its own soundtrack, loaded lazily and associated with the room registry. | P0 | Room 01 uses its track; entering Room 02 crossfades to Room 02's track; missing track is a build error. | FR-202 |
| FR-403 | Room changes must crossfade audio over a configurable duration, with no abrupt cut or overlap of both tracks at full volume. | P1 | A 1.5–3.0 s crossfade is audible and measurable; rapid back-and-forth does not stack gain nodes. | FR-402 |
| FR-404 | A persistent sound control must be visible in every experience state. | P0 | Control is present at the gate, in rooms, in the index, and in the finale; it is not hidden behind hover. | FR-603 |
| FR-405 | The sound control must provide mute/unmute and volume adjustment, with the current state programmatically exposed. | P0 | `aria-pressed` or `role="switch"` reflects mute; volume uses a labeled range input; keyboard operable. | FR-601 |
| FR-406 | Audio must pause or duck when the tab is hidden and must not resume unexpectedly when it returns. | P1 | Switching tabs pauses/ducks; returning shows the correct state and requires a user action if suspended. | FR-407 |
| FR-407 | Audio failures must not block the experience; the site must continue silently and explain the state. | P0 | Simulate `play()` rejection or missing file; content remains usable; a non-modal notice appears. | FR-706 |
| FR-408 | The mute preference may persist; the playing state must not. | P1 | Reload preserves mute/unmute preference but does not autoplay. | FR-108 |
| FR-409 | The site must never attempt to resume a suspended audio context without a user gesture. | P0 | Autoplay-policy simulation shows no unhandled rejection and no forced resume. | FR-401 |
| FR-410 | The current track title, artist, and license must be available in the UI or credits. | P1 | Screen reader and sighted users can identify what is playing. | FR-208 |
| FR-411 | "Enter silently" must remain a complete experience, with all content and navigation available and sound enableable later. | P0 | Silent path reaches all rooms, CTA links, and finale; sound control can enable audio. | FR-103 |
| FR-412 | Audio must not be the sole carrier of any required information. | P0 | All project facts and navigation cues have visual/text equivalents. | FR-601 |

### 4.5 FR-500 — Project CTA and finale

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-501 | After Room 04, the experience must resolve into a finale that visually and sonically closes the journey. | P0 | Finale has a distinct state, combines the room motifs or a closing theme, and is reachable by scroll. | FR-311 |
| FR-502 | The finale must present a project index with all four live links. | P0 | All links are keyboard focusable and open the correct destinations. | FR-204 |
| FR-503 | The finale must offer "Return to the Gate" or an equivalent replay. | P1 | Replay resets the journey state without a full page reload, or performs a clean reload if that is more reliable. | FR-501 |
| FR-504 | The finale must provide a contact path (email or approved contact URL) and credits. | P0 | Contact link works; credits list assets and licenses. | FR-208 |
| FR-505 | The finale must be skippable. | P1 | "Skip to project index" is available before and during the finale. | FR-502 |
| FR-506 | External project and contact links must open safely and must not pass window.opener. | P0 | `target="_blank"` links include `rel="noopener noreferrer"`; URLs are validated. | FR-204 |

### 4.6 FR-600 — Accessibility and preferences

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-601 | The experience must target WCAG 2.2 Level AA. | P0 | Automated axe scan has zero critical/serious issues; manual checklist in `ACCEPTANCE_CRITERIA.md` passes. | — |
| FR-602 | Keyboard focus must be visible on every interactive element, with at least 3:1 contrast against adjacent colors. | P0 | Tab through all controls; focus ring is visible on dark and light room backgrounds. | FR-601 |
| FR-603 | A skip link must allow keyboard and screen reader users to bypass the entrance and canvas. | P0 | First Tab reveals "Skip to project index" or equivalent; activation moves focus to the target. | FR-101 |
| FR-604 | All project content must exist in semantic HTML outside the canvas, with a logical heading order. | P0 | Screen reader can navigate headings and read the full dossier without entering the canvas. | FR-203 |
| FR-605 | Room changes triggered by the user must be announced politely; scroll-driven changes must not spam a live region. | P1 | Live region announces only user-initiated navigation; no announcement per scroll tick. | FR-305 |
| FR-606 | The experience must honor `prefers-reduced-motion` and provide an in-app "Reduce motion" toggle. | P0 | Preference disables smoothing, camera flights, parallax, and continuous ambient motion; toggle persists. | FR-310 |
| FR-607 | The canvas must not be the only accessible representation of the experience. | P0 | Canvas is `aria-hidden` or has a concise label; all facts are in the DOM. | FR-604 |
| FR-608 | The layout must support 200% zoom and 320 CSS px reflow without loss of content or horizontal scrolling, except where a two-dimensional layout is essential. | P0 | Browser zoom and narrow viewport tests pass. | FR-601 |
| FR-609 | Text and essential UI must meet 4.5:1 (normal) and 3:1 (large/UI) contrast over every room background. | P0 | Contrast checks pass at all room states; scrims are used where needed. | FR-601 |
| FR-610 | No content may flash more than three times per second. | P0 | Glitch/strobe effects are capped and reviewed; a static alternative exists. | FR-601 |
| FR-611 | The experience must not require device motion, orientation, or gesture-only input. | P0 | All functions work with keyboard/pointer; no motion-actuation requirement. | FR-601 |
| FR-612 | A "lite" or "text journey" mode must expose the same project content with minimal motion and no WebGL requirement. | P1 | Mode is reachable from the gate, the skip link, and the fallback; links and copy are complete. | FR-701 |
| FR-613 | Focus must be managed when overlays open/close and when the user jumps rooms. | P1 | Focus moves into the overlay, is trapped only while modal, and returns to the trigger on close. | FR-305 |
| FR-614 | The sound control must be operable without hearing, and its state must be visible as text/icon, not color alone. | P0 | Muted/unmuted states have labels and icons; no audio-only confirmation. | FR-405 |

### 4.7 FR-700 — Fallbacks and error handling

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-701 | If WebGL2 is unavailable, the site must serve the lite/text journey with all project content and links. | P0 | Disable WebGL in the browser; content and CTAs remain available; no blank canvas. | FR-612 |
| FR-702 | If the WebGL context is lost, the site must show a clear, non-blocking recovery state and offer a reload or lite mode. | P1 | Simulate context loss; message appears; reload/retry works; scroll position is preserved where feasible. | FR-701 |
| FR-703 | If a room asset fails to load, the site must retry, then fall back to the room poster and keep navigation available. | P1 | Block a GLB/texture request; poster and copy render; next room still works. | FR-705 |
| FR-704 | If audio fails, the experience must continue silently with an explanatory notice and a retry control. | P0 | Simulate missing/blocked audio; no crash; retry works after gesture. | FR-407 |
| FR-705 | On slow networks or low-memory devices, the site must offer or automatically select a lower quality tier. | P1 | Throttled network and low-end device tests show a usable entrance and content; user can override. | NFR-P05 |
| FR-706 | A fatal render error must be caught by an error boundary that preserves the content shell. | P0 | Force a component error; fallback UI appears; project links remain. | FR-101 |
| FR-707 | No error state may trap the visitor or require a hard refresh without an alternative. | P0 | Every error screen offers "Continue to project index" and "Reload." | FR-701 |

### 4.8 FR-800 — Content and extensibility

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-801 | Room content must be defined in a single typed registry that is the source of truth for navigation, scroll, audio, preload, finale, and SEO. | P0 | No room count or room title is hardcoded in those systems. | — |
| FR-802 | Each room must reference a scene module through a typed scene registry, not through a string switch in core code. | P0 | Adding a scene requires one registry entry plus the module. | FR-801 |
| FR-803 | Adding a fifth room must require only: a registry entry, a scene module, and assets. | P0 | A fixture fifth room appears in nav, scroll, audio plan, preload, finale, and SEO with no core edits. | FR-801, FR-802 |
| FR-804 | The registry must be validated at build time, failing the build on missing fields, duplicate IDs, invalid URLs, missing assets, or unsupported soundtrack formats. | P0 | Introduce each error in a test; build fails with a clear message. | FR-202 |
| FR-805 | Assets must follow a deterministic naming convention scoped by room, so a fifth room cannot collide with existing assets. | P1 | Lint/validation rejects duplicate asset paths. | FR-803 |
| FR-806 | Content must not import visual, animation, or state modules. | P0 | Dependency check shows content is a leaf module. | FR-801 |
| FR-807 | The site must expose a project index generated from the same registry, not a manually duplicated list. | P0 | Adding a room updates the index automatically. | FR-209 |

### 4.9 FR-900 — SEO, sharing, and metadata

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-901 | The document must have a unique title, description, canonical URL, and Open Graph/Twitter metadata. | P0 | Metadata is present in the initial HTML and validated by a link-preview tool. | FR-101 |
| FR-902 | A 1200×630 social preview image must exist and represent the experience without requiring WebGL. | P1 | Image loads in a preview debugger; text is legible at small size. | FR-901 |
| FR-903 | Structured data should describe the person/portfolio and the four projects. | P1 | JSON-LD validates; no fabricated claims. | FR-202 |
| FR-904 | `robots.txt` and `sitemap.xml` must be generated for the static site. | P1 | Crawl tools find the canonical page and project anchors; no blocked critical assets. | FR-901 |
| FR-905 | The four project titles, summaries, and links must be present in crawlable HTML. | P0 | Fetch with JS disabled; content is present. | FR-101, FR-209 |
| FR-906 | The canonical URL must not include transient room state that creates duplicate content. | P1 | Room fragments/query params canonicalize to the main page or a deliberate room URL. | FR-307 |

### 4.10 FR-1000 — Content operations

| ID | Requirement | Priority | Acceptance | Depends |
|---|---|---|---|---|
| FR-1001 | A content packet template must define every required field, including alt text, credits, license, and URL. | P0 | The four rooms can be filled without developer interpretation. | FR-202 |
| FR-1002 | The build must fail if a project URL is not HTTPS or a placeholder (`#`, `TODO`, empty) remains. | P0 | Placeholder and HTTP URLs fail validation. | FR-804 |
| FR-1003 | The build must fail if a soundtrack lacks a license field or a credited source. | P0 | Missing license blocks production build. | FR-208, FR-410 |
| FR-1004 | The project index and metadata must update automatically when content changes. | P1 | Add a fixture room; index, sitemap, and JSON-LD include it. | FR-807 |

---

## 5. Room data contract

This is a design contract, not an implementation. Names may change in Phase 02, but the required information must remain.

```ts
type RoomId = string; // stable slug, e.g. "monolith"

interface ImageAsset {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  decorative?: boolean;
}

interface Soundtrack {
  src: string;
  title: string;
  artist: string;
  license: string;
  licenseUrl?: string;
  loop: boolean;
  gainDb?: number;
}

interface RoomTheme {
  palette: {
    background: string;
    foreground: string;
    accent: string;
    secondary: string;
  };
  transition: string; // scene-specific transition id
  motionIntensity: "full" | "reduced" | "none";
}

interface RoomDefinition {
  id: RoomId;
  number: number; // display order, not necessarily 1..4
  title: string;
  subtitle: string;
  year: string;
  role: string;
  client?: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  technologies: readonly string[];
  achievements: readonly string[];
  url: string; // must be https
  urlLabel: string;
  poster: ImageAsset;
  theme: RoomTheme;
  soundtrack: Soundtrack;
  sceneId: string; // key in the scene registry
  seo: {
    title: string;
    description: string;
  };
  credits?: readonly string[];
}
```

### 5.1 Validation rules

- `id` is unique, lowercase, hyphenated, and stable.
- `number` is unique and positive; order is derived from the registry array, not assumed to be contiguous.
- `url` is absolute HTTPS; no `javascript:`, `data:`, or placeholder values.
- `poster` exists, has dimensions, and has alt text unless `decorative`.
- `soundtrack.src` exists and has a supported format; `license` is non-empty.
- `sceneId` exists in the scene registry.
- `theme.palette` values meet contrast requirements against text/scrim usage.
- `seo.title` and `seo.description` are non-empty and within recommended lengths.

### 5.2 Extensibility test

A test fixture adds a fifth room with:

- a new id, number, title, and URL;
- a valid poster and soundtrack;
- a registered scene module;
- no changes to navigation, scroll, audio, preload, finale, or SEO code.

Expected result: the fifth room appears everywhere and the build passes. If any core file must change, FR-801/FR-802/FR-803 are not met.

---

## 6. Primary user flows

### 6.1 First visit, sound

1. HTML shell and poster render.
2. Gate appears; no audio.
3. Visitor activates "Enter with sound."
4. Audio context resumes; entrance drone and gate animation begin.
5. Visitor scrolls into Room 01; Room 01 track crossfades in.
6. Room dossier and CTA are available in the DOM and on screen.
7. Visitor continues through Rooms 02–04, or uses the index.
8. Finale resolves; project index and contact appear.
9. Visitor can replay or leave.

### 6.2 First visit, silent

Same as 6.1, but no audio context is created at the gate. The sound control remains visible. If the visitor enables sound later, the context is created inside that gesture and the current room track starts at a sensible point.

### 6.3 Reduced motion

1. Lenis smoothing is disabled.
2. The gate uses a crossfade instead of a camera flight.
3. Room changes use cuts or crossfades; no parallax or continuous ambient motion.
4. Scroll still advances the narrative and content.
5. Sound remains optional.

### 6.4 Deep link

1. Visitor opens a room URL directly.
2. The page loads the shell, poster, and room content.
3. The gate is bypassed or shown as a compact "Enter this room" prompt.
4. No audio plays before a gesture.
5. The room index and next/previous controls work.

### 6.5 Return visit

1. Mute preference is restored if stored.
2. Audio does not autoplay.
3. The visitor can resume from the gate or jump to a room.
4. Previously loaded assets may be cached, but the experience must not assume it.

### 6.6 Failure

1. WebGL fails or context is lost.
2. A non-blocking message explains the fallback.
3. The lite/text journey preserves all project content, links, and sound control.
4. The visitor can retry or continue.

---

## 7. Traceability to vision goals

| Vision goal | Requirements |
|---|---|
| G1 Unforgettable entrance | FR-102, FR-103, FR-104, FR-105, FR-106, FR-109 |
| G2 Four independent rooms | FR-201, FR-202, FR-203, FR-210, FR-211, FR-801, FR-802 |
| G3 Scroll as travel | FR-301, FR-302, FR-303, FR-304, FR-308, FR-309 |
| G4 Clear project presentation | FR-203, FR-204, FR-209, FR-502 |
| G5 Accessible | FR-601–FR-614, FR-701, FR-707 |
| G6 Fast and stable | FR-106, FR-109, FR-309, FR-702, FR-703, FR-705 |
| G7 Extensible | FR-201, FR-801–FR-807, FR-1004 |

---

## 8. Out of scope for these requirements

- Backend APIs, authentication, accounts, comments, likes.
- CMS editing workflows.
- Payments or e-commerce.
- Multiplayer or shared presence.
- AI-generated content or personalization.
- Localization and right-to-left layout. The content model should not prevent them, but v1 is English/LTR.
- Native apps.
- Public deployment and domain management.

---

## 9. Open decisions

| ID | Decision | Needed by | Owner |
|---|---|---|---|
| OD-01 | Final project names, URLs, copy, screenshots, credits | Phase 02 content freeze | User |
| OD-02 | Final soundtracks and licenses | Phase 02 audio prototype | User |
| OD-03 | Final wordmark and brand assets | Phase 02 entrance prototype | User |
| OD-04 | Whether 3D art is created, commissioned, or replaced with 2.5D | Phase 02 planning | User + implementation |
| OD-05 | Reference device/browser matrix | Phase 02 performance plan | User |
| OD-06 | Analytics/privacy choice | Phase 08 | User |
| OD-07 | Hosting provider | Phase 08 | User |
| OD-08 | Whether a fifth room is planned soon | Phase 03 architecture | User |

Until these are resolved, the requirements use placeholders and must not be treated as content-complete.
