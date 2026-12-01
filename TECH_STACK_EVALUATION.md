# AFTERWORLD — Tech Stack Evaluation

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Scope | Frontend architecture, rendering, animation, audio, content, tooling |
| Implementation status | Not started |
| Version source | npm registry queries on 2026-12-01; re-verify at install time |

---

## 1. Purpose and decision rule

This document records the technology decisions for v1, the alternatives that were rejected, and the conditions under which a decision should be revisited.

The rule is:

> **Use the smallest stack that can deliver the experience, degrade safely, and be maintained by one developer.**

A dependency is justified only if it has a named role, a compatible license, a removal path, and a measurable benefit over the platform. "It is popular" is not a justification.

The research in `RESEARCH_REPORT.md` is the evidence base. The product contract is in `FUNCTIONAL_REQUIREMENTS.md` and `NON_FUNCTIONAL_REQUIREMENTS.md`.

---

## 2. Recommendation summary

| Layer | Choice | Status |
|---|---|---|
| Language | TypeScript 7.0.2, strict mode | Recommended |
| UI runtime | React 19.3.1 + React DOM | Recommended |
| Build/dev | Vite 8.4.0 + `@vitejs/plugin-react` 6.3.0 | Recommended |
| 3D renderer | Three.js 0.187.0 via `WebGLRenderer` | Recommended |
| React 3D integration | `@react-three/fiber` 9.8.2 | Recommended |
| 3D helpers | `@react-three/drei` 10.7.9, selective imports only | Recommended |
| Animation/timeline | GSAP 3.15.1 + ScrollTrigger + `@gsap/react` 2.1.2 | Recommended |
| Scroll | Native scroll + Lenis 1.3.29 (wheel smoothing only) | Recommended |
| Audio | Native Web Audio API + streaming `HTMLAudioElement` | Recommended |
| State | Zustand 5.1.0 | Recommended |
| Content | Typed TypeScript registry + Zod 4.6.7 build-time validation | Recommended |
| Styling | CSS custom properties + CSS Modules | Recommended |
| Routing | History API + URL fragment; no router in v1 | Recommended |
| Backend | None | Recommended |
| Hosting | Static CDN (provider decided in Phase 08) | Assumed |
| Asset pipeline | Blender → GLB → `gltf-transform` → CDN | Recommended |
| Testing | Vitest 5.1.2, Playwright 1.65.1, `@axe-core/playwright` 4.14.1, Lighthouse CI 0.16.1 | Recommended |
| Error reporting | Error boundaries + local diagnostics; no SaaS in v1 | Recommended |
| Analytics | None by default | Recommended |

### Deliberate deviations from common defaults

Two defaults from the immersive-experience playbook are intentionally not followed:

1. **No FastAPI/PostgreSQL backend.** The user constraint is explicit: no backend unless research proves a requirement. Research found none. A four-project portfolio with static content does not need an API, database, authentication, or CMS. Adding one would create operational and security surface without a proven user need.
2. **No Tailwind in v1.** The DOM UI is small, highly bespoke, and must share tokens with shaders and GSAP. CSS custom properties plus CSS Modules cover it with zero runtime and one less build dependency. Tailwind remains a valid option if the UI surface grows.

Both deviations should be re-evaluated only if a real requirement appears (see section 11).

---

## 3. Evaluation criteria

| Criterion | Weight | What it means |
|---|---:|---|
| Experience fit | 25% | Can it deliver scroll-driven 3D, per-room identity, and audio transitions? |
| Performance | 20% | Bundle cost, render control, mobile viability, asset pipeline |
| Accessibility | 15% | DOM content, reduced motion, keyboard, screen reader compatibility |
| Maintainability | 15% | Typed boundaries, testability, one-developer operability |
| Ecosystem and stability | 10% | Documentation, release cadence, compatibility with React 19 |
| Licensing | 10% | Free/compatible use, no surprise restrictions |
| Exit cost | 5% | How hard is it to replace or remove? |

Scores in section 7 are qualitative judgments against these criteria, not benchmark results.

---

## 4. Architecture and dependency rules

### 4.1 Proposed repository shape

This is a design proposal for Phase 02/03. No files exist yet.

```text
src/
├─ app/            # shell, providers, boot, error boundaries, route/state sync
├─ content/        # typed site + room registry, schemas, validation (leaf)
├─ state/          # Zustand stores, selectors, persistence
├─ audio/          # audio engine, graph, track lifecycle, state machine
├─ motion/         # GSAP timelines, ScrollTrigger bindings, matchMedia
├─ scenes/         # room scene modules, shared primitives, shaders, quality tiers
├─ ui/             # DOM overlays: gate, dossier, index, controls, finale
├─ styles/         # tokens, reset, global CSS, CSS Modules
└─ assets/         # source manifest; optimized files live in public/assets
```

### 4.2 Dependency direction

```text
content  ←  state  ←  audio
   ↑          ↑     ←  motion
   ↑          ↑     ←  scenes
   ↑          ↑     ←  ui
   └──────────┴──── app
```

Rules:

- `content` imports no visual, animation, audio, or state module. It is a leaf.
- `state` may import content types; it does not import scenes or UI components.
- `audio` may import content types and the audio state machine; it does not import scenes.
- `motion` drives scenes through a typed scene handle (`setProgress`, `setQuality`, `dispose`), not through ad-hoc DOM queries.
- `scenes` may import shared 3D primitives and content types; they do not import UI or global state directly.
- `ui` reads content and state through props/selectors; it does not own timelines.
- `app` composes everything and is the only place allowed to wire cross-layer concerns.

### 4.3 Scene contract (proposed)

Each room scene module must expose a stable contract so the registry, motion, and quality systems do not depend on internals:

```ts
interface SceneHandle {
  setProgress(p: number): void;        // 0..1, deterministic
  setQuality(q: QualityTier): void;    // high | medium | low | static
  setReducedMotion(enabled: boolean): void;
  preload?(): Promise<void>;
  dispose(): void;                     // release non-shared GPU resources
}

interface SceneModule {
  id: string;
  load: () => Promise<{ default: React.ComponentType<SceneProps> }>;
  createHandle: (ref: SceneHandleRef) => SceneHandle;
}
```

The exact API is a Phase 03 decision. The requirement is that a scene can be swapped or removed without editing the audio engine, navigation, or finale.

---

## 5. Architecture decision records

### ADR-001 — WebGL2 is the rendering baseline; WebGPU is deferred

**Status:** Accepted for v1.

**Context:** WebGL2 has 97.29% global support. WebGPU has 88.63% (including partial), with Firefox disabled by default and Safari partial. Three.js offers a WebGPU renderer with a WebGL2 fallback, but WebGPU/TSL integration adds complexity and an unproven mobile path.

**Decision:** Ship WebGL2 via `WebGLRenderer` and R3F. Do not require WebGPU. Revisit after launch if support exceeds ~95% and profiling shows a material win.

**Consequences:**

- Broad compatibility.
- No compute-shader-dependent art.
- WebGPU can be an optional enhancement later without changing the content model.

**Revisit trigger:** WebGPU becomes Baseline across the target matrix, or a signature effect is impossible in WebGL2 and worth a separate tier.

---

### ADR-002 — React 19 + Vite 8 + TypeScript strict

**Status:** Accepted for v1.

**Context:** The experience is a single-page, highly interactive application with a large 3D layer. SSR provides little value because the content is small and the experience is client-rendered; static HTML can carry the SEO/content layer. Vite provides fast dev feedback and a static build. TypeScript strict mode protects the room contract and content schema.

**Alternatives:**

| Option | Verdict | Reason |
|---|---|---|
| Next.js | Rejected for v1 | SSR/RSC/server runtime adds complexity without a proven need; static export is possible but the framework surface is larger |
| Remix | Rejected | Same server-oriented mismatch |
| Astro | Rejected for v1 | Excellent for content sites; a persistent R3F canvas and app-like state fit a React SPA more naturally, and the islands model adds integration overhead for one continuous experience |
| SvelteKit | Rejected | Strong framework, but the R3F/Three ecosystem and hiring familiarity favor React |
| Plain Vite + React | **Selected** | Smallest surface that meets the need; static output; fast HMR; typed |

**Consequences:** No SSR. The initial HTML must be authored/generated statically with the content layer (title, description, project links) so SEO and no-JS behavior do not depend on the client bundle.

**Revisit trigger:** A real need for server-rendered project pages, dynamic OG images, or CMS-driven content.

---

### ADR-003 — React Three Fiber with selective Drei imports

**Status:** Accepted for v1.

**Context:** R3F provides a declarative React scene graph, Suspense-based loading, and a mature ecosystem. Vanilla Three.js offers maximum control but requires manual lifecycle and scene composition. Drei provides useful helpers (`Detailed`, `PerformanceMonitor`, `AdaptiveDpr`, `Preload`, `useGLTF`) but is large if imported wholesale.

**Decision:** Use R3F as the renderer integration. Import only the specific Drei helpers needed. Keep camera, controls, and postprocessing ownership explicit.

**Consequences:**

- React state must not drive per-frame updates; use refs and `useFrame` mutation.
- Scene modules must dispose manually created resources.
- Drei's tree-shaking must be verified in the bundle report.

**Revisit trigger:** R3F becomes a performance bottleneck, or a scene requires renderer features easier to express in vanilla Three.js. A single scene can drop to vanilla within the same canvas if necessary.

---

### ADR-004 — GSAP + ScrollTrigger is the sole animation/timeline owner

**Status:** Accepted for v1.

**Context:** GSAP is now free for all users, including plugins. ScrollTrigger provides scrub, pin, callbacks, and native-scroll-based synchronization. The alternative, Motion for React, is excellent for UI micro-interactions but introduces a second scheduling model if used alongside GSAP for the same scroll narrative. Theatre.js is stale (`@theatre/core` 0.7.2, last published 2024-05-19) and adds a proprietary editor workflow.

**Decision:** Use GSAP + ScrollTrigger for scroll choreography and sequenced UI reveals. Use `@gsap/react` (`useGSAP`) for lifecycle and cleanup. CSS transitions handle simple hover/focus states. Do not add Motion or Theatre.js in v1.

**Consequences:**

- One timeline model, one cleanup strategy.
- ScrollTrigger pinning must be used sparingly; prefer sticky layouts.
- Reduced motion needs explicit `gsap.matchMedia()` variants.

**Revisit trigger:** A UI-only need where CSS is insufficient and GSAP is awkward; then consider Motion for that island only, with a written boundary.

---

### ADR-005 — Native scroll with Lenis wheel smoothing only

**Status:** Accepted for v1.

**Context:** Lenis is MIT, small, native-scroll-based, preserves sticky/anchor behavior, integrates with ScrollTrigger, and respects `prefers-reduced-motion` by default. Its README documents Safari 60 fps caps, low-power behavior, iframe limitations, and iOS `syncTouch` caveats.

**Decision:** Use native document scroll as the source of truth. Enable Lenis smoothing for wheel/pointer devices only. Do not use `syncTouch` in v1. Disable smoothing under reduced motion and in lite mode. Do not use scroll snapping or scroll hijacking.

**Consequences:**

- Touch scrolling stays native and predictable.
- Safari needs early testing.
- A sticky canvas plus document flow is preferred over pinning entire rooms.

**Revisit trigger:** Lenis causes layout instability on a target browser, or native scroll performance is sufficient without it.

---

### ADR-006 — Native Web Audio API with streaming media elements

**Status:** Accepted for v1.

**Context:** Four full-length soundtracks should stream, not be decoded into memory. The Web Audio API provides gain, crossfade, filtering, and optional analysis. Browsers require a user gesture to start/resume an `AudioContext`. Howler.js simplifies playback but adds an abstraction that complicates custom crossfades and graph control. Tone.js is a synthesis framework; the soundtracks are authored files, not generated music.

**Decision:** Use one `HTMLAudioElement` per track, routed through `MediaElementAudioSourceNode` into a `GainNode` graph. Create/resume the context inside the gate gesture. Implement a small framework-agnostic audio engine with an explicit state machine. Self-host audio to avoid CORS restrictions on media-element sources.

**Consequences:**

- Full control over crossfades, ducking, and future analysis.
- More code than Howler; must be unit-tested with a mocked context.
- iOS Safari requires real-device testing; media element + Web Audio has known quirks.
- A plain `<audio>` fallback may be used if Web Audio is unavailable, with volume control only.

**Revisit trigger:** The custom engine becomes a reliability burden, or spatial audio requires a library.

---

### ADR-007 — Zustand for experience state

**Status:** Accepted for v1.

**Context:** State includes current room, journey phase, sound state, reduced-motion preference, quality tier, and overlay state. React Context alone causes broad re-renders; Redux is heavier than needed; there is no server state, so TanStack Query is unnecessary.

**Decision:** Use Zustand with small, typed stores and selectors. Persist only preferences (mute, reduced motion, quality) via `localStorage`; never persist playback state.

**Consequences:**

- Minimal boilerplate and selective subscriptions.
- Store boundaries must be documented to avoid a global grab-bag.
- Audio engine state remains the source of truth for playback; the store mirrors UI-visible state.

**Revisit trigger:** State complexity outgrows a few stores, or time-travel debugging becomes necessary.

---

### ADR-008 — Typed content registry with build-time validation

**Status:** Accepted for v1.

**Context:** Four rooms must be editable without touching scene or animation code, and a fifth room must be addable without a rewrite. A CMS would add backend and operational scope without evidence of need. A JSON file fetched at runtime would add a request and a failure mode; a typed TypeScript module is validated at build time.

**Decision:** Define the room registry as typed TypeScript data, validated by Zod at build/test time. The registry is the single source for navigation, scroll sections, audio plan, preload, finale, index, and SEO metadata. Scene modules are referenced by `sceneId` through a typed scene registry.

**Consequences:**

- Content changes require a build, which is acceptable for a portfolio.
- Validation failures are explicit and early.
- Content remains a leaf module with no visual imports.
- A future CMS can generate the same registry without changing consumers.

**Revisit trigger:** Non-technical editing becomes a requirement, or content volume grows beyond a single repository.

---

### ADR-009 — CSS custom properties + CSS Modules

**Status:** Accepted for v1.

**Context:** The DOM UI is a small set of overlays and controls. Tokens (palette, spacing, easing, z-index) must be shared with GSAP and shader uniforms. Runtime CSS-in-JS adds cost and complexity; Tailwind adds a build dependency and utility noise for a bespoke UI; global CSS alone risks collisions.

**Decision:** Use CSS custom properties for design tokens and CSS Modules for component-scoped styles. No runtime CSS-in-JS. No Tailwind in v1.

**Consequences:**

- Zero runtime styling cost.
- Tokens can be read by JS and passed to shaders.
- Room themes swap variable sets without rebuilding components.
- More handwritten CSS than a utility framework; acceptable for the small surface.

**Revisit trigger:** The UI grows to many screens or a design system is needed; then evaluate Tailwind or a token pipeline.

---

### ADR-010 — No router in v1; History API + fragment

**Status:** Accepted for v1.

**Context:** The experience is one continuous document with room states. Deep links and back/forward are required, but multiple page routes are not. A router adds a dependency and a second navigation model alongside scroll.

**Decision:** Use the History API and a stable room fragment/query (for example `#room-02`) to reflect state. Validate unknown room IDs and fall back to the index. Keep canonical metadata on the single page.

**Consequences:**

- Scroll remains the primary navigation.
- URL updates must be throttled and must not create history spam.
- If real routes (case studies, blog) are added later, introduce a router then.

**Revisit trigger:** Multiple content pages or server-rendered routes become a requirement.

---

### ADR-011 — Static frontend only; no backend or CMS

**Status:** Accepted for v1.

**Context:** The site presents four projects, four soundtracks, and contact links. There is no account, comment, payment, personalization, or user-generated content. Research and the user constraint both point to a static deployment. A backend would add hosting, security, and maintenance costs without a user-facing benefit.

**Decision:** Build a static site deployable to a CDN. No API, database, authentication, or CMS in v1. Contact is a `mailto:` or approved external URL. Content is versioned with the code.

**Consequences:**

- Lowest operational and security surface.
- No runtime content editing.
- Hosting is portable across static providers.
- Analytics, if added later, must be privacy-reviewed and may require consent.

**Revisit trigger:** A proven need for dynamic content, gated case studies, or form handling with server-side validation.

---

### ADR-012 — glTF asset pipeline with `gltf-transform`

**Status:** Accepted for v1.

**Context:** Production references (Immersive Garden, Lusion, Bruno Simon) all rely on compressed, optimized assets. Three.js requires explicit disposal and benefits from merged/instanced geometry. `gltf-transform` provides inspect, optimize, dedup, prune, join, instance, Draco/Meshopt, and KTX2/WebP transforms.

**Decision:** Standardize on Blender → GLB → `gltf-transform` → CDN. Use one geometry compression path (Draco or Meshopt, decided by measurement) and KTX2 for textures, with tiered resolutions. Record draw calls, triangles, and texture memory before and after.

**Consequences:**

- Smaller downloads and fewer draw calls.
- Decoder assets and transcoder configuration must be self-hosted and tested.
- Compression adds CPU decode time; total load time must be measured, not just bytes.
- A repeatable script is required so four rooms do not drift.

**Revisit trigger:** A room's art direction cannot survive compression, or decode cost dominates on mobile.

---

### ADR-013 — Vitest, Playwright, axe-core, Lighthouse CI

**Status:** Accepted for v1.

**Context:** The experience needs unit tests for pure logic, E2E tests for the journey and fallbacks, automated accessibility checks, and performance budgets.

**Decision:** Vitest for unit tests (registry validation, audio state machine, progress mapping, quality selection). Playwright for E2E and cross-browser journeys. `@axe-core/playwright` for automated accessibility scans. Lighthouse CI for lab budgets. Add visual snapshots at defined room/scroll states.

**Consequences:**

- Canvas pixels are not asserted directly; state, DOM, and screenshots are.
- A deterministic test mode is required (disable WebGL/audio/animation via flag).
- Lighthouse is a lab proxy, not field data; real-device evidence is still required.

**Revisit trigger:** Flaky canvas/WebGL tests, or a CI provider limitation.

---

### ADR-014 — Self-hosted fonts and inline SVG icons

**Status:** Accepted for v1.

**Context:** Third-party font/CDN requests leak visitor IPs and add failure modes. Icon fonts are inaccessible and inflexible.

**Decision:** Self-host WOFF2 fonts (max two families, subset, `font-display: swap`), preload only the display face. Use inline SVG icons with accessible labels or `aria-hidden`.

**Consequences:**

- No third-party requests.
- Font licensing must be documented.
- Subsetting is part of the asset pipeline.

**Revisit trigger:** Brand typography requires a licensed family that cannot be self-hosted.

---

### ADR-015 — No analytics or SaaS error reporting in v1

**Status:** Accepted for v1; revisit in Phase 08.

**Context:** The default privacy position is no tracking. Sentry-style error reporting would be valuable for production but introduces a third-party processor and a consent/privacy decision.

**Decision:** Ship with no analytics, cookies, fingerprinting, or third-party scripts. Use local error boundaries and development diagnostics. If error reporting is approved later, evaluate a privacy-respecting provider, document retention, and add consent where required.

**Consequences:**

- No field performance data unless a privacy-safe measurement plan is approved.
- Bugs must be diagnosed from user reports and local reproduction.
- The privacy note remains simple.

**Revisit trigger:** Public launch with real traffic, or a requirement to measure Core Web Vitals in the field.

---

### ADR-016 — Error boundaries, feature detection, and context-loss handling

**Status:** Accepted for v1.

**Context:** WebGL and audio can fail independently of the DOM. A blank canvas or a silent, stuck experience is worse than a graceful fallback.

**Decision:** Wrap the experience in an error boundary that preserves the content shell. Feature-detect WebGL2, Web Audio, and reduced motion. Listen for `webglcontextlost`/`restored`. Treat audio `play()` rejection as a first-class state. Every failure path offers continue/lite/retry.

**Consequences:**

- More states to design and test.
- The content layer must never depend on the canvas.
- Error states are part of the acceptance criteria, not an afterthought.

**Revisit trigger:** None; this is a permanent quality requirement.

---

### ADR-017 — npm, lockfile, Node 26 LTS

**Status:** Accepted for v1.

**Context:** The environment has Node v26.13.1 and npm 11.20.0. A single lockfile and pinned versions make builds reproducible. No monorepo or workspace is needed for one static app.

**Decision:** Use npm with `package-lock.json`, exact versions for direct dependencies, and `engines` declaring the supported Node line. Initialize Git in Phase 02 with approval. Run `npm audit` and license review before release.

**Consequences:**

- Reproducible installs.
- Upgrades are deliberate, not automatic.
- No workspace tooling overhead.

**Revisit trigger:** Multiple packages or a shared design system appear.

---

## 6. Version matrix

All versions queried from npm on 2026-12-01. They are evidence of current releases, not a commitment to install without re-verification.

### Runtime

| Package | Version | License | Role |
|---|---:|---|---|
| `react` | 19.3.1 | MIT | UI runtime |
| `react-dom` | 19.3.1 | MIT | DOM renderer |
| `three` | 0.187.0 | MIT | WebGL renderer and scene graph |
| `@react-three/fiber` | 9.8.2 | MIT | React renderer for Three.js |
| `@react-three/drei` | 10.7.9 | MIT | Selective 3D helpers |
| `gsap` | 3.15.1 | Free for all users (GSAP license) | Timelines and ScrollTrigger |
| `@gsap/react` | 2.1.2 | GSAP license | `useGSAP` lifecycle helper |
| `lenis` | 1.3.29 | MIT | Wheel smoothing |
| `zustand` | 5.1.0 | MIT | Experience state |
| `zod` | 4.6.7 | MIT | Build-time content validation |

### Build and test

| Package | Version | License | Role |
|---|---:|---|---|
| `typescript` | 7.0.2 | Apache-2.0 | Type system |
| `vite` | 8.4.0 | MIT | Build/dev server |
| `@vitejs/plugin-react` | 6.3.0 | MIT | React fast refresh/JSX |
| `vitest` | 5.1.2 | MIT | Unit tests |
| `@playwright/test` | 1.65.1 | Apache-2.0 | E2E and cross-browser |
| `@axe-core/playwright` | 4.14.1 | MPL-2.0 | Automated accessibility |
| `@lhci/cli` | 0.16.1 | Apache-2.0 | Performance budgets |
| `gltf-transform` CLI | 4.x (docs) | MIT | Asset optimization |

### Type packages

| Package | Version | Role |
|---|---:|---|
| `@types/react` | 19.3.3 | React types |
| `@types/react-dom` | 19.3.0 | React DOM types |

### Evaluated but not selected

| Package | Version | Why not selected |
|---|---:|---|
| `motion` | 14.14.0 | Second animation system; GSAP owns scroll/timelines |
| `howler` | 2.2.4 | Less control over custom crossfade graph; native Web Audio chosen |
| `tone` | 15.1.22 | Synthesis framework; soundtracks are authored files |
| `@react-three/postprocessing` | 3.2.2 | Deferred until the core loop meets budget; one composer maximum if added |
| `three-stdlib` | 2.36.1 | Only if a specific helper is needed; avoid duplicate Three utilities |
| `tailwindcss` | 4.3.5 | UI surface is small; CSS Modules + tokens chosen |
| `react-router` | 8.5.3 | No multi-route requirement in v1 |
| `sharp` | 0.35.6 | Optional image preprocessing; not a runtime dependency |
| `vite-plugin-glsl` | 1.6.4 | Optional; only if raw GLSL imports are used |

**Note on GSAP licensing:** GSAP's pricing page states it is free for all users. This is not an OSI license; the terms should be recorded in the license register and re-checked before release.

---

## 7. Alternatives considered

| Area | Alternative | Verdict | Primary reason |
|---|---|---|---|
| Framework | Next.js | Rejected | Server runtime/SSR not required; larger surface |
| Framework | Astro | Rejected for v1 | Great content model, but persistent R3F app + state fits React SPA better |
| Framework | SvelteKit | Rejected | React/R3F ecosystem advantage |
| 3D | Vanilla Three.js | Viable fallback | Maximum control, more lifecycle code; R3F chosen for composition |
| 3D | Babylon.js | Rejected | Capable, but heavier and less aligned with the React scene model |
| 3D | PlayCanvas | Rejected | Editor-centric workflow; less code-first control |
| 3D | Unity WebGL | Rejected | Large payload, poor mobile load, separate toolchain |
| Renderer | WebGPU-only | Rejected | 88.63% support, Firefox disabled, Safari partial |
| Animation | Motion | Rejected for v1 | Duplicate scroll/timeline model |
| Animation | Theatre.js | Rejected | Stale releases and docs; editor workflow risk |
| Animation | Web Animations API only | Insufficient | No comparable scroll timeline/scrub orchestration |
| Scroll | GSAP ScrollSmoother | Rejected | Lenis is smaller, MIT, and sufficient; avoid extra layer |
| Scroll | Locomotive Scroll | Rejected | Older, heavier, more hijacking risk |
| Audio | Howler.js | Rejected for v1 | Convenient playback, weaker custom crossfade/graph control |
| Audio | Tone.js | Rejected | Synthesis-first; overkill for authored tracks |
| State | Redux Toolkit | Rejected | More ceremony than needed |
| State | React Context only | Rejected | Broad re-renders and unclear ownership |
| Content | Headless CMS | Rejected for v1 | Backend/ops scope without proven need |
| Content | Runtime JSON fetch | Rejected | Extra request/failure mode; build-time registry is safer |
| Styling | Tailwind | Deferred | Small bespoke UI; may revisit |
| Styling | styled-components | Rejected | Runtime CSS-in-JS cost; maintenance concerns |
| Routing | React Router | Deferred | One continuous document; History API is enough |
| Testing | Cypress | Rejected | Playwright covers cross-browser + axe integration |
| Error SaaS | Sentry | Deferred | Privacy/consent decision; no third-party in v1 |

---

## 8. Dependency inventory and removal paths

| Dependency | Role | Removal path | Cost if removed |
|---|---|---|---|
| React / React DOM | UI runtime | Rebuild in another framework | High |
| Three.js | Renderer | Babylon/vanilla/2D fallback | High |
| R3F | React/Three bridge | Vanilla Three scene manager | Medium |
| Drei | Helpers | Implement specific helpers or use Three directly | Low–medium |
| GSAP | Timeline/scroll | Custom WAAPI + IntersectionObserver; loses scrub quality | High |
| `@gsap/react` | GSAP lifecycle | Manual `useLayoutEffect` + `gsap.context` | Low |
| Lenis | Smooth scroll | Native scroll; experience still works | Low |
| Zustand | State | Context + reducer | Low–medium |
| Zod | Validation | Handwritten validators | Low |
| Vite | Build | Another bundler | Medium |
| Playwright | E2E | Cypress/WebdriverIO | Medium |
| axe-core | A11y scan | Manual + other scanner | Medium |
| Lighthouse CI | Perf budgets | Manual Lighthouse + custom checks | Low–medium |

No dependency is allowed to be added without updating this table.

---

## 9. Performance implications

### 9.1 Initial bundle shape (target, not measured)

| Chunk | Contents | Budget (gzip) |
|---|---|---:|
| Shell | React, DOM, CSS, UI, content registry | ≤ 90 KB |
| Engine | Three, R3F, Lenis, GSAP core | ≤ 160 KB |
| Entrance scene | Gate assets/code | ≤ 60 KB |
| Room chunk | One room scene, lazy | ≤ 120 KB each |
| Total app JS | All rooms, lazy | ≤ 600 KB |

These are provisional. The first vertical slice must produce a real bundle report. If the baseline exceeds the shell+engine budget, the response is to lazy-load more, not to raise the budget silently.

### 9.2 Runtime controls

- Clamp DPR (2.0 desktop, 1.5 mobile, adaptive to 1.0).
- `PerformanceMonitor` adjusts quality based on measured frame rate.
- `frameloop="demand"` for static states; `always` only while a scene is active.
- Instancing, merged geometry, shared materials, texture atlases where appropriate.
- One postprocessing composer maximum; bloom + grain only if budget allows.
- Explicit disposal on room exit; `renderer.info` captured in tests.
- Pause rendering and audio when the tab is hidden.

### 9.3 Asset implications

- Geometry compression: Draco or Meshopt; choose one per pipeline and verify loader/decoder cost.
- Textures: KTX2 ETC1S for albedo, UASTC for normals/data; 2048 desktop, 1024 mobile, 512 lite.
- Audio: AAC/M4A 128–160 kbps, streamed; no full-track decode.
- Posters: AVIF/WebP, responsive `srcset`.
- Fonts: WOFF2 subset, max two families.

---

## 10. Security, privacy, accessibility implications

### Security

- Static hosting with HTTPS/HSTS; no server-side secrets.
- CSP: `default-src 'self'`; add `wasm-unsafe-eval` only if the KTX2/Draco decoder requires it, and document why.
- Self-host decoders, fonts, audio, and textures.
- Validate external URLs at build time; `rel="noopener noreferrer"`.
- Pin dependencies and review licenses.
- No `dangerouslySetInnerHTML` for content.

### Privacy

- No analytics, cookies, fingerprinting, or third-party requests by default.
- `localStorage` only for preferences (mute, reduced motion, quality).
- If field measurement is added later, privacy review and consent first.

### Accessibility

- DOM content is canonical; the canvas is an enhancement.
- Reduced motion is a first-class mode, not a CSS afterthought.
- Keyboard path covers gate, navigation, sound, CTA, finale, replay.
- Audio control is persistent and labeled.
- Automated axe checks plus manual screen-reader and keyboard passes.
- 200% zoom and 320 px reflow are tested.

---

## 11. What would change these decisions

| Trigger | Reconsider |
|---|---|
| A real requirement for dynamic content or non-technical editing | CMS/backend (ADR-011), content registry (ADR-008) |
| WebGPU becomes Baseline and a signature effect needs it | ADR-001, renderer path |
| Mobile performance cannot meet budget with R3F | Vanilla Three or baked video per room (ADR-003, ADR-012) |
| Custom audio engine proves unreliable on iOS | Howler or a simpler media-element path (ADR-006) |
| UI grows beyond a dozen components | Tailwind/design system (ADR-009) |
| Multiple content routes are needed | Router (ADR-010) |
| Field performance data becomes essential | Privacy-safe analytics/error reporting (ADR-015) |
| Fifth-room churn becomes frequent | Generated registry or CMS (ADR-008) |

---

## 12. Open technical decisions

| ID | Decision | Needed by | Owner |
|---|---|---|---|
| TD-01 | Draco vs Meshopt per asset class | Phase 02 pipeline spike | Implementation |
| TD-02 | Exact quality-tier thresholds and device hints | Phase 02 device test | Implementation |
| TD-03 | Whether postprocessing ships in v1 | Phase 04 budget review | User + implementation |
| TD-04 | Audio crossfade curve and loudness target | Phase 02 audio prototype | Implementation |
| TD-05 | Hosting provider and headers | Phase 08 | User |
| TD-06 | Analytics/privacy approach | Phase 08 | User |
| TD-07 | Whether a fifth room is imminent | Phase 03 | User |
| TD-08 | Scene contract final shape | Phase 03 | Implementation |
| TD-09 | Font licensing and final type pair | Phase 02/05 | User |

---

## 13. Gate 01 technology checklist

| Check | Status |
|---|---|
| Rendering baseline justified with support data | Pass |
| Every selected dependency has a role and license | Pass |
| Rejected alternatives documented with reasons | Pass |
| Architecture layers and dependency rules defined | Pass |
| Performance and asset budgets defined | Pass |
| Accessibility and privacy implications addressed | Pass |
| Version data verified on 2026-12-01 | Pass |
| No package installed, no code written, no deployment | Pass |
| Remaining technical decisions listed with owners | Pass |

**Recommendation:** PASS for Gate 01, subject to user approval and resolution of the open content/audio/art inputs.

**No implementation has started. No package files, source code, assets, or deployment configuration exist in the repository.**
