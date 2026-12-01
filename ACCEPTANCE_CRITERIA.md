# AFTERWORLD — Acceptance Criteria

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Scope | Gate 01 sign-off, phase gates, v1 definition of done, verification scripts |
| Implementation status | Not started |
| Evidence rule | No criterion passes without attached evidence |

---

## 1. Purpose and evidence standard

This document defines what "done" means at Gate 01 and at every later gate. It converts the requirements into observable checks so that no phase can pass on opinion alone.

### 1.1 Pass rules

A criterion passes only when:

- the check was executed on the defined device, browser, and network;
- the result is recorded with a date, environment, and version;
- the evidence is attached or linked (trace, report, screenshot, recording, log);
- a reviewer other than the implementer can reproduce it.

A criterion fails when:

- it was not executed;
- it was executed on a different environment than specified without disclosure;
- the result is ambiguous;
- the evidence is a claim rather than a measurement.

### 1.2 Evidence types

| Type | Examples |
|---|---|
| Automated report | Playwright HTML report, axe JSON, Lighthouse JSON, bundle manifest |
| Trace | Chrome performance trace, Safari timeline, `renderer.info` capture |
| Visual | Screenshot or recording at a named state and viewport |
| Manual checklist | Signed keyboard, screen reader, reduced-motion, or device pass |
| Document | License register, content packet, legal review, decision log |

### 1.3 Test identifiers

- `AC-xx` — acceptance scenario in this document.
- `FR-xxx` — functional requirement.
- `NFR-xxx` — non-functional requirement.
- `R-xx` — risk in `RISKS_AND_CONSTRAINTS.md`.

---

## 2. Gate 01 acceptance — Phase 01

### 2.1 Required deliverables

| # | Deliverable | File | Status |
|---:|---|---|---|
| 1 | Product vision | `PRODUCT_VISION.md` | Complete |
| 2 | Research report with real examples and sources | `RESEARCH_REPORT.md` | Complete |
| 3 | Competitive analysis | `COMPETITIVE_ANALYSIS.md` | Complete |
| 4 | Functional requirements | `FUNCTIONAL_REQUIREMENTS.md` | Complete |
| 5 | Non-functional requirements | `NON_FUNCTIONAL_REQUIREMENTS.md` | Complete |
| 6 | Experience map | `EXPERIENCE_MAP.md` | Complete |
| 7 | Tech stack evaluation | `TECH_STACK_EVALUATION.md` | Complete |
| 8 | Risks and constraints | `RISKS_AND_CONSTRAINTS.md` | Complete |
| 9 | Acceptance criteria | `ACCEPTANCE_CRITERIA.md` | This document |

### 2.2 Gate criteria

| Criterion | Evidence | Status |
|---|---|---|
| Vision is specific, original, and bounded | `PRODUCT_VISION.md` sections 1–13 | Pass |
| Research uses real, citable examples | `RESEARCH_REPORT.md` sources R1–R29; `COMPETITIVE_ANALYSIS.md` C1–C7 | Pass |
| Technology choices are justified and alternatives rejected | `TECH_STACK_EVALUATION.md` ADR-001–ADR-017 | Pass |
| Visitor journey is complete: entrance, four rooms, transitions, finale, replay/exit | `EXPERIENCE_MAP.md` sections 4–10 | Pass |
| Requirements are testable and prioritized | `FUNCTIONAL_REQUIREMENTS.md` FR-101–FR-1004; `NON_FUNCTIONAL_REQUIREMENTS.md` | Pass |
| Risks, constraints, assumptions, and unknowns are documented | `RISKS_AND_CONSTRAINTS.md` sections 4–7 | Pass |
| Accessibility, performance, security, and legal implications are addressed | NFR sections 3–8; risks R-04, R-06, R-11, R-16 | Pass |
| No implementation, package install, build, or deployment has started | Repository inspection: only Markdown files | Pass |
| Open decisions are owned and scheduled | `RISKS_AND_CONSTRAINTS.md` section 7 | Pass |
| User approves Gate 01 | User message / sign-off | **Pending** |

### 2.3 Gate 01 result

**Recommendation: PASS**, conditional on the user's approval and acceptance of the open content, audio, art, device, hosting, and analytics decisions.

**No implementation has started. No package files, source code, assets, or deployment configuration exist in the repository.**

---

## 3. Phase gate map

The eight-phase process is gated. A phase may not start until the previous gate is approved.

| Gate | Phase | Entry criteria | Exit criteria | Evidence |
|---|---|---|---|---|
| G1 | 01 — Discovery, research, requirements | Repository inspected; brief understood | Nine documents complete; no implementation; user approval | This document, section 2 |
| G2 | 02 — Technical prototype and vertical slice | G1 approved; content packet started; audio/art strategy chosen | Gate + Room 01 end-to-end on desktop and one real phone; audio consent, scroll, reduced motion, keyboard, and performance measured | Prototype report, traces, device notes, screenshots |
| G3 | 03 — Architecture and extensibility | G2 approved | Room registry, scene contract, state/audio boundaries, URL model, and fifth-room fixture proven | Architecture doc, fixture test, dependency graph |
| G4 | 04 — Art direction, scenes, and motion | G3 approved; four themes approved | Four distinct room identities, transitions, finale composition, and quality tiers reviewed | Visual captures, scene budgets, animation review |
| G5 | 05 — Content, audio, and narrative | G4 approved; content packet and licensed audio delivered | 4/4 rooms content-complete; credits and licenses complete; copy reviewed | Content checklist, license register, link validation |
| G6 | 06 — Accessibility and inclusive design | G5 approved | WCAG 2.2 AA manual pass; zero critical/serious axe issues; keyboard, screen reader, reduced motion, zoom/reflow | Axe reports, manual checklists, AT recordings |
| G7 | 07 — Performance, QA, and hardening | G6 approved | Budgets met on reference matrix; E2E green; error states verified; soak test passes; security headers validated | Lighthouse/traces, E2E report, renderer.info, header scan |
| G8 | 08 — Release readiness and deployment | G7 approved; staging verified; legal review complete | Production build, domain/HTTPS, rollback plan, final sign-off; explicit approval to deploy | Launch checklist, staging report, sign-off |

A gate can pass with documented limitations only if the limitation does not violate a P0 requirement and the user approves it explicitly.

---

## 4. v1 definition of done

The product is v1-complete only when all of the following are true.

### 4.1 Experience

- [ ] A boot state renders a meaningful poster and project list before WebGL.
- [ ] The gate offers "Enter with sound" and "Enter silently," both usable by keyboard and pointer.
- [ ] No audible audio plays before a gesture.
- [ ] The entrance is skippable.
- [ ] Four project rooms exist, each with a distinct visual and sonic identity.
- [ ] Scroll drives a deterministic, reversible room timeline.
- [ ] Room transitions are authored, not accidental cuts.
- [ ] The finale resolves the journey and presents the project index, contact, credits, and replay.
- [ ] The room index and next/previous navigation work from every experience state.
- [ ] Every room has a visible, keyboard-focusable "Visit [Project]" link.
- [ ] Reduced-motion, lite, and no-WebGL paths preserve all content and links.
- [ ] No dead ends, scroll traps, or fake loading.

### 4.2 Content

- [ ] 4/4 rooms have all required fields from `FUNCTIONAL_REQUIREMENTS.md` section 5.
- [ ] All project URLs are HTTPS, live, and validated.
- [ ] All images have appropriate alt text or are marked decorative.
- [ ] Credits and licenses are complete for music, fonts, 3D assets, and tools.
- [ ] No placeholders (`TBD`, `#`, empty) remain in production content.
- [ ] Copy is accurate; no fabricated achievements or technologies.

### 4.3 Audio

- [ ] Each room has a licensed soundtrack associated with its registry entry.
- [ ] Crossfades work without stacking or clipping.
- [ ] A persistent, labeled sound control is present in every state.
- [ ] Mute/volume state is programmatically exposed.
- [ ] Audio pauses/ducks when the tab is hidden.
- [ ] Audio failure continues silently with a notice and retry.
- [ ] "Enter silently" is a complete experience.

### 4.4 Accessibility

- [ ] WCAG 2.2 Level AA target met.
- [ ] Zero critical or serious axe violations on shell, gate, rooms, index, finale, fallback, and lite.
- [ ] Keyboard-only journey completed.
- [ ] Screen reader journey completed (NVDA and VoiceOver).
- [ ] Reduced motion works via OS preference and in-app toggle.
- [ ] Focus visible on every control; focus returns after overlays.
- [ ] 200% zoom and 320 CSS px reflow pass.
- [ ] Contrast passes over every room background.
- [ ] No more than three flashes per second.
- [ ] The canvas is not the only representation of content.

### 4.5 Performance

- [ ] Entrance interactive ≤ 3.0 s desktop / ≤ 4.0 s mobile Fast 4G.
- [ ] LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75 (lab + field where approved).
- [ ] Desktop 60 fps target; mobile 30 fps minimum on reference devices.
- [ ] Draw calls, triangles, texture memory, and shader programs within budget.
- [ ] Initial JS and per-room assets within budget.
- [ ] No long task > 50 ms during ordinary scroll.
- [ ] Memory growth < 10% after three full loops.
- [ ] Lighthouse CI budgets pass.

### 4.6 Reliability and security

- [ ] WebGL unavailable → lite journey.
- [ ] Context loss → notice + retry/lite.
- [ ] Asset failure → poster + navigation.
- [ ] Audio failure → silent continuation + retry.
- [ ] No unhandled exceptions in E2E.
- [ ] HTTPS, HSTS, CSP, referrer policy, permissions policy verified.
- [ ] No third-party requests; decoders, fonts, audio self-hosted.
- [ ] Dependency audit and license register complete.

### 4.7 SEO and sharing

- [ ] Title, description, canonical, Open Graph, Twitter metadata present in initial HTML.
- [ ] Four project titles, summaries, and links crawlable without JavaScript.
- [ ] JSON-LD valid; no fabricated claims.
- [ ] `robots.txt` and `sitemap.xml` correct.
- [ ] 1200×630 social image legible and < 300 KB.

### 4.8 Extensibility

- [ ] Room registry drives nav, scroll, audio, preload, finale, index, and SEO.
- [ ] A fifth-room fixture appears everywhere with no core-code edits.
- [ ] Build fails on duplicate IDs, missing fields, invalid URLs, missing assets, or missing licenses.
- [ ] Scene modules are registered by ID, not a string switch in core code.

### 4.9 Operations

- [ ] README documents setup, build, test, asset pipeline, and deployment assumptions.
- [ ] Production build is reproducible from a lockfile.
- [ ] Rollback path is documented.
- [ ] No secrets in the repository or client bundle.
- [ ] User has explicitly approved public deployment.

---

## 5. Requirement verification matrix

### 5.1 Functional requirements

| Requirement group | Primary verification | Evidence |
|---|---|---|
| FR-100 Boot and entrance | Playwright E2E; slow-network test; no-JS test | E2E report, network waterfall, screenshot |
| FR-200 Rooms and content | Content validation tests; E2E; axe | Build report, E2E, axe JSON |
| FR-300 Scroll and navigation | E2E; keyboard pass; reduced-motion pass; INP trace | Playwright, manual checklist, trace |
| FR-400 Audio | Unit tests with mocked context; E2E; real-device audio | Vitest report, device recording, state log |
| FR-500 CTA and finale | E2E link checks; keyboard pass | Playwright, link checker |
| FR-600 Accessibility | axe; manual keyboard, screen reader, zoom/reflow | Axe JSON, checklists, recordings |
| FR-700 Fallbacks | Fault injection: WebGL off, context loss, 404, audio block | E2E report, screenshots |
| FR-800 Content and extensibility | Unit validation; fifth-room fixture E2E | Test report, fixture diff |
| FR-900 SEO and sharing | Build checks; no-JS crawl; preview validator | HTML capture, validator output |
| FR-1000 Content operations | Negative tests: placeholder URL, missing license | Build failure logs |

### 5.2 Non-functional requirements

| Requirement group | Primary verification | Evidence |
|---|---|---|
| NFR-P01–P11 Loading | Lighthouse CI; PerformanceObserver; cold-run median | Lighthouse JSON, timing marks |
| NFR-P12–P22 Runtime | Chrome/Safari traces; `renderer.info`; soak test | Traces, JSON captures |
| NFR-P23–P34 Assets | Bundle manifest; network waterfall | Manifest, budget check |
| NFR-A01–A08 Audio quality | Measurement + listening; device test | Loudness report, recordings |
| Accessibility 4.x | axe + manual AT matrix | Reports, checklists |
| Compatibility 5.x | Browser/device matrix | Device notes |
| Reliability 7.x | Fault injection + soak | E2E, logs |
| Security/privacy 8.x | Header scan; network audit; dependency audit | Scan output, audit report |
| SEO 9.x | Validators + crawl | Reports |
| Maintainability 10.x | Lint, typecheck, review, dependency graph | CI logs |
| Testability 11.x | Test mode + CI suite | CI run |

### 5.3 Traceability rule

Every P0 requirement must have at least one automated or manual check. A requirement with no verification method is incomplete and must be revised before the gate that owns it.

---

## 6. Manual acceptance scenarios

Each scenario is executed on the reference environment stated. Attach evidence. A scenario fails if any expected result is not observed.

### AC-01 — First visit with sound

**Preconditions:** Fresh profile, no cache, audio enabled, desktop Chrome current.

**Steps:**

1. Open the site.
2. Confirm the page is silent before interaction.
3. Tab to "Enter with sound"; activate it.
4. Confirm audio starts without a second click and the sound control shows playing.
5. Scroll through Room 01; confirm the room track is audible and the entrance drone has resolved.
6. Open the room index; confirm it is operable.
7. Continue to Room 02; confirm a crossfade, not a cut or overlap.

**Expected:** No autoplay; audio starts on gesture; control state is accurate; crossfade is smooth; no console errors.

**Evidence:** Screen recording with audio, console log, audio state log.

---

### AC-02 — First visit silent

**Preconditions:** Fresh profile, desktop Chrome.

**Steps:**

1. Open the site.
2. Activate "Enter silently."
3. Complete the journey to the finale.
4. Enable sound from the persistent control.
5. Confirm the current room's track starts at a sensible point, not the journey start.

**Expected:** Full experience without audio; all content and links available; enabling sound works on gesture; no reload required.

**Evidence:** Recording, state log, screenshot of control states.

---

### AC-03 — Keyboard-only journey

**Preconditions:** Desktop Chrome or Firefox; mouse disconnected or ignored.

**Steps:**

1. Press Tab from the top; confirm the skip link appears first.
2. Reach the gate choices, reduced-motion toggle, and skip control.
3. Enter with sound or silently.
4. Navigate rooms via next/previous and the index.
5. Open and close the index with Enter/Space and Escape; confirm focus returns.
6. Adjust volume with arrow keys.
7. Reach a project CTA and the finale; activate replay.
8. Confirm no keyboard trap and visible focus at every step.

**Expected:** Every function is operable; focus order is logical; focus is always visible; Escape closes overlays.

**Evidence:** Recording, completed checklist, focus screenshots.

---

### AC-04 — Screen reader journey

**Preconditions:** NVDA + Firefox or Chrome on Windows; VoiceOver + Safari on macOS/iOS.

**Steps:**

1. Navigate by headings and landmarks.
2. Confirm the canvas is skipped or concisely labeled.
3. Read Room 01's full dossier and CTA.
4. Use the room index and sound control.
5. Confirm room-change announcements occur only on user action.
6. Reach the finale and project links.

**Expected:** All content is readable; controls have names, roles, and states; no duplicate or noisy announcements; links are announced correctly.

**Evidence:** Screen reader recording, accessibility tree capture, checklist.

---

### AC-05 — Reduced motion

**Preconditions:** OS `prefers-reduced-motion: reduce`; desktop and mobile.

**Steps:**

1. Open the site.
2. Confirm Lenis smoothing is disabled.
3. Enter; confirm a crossfade/cut instead of a camera flight.
4. Scroll each room; confirm no parallax, idle drift, or continuous ambient motion.
5. Toggle the in-app reduced-motion control off/on; confirm it applies without reload and persists.
6. Complete the journey and finale.

**Expected:** Narrative and content intact; no disorienting motion; audio still optional; preference persists.

**Evidence:** Recording, preference screenshots, checklist.

---

### AC-06 — WebGL disabled

**Preconditions:** Browser with WebGL blocked or `?test=no-webgl`.

**Steps:**

1. Open the site.
2. Confirm the lite/text journey appears with a non-blocking notice.
3. Read every room's dossier and poster.
4. Use the room index, CTA, sound control, and finale.
5. Confirm no blank canvas or infinite spinner.

**Expected:** All content and links available; no WebGL dependency; error is explained; retry/lite options work.

**Evidence:** Screenshots, DOM capture, console log.

---

### AC-07 — Context loss

**Preconditions:** Development build with `WEBGL_lose_context` simulation.

**Steps:**

1. Enter Room 01.
2. Force context loss.
3. Confirm a non-blocking notice within one frame.
4. Confirm retry and lite options.
5. Retry; confirm restoration or a clean lite fallback.
6. Confirm scroll position and content remain usable.

**Expected:** No crash; clear recovery; content preserved.

**Evidence:** Recording, console log, screenshots.

---

### AC-08 — Audio failure

**Preconditions:** Block the audio request or simulate `play()` rejection.

**Steps:**

1. Enter with sound.
2. Confirm the failure is caught.
3. Confirm the experience continues silently.
4. Confirm a notice and retry control.
5. Retry after a gesture; confirm recovery or a clear persistent silent state.
6. Confirm navigation and content are unaffected.

**Expected:** No unhandled rejection; no stuck "playing" state; content remains usable.

**Evidence:** Console log, screenshots, state log.

---

### AC-09 — Deep link and history

**Preconditions:** Production-like build.

**Steps:**

1. Open a direct room URL (for example `#room-02`).
2. Confirm the room content and poster are correct, and sound is still opt-in.
3. Use the index to jump to Room 04.
4. Press Back; confirm the previous room is restored without autoplay.
5. Press Forward; confirm the room is restored.
6. Open an unknown room ID; confirm a safe fallback to the index.

**Expected:** Deep links work; back/forward do not trap; no duplicate-history spam; unknown IDs are safe.

**Evidence:** Recording, URL log, screenshots.

---

### AC-10 — Fifth-room fixture

**Preconditions:** Test branch with a fixture fifth room.

**Steps:**

1. Add a fifth registry entry, scene module, poster, soundtrack, and URL.
2. Build; confirm validation passes.
3. Confirm the fifth room appears in the gate/index, scroll journey, audio plan, preload, finale, and SEO.
4. Confirm progress reads "Room 5 of 5."
5. Walk the full journey; confirm no core-code edits were required.

**Expected:** Extensibility works; no layout overflow; no hardcoded four-room assumptions.

**Evidence:** Diff, E2E report, screenshots.

---

### AC-11 — Mobile real device

**Preconditions:** iPhone 13/14 (iOS 17+) and Pixel 6/7 (Android 14+), Fast 4G.

**Steps:**

1. Open the site in Safari/Chrome.
2. Confirm entrance interactive within 4.0 s.
3. Enter with sound; confirm audio unlock works.
4. Scroll each room; confirm touch scroll is native and the canvas is stable.
5. Confirm sound control and index are reachable one-handed.
6. Confirm 30 fps minimum and no context loss.
7. Open a project CTA.
8. Background the tab; confirm audio pauses and does not resume unexpectedly.

**Expected:** Usable, stable, and performant on real hardware; no Safari-specific breakage.

**Evidence:** Device recording, trace, notes with OS/browser versions.

---

### AC-12 — Zoom and reflow

**Preconditions:** Desktop browser at 1280×720; mobile viewport at 320 CSS px.

**Steps:**

1. Set 200% browser zoom.
2. Confirm text is readable and no content is clipped.
3. Set viewport to 320 CSS px.
4. Confirm no horizontal scrolling except essential 2D content.
5. Confirm controls remain reachable and focus visible.

**Expected:** WCAG 1.4.4 and 1.4.10 pass; no overlap or hidden CTAs.

**Evidence:** Screenshots at each state, measurements.

---

### AC-13 — Slow network

**Preconditions:** Slow 4G profile (1.6 Mbps, 150 ms RTT).

**Steps:**

1. Open the site with a cold cache.
2. Confirm the poster and project list appear before the 3D engine.
3. Confirm progress is honest and the page is usable.
4. Confirm the experience offers or selects a lower tier.
5. Confirm no infinite spinner.

**Expected:** Content-first load; usable fallback; honest progress.

**Evidence:** Waterfall, screenshots, timing marks.

---

### AC-14 — JavaScript disabled

**Preconditions:** Browser with JavaScript disabled.

**Steps:**

1. Open the site.
2. Confirm the title, description, four project names, summaries, and links are present.
3. Confirm the no-JS message explains the enhanced experience.
4. Confirm links work.

**Expected:** Content and links are crawlable and readable; no blank page.

**Evidence:** HTML capture, screenshots.

---

### AC-15 — Finale, replay, and exit

**Preconditions:** Full experience, desktop and mobile.

**Steps:**

1. Reach the finale by scroll.
2. Confirm the four project links, contact, credits, and replay.
3. Activate replay; confirm the journey resets cleanly without autoplay.
4. Activate a project link; confirm it opens the correct destination in a new tab with safe rel attributes.
5. Confirm the finale is reachable by a direct skip control.

**Expected:** Clear closure; all links correct; replay clean; no dead end.

**Evidence:** Recording, link check, screenshots.

---

### AC-16 — Flash and photosensitivity review

**Preconditions:** Recorded room transitions and CIRCUIT effects at 60 fps.

**Steps:**

1. Analyze frame-by-frame luminance changes.
2. Count flashes per second in every effect and transition.
3. Confirm no more than three flashes per second.
4. Confirm reduced-motion removes or replaces the effect.
5. Review large-area luminance changes for discomfort.

**Expected:** SC 2.3.1 passes; no harmful strobe; reduced-motion alternative.

**Evidence:** Frame analysis, recording, reviewer sign-off.

---

### AC-17 — Asset failure

**Preconditions:** Block a room GLB or texture request.

**Steps:**

1. Enter the affected room.
2. Confirm one retry, then the poster fallback.
3. Confirm copy, CTA, sound, and next-room navigation remain.
4. Confirm the error is logged without exposing internals to the visitor.

**Expected:** No blank room; graceful degradation; navigation intact.

**Evidence:** Network log, screenshots, console.

---

### AC-18 — Tab visibility and audio pause

**Preconditions:** Audio playing.

**Steps:**

1. Switch to another tab for 10 seconds.
2. Confirm audio pauses or ducks within 250 ms.
3. Return; confirm the UI reflects the true state.
4. Confirm audio does not resume without a user action if the context was suspended.

**Expected:** No background playback; accurate state; no surprise resume.

**Evidence:** Recording, state log.

---

## 7. Automated test requirements

### 7.1 Unit tests (Vitest)

| Area | Required cases |
|---|---|
| Registry validation | Missing required field; duplicate ID; duplicate number; invalid HTTPS URL; placeholder URL; missing poster; missing soundtrack license; unknown `sceneId`; valid five-room fixture |
| Progress mapping | 0, 0.5, 1; reverse scroll; resize; unknown room; clamping |
| Audio state machine | Idle → requesting → playing; mute/unmute; suspended; tab hidden; play rejection; crossfade idempotence; rapid room change |
| Quality selection | Device hints; measured frame rate decline/recovery; manual override |
| URL parsing | Valid room fragment; unknown ID; back/forward state; canonicalization |
| Scene registry | Lookup; missing module; load failure |

### 7.2 E2E tests (Playwright)

- Gate: sound, silent, skip, reduced-motion toggle.
- Journey: each room, next/previous, index, finale, replay.
- Deep link, back/forward, unknown room.
- Keyboard-only path.
- WebGL disabled, context loss, asset 404, audio blocked.
- Fifth-room fixture.
- No console errors or unhandled rejections.
- External links have correct `href`, `target`, and `rel`.

### 7.3 Accessibility scans

- axe on shell, gate, each room dossier, index, finale, fallback, lite.
- Zero critical/serious violations required.
- Moderate/minor violations documented with a fix or an approved exception.
- Manual checks still required; axe alone is not acceptance.

### 7.4 Lighthouse CI

- Performance, accessibility, best practices, SEO categories.
- Budget assertions for LCP, CLS, TBT, JS bytes, image bytes.
- Run against the production build, mobile emulation and desktop.
- Store JSON reports per build.

### 7.5 Visual snapshots

- Gate, each room at 0/50/100%, one transition per pair, finale.
- Desktop 1440×900, mobile 390×844, reduced motion, lite.
- Diff threshold documented; intentional changes reviewed.

### 7.6 CI pipeline

Required checks:

1. Format check.
2. Lint.
3. Typecheck.
4. Unit tests.
5. Production build.
6. Content validation.
7. E2E (Chromium minimum; WebKit/Firefox where available).
8. axe scans.
9. Lighthouse CI.
10. Bundle budget.
11. Dependency audit.

A failing check blocks the gate. It is never skipped or suppressed to make a gate pass.

---

## 8. Performance acceptance

### 8.1 Measurement protocol

- Cold cache for load tests; warm cache noted separately.
- Median of five runs; report min/max.
- Record device, OS, browser version, viewport, DPR, network profile, and build hash.
- Lighthouse lab results and real-device traces are reported separately, never mixed.
- `renderer.info` captured at defined room positions (start, middle, end).
- Audio timing measured with a test tone or marked track, not by ear alone.

### 8.2 Pass conditions

| ID | Metric | Pass condition |
|---|---|---|
| NFR-P01 | Entrance interactive | ≤ 3.0 s desktop; ≤ 4.0 s mobile Fast 4G |
| NFR-P02 | First room ready | ≤ 6.0 s desktop; ≤ 8.0 s mobile Fast 4G |
| NFR-P03 | LCP | ≤ 2.5 s p75 |
| NFR-P04 | INP | ≤ 200 ms p75 |
| NFR-P05 | CLS | ≤ 0.1 p75 |
| NFR-P06 | TBT | ≤ 300 ms mobile Lighthouse |
| NFR-P08 | Full journey weight | ≤ 40 MB desktop; ≤ 25 MB mobile |
| NFR-P09 | First room weight | ≤ 8 MB desktop; ≤ 5 MB mobile |
| NFR-P10 | Initial critical payload | ≤ 3.5 MB desktop; ≤ 2.5 MB mobile |
| NFR-P12 | Desktop frame rate | 60 fps target; p95 ≤ 16.7 ms; no sustained < 45 fps |
| NFR-P13 | Mobile frame rate | 30 fps minimum; p95 ≤ 33 ms |
| NFR-P14 | Draw calls | ≤ 150 per room; ≤ 250 transition |
| NFR-P15 | Triangles | ≤ 250k desktop; ≤ 120k mobile |
| NFR-P16 | Texture memory | ≤ 150 MB desktop; ≤ 80 MB mobile |
| NFR-P17 | Geometry memory | ≤ 150 MB desktop; ≤ 80 MB mobile |
| NFR-P18 | Shader programs | ≤ 30 per room |
| NFR-P19 | Long tasks | None > 50 ms in ordinary scroll |
| NFR-P22 | Memory growth | < 10% after three loops |

### 8.3 Soak test

Run three complete journeys with room transitions and replay. Capture `renderer.info` before and after. Fail if geometry, texture, or program counts grow monotonically or memory growth exceeds 10% without explanation.

### 8.4 Performance report format

Every phase report includes:

- device/network/build matrix;
- a table of budget vs measured vs pass/fail;
- links to traces and Lighthouse JSON;
- screenshots of any degraded tier;
- known limitations and the approved fallback.

---

## 9. Accessibility acceptance

### 9.1 Standard

WCAG 2.2 Level AA for the complete experience, including lite and fallback states.

### 9.2 Required checks

| SC | Check | Pass condition |
|---|---|---|
| 1.1.1 | Non-text content | Informative images have alt text; decorative images marked |
| 1.3.1 | Info and relationships | Semantic headings, lists, landmarks, labels |
| 1.4.1 | Use of color | State not conveyed by color alone |
| 1.4.3 | Contrast | 4.5:1 text; 3:1 large text; checked over every room state |
| 1.4.4 | Resize text | 200% zoom without loss |
| 1.4.10 | Reflow | 320 CSS px without 2D scrolling except essential content |
| 1.4.11 | Non-text contrast | 3:1 for controls and focus indicators |
| 1.4.2 | Audio control | Audio stoppable or independently controllable |
| 2.1.1 | Keyboard | All functionality keyboard operable |
| 2.1.2 | No keyboard trap | Focus can leave every component |
| 2.2.2 | Pause, stop, hide | Motion can be paused/stopped/hidden |
| 2.3.1 | Three flashes | No more than three flashes per second |
| 2.4.1 | Bypass blocks | Skip link works |
| 2.4.3 | Focus order | Logical and predictable |
| 2.4.7 | Focus visible | Visible focus on every control |
| 2.5.4 | Motion actuation | No required device motion; alternative if used |
| 2.5.8 | Target size | ≥ 24×24 CSS px; 44×44 preferred for touch |
| 3.2.2 | On input | No unexpected context change |
| 4.1.2 | Name, role, value | Custom controls expose state |
| 4.1.3 | Status messages | Audio/room status announced without focus theft |

### 9.3 Assistive technology matrix

| Combination | Required |
|---|---|
| NVDA + Firefox (Windows) | Yes |
| NVDA + Chrome (Windows) | Yes |
| VoiceOver + Safari (macOS) | Yes |
| VoiceOver + Safari (iOS) | Yes |
| Keyboard only | Yes |
| 200% zoom | Yes |
| Forced colors / high contrast | Best effort, documented |
| Reduced motion | Yes |
| Sound off | Yes |

### 9.4 Acceptance rule

- Zero critical/serious axe violations.
- Manual checklist signed by a reviewer.
- Any exception must be documented, approved by the user, and must not block a P0 task.
- An accessibility overlay or widget is not accepted as a substitute for accessible implementation.

---

## 10. Content acceptance

| Check | Pass condition |
|---|---|
| Registry completeness | 4/4 rooms have every required field |
| URLs | Absolute HTTPS, live, correct destination, safe `rel` |
| Posters | Present, correct dimensions, responsive, alt text |
| Copy | Accurate, specific, free of fabricated claims |
| Credits | Music, fonts, 3D assets, tools, and licenses listed |
| License register | Every asset has source, license, proof, and term |
| Placeholders | None in production content |
| Social preview | 1200×630, legible, correct title |
| Metadata | Title, description, canonical, OG/Twitter present |
| Localization readiness | Copy not baked into images; strings in registry |

---

## 11. Security, privacy, and legal acceptance

### 11.1 Security

- [ ] HTTPS only; HSTS enabled at the host.
- [ ] CSP deployed and tested; no unexplained `unsafe-*`.
- [ ] `Referrer-Policy: strict-origin-when-cross-origin` or stricter.
- [ ] `Permissions-Policy` disables unused features.
- [ ] No secrets in the client bundle or repository.
- [ ] External links use `noopener noreferrer`.
- [ ] Dependency audit passes with no unresolved critical/high vulnerability.
- [ ] No third-party runtime requests; decoders, fonts, audio self-hosted.
- [ ] Error messages do not expose stack traces or internal paths.

### 11.2 Privacy

- [ ] No analytics, cookies, fingerprinting, or third-party tracking by default.
- [ ] `localStorage` contains preferences only.
- [ ] If any data collection is added, a privacy review and consent design exist.
- [ ] Privacy note is present if required.

### 11.3 Legal

- [ ] License register complete for music, fonts, 3D assets, and tools.
- [ ] No ASTROWORLD artwork, branding, likeness, or trade dress.
- [ ] Originality review completed and documented.
- [ ] Local development music is not in the production build.
- [ ] GSAP license terms recorded and re-checked.
- [ ] User has approved public launch.

---

## 12. Launch checklist — Gate 08

- [ ] Gate 07 passed.
- [ ] Production build reproducible from lockfile.
- [ ] Staging deployed and verified on the device matrix.
- [ ] Lighthouse budgets pass on staging.
- [ ] axe and manual accessibility sign-off.
- [ ] Content freeze; no placeholders.
- [ ] License register and legal review complete.
- [ ] Security headers verified on staging.
- [ ] SEO metadata, sitemap, robots, social image verified.
- [ ] Rollback plan and previous build available.
- [ ] Monitoring/analytics decision documented (default: none).
- [ ] Domain, DNS, HTTPS, and redirects verified.
- [ ] User explicitly approves production deployment.
- [ ] Post-launch smoke test executed and recorded.

No item may be waived without the user's written approval and a risk entry.

---

## 13. Sign-off

### Gate 01

| Role | Name | Decision | Date | Notes |
|---|---|---|---|---|
| Product owner | User | Pending | — | Must approve the nine documents and open decisions |
| Implementation | Agent | PASS recommended | 2026-12-01 | Documentation complete; no implementation started |
| Accessibility reviewer | Not assigned | Pending | — | Required at Gate 06 |
| Performance reviewer | Not assigned | Pending | — | Required at Gate 07 |
| Legal/asset reviewer | Not assigned | Pending | — | Required at Gate 08 |

### Gate record template

```text
Gate:            G?
Phase:           ??
Date:            YYYY-MM-DD
Build/commit:    <hash or "docs only">
Deliverables:    <files>
Checks run:      <commands / manual scripts>
Results:         <pass/fail counts, evidence links>
Failures:        <exact failures or "none">
Limitations:     <known limitations>
Risks updated:   <R-xx changes>
Decision:        PASS | FAIL
Approver:        <name>
```

---

## 14. Non-claims and change control

### 14.1 What Gate 01 does not claim

- No frame rate has been measured.
- No bundle size has been measured.
- No accessibility conformance has been verified.
- No browser or device matrix has been executed.
- No audio playback has been tested.
- No security headers have been deployed.
- No public deployment exists.
- No project content, soundtrack, or 3D art has been supplied.

### 14.2 Change control

- A budget change requires measured evidence, a risk update, and user approval.
- A P0 requirement can be removed only with explicit user approval and a documented consequence.
- A new dependency requires an ADR update and a removal path.
- A gate cannot be skipped; it can only be failed and reworked.
- All decisions are recorded in `RISKS_AND_CONSTRAINTS.md` section 8.

---

## 15. Gate 01 report

### Deliverables

Nine Markdown documents covering vision, research, competition, functional and non-functional requirements, experience, technology, risk, and acceptance.

### Files

`PRODUCT_VISION.md`, `RESEARCH_REPORT.md`, `COMPETITIVE_ANALYSIS.md`, `FUNCTIONAL_REQUIREMENTS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `EXPERIENCE_MAP.md`, `TECH_STACK_EVALUATION.md`, `RISKS_AND_CONSTRAINTS.md`, `ACCEPTANCE_CRITERIA.md`.

### Architecture and design decisions

- WebGL2 baseline; WebGPU deferred.
- React 19 + Vite 8 + TypeScript strict.
- R3F + selective Drei.
- GSAP + ScrollTrigger + Lenis.
- Native Web Audio with streaming media elements.
- Zustand for state.
- Typed registry + Zod validation.
- No backend, CMS, analytics, or router in v1.
- Static CDN deployment assumed; hosting decided in Phase 08.

### Dependencies and justification

All selected dependencies have a named role, license, and removal path in `TECH_STACK_EVALUATION.md`. Versions were verified on 2026-12-01. Nothing has been installed.

### Tests and results

- Repository inspection: empty except the nine documents.
- No build, test, or runtime checks exist yet.
- No performance or accessibility claim is made.
- Gate 01 is a documentation gate; its "tests" are document completeness and consistency checks.

### Screenshots and recordings

None. There is no frontend to capture yet. Visual evidence begins in Phase 02.

### Limitations and issues

- Project content, soundtracks, brand assets, and 3D art are missing.
- Device matrix, hosting, analytics, and schedule are undecided.
- Performance and accessibility budgets are targets, not measurements.
- The repository is not a Git repository; Phase 02 must initialize it with approval.

### Security, accessibility, and performance implications

- Static hosting minimizes backend risk.
- CSP, self-hosted assets, and safe external links are specified.
- Accessibility is a gate criterion, not a post-launch fix.
- Performance budgets are defined but unverified; the vertical slice must measure them.

### Remaining work

- User review and approval of Gate 01.
- Resolution of content, audio, art, device, hosting, and analytics decisions.
- Phase 02: initialize Git, scaffold the app, build the vertical slice, measure.

### Gate decision

**PASS recommended, pending user approval.** No implementation has started.

---

## 16. Immediate next step

This message is the Gate 01 stop point. The next action requires explicit approval to proceed to Phase 02. Phase 02 will:

1. Initialize version control with approval.
2. Scaffold the static frontend.
3. Build the Gate + Room 01 vertical slice.
4. Run it locally and open it for live review.
5. Measure performance, test audio consent, keyboard access, reduced motion, and a real phone.
6. Report results with evidence before any further rooms are built.

No production deployment will occur without separate explicit approval.
