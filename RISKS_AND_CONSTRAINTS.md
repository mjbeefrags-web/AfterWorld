# AFTERWORLD — Risks and Constraints

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Scope | Delivery, legal, performance, accessibility, content, operations |
| Implementation status | Not started |
| Review cadence | Every phase gate; top five risks reviewed first |

---

## 1. Purpose

This document records what can go wrong, what is fixed by the brief, and what remains unknown. It is a working register, not a disclaimer. Each risk has an owner, an early warning signal, and a mitigation that can be acted on.

The two failure modes this document exists to prevent are:

1. **Building the wrong thing beautifully.** A four-room spectacle with missing content, unlicensed music, or no accessible path is not shippable.
2. **Discovering a hard constraint too late.** Mobile performance, audio permissions, and asset licensing must be proven in the vertical slice, not at launch.

---

## 2. Top risks

| Rank | ID | Risk | Score | Why it matters now |
|---:|---|---|---:|---|
| 1 | R-01 | Project content is not supplied | 25 | Rooms cannot be art-directed, written, or linked without it |
| 2 | R-02 | Soundtracks lack documented licenses | 20 | Audio is a core pillar; unlicensed music blocks launch |
| 3 | R-03 | Original 3D art cannot be produced at the required quality | 20 | The visual ambition depends on assets, not frontend code |
| 4 | R-04 | Mobile performance misses budget | 20 | The experience must work on real phones, not only a desktop GPU |
| 5 | R-05 | Scope and schedule overrun | 20 | Reference productions took roughly a year; this is a portfolio, not a studio project |
| 6 | R-08 | Safari/iOS instability | 16 | Audio, scroll, and WebGL behave differently on iOS |

These are the risks that should be re-scored at the start of every phase.

---

## 3. Scoring method

### 3.1 Likelihood

| Score | Meaning |
|---:|---|
| 1 | Rare — would require an unusual combination of events |
| 2 | Unlikely — possible but not expected |
| 3 | Possible — could happen on the current plan |
| 4 | Likely — expected unless mitigated |
| 5 | Almost certain — already true or unavoidable without action |

### 3.2 Impact

| Score | Meaning |
|---:|---|
| 1 | Negligible — no meaningful effect on scope, quality, or launch |
| 2 | Minor — small rework or a documented limitation |
| 3 | Moderate — noticeable scope, quality, or schedule impact |
| 4 | Major — threatens a gate, a core promise, or launch |
| 5 | Critical — makes the product unshippable or legally unsafe |

### 3.3 Score bands

| Score | Level | Required response |
|---:|---|---|
| 15–25 | Critical | Mitigation plan with owner and trigger; gate cannot pass without a decision |
| 10–14 | High | Active mitigation; reviewed every gate |
| 5–9 | Medium | Monitor; mitigation if the trigger appears |
| 1–4 | Low | Accept; review if conditions change |

### 3.4 Response types

- **Avoid** — change the plan so the risk cannot occur.
- **Mitigate** — reduce likelihood or impact.
- **Transfer** — license, commission, insure, or contract the risk.
- **Accept** — document and monitor; no action unless triggered.

---

## 4. Risk register

### R-01 — Project content is not supplied

| Field | Value |
|---|---|
| Likelihood | 5 |
| Impact | 5 |
| Score | 25 — Critical |
| Response | Mitigate + avoid |
| Owner | User |

**Description:** The four project names, URLs, screenshots, descriptions, roles, challenges, approaches, outcomes, technologies, and achievements are not available. Placeholder room themes (MONOLITH, TIDAL, CIRCUIT, BLOOM) are art-direction hypotheses, not real content.

**Why it matters:** The rooms must be derived from the actual projects. A beautiful environment wrapped around generic copy fails the product promise and wastes art direction work.

**Mitigation:**

- Issue a content packet template covering every required field in `FUNCTIONAL_REQUIREMENTS.md` section 5.
- Use clearly marked fixtures for the Phase 02 vertical slice only.
- Block production content freeze until all four packets are complete.
- Require HTTPS URLs and real screenshots; no dead CTAs.

**Early warning:** No content packet by the Phase 02 kickoff; fields still `TBD` at Phase 05.

**Trigger:** Phase 05 content gate cannot be met → do not launch; continue with fixtures in development only.

---

### R-02 — Soundtracks lack documented licenses

| Field | Value |
|---|---|
| Likelihood | 4 |
| Impact | 5 |
| Score | 20 — Critical |
| Response | Mitigate + transfer |
| Owner | User |

**Description:** Four room soundtracks and a finale theme are required. No tracks or license terms have been supplied. Local music files are development assets only.

**Why it matters:** Audio is half the world. An unlicensed track creates legal exposure and cannot ship. Replacing music late invalidates pacing, crossfades, and the finale.

**Mitigation:**

- Build a license register from day one: title, artist, source, license, URL, proof, territory, term.
- Prefer commissioned original motifs or CC0 tracks with written confirmation.
- Use temporary CC0 placeholders for the vertical slice and label them in the UI/credits.
- Normalize loudness during asset preparation; keep stems or editable masters where possible.
- Legal review before launch.

**Early warning:** Tracks are "borrowed" from a playlist; no license document; artist unreachable.

**Trigger:** Phase 05 audio gate → no licensed track, no public launch.

---

### R-03 — Original 3D art cannot be produced at the required quality

| Field | Value |
|---|---|
| Likelihood | 4 |
| Impact | 5 |
| Score | 20 — Critical |
| Response | Mitigate + avoid |
| Owner | Joint (user decides create/commission/fallback) |

**Description:** Four distinct 3D environments require modeling, texturing, lighting, and optimization. No art assets, 3D artist, or budget have been confirmed. The current environment has Node/npm but no art pipeline.

**Why it matters:** Frontend code cannot compensate for weak art direction. Procedural primitives alone will look like a demo, not four worlds.

**Mitigation:**

- Decide the art strategy in Phase 02: create in Blender, commission, or use a 2.5D/baked approach.
- Build one room to the target quality before committing to four.
- Use modular kits and shared materials to control cost.
- Keep a fallback per room: poster, parallax layers, or baked video with a live camera layer.
- Do not promise a fully 3D room until the vertical slice proves it.

**Early warning:** No art direction approved by Phase 03; asset count or texture budget grows without review.

**Trigger:** Phase 04 art gate → if quality or budget fails, reduce dimensionality, not the number of rooms.

---

### R-04 — Mobile performance misses budget

| Field | Value |
|---|---|
| Likelihood | 4 |
| Impact | 5 |
| Score | 20 — Critical |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Four WebGL rooms with particles, postprocessing, and audio can exceed mobile GPU/memory budgets. The provisional budgets (≤150 draw calls, ≤250k triangles desktop, ≤120k mobile) are untested.

**Why it matters:** A portfolio that stutters or crashes on a phone loses a large share of visitors and contradicts the quality claim.

**Mitigation:**

- Treat mobile as a first-class tier from the first prototype.
- Cap DPR; use `PerformanceMonitor`; provide low/static tiers.
- Instance, merge, bake, compress; measure `renderer.info`.
- Test on a real mid-tier Android and an iPhone, not only emulation.
- Keep one postprocessing composer maximum; cut effects before cutting content.
- Allow a room to fall back to video/stills if it cannot meet budget.

**Early warning:** Frame time > 33 ms on the reference mobile; texture memory > 80 MB; context loss.

**Trigger:** Phase 07 performance gate → if the full experience cannot hold 30 fps on the reference mobile, ship the lite tier as the default there and document it.

---

### R-05 — Scope and schedule overrun

| Field | Value |
|---|---|
| Likelihood | 4 |
| Impact | 5 |
| Score | 20 — Critical |
| Response | Mitigate + avoid |
| Owner | Joint |

**Description:** The reference productions (Lusion, Bruno Simon) took roughly a year. AFTERWORLD adds four independent rooms, per-room audio, an entrance, a finale, and accessibility. The schedule and budget are unknown.

**Why it matters:** An unfinished four-room experience is worse than a finished, narrower one. Scope creep is the default failure mode of ambitious portfolios.

**Mitigation:**

- Vertical slice first: Gate + Room 01 end-to-end.
- Freeze the room contract before building Rooms 02–04.
- Cut optional effects, not core rooms or accessibility.
- Define phase gates with explicit exit criteria; do not start the next phase early.
- Keep a "cut list" ranked by cost and emotional value.
- Re-estimate after the slice with measured data.

**Early warning:** More than one room in progress; new features added before the slice passes; gates skipped.

**Trigger:** Phase 07 schedule review → reduce effects and transitions; keep four rooms, four links, and the narrative.

---

### R-06 — Accessibility failure

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 4 |
| Score | 12 — High |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Immersive sites often score poorly on accessibility (Noomo Beat 6.8/10, EDOLUS 7.2/10 on Awwwards Dev Award). A canvas-first build can easily hide content, trap focus, ignore reduced motion, or make audio uncontrollable.

**Why it matters:** Accessibility is a stated pillar and a gate criterion. It is also a legal and ethical requirement.

**Mitigation:**

- DOM-first content; canvas is `aria-hidden` or concisely labeled.
- Keyboard path tested from the first slice.
- Reduced motion mapped to crossfades, not an afterthought.
- Persistent, labeled sound control.
- axe + manual screen reader + keyboard + zoom/reflow at Phase 06.
- No "accessibility overlay" shortcuts.

**Early warning:** Content exists only in canvas; focus lost after room change; audio control hidden on mobile.

**Trigger:** Phase 06 accessibility gate → any critical/serious issue blocks the next gate.

---

### R-07 — Audio autoplay and state bugs

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 3 |
| Score | 9 — Medium |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Browsers block audible autoplay; `AudioContext` starts suspended; iOS requires a gesture; media-element sources can conflict with Web Audio; rapid room changes can stack gains or leave the wrong track playing.

**Why it matters:** A surprise blast of sound or a silent "sound on" state breaks trust.

**Mitigation:**

- Gate choice is the only initial audio gesture.
- Explicit audio state machine with tests.
- Crossfade idempotence; debounce rapid changes.
- Pause/duck on tab hide; never auto-resume a suspended context.
- Catch `play()` rejection and expose a retry.
- Real-device audio tests on iOS Safari and Android Chrome.

**Early warning:** UI says playing but no sound; both tracks audible; unhandled promise rejection.

**Trigger:** Phase 02 audio prototype → fix before building four tracks around it.

---

### R-08 — Safari/iOS instability

| Field | Value |
|---|---|
| Likelihood | 4 |
| Impact | 4 |
| Score | 16 — Critical |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Lenis documents Safari 60 fps caps, low-power mode at 30 fps, fixed-position lag on older macOS, and `syncTouch` issues on iOS < 16. iOS Safari has stricter audio, memory, and WebGL behavior. Safari is a primary mobile target.

**Why it matters:** A broken iPhone experience is a visible failure for a portfolio audience.

**Mitigation:**

- Test Safari/iOS in the first vertical slice.
- No `syncTouch` in v1.
- Native touch scroll; avoid scroll hijacking.
- Keep memory low; test context loss.
- Use media elements for long audio; test the gesture unlock.
- Provide the lite path if WebGL fails.

**Early warning:** Sticky canvas jitter; audio silent after gesture; context lost on room transition; 30 fps cap in low-power mode.

**Trigger:** Phase 02 device test → adjust scroll/audio architecture before multiplying rooms.

---

### R-09 — WebGL context loss and memory pressure

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 4 |
| Score | 12 — High |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Mobile GPUs can lose the WebGL context under memory pressure or backgrounding. Three.js does not automatically dispose geometries, materials, or textures. Four rooms with cached assets can exceed memory if disposal is incomplete.

**Why it matters:** A black canvas or a crashed tab is a hard failure with no recovery.

**Mitigation:**

- Listen for `webglcontextlost`/`restored`.
- Dispose non-shared resources on room exit; reference-count shared assets.
- Cap texture size and count; use compressed textures.
- Provide a non-blocking fallback with poster and content.
- Test three full loops and compare `renderer.info`.

**Early warning:** Texture/geometry counts grow monotonically; context lost after two rooms.

**Trigger:** Phase 07 soak test → fix leaks before launch.

---

### R-10 — Asset pipeline complexity and decode cost

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 3 |
| Score | 9 — Medium |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Draco/Meshopt decoders and KTX2 transcoders add requests, configuration, and CPU decode time. Compression can reduce bytes while increasing time-to-first-frame. Four rooms may drift into different pipelines.

**Why it matters:** The pipeline is supposed to make the experience faster, not add a failure point.

**Mitigation:**

- Choose one geometry compression path and document it.
- Self-host decoders; test CORS and CSP.
- Measure total load time and first frame, not only file size.
- Script the pipeline; no hand-tuned per-room exports.
- Keep an uncompressed development path for debugging.

**Early warning:** Decoder 404; long decode task; inconsistent asset sizes across rooms.

**Trigger:** Phase 02 pipeline spike → simplify if complexity outweighs gains.

---

### R-11 — Originality and legal challenge

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 5 |
| Score | 10 — High |
| Response | Avoid + mitigate |
| Owner | User |

**Description:** The brief is inspired by the experiential feeling of ASTROWORLD. There is a risk of unintentionally reproducing protected branding, artwork, trade dress, likeness, or music.

**Why it matters:** A cease-and-desist or public accusation would damage the portfolio more than any visual gain.

**Mitigation:**

- Original names, palettes, environments, models, and sound.
- No logos, mascots, costumes, park layouts, or artist likeness.
- Provenance log for references and assets.
- Legal review before public launch.
- If a reference is close, change it; "inspired by" is not a license.

**Early warning:** A room reads as a direct homage; an asset's source is unclear; a track has no license.

**Trigger:** Phase 08 legal gate → unresolved concern blocks launch.

---

### R-12 — SPA loses SEO and no-JS content

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 4 |
| Score | 12 — High |
| Response | Mitigate |
| Owner | Implementation |

**Description:** A client-rendered Vite SPA can ship an empty HTML shell. Project content, links, and metadata may be invisible to crawlers or visitors without JavaScript.

**Why it matters:** The portfolio must be discoverable and shareable; the content layer is also the accessibility fallback.

**Mitigation:**

- Author/prerender the semantic shell with title, description, and project list.
- Keep content in the initial HTML; hydrate the experience around it.
- Test with JavaScript disabled.
- Validate metadata and link previews.
- Add `robots.txt`, `sitemap.xml`, and JSON-LD in Phase 08.

**Early warning:** View-source shows no project content; social preview is blank.

**Trigger:** Phase 07 SEO check → prerender or static-generate the content layer before launch.

---

### R-13 — Reduced-motion implementation drift

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 3 |
| Score | 9 — Medium |
| Response | Mitigate |
| Owner | Implementation |

**Description:** The full-motion and reduced-motion paths can diverge until reduced motion becomes a broken second experience. Lenis disables smoothing by default, but the 3D layer must also honor the preference and the in-app toggle.

**Why it matters:** Reduced motion is a required mode, not a fallback for a minority.

**Mitigation:**

- Same progress model for both paths; only the mapping changes.
- `gsap.matchMedia()` variants; no duplicated narrative.
- Test both paths at every gate.
- In-app toggle persists and applies without reload.
- Visual snapshots for reduced-motion states.

**Early warning:** Reduced motion still has camera flights; content order differs; toggle requires reload.

**Trigger:** Phase 06 accessibility gate → fix before launch.

---

### R-14 — Photosensitivity and flashing

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 5 |
| Score | 10 — High |
| Response | Avoid + mitigate |
| Owner | Implementation |

**Description:** The CIRCUIT room's glitch/neon language and room transitions could exceed three flashes per second or create large-area luminance changes.

**Why it matters:** Photosensitive seizures are a serious harm; WCAG 2.2 SC 2.3.1 is a hard requirement.

**Mitigation:**

- Cap flashes at three per second; measure with a frame analysis.
- Avoid full-screen white flashes.
- Provide reduced motion and a static alternative.
- Review transitions frame by frame.
- Add a warning only if an intense sequence cannot be removed; ideally remove it.

**Early warning:** Strobe-like transition; rapid luminance oscillation in a shader.

**Trigger:** Phase 04/06 review → any violation blocks the effect.

---

### R-15 — Dependency or license change

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 3 |
| Score | 6 — Medium |
| Response | Mitigate |
| Owner | Implementation |

**Description:** GSAP's free license could change; Three.js releases frequently with breaking changes; R3F/Drei majors can lag React; a dependency may change license.

**Why it matters:** A forced migration late in the project is expensive.

**Mitigation:**

- Pin exact versions and commit the lockfile.
- Record licenses in a register.
- Review upgrades deliberately; no automatic major updates.
- Keep animation/audio behind small internal interfaces to reduce lock-in.
- Re-check GSAP terms before release.

**Early warning:** Major release with breaking changes; license text change; security advisory.

**Trigger:** Any upgrade that touches rendering, audio, or scroll → run the full E2E suite.

---

### R-16 — Hosting, headers, or CSP misconfiguration

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 3 |
| Score | 6 — Medium |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Static hosts differ in header support, caching, and redirects. A strict CSP can block the KTX2/Draco decoder or inline bootstrap; a loose CSP weakens security.

**Why it matters:** Misconfiguration can break the experience in production or expose it to injection.

**Mitigation:**

- Decide hosting in Phase 08; verify header support.
- Test CSP in staging with real assets.
- Self-host decoders and fonts.
- Use hashed filenames and immutable caching.
- Document the exact headers and rollback.

**Early warning:** CSP violation in console; decoder blocked; stale asset after deploy.

**Trigger:** Phase 08 staging → fix before public launch.

---

### R-17 — Font licensing or loading failure

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 3 |
| Score | 6 — Medium |
| Response | Mitigate |
| Owner | User |

**Description:** A display face may be licensed for desktop but not web, or may be too large for the budget.

**Mitigation:** Verify web license; self-host WOFF2; subset; `font-display: swap`; keep a system-font fallback that preserves the layout.

**Trigger:** Phase 05 content/asset freeze.

---

### R-18 — Audio loudness or clipping

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 3 |
| Score | 6 — Medium |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Tracks from different sources can have different loudness; crossfades can clip; phone speakers mask bass.

**Mitigation:** Normalize to −14 LUFS ±1, true peak ≤ −1 dBTP; test on phone speakers and headphones; use gain staging, not normalized file volume alone.

**Trigger:** Phase 02 audio prototype and Phase 05 audio review.

---

### R-19 — Single-maintainer bus factor

| Field | Value |
|---|---|
| Likelihood | 4 |
| Impact | 3 |
| Score | 12 — High |
| Response | Mitigate |
| Owner | Joint |

**Description:** The project may be built and maintained by one developer with AI assistance. Documentation, tests, and a simple stack are the only continuity.

**Mitigation:** Keep the architecture layered and documented; write tests for pure logic; avoid exotic dependencies; document the asset pipeline; keep a README with setup and deploy steps.

**Trigger:** Any handoff or long pause.

---

### R-20 — Privacy or analytics drift

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 4 |
| Score | 8 — Medium |
| Response | Avoid + mitigate |
| Owner | User |

**Description:** A request for "just add analytics" late in the project could introduce cookies, consent, and third-party scripts that contradict the privacy position.

**Mitigation:** Default to none; require a written decision, privacy review, and consent design before adding any measurement; prefer aggregate, cookieless options if approved.

**Trigger:** Phase 08.

---

### R-21 — Content-theme mismatch

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 3 |
| Score | 9 — Medium |
| Response | Mitigate |
| Owner | Joint |

**Description:** The provisional room themes (desert, water, neon, garden) may not fit the real projects, forcing the work into an unrelated aesthetic.

**Mitigation:** Treat themes as hypotheses; derive each room from the project's own world; keep the registry theme-agnostic; approve art direction after content is known.

**Trigger:** Phase 02/03 content and art review.

---

### R-22 — Scope creep from CMS, fifth room, or personalization

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 3 |
| Score | 9 — Medium |
| Response | Avoid |
| Owner | User |

**Description:** "While we're here" requests for a CMS, a fifth room, AI personalization, or a blog can derail v1.

**Mitigation:** Non-goals are explicit; any addition requires a scope decision and a gate impact assessment; the fifth-room test is a fixture, not a commitment to ship five rooms.

**Trigger:** Any new feature request after Gate 01.

---

### R-23 — Decoder/CDN/CORS failure

| Field | Value |
|---|---|
| Likelihood | 2 |
| Impact | 3 |
| Score | 6 — Medium |
| Response | Mitigate |
| Owner | Implementation |

**Description:** Draco/Meshopt/KTX2 decoders loaded from a third-party CDN can fail, be blocked by CSP, or violate the privacy position.

**Mitigation:** Self-host decoders; set correct MIME types and cache headers; test with the production CSP; keep a no-compression fallback for development.

**Trigger:** Phase 02 pipeline and Phase 08 staging.

---

### R-24 — Performance claims without measurement

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 3 |
| Score | 9 — Medium |
| Response | Avoid |
| Owner | Implementation |

**Description:** It is easy to claim "60 fps" or "accessible" without traces, device tests, or audits. This document set explicitly forbids that.

**Mitigation:** Every performance claim links to a trace, a Lighthouse report, or a device note. Every accessibility claim links to an axe report and a manual checklist. No screenshots of a desktop GPU as proof of mobile readiness.

**Trigger:** Any phase report.

---

### R-25 — Gate delays and decision latency

| Field | Value |
|---|---|
| Likelihood | 3 |
| Impact | 3 |
| Score | 9 — Medium |
| Response | Mitigate |
| Owner | Joint |

**Description:** Eight gated phases require timely approvals. Ambiguous feedback or delayed content can stall the project.

**Mitigation:** Each gate report states the exact decision needed, the default recommendation, and the impact of delay. Timebox reviews. Keep a decision log.

**Trigger:** A gate waits more than one review cycle.

---

## 5. Constraints

Constraints are fixed by the brief, the environment, or the law. They are not risks to debate unless the user changes them.

| ID | Constraint | Source | Consequence |
|---|---|---|---|
| C-01 | No implementation or Phase 02 work before Gate 01 approval | User process | Phase 01 is documentation only |
| C-02 | No public deployment without explicit approval | User process | Phase 08 requires sign-off |
| C-03 | No backend unless research proves a requirement | User brief | Static frontend; no API/CMS |
| C-04 | No audible autoplay | User brief + browser policy | Gate choice; silent path |
| C-05 | No copyrighted ASTROWORLD assets, branding, or existing site designs | User brief + law | Original art, names, and sound only |
| C-06 | Repository is empty and not a Git repository | Environment | Phase 02 initializes Git with approval |
| C-07 | Static hosting is the working assumption | Research | No server runtime; CDN headers/caching |
| C-08 | WebGL2 is the rendering baseline | Research | No WebGPU-only features |
| C-09 | English only for v1 | Scope | Content model stays localization-friendly |
| C-10 | No analytics or third-party tracking by default | Privacy position | No field data unless approved later |
| C-11 | Node 26.13.1 / npm 11.20.0 available; one static app | Environment | npm + lockfile; no monorepo |
| C-12 | One developer plus AI assistance; schedule and budget unknown | Assumption | Scope must be cuttable; docs and tests matter |
| C-13 | Project content, audio, and 3D art are external inputs | Assumption | Gates depend on user-supplied material |
| C-14 | Real-device testing is required for performance claims | Quality policy | Emulation alone is not evidence |
| C-15 | Local music files are development assets only | User brief | No public launch without license |
| C-16 | Legal/originality review before public launch | Quality policy | Phase 08 blocker |
| C-17 | No service worker in v1 | Scope | Avoid caching bugs; static host caching only |
| C-18 | Browser baseline: Chrome/Edge/Firefox 120+, Safari 17+, iOS Safari 17+, Chrome Android 120+ | Research | Feature detection; lite fallback |
| C-19 | Performance and accessibility budgets are provisional until measured | Research | Phase 02/07 must validate or revise |
| C-20 | No fake loading, no scroll hijacking, no dead ends | Product principles | Design and test requirements |

---

## 6. Assumptions and validation status

| ID | Assumption | Status | Validation |
|---|---|---|---|
| A1 | Four real projects with live HTTPS URLs will be supplied before content freeze | Unvalidated | Content packet; build validation rejects placeholders |
| A2 | Four soundtracks with documented licenses will be supplied | Unvalidated | License register; Phase 05 gate |
| A3 | Original 3D art can be created or commissioned | Unvalidated | Phase 02 art strategy decision |
| A4 | A static frontend is sufficient; no backend is required | Validated by research | No dynamic requirement found |
| A5 | Target browsers support WebGL2 | Validated | 97.29% global support; feature detection + fallback |
| A6 | English is the only v1 language | Assumed | User confirmation |
| A7 | Real mobile hardware is available for testing | Unvalidated | Device matrix approval |
| A8 | No analytics or third-party trackers are required for v1 | Assumed | Phase 08 decision |

If any assumption becomes false, the affected requirements and risks must be updated before the next gate.

---

## 7. Open decisions blocking progress

These are consolidated from the functional, technical, and experience documents. Each needs an owner and a decision point.

| ID | Decision | Owner | Needed by | Current status |
|---|---|---|---|---|
| OD-01 | Final project names, URLs, copy, screenshots, credits | User | Phase 02 content freeze | Missing |
| OD-02 | Final soundtracks and licenses | User | Phase 02 audio prototype | Missing |
| OD-03 | Final wordmark and brand assets | User | Phase 02 entrance prototype | Missing |
| OD-04 | 3D art strategy: create, commission, or 2.5D | User + implementation | Phase 02 planning | Open |
| OD-05 | Reference device/browser matrix | User | Phase 02 performance plan | Proposed, unapproved |
| OD-06 | Analytics/privacy choice | User | Phase 08 | Default: none |
| OD-07 | Hosting provider | User | Phase 08 | Open |
| OD-08 | Whether a fifth room is planned soon | User | Phase 03 architecture | Open |
| TD-01 | Draco vs Meshopt per asset class | Implementation | Phase 02 pipeline spike | Open |
| TD-02 | Quality-tier thresholds | Implementation | Phase 02 device test | Open |
| TD-03 | Whether postprocessing ships in v1 | User + implementation | Phase 04 | Open |
| TD-04 | Crossfade curve and loudness target | Implementation | Phase 02 audio prototype | Proposed |
| TD-08 | Final scene contract | Implementation | Phase 03 | Proposed |
| TD-09 | Font licensing and type pair | User | Phase 02/05 | Open |
| ED-01 | Final themes vs placeholder rooms | User | Phase 02 content freeze | Open |
| ED-02 | Narrator/voice-over | User | Phase 02 audio plan | Open |
| ED-03 | Transition motifs per room pair | Implementation | Phase 03 art direction | Open |
| ED-04 | Combined finale theme or new track | User + implementation | Phase 02 audio prototype | Open |
| ED-05 | Room index pattern (overlay vs rail) | Implementation | Phase 03 UI design | Open |
| ED-06 | Poster art style for lite/fallback | User + implementation | Phase 02 | Open |
| ED-07 | Backstage/build-notes layer in v1 | User | Phase 05 content | Open |

Until these are resolved, the documents define a contract with placeholders, not a content-complete product.

---

## 8. Decision log

| ID | Decision | Status | Date | Rationale |
|---|---|---|---|---|
| D-01 | Phase 01 is discovery, research, and requirements only | Accepted | 2026-12-01 | User process; no implementation before approval |
| D-02 | Original concept only; no ASTROWORLD assets or branding | Accepted | 2026-12-01 | Legal and ethical boundary |
| D-03 | WebGL2 baseline; WebGPU deferred | Accepted | 2026-12-01 | Support and risk |
| D-04 | React + Vite + TypeScript strict | Accepted | 2026-12-01 | Fit and maintainability |
| D-05 | R3F + selective Drei | Accepted | 2026-12-01 | Declarative scene graph; ecosystem |
| D-06 | GSAP + ScrollTrigger + Lenis | Accepted | 2026-12-01 | One animation/scroll system; free license |
| D-07 | Native Web Audio + streaming media elements | Accepted | 2026-12-01 | Crossfade control; long tracks |
| D-08 | Zustand for experience state | Accepted | 2026-12-01 | Small, typed, no server state |
| D-09 | Typed registry + Zod build-time validation | Accepted | 2026-12-01 | Extensibility; no CMS |
| D-10 | No backend, no CMS, static deployment | Accepted | 2026-12-01 | No proven requirement |
| D-11 | No analytics or third-party tracking by default | Accepted | 2026-12-01 | Privacy position |
| D-12 | No Theatre.js or Motion in v1 | Accepted | 2026-12-01 | Stale/duplicate systems |
| D-13 | CSS Modules + custom properties; no Tailwind | Accepted | 2026-12-01 | Small bespoke UI; shared tokens |
| D-14 | No router; History API + fragment | Accepted | 2026-12-01 | One continuous document |
| D-15 | Static CDN hosting assumed | Provisional | 2026-12-01 | Phase 08 decision |
| D-16 | GSAP license recorded as free-for-all, not OSI | Accepted | 2026-12-01 | Legal clarity |

---

## 9. Contingency plans

| Scenario | Response | What is preserved | What is cut |
|---|---|---|---|
| No 3D art by Phase 04 | Switch affected rooms to 2.5D parallax, poster, or baked video with a live camera layer | Four rooms, narrative, sound, project content | Real-time geometry, some camera freedom |
| Mobile cannot hold 30 fps | Default low-end devices to lite/static tier; reduce DPR, particles, post FX | Content, links, audio, narrative | Full-motion 3D on low-end hardware |
| Audio licensing unresolved | Do not launch publicly; use CC0/commissioned placeholders in development only | Development progress | Public release |
| Content missing at Phase 05 | Block launch; keep fixtures in a development build | Technical progress | Production content, launch |
| Schedule tight | Cut postprocessing, secondary particles, extra transitions; keep the four-room arc | Entrance, four rooms, finale, CTA, accessibility | Decorative effects |
| Safari broken | Native touch scroll; simpler audio path; lite fallback | iOS access to content | Smoothing, some audio features |
| WebGL unavailable | Lite/text journey with posters and full content | Everything that matters | 3D spectacle |
| Legal concern | Replace the asset/name; re-review; delay launch if needed | The concept | The offending element |
| Accessibility issue late | Freeze features and fix; no launch with critical/serious violations | Quality bar | Schedule |
| Performance budget exceeded | Optimize, lazy-load, reduce effects; revise only with measured evidence and approval | Experience | Bytes/effects, not content |

---

## 10. Risk review process

At every phase gate:

1. Re-score the top five risks with new evidence.
2. Add any new risk discovered in the phase.
3. Close risks that are resolved; record why.
4. Confirm every critical risk has an owner and a mitigation.
5. Update the decision log.
6. Include the risk summary in the phase report.

A phase report that says "no risks" is treated as incomplete.

---

## 11. Gate 01 risk checklist

| Check | Status |
|---|---|
| Critical risks identified with owners | Pass |
| Mitigations are actionable, not generic | Pass |
| Constraints are separated from risks | Pass |
| Assumptions have validation status | Pass |
| Open decisions are consolidated and owned | Pass |
| Contingency plans cover content, art, audio, performance, and legal failure | Pass |
| Legal/originality boundary is explicit | Pass |
| No implementation has started | Pass |
| No public deployment exists | Pass |

**Recommendation:** PASS for Gate 01, subject to user approval and resolution of the open content, audio, art, device, hosting, and analytics decisions above.

**No implementation has started. No package files, source code, assets, or deployment configuration exist in the repository.**
