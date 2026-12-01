# AFTERWORLD — Research Report

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Scope | Experience, technology, performance, accessibility, audio, content, production risk |
| Implementation status | Not started |

---

## 1. Executive summary

Eight findings shape the product and the technical direction.

1. **The reference bar is high, and the production cost is real.** Immersive Garden, Lusion, and Bruno Simon all invested in custom asset pipelines, not just frontend code. Lusion and Bruno Simon each describe roughly a year of work. AFTERWORLD needs a vertical slice and a strict scope, not a four-room big bang. [R1][R2][R3]
2. **Native scroll plus a small smoothing layer is the safer foundation.** Lenis wraps the browser's native scroll, preserves sticky positioning and anchor links, and honors `prefers-reduced-motion` by default. ScrollTrigger can scrub timelines without hijacking scroll. Pinning should be used sparingly. [R4][R5][R6]
3. **WebGL2 is the correct baseline; WebGPU is not.** WebGL2 has 97.29% global support. WebGPU has 88.63% with Firefox still disabled by default and Safari only partial. A WebGPU-only experience would exclude a meaningful audience for no v1 requirement. [R7][R8]
4. **Performance is the creative constraint.** R3F's own guidance warns against indiscriminate mounting and unbounded draw calls, recommends instancing and shared resources, and describes on-demand rendering and adaptive quality. Three.js requires explicit disposal of geometries, materials, textures, and render targets. [R9][R10][R11]
5. **Baked and compressed assets are not shortcuts; they are the craft.** Lusion precomputed Houdini simulations and used static video plus a small GLTF scene. Immersive Garden used KTX compression and channel packing. Bruno Simon used instancing, frustum culling, ETC1S/UASTC, and DRACO. [R1][R2][R3]
6. **Audio must be opt-in, persistent, and controllable.** Browsers block audible autoplay until a user gesture; `AudioContext` starts suspended outside a gesture. MDN recommends media elements for full-length tracks and explicit user controls. The entrance must ask, not surprise. [R12][R13]
7. **Accessibility is a competitive gap in immersive work.** Awwwards' Dev Award scored Noomo Beat's accessibility at 6.8/10 and EDOLUS at 7.2/10. AFTERWORLD can differentiate by making the same story available through keyboard, reduced motion, silent mode, and a text-first path. [R14][R15]
8. **GSAP is now free for all users, including plugins.** This removes the previous licensing barrier and makes a single GSAP-based scroll and UI animation system practical. Theatre.js appears stale by comparison. [R16][R17]

---

## 2. Method and evidence standard

### 2.1 Sources used

- Primary documentation from vendors and standards bodies: MDN, W3C WAI, web.dev, GSAP, Lenis, Three.js, React Three Fiber, glTF Transform, Can I use.
- Production case studies published by Awwwards and written by the studios or developers.
- npm registry metadata for current package versions, queried on 2026-12-01.
- Direct inspection of an empty repository at `D:\Projects\Rodeo`.

### 2.2 Evidence levels

| Level | Meaning | Use in this report |
|---|---|---|
| A | Normative standard or first-party API documentation | Requirements and platform constraints |
| B | First-party production case study or vendor performance guidance | Architecture and pipeline decisions |
| C | Browser support aggregate or registry data | Baseline and compatibility decisions |
| D | Inference from evidence | Marked as an implication, not a fact |

No implementation was built in Phase 01. Therefore:

- no frame rates were measured;
- no bundle sizes were measured;
- no accessibility audit was run;
- no device lab was executed;
- no audio playback was tested.

All numeric performance targets in `NON_FUNCTIONAL_REQUIREMENTS.md` are budgets to validate in later phases, not results.

---

## 3. Finding 1 — Immersive portfolio production is an asset-pipeline problem

### 3.1 Immersive Garden

Immersive Garden's 2025 case study describes a modular workflow: server-side KTX compression, channel packing, and an automated export pipeline built on `gltf-transform` plus custom JavaScript and Blender scripts. The site uses Three.js for rendering, GSAP for animation, Lenis for scroll, and a Vue/Nuxt frontend with a Strapi/Node backend. [R1]

**Implication:** The visible experience is the last mile. The differentiator is the pipeline that produces small, consistent, reusable assets. AFTERWORLD should define a repeatable Blender → glTF → `gltf-transform` → CDN pipeline before building four rooms.

**Caveat:** Immersive Garden's content is edited through a CMS. AFTERWORLD has no proven CMS requirement; four projects can live in typed local configuration. A CMS would add backend and operational scope without evidence of need.

### 3.2 Lusion

Lusion's case study is explicit that not everything should be real-time. The studio precomputed a Houdini cloth simulation into an `ArrayBuffer`, compressed vertex animation into PNG textures, and combined an offline-rendered video with a small GLTF scene and a live camera. The site is purely static. It took roughly a year, on and off, while the studio was being established. [R2]

**Implication:** Bake what does not need to react. Reserve real-time rendering for camera, light, and a small number of interactive elements. A "static video plus live layer" approach is a legitimate fallback for a room that cannot meet its mobile budget.

### 3.3 Bruno Simon

Bruno Simon's 2026 case study describes a world built in Blender, heavy instancing for foliage and props, frustum culling, merged geometry, palette textures, ETC1S/UASTC texture compression, DRACO geometry compression, and an automatic lower-quality preset on mobile. The experience uses TSL so it can run on WebGPU when available, but it still supports WebGL. It took a little over a year. The soundtrack was commissioned and released under CC0. [R3]

**Implication:** Quality tiers are not a compromise; they are part of the art direction. Audio licensing must be decided early. A WebGPU-enhanced path is optional, not a baseline.

### 3.4 The scope lesson

All three references are studio-scale productions. AFTERWORLD is a four-room portfolio, not a game. The plan must:

- build one room end-to-end first;
- prove the pipeline, audio, scroll, accessibility, and performance on that room;
- reuse the room contract for the other three;
- defer optional effects until the core loop is stable.

---

## 4. Finding 2 — Scroll should remain native

### 4.1 Lenis

Lenis is MIT-licensed, dependency-free, and "runs on native scroll": it wraps the browser's own scroll so `position: sticky`, anchor links, and accessibility keep working. It provides a GSAP ScrollTrigger integration, and it honors `prefers-reduced-motion` by default by disabling smoothing and making programmatic scrolls instant. [R4]

Known limitations from its README:

- capped to 60 fps on Safari;
- 30 fps in low-power mode;
- smooth scroll does not work over iframes;
- `position: fixed` can lag on macOS Safari pre-M1;
- `syncTouch` can behave unexpectedly on iOS < 16;
- nested scroll containers need configuration.

**Implication:** Use Lenis for wheel smoothing on pointer devices; leave touch scroll native. Do not use `syncTouch` in v1. Test Safari early. Provide a "reduce motion" path that disables smoothing entirely.

### 4.2 GSAP ScrollTrigger

ScrollTrigger links a timeline to scroll progress with `scrub`, supports callbacks, and can pin elements. Its documentation warns that pinning requires care, that nested pinning is unsupported, and that React integrations need proper cleanup. It also notes that ScrollSmoother is built on native scroll to avoid "most of the accessibility issues that plague other smooth-scrolling libraries." [R5]

**Implication:** Prefer a sticky canvas plus normal document flow over pinning entire rooms. Use one ScrollTrigger per room to drive a timeline; avoid snap and scroll-jacking. Use `scrub: 1` for a cinematic catch-up, but ensure reduced-motion users get direct mapping or crossfades.

### 4.3 GSAP licensing

GSAP's pricing page states: "GSAP is now 100% free for all users, thanks to Webflow's support." The entire library, including plugins, is free. [R16]

**Implication:** The previous reason to avoid ScrollTrigger or SplitText is gone. A single GSAP-based system can cover scroll choreography, UI transitions, and text reveals. Adding Motion as a second animation engine is optional, not necessary.

### 4.4 Motion as an alternative

Motion for React (formerly Framer Motion) is a mature declarative animation library with scroll-linked and scroll-triggered APIs, layout animation, and a hybrid engine using the Web Animations API and ScrollTimeline. [R18]

**Implication:** Motion is a strong choice for React UI micro-interactions, but mixing it with GSAP ScrollTrigger for the same scroll narrative creates two mental models and two scheduling systems. v1 should pick one owner for scroll and timeline choreography: GSAP. Motion remains a candidate for a future UI-only refactor.

---

## 5. Finding 3 — WebGL2 is the baseline, WebGPU is an enhancement

### 5.1 Browser support

Can I use, data current to October 2026:

| API | Global support | Notes |
|---|---:|---|
| WebGL 2.0 | **97.29%** | Supported in Chrome 56+, Edge 79+, Firefox 51+, Safari 15+ |
| WebGPU | **88.63%** (86.83% + 1.8% partial) | Chrome/Edge supported; Safari partial; Firefox disabled by default; MDN says limited availability, not Baseline |

Sources: [R7][R8][R19]

### 5.2 Three.js renderer

Three.js provides `WebGPURenderer`, which tries WebGPU first and falls back to a WebGL2 backend. That is useful for a future enhancement, but it does not make WebGPU a safe baseline by itself, and R3F/TSL integration adds complexity. [R20]

### 5.3 Decision

- **Baseline:** WebGL2 via `WebGLRenderer` and React Three Fiber.
- **Enhancement:** Do not ship WebGPU in v1. Revisit after launch if profiling shows a clear win and browser support improves.
- **Fallback:** If WebGL2 is unavailable or context creation fails, serve the static/lite experience with the same content.

This is recorded as ADR-001 in `TECH_STACK_EVALUATION.md`.

---

## 6. Finding 4 — Rendering performance is a design constraint

### 6.1 React Three Fiber guidance

R3F's performance pitfalls documentation states:

- creating objects is expensive; avoid indiscriminate mount/unmount;
- share geometries and materials;
- use instancing for repeated objects;
- mutate in `useFrame`, not React state;
- use `useLoader` to cache assets;
- avoid re-creating objects every frame;
- consider visibility instead of mounting/unmounting stage components. [R9]

R3F's scaling performance guide adds:

- `frameloop="demand"` saves battery when the scene is at rest;
- `invalidate()` schedules a frame;
- `PerformanceMonitor` can adapt DPR or effects to measured frame rate;
- instancing can render hundreds of thousands of objects in one draw call;
- R3F documentation describes 1,000 draw calls as "the very maximum" and a few hundred or fewer as optimal. [R10]

**Implication:** AFTERWORLD's budget should be stricter than the generic maximum because it must run on mobile: target **≤ 150 draw calls per visible room** and **≤ 250k visible triangles**, with lower tiers below that. These are starting budgets, not measured facts.

### 6.2 Three.js disposal

Three.js does not automatically free GPU resources. Geometries, materials, textures, render targets, skeletons, and controls with `dispose()` must be explicitly disposed. Removing a mesh from the scene does not dispose its geometry or material. `renderer.info` can be used to inspect texture, geometry, and shader counts. [R11]

**Implication:** Each room module needs a documented lifecycle: load → mount → preload next → transition → unmount → dispose non-shared resources. Shared assets live in a cache with reference counting. This must be tested for leaks over a full four-room loop.

### 6.3 Level of detail and adaptive quality

Drei provides `Detailed`, `PerformanceMonitor`, `AdaptiveDpr`, and `Preload`; R3F supports nested Suspense for low/high quality loading. [R10] These are useful, but Drei is a large package. AFTERWORLD should import only the specific helpers it uses and verify tree-shaking.

---

## 7. Finding 5 — The asset pipeline determines what is possible

### 7.1 glTF Transform

The `gltf-transform` CLI provides:

- `optimize` for a one-step pass;
- `inspect` to identify geometry-heavy, texture-heavy, or draw-call-heavy scenes;
- `join`, `dedup`, `prune`, `weld`, `simplify`, `resample`;
- `draco` and `meshopt` geometry compression;
- `etc1s` and `uastc` KTX/Basis texture compression;
- `resize`, `webp`, `avif`, and `png` texture options;
- `instance` for shared mesh references. [R21]

### 7.2 What the references prove

- Immersive Garden: KTX compression, channel packing, automated `gltf-transform` export. [R1]
- Bruno Simon: ETC1S/UASTC textures, DRACO geometry, instancing, merged geometry, palette textures, mobile preset. [R3]
- Lusion: precomputed simulation, vertex animation textures, static video plus small GLTF, static site. [R2]

### 7.3 Proposed pipeline (to validate in Phase 02)

1. Model in Blender with real-world scale and clean naming.
2. Export GLB with baked lighting where possible.
3. `gltf-transform inspect` to establish baseline draw calls, vertices, and texture cost.
4. `join`/`dedup`/`prune`/`weld` to reduce draw calls and unused data.
5. `draco` or `meshopt` for geometry; choose one and verify loader support.
6. `etc1s` for color/albedo; `uastc` for normal maps or data textures that need quality.
7. Resize textures by tier: 2048 desktop, 1024 mobile, 512 lite.
8. Verify with `renderer.info` and a real device, not just file size.

**Caution:** Draco and Meshopt require decoder assets and add CPU decode time. KTX2 requires a transcoder. Both add requests and configuration. The pipeline must measure total load time, not just compressed bytes.

---

## 8. Finding 6 — Audio is a consent and state problem before it is a creative problem

### 8.1 Autoplay

MDN's autoplay guide states that audible media is generally blocked unless:

- it is muted or volume is zero;
- the user has interacted with the site;
- the site is allowlisted;
- an iframe permissions policy grants autoplay. [R12]

The Web Audio API best-practices guide adds that an `AudioContext` created outside a user gesture starts `suspended` and must be resumed after interaction. [R13]

### 8.2 Long tracks

MDN recommends media elements (`<audio>`/`<video>`) for full-length tracks because they stream; buffer nodes are better for short samples. [R13] AFTERWORLD has four full-length soundtracks, so an `HTMLAudioElement` per track, routed through `MediaElementAudioSourceNode` into a `GainNode`, is a better fit than decoding all tracks into memory.

### 8.3 Controls

MDN recommends explicit play/stop, volume/mute, clear labels, and `role="switch"` for on/off controls. [R13] WCAG 2.2 SC 1.4.2 requires a mechanism to pause or stop audio that plays automatically for more than three seconds, or to control volume independently. [R22]

### 8.4 Production evidence

- Bruno Simon commissioned three tracks, released them under CC0, and layered environmental and object-based spatial audio. [R3]
- Noomo Beat is an audio-reactive AI audiovisual experience; it demonstrates the creative ceiling of sound-driven visuals, but its Dev Award accessibility score is 6.8/10. [R14]
- EDOLUS is described as a cinematic WebGL journey with dynamic sound design; its Dev Award accessibility score is 7.2/10. [R15]

### 8.5 Decision

- No audible autoplay.
- The gate offers "Enter with sound" and "Enter silently."
- A persistent sound control is visible on every screen, keyboard accessible, with mute and volume.
- Audio is lazy-loaded per room, crossfaded on room change, paused when the tab is hidden, and never resumed without a user action if the context was suspended.
- Tracks are normalized to a consistent loudness target during asset preparation; exact target to be set in Phase 02.

---

## 9. Finding 7 — Accessibility is the differentiator

### 9.1 Standards

WCAG 2.2 Level AA is the target. The most relevant success criteria:

| SC | Requirement | AFTERWORLD implication |
|---|---|---|
| 2.1.1 Keyboard | All functionality operable via keyboard | Room nav, sound, CTA, index, replay, skip |
| 2.4.7 Focus Visible | Visible keyboard focus | Custom focus ring with sufficient contrast; never `outline: none` without replacement |
| 2.2.2 Pause, Stop, Hide | Moving/auto-updating content can be paused, stopped, or hidden | Reduced-motion mode; pause/stop for ambient motion; no infinite distraction |
| 1.4.2 Audio Control | Audio > 3 s must be stoppable or independently controllable | Persistent mute/volume, off by default until gesture |
| 2.5.4 Motion Actuation | Device-motion functionality has a UI alternative and can be disabled | Avoid device orientation; if used, provide a button and disable |
| 2.3.1 Three Flashes | No more than three flashes per second | Transition and glitch effects must be tested |
| 1.4.3 Contrast | 4.5:1 text, 3:1 large text | Overlay scrims and type choices must preserve contrast over 3D |

Sources: [R23][R24][R25][R22][R26]

### 9.2 Reduced motion

`prefers-reduced-motion` is a user preference, not a diagnosis. The experience should:

- disable Lenis smoothing;
- replace camera flights with crossfades or cuts;
- stop parallax and continuous ambient motion;
- keep the narrative and sound controls;
- offer an in-app "Reduce motion" toggle that persists.

Lenis honors the preference by default. [R4] CSS media queries handle DOM transitions; the 3D layer must read the same preference and expose a manual override.

### 9.3 Screen reader strategy

- All project content exists in semantic HTML outside the canvas.
- The canvas is `aria-hidden="true"` or has a concise accessible name that does not duplicate the dossier.
- Room changes use a polite live region only when the user activates navigation, not on every scroll tick.
- The room index is a real navigation landmark with links/buttons.
- A "Skip the 3D experience" link goes to the project index or text view.
- The sound control uses a labeled button or `role="switch"` with state.

### 9.4 Benchmark gap

Noomo Beat's accessibility score of 6.8/10 and EDOLUS's 7.2/10 are not failures by themselves, but they show that even award-winning immersive work leaves room. AFTERWORLD can compete on the experience and on the fundamentals simultaneously. [R14][R15]

---

## 10. Finding 8 — The stack is viable, but the scope is the risk

### 10.1 Verified versions (npm, 2026-12-01)

| Package | Version | License / role |
|---|---:|---|
| `three` | 0.187.0 | MIT; renderer |
| `@react-three/fiber` | 9.8.2 | MIT; React renderer |
| `@react-three/drei` | 10.7.9 | MIT; selective helpers |
| `react` | 19.3.1 | MIT; UI |
| `vite` | 8.4.0 | MIT; build/dev server |
| `typescript` | 7.0.2 | Apache-2.0; type system |
| `gsap` | 3.15.1 | Free for all users; animation/timeline |
| `lenis` | 1.3.29 | MIT; smooth scroll |
| `motion` | 14.14.0 | MIT; alternative UI animation (not selected for v1) |
| `zustand` | 5.1.0 | MIT; state store |
| `@playwright/test` | 1.65.1 | Apache-2.0; E2E |
| `@axe-core/playwright` | 4.14.1 | MPL-2.0; accessibility checks |
| `vitest` | 5.1.2 | MIT; unit tests |
| `@lhci/cli` | 0.16.1 | Apache-2.0; performance budgets |
| `gltf-transform` CLI | 4.5.0 (docs) | MIT; asset optimization |
| `howler` | 2.2.4 | MIT; audio alternative (not selected) |
| `tone` | 15.1.22 | MIT; audio synthesis (not selected) |
| `@react-three/postprocessing` | 3.2.2 | MIT; optional effects (not baseline) |
| `zod` | 4.6.7 | MIT; build-time content validation |

### 10.2 What is proven

- React + Vite + TypeScript is a mainstream, well-supported combination.
- R3F is compatible with React 19 in the current v9 line.
- GSAP's licensing is no longer a barrier.
- Lenis is small, MIT, and designed for GSAP/WebGL scroll sync.
- glTF Transform covers the required optimization transforms.
- Playwright + axe-core + Lighthouse CI cover the planned automated checks.

### 10.3 What is not proven

- Four rooms can meet the mobile budget with original art of the desired quality.
- The audio crossfade and context lifecycle work consistently across iOS Safari and Android Chrome.
- The full experience remains usable with a screen reader while the canvas is running.
- A fifth room can be added without touching core systems until the registry is implemented and tested.
- The schedule is compatible with the available art and sound resources.

These are Phase 02 prototype questions, not reasons to stop.

---

## 11. Research questions and answers

| ID | Question | Answer | Confidence |
|---|---|---|---|
| RQ1 | Should the experience use WebGPU? | No for v1; WebGL2 is the baseline, WebGPU optional later | High |
| RQ2 | Should scroll be hijacked or smoothed? | Native scroll; optional Lenis wheel smoothing; no touch smoothing; respect reduced motion | High |
| RQ3 | Should animation be GSAP, Motion, or both? | GSAP for scroll/timeline and UI; no Motion in v1 | Medium-high |
| RQ4 | Should audio autoplay? | No; explicit gate choice; persistent control | High |
| RQ5 | Should a backend or CMS be introduced? | No proven requirement; typed local content for v1 | High |
| RQ6 | Should all four rooms be fully 3D? | Only if they meet budgets; static/video/baked fallbacks are allowed | Medium |
| RQ7 | Is Theatre.js a fit? | No; last npm publish 2024-05-19 and docs last edited 2024; timeline risk | Medium-high |
| RQ8 | Can accessibility and spectacle coexist? | Yes, with semantic DOM content, reduced motion, silent path, and keyboard controls; must be tested | Medium |
| RQ9 | What is the biggest delivery risk? | Content/art/audio availability and mobile performance, not the framework choice | High |
| RQ10 | What should Phase 02 prove first? | One room vertical slice with real assets, audio, scroll, accessibility, and performance measurement | High |

---

## 12. Implications for Phase 02

1. Build a **vertical slice** of the Gate + Room 01, not four rooms in parallel.
2. Implement the **room registry and content schema first**, then one scene module.
3. Implement the **audio engine and consent flow** early; it affects the entrance and navigation.
4. Instrument **`renderer.info`**, frame time, draw calls, and memory from the first prototype.
5. Test on a real mid-tier Android and an iPhone early; emulation is not evidence.
6. Run **axe + keyboard + reduced-motion** checks on the slice before multiplying the pattern.
7. Freeze the **asset pipeline** after the slice; do not hand-tune four rooms differently.
8. Treat the fifth-room test as a first-class acceptance test, not a documentation claim.

---

## 13. Gaps and unknowns

| Gap | Why it matters | How to resolve |
|---|---|---|
| No project names, URLs, screenshots, or descriptions | Content is the product; rooms cannot be art-directed without it | User supplies a content packet |
| No soundtracks or licenses | Audio is a core pillar and a legal risk | User supplies tracks or commissions; document license |
| No brand assets or final wordmark | The entrance depends on the mark | User supplies or approves an original wordmark |
| No 3D art assets | The visual ambition depends on models/textures | Decide: create, commission, or use 2.5D/stills |
| No target device/browser matrix | Performance budgets need a reference | User approves the matrix in this phase |
| No analytics/privacy decision | Instrumentation affects consent and scope | Default: no analytics; revisit if needed |
| No hosting decision | CDN, headers, and asset caching depend on it | Phase 08 decision; static hosting assumed |
| No schedule/budget | Scope and quality trade-offs depend on it | User provides constraints before Phase 02 |

---

## 14. Sources

All URLs accessed 2026-12-01 unless otherwise stated.

- **[R1]** Immersive Garden, "Case Study: Immersive Garden's New Website," Awwwards, 2025-03-04. https://awwwards.com/case-study-immersive-gardens-new-website.html
- **[R2]** Lusion, "Case Study of Lusion by Lusion: Winner of Site of the Month May," Awwwards, 2019-06-17. https://www.awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html
- **[R3]** Bruno Simon, "Bruno's Portfolio Case Study," Awwwards, 2026-03-11. https://awwwards.com/brunos-portfolio-case-study.html
- **[R4]** darkroom.engineering, "Lenis" README, GitHub. https://github.com/darkroomengineering/lenis
- **[R5]** GSAP, "ScrollTrigger" documentation. https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- **[R6]** GSAP, "ScrollSmoother" documentation (native-scroll positioning referenced from ScrollTrigger docs). https://gsap.com/docs/v3/Plugins/ScrollSmoother/
- **[R7]** Can I use, "WebGL 2.0," data current to October 2026. https://caniuse.com/webgl2
- **[R8]** Can I use, "WebGPU," data current to October 2026. https://caniuse.com/webgpu
- **[R9]** React Three Fiber, "Performance pitfalls." https://r3f.docs.pmnd.rs/advanced/pitfalls
- **[R10]** React Three Fiber, "Scaling performance." https://r3f.docs.pmnd.rs/advanced/scaling-performance
- **[R11]** Three.js, "How to dispose of Objects." https://threejs.org/manual/pages/how-to-dispose-of-objects.html
- **[R12]** MDN, "Autoplay guide for media and Web Audio APIs." https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
- **[R13]** MDN, "Web Audio API best practices." https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- **[R14]** Awwwards, "Noomo Beat" site page and Dev Award scores. https://awwwards.com/sites/noomo-beat
- **[R15]** Awwwards, "EDOLUS" site page and Dev Award scores. https://awwwards.com/sites/edolus
- **[R16]** GSAP, "Pricing: Now Free!" https://gsap.com/pricing/
- **[R17]** npm, `@theatre/core` version metadata (0.7.2, last published 2024-05-19). https://www.npmjs.com/package/@theatre/core
- **[R18]** Motion, "Get started with Motion for React." https://motion.dev/docs/react
- **[R19]** MDN, "WebGPU API" (limited availability, not Baseline). https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API
- **[R20]** Three.js, `WebGPURenderer` documentation. https://threejs.org/docs/pages/WebGPURenderer.html
- **[R21]** glTF Transform, "Command-line quickstart." https://gltf-transform.dev/cli
- **[R22]** W3C WAI, "Understanding SC 1.4.2: Audio Control." https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html
- **[R23]** W3C WAI, "Understanding SC 2.1.1: Keyboard." https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
- **[R24]** W3C WAI, "Understanding SC 2.4.7: Focus Visible." https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
- **[R25]** W3C WAI, "Understanding SC 2.2.2: Pause, Stop, Hide." https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- **[R26]** MDN, "prefers-reduced-motion." https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- **[R27]** web.dev, "Web Vitals." https://web.dev/articles/vitals
- **[R28]** MDN, "Canvas API" (canvas fallback content and accessibility context). https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- **[R29]** Three.js, "Optimize lots of objects" (merging geometry and draw-call reduction). https://threejs.org/manual/pages/optimize-lots-of-objects.html

### Source notes

- Browser support percentages are aggregate usage estimates from Can I use/StatCounter, not guarantees for a specific audience.
- Case-study timelines are self-reported by the studios and may include breaks, client work, or research.
- Package versions are registry values on 2026-12-01. Phase 02 must re-verify at install time and commit a lockfile.
- No source in this report was used to claim that AFTERWORLD itself meets a performance or accessibility target.
