# AFTERWORLD — Non-Functional Requirements

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Implementation status | Not started |
| Measurement status | No budgets have been measured; all values are targets |

---

## 1. Purpose and caveat

This document defines the quality attributes that make AFTERWORLD usable, accessible, fast, secure, and maintainable. The numbers are **budgets**, not results. They exist so Phase 02 can fail early and Phase 07 can verify with evidence.

A budget is only meaningful with a defined device, network, viewport, and measurement method. Those are defined below. Any claim that "it runs at 60 fps" or "it is accessible" without that evidence is invalid.

---

## 2. Reference environments

### 2.1 Devices

| Tier | Reference device | Role |
|---|---|---|
| Desktop high | Apple MacBook Air M1, 16 GB RAM, 1440×900, DPR 2, Chrome current | Primary desktop target |
| Desktop mid | Windows laptop, integrated GPU, 16 GB RAM, 1920×1080, Chrome/Edge current | Realistic office target |
| Mobile high | iPhone 13/14, iOS 17+, Safari | Primary mobile target |
| Mobile mid | Google Pixel 6/7, Android 14+, Chrome | Android target |
| Mobile low | Mid/low-tier Android (e.g. Moto G Power class), Chrome | Lite-tier target; not expected to run full effects |
| Tablet | iPad Air, iPadOS 17+, Safari | Layout and touch target |

"Current" means the latest stable browser at the time of testing, not a permanently pinned version. The support matrix in section 6 defines the minimum.

### 2.2 Networks

| Profile | Down | Up | RTT | Use |
|---|---:|---:|---:|---|
| Fast 4G | 20 Mbps | 5 Mbps | 40 ms | Primary mobile load target |
| Regular 4G | 8 Mbps | 3 Mbps | 80 ms | Typical mobile |
| Slow 4G | 1.6 Mbps | 750 kbps | 150 ms | Fallback/lite validation |
| Desktop broadband | 50 Mbps | 10 Mbps | 20 ms | Desktop load target |

Lighthouse mobile uses its own simulated throttling; report both Lighthouse lab results and real-device observations. Do not mix them.

### 2.3 Viewports

- Mobile portrait: 320×568 minimum, 390×844 reference, 430×932 large.
- Mobile landscape: 844×390 reference; safe-area insets respected.
- Tablet: 768×1024 and 1024×768.
- Desktop: 1280×720, 1440×900, 1920×1080, 2560×1440.
- Zoom: 200% browser zoom at 1280×720; 400% reflow at 320 CSS px where applicable.

---

## 3. Performance budgets

### 3.1 Loading

| ID | Metric | Budget | Measurement |
|---|---|---:|---|
| NFR-P01 | Entrance interactive (gate ready for input) | ≤ 3.0 s desktop; ≤ 4.0 s mobile Fast 4G | PerformanceObserver / Playwright timing, median of 5 cold runs |
| NFR-P02 | First room ready (poster + dossier + basic 3D) | ≤ 6.0 s desktop; ≤ 8.0 s mobile Fast 4G | Custom marks, cold cache |
| NFR-P03 | LCP (HTML poster or entrance frame) | ≤ 2.5 s p75 on Fast 4G | Lighthouse lab + field proxy if analytics approved |
| NFR-P04 | INP | ≤ 200 ms p75 | Field measurement; lab uses TBT |
| NFR-P05 | CLS | ≤ 0.1 p75 | Lighthouse + manual layout audit |
| NFR-P06 | TBT (lab proxy for INP) | ≤ 300 ms mobile Lighthouse | Lighthouse CI |
| NFR-P07 | Time to first byte (static host) | ≤ 500 ms p75 | WebPageTest / host logs |
| NFR-P08 | Full journey asset weight | ≤ 40 MB desktop; ≤ 25 MB mobile | Build manifest + network waterfall |
| NFR-P09 | First room asset weight (excluding audio) | ≤ 8 MB desktop; ≤ 5 MB mobile | Build manifest + network waterfall |
| NFR-P10 | Initial critical payload before gate interactive | ≤ 3.5 MB desktop; ≤ 2.5 MB mobile | Network waterfall, cold cache |
| NFR-P11 | Lite mode first content | ≤ 1.5 s mobile Fast 4G; ≤ 3.0 s Slow 4G | Lighthouse / real device |

**Why the entrance budget is separate from LCP:** the LCP element should be an HTML/CSS poster or entrance frame, not a WebGL canvas. The visitor should see something meaningful before the 3D engine is ready. If the canvas is the LCP element, the design is too dependent on JavaScript.

### 3.2 Runtime

| ID | Metric | Budget | Measurement |
|---|---|---:|---|
| NFR-P12 | Desktop frame rate | 60 fps target; p95 frame time ≤ 16.7 ms; no sustained < 45 fps | Chrome DevTools performance trace, 30 s room scroll |
| NFR-P13 | Mobile frame rate | 30 fps minimum; p95 frame time ≤ 33 ms; 60 fps where hardware allows | Safari Web Inspector / Chrome tracing on device |
| NFR-P14 | Draw calls | ≤ 150 per visible room; ≤ 250 during a transition | `renderer.info.render.calls` |
| NFR-P15 | Visible triangles | ≤ 250k desktop; ≤ 120k mobile; ≤ 50k lite | `renderer.info.render.triangles` |
| NFR-P16 | Texture memory | ≤ 150 MB desktop; ≤ 80 MB mobile | `renderer.info.memory.textures`, GPU inspector |
| NFR-P17 | Geometry / buffer memory | ≤ 150 MB desktop; ≤ 80 MB mobile | `renderer.info.memory.geometries`, browser memory |
| NFR-P18 | Shader programs | ≤ 30 active per room | `renderer.info.programs.length` |
| NFR-P19 | Long tasks during scroll | No task > 50 ms in ordinary scroll; transition tasks < 200 ms | PerformanceObserver `longtask` |
| NFR-P20 | Device pixel ratio | Cap at 2.0 desktop, 1.5 mobile; adaptive down to 1.0 | Runtime quality tier |
| NFR-P21 | Context loss recovery | Detect within 1 frame; usable fallback within 2 s | Simulated `WEBGL_lose_context` |
| NFR-P22 | Memory growth over full loop | < 10% after four rooms + replay, no monotonic geometry/texture growth | `renderer.info` before/after, 3 loops |

**Budget rationale:** R3F documentation describes 1,000 draw calls as the very maximum and a few hundred or fewer as optimal. AFTERWORLD targets 150 because it must run on mobile and because four rooms may be mounted briefly during transitions. These are starting points to validate, not universal truths.

### 3.3 Code and asset budgets

| ID | Asset | Budget | Notes |
|---|---|---:|---|
| NFR-P23 | Initial JS (entrance path, gzip) | ≤ 250 KB | React + Three + R3F + GSAP + Lenis baseline; defer room code |
| NFR-P24 | Total application JS (all rooms, gzip) | ≤ 600 KB | Excludes 3D/texture/audio assets |
| NFR-P25 | Per-room scene code (gzip) | ≤ 120 KB | Lazy-loaded |
| NFR-P26 | CSS (critical + room, gzip) | ≤ 60 KB | No CSS-in-JS runtime |
| NFR-P27 | Fonts | ≤ 120 KB total, 2 families max | WOFF2, subset, `font-display: swap` |
| NFR-P28 | Entrance poster | ≤ 300 KB AVIF/WebP | Responsive sizes |
| NFR-P29 | Room poster | ≤ 250 KB each | AVIF/WebP, responsive |
| NFR-P30 | 3D geometry per room (compressed) | ≤ 4 MB desktop; ≤ 2.5 MB mobile | Draco or Meshopt |
| NFR-P31 | Textures per room (compressed) | ≤ 12 MB desktop; ≤ 7 MB mobile | KTX2 ETC1S/UASTC; 2048/1024 max |
| NFR-P32 | Audio per track | ≤ 5 MB for up to 4 minutes | AAC/M4A 128–160 kbps; Opus optional |
| NFR-P33 | Total audio | ≤ 20 MB | Four tracks, lazy-loaded |
| NFR-P34 | Total room payload (visual + audio) | ≤ 20 MB desktop; ≤ 12 MB mobile | Lazy-loaded, not all at once |

Budgets are enforced by a build manifest and CI checks. File size alone is not enough: decode time, shader compilation, and first-frame time must also be measured.

### 3.4 Audio quality and timing

| ID | Requirement | Budget |
|---|---|---:|
| NFR-A01 | Time from sound gesture to audible playback | ≤ 300 ms on reference devices |
| NFR-A02 | Crossfade duration | 1.5–3.0 s, configurable per transition |
| NFR-A03 | Integrated loudness | −14 LUFS ±1 LUFS |
| NFR-A04 | True peak | ≤ −1 dBTP |
| NFR-A05 | Clipping / dropouts | None audible on reference devices |
| NFR-A06 | Memory per active track | Streaming; no full-track `AudioBuffer` decode |
| NFR-A07 | Tab hidden behavior | Pause or duck within 250 ms; no background playback |
| NFR-A08 | Mute state accuracy | UI reflects actual gain/context state within 100 ms |

Loudness normalization is an asset-preparation step (for example, FFmpeg `loudnorm`), not a runtime guess. Tracks must be checked by ear and by meter.

---

## 4. Accessibility requirements

### 4.1 Target

**WCAG 2.2 Level AA** for the complete experience, including the lite/text path.

Automated checks are necessary but not sufficient. A zero-violation axe scan does not prove accessibility.

### 4.2 Required success criteria (non-exhaustive)

| SC | Requirement | Verification |
|---|---|---|
| 1.1.1 Non-text Content | Alt text for informative images; decorative images marked | Manual + axe |
| 1.3.1 Info and Relationships | Semantic headings, lists, landmarks, form labels | Manual DOM review |
| 1.4.1 Use of Color | State not conveyed by color alone | Manual |
| 1.4.3 Contrast (Minimum) | 4.5:1 text, 3:1 large text | Contrast checker at all room states |
| 1.4.11 Non-text Contrast | 3:1 for UI components and focus indicators | Manual + checker |
| 1.4.2 Audio Control | Audio can be stopped or independently controlled | Manual audio test |
| 1.4.4 Resize Text | 200% zoom without loss | Browser zoom |
| 1.4.10 Reflow | 320 CSS px, no two-dimensional scroll except essential | Responsive test |
| 2.1.1 Keyboard | All functionality keyboard operable | Keyboard-only pass |
| 2.1.2 No Keyboard Trap | Focus can leave every component | Keyboard pass |
| 2.2.2 Pause, Stop, Hide | Moving content can be paused/stopped/hidden | Reduced-motion + pause controls |
| 2.3.1 Three Flashes | No more than 3 flashes/second | Frame review / strobe analysis |
| 2.4.1 Bypass Blocks | Skip link | Keyboard pass |
| 2.4.3 Focus Order | Logical order | Keyboard + screen reader |
| 2.4.7 Focus Visible | Visible focus indicator | Keyboard pass |
| 2.5.4 Motion Actuation | No required device motion; alternative if used | Manual |
| 2.5.8 Target Size (Minimum) | 24×24 CSS px minimum; project targets 44×44 for touch | Measurement |
| 3.2.2 On Input | No unexpected context change | Manual |
| 4.1.2 Name, Role, Value | Custom controls expose state | Accessibility tree inspection |

### 4.3 Reduced motion

The experience must:

- detect `prefers-reduced-motion: reduce`;
- provide an in-app toggle that persists;
- disable Lenis smoothing and programmatic smooth scrolls;
- replace camera flights with cuts/crossfades;
- stop parallax, idle bobbing, particle drift, and continuous shader motion where it could cause discomfort;
- keep the narrative, room changes, project content, and audio controls;
- not require a reload to apply the preference.

### 4.4 Assistive technology

Test with:

- NVDA + Firefox/Chrome on Windows;
- VoiceOver + Safari on macOS/iOS;
- keyboard only;
- 200% zoom;
- high-contrast / forced-colors mode where supported;
- reduced motion;
- sound off.

The canvas must not be the only representation of content. A screen reader user must be able to read all four dossiers, reach all links, and control sound.

### 4.5 Touch and motor accessibility

- Touch targets ≥ 44×44 CSS px for primary controls.
- No hover-only information.
- No drag-only or gesture-only required action.
- No rapid repeated tapping.
- Controls reachable without precise pointer movement.
- Sound and navigation controls remain reachable at 320 px width.

---

## 5. Compatibility

### 5.1 Browser support

| Browser | Minimum | Notes |
|---|---|---|
| Chrome desktop | 120+ | Primary |
| Edge desktop | 120+ | Chromium |
| Firefox desktop | 120+ | WebGL2; no WebGPU requirement |
| Safari desktop | 17+ | WebGL2; test Lenis/Safari limitations |
| iOS Safari | 17+ | Primary mobile; test audio unlock |
| Chrome Android | 120+ | Primary Android |
| Samsung Internet | 23+ | Chromium-based; best effort |
| Opera | Current Chromium | Best effort |
| IE / Opera Mini | Not supported | Lite/no-JS path only |

### 5.2 Feature detection

- WebGL2: attempt context creation; do not rely on user-agent sniffing.
- Web Audio: feature-detect `AudioContext`; fall back to `<audio>` volume control if unavailable.
- `prefers-reduced-motion`: `matchMedia` with live change listener.
- `Save-Data` / `navigator.connection`: use as a hint, not a hard rule.
- Device memory / hardware concurrency: hints for initial quality tier, refined by measured frame rate.
- No WebGPU requirement. No WebGL1-only requirement.

### 5.3 Progressive enhancement layers

| Layer | Requires | Content |
|---|---|---|
| L0 | HTML/CSS only | Title, project list, descriptions, links, credits |
| L1 | JavaScript, no WebGL | Text journey, images, audio control, navigation |
| L2 | WebGL2 | 3D rooms, scroll choreography |
| L3 | Strong GPU / desktop | Higher DPR, particles, postprocessing, richer transitions |

Each layer must be a complete experience, not an error page.

---

## 6. Responsive design

| Breakpoint | Behavior |
|---|---|
| < 480 px | Single column; shortened room scroll; larger touch targets; reduced copy density; room index full-screen |
| 480–767 px | Single column; larger posters; compact nav |
| 768–1023 px | Two-column dossier where space allows; tablet camera framing |
| 1024–1439 px | Desktop layout; persistent room rail |
| ≥ 1440 px | Full composition; max content width; larger type scale |

Requirements:

- Respect safe-area insets on notched devices.
- Support portrait and landscape; do not block landscape.
- Reflow at 320 px without horizontal scrolling.
- Keep the sound control and room index reachable with one hand on mobile.
- Do not rely on hover for project facts.
- Test text over every room background, not only the default.

---

## 7. Reliability and error handling

| ID | Requirement | Target |
|---|---|---|
| NFR-R01 | No unhandled runtime exceptions during defined E2E flows | Zero in CI |
| NFR-R02 | WebGL context loss | Detected, explained, recoverable |
| NFR-R03 | Asset load failure | Retry once, then poster fallback; navigation remains |
| NFR-R04 | Audio failure | Silent continuation + notice + retry |
| NFR-R05 | Offline / flaky network | Shell and cached content remain readable; no infinite spinner |
| NFR-R06 | Static hosting dependency | No runtime API required for core experience |
| NFR-R07 | Browser back/forward | Does not trap or corrupt room state |
| NFR-R08 | Reload at any point | Returns to a valid state; audio does not autoplay |

Error messages must be human-readable, non-blaming, and actionable. They must not expose stack traces or internal paths in production.

---

## 8. Security and privacy

### 8.1 Security

| ID | Requirement |
|---|---|
| NFR-S01 | Serve over HTTPS only; HSTS at the host. |
| NFR-S02 | No backend, no authentication, no database, no server-side secrets in the client. |
| NFR-S03 | Content Security Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'. Adjust `script-src` for hashed inline bootstrap and `wasm-unsafe-eval` only if KTX2/Draco requires it. |
| NFR-S04 | External links use `rel="noopener noreferrer"` and validated HTTPS URLs. |
| NFR-S05 | No third-party scripts, trackers, or CDNs without explicit approval and SRI/integrity review. |
| NFR-S06 | Self-host fonts and audio; avoid third-party requests that leak visitor IPs. |
| NFR-S07 | Validate all content registry URLs at build time; reject `javascript:`, `data:`, and malformed URLs. |
| NFR-S08 | Keep dependencies pinned with a lockfile; run `npm audit`/equivalent and review licenses before release. |
| NFR-S09 | Do not use `dangerouslySetInnerHTML` for content; render text as text. |
| NFR-S10 | Set `Referrer-Policy: strict-origin-when-cross-origin` or stricter. |
| NFR-S11 | Set `Permissions-Policy` to disable unused features (camera, microphone, geolocation, payment). |
| NFR-S12 | No service worker in v1 unless a clear offline requirement appears; caching bugs are worse than no cache. |

### 8.2 Privacy

| ID | Requirement |
|---|---|
| NFR-S13 | No analytics, cookies, fingerprinting, or third-party tracking by default. |
| NFR-S14 | Store only preferences (mute, reduced motion, quality tier) in `localStorage`; no personal data. |
| NFR-S15 | If analytics are added later, use a privacy review, consent where required, and document retention. |
| NFR-S16 | Do not log audio choices, room paths, or project clicks to a server in v1. |
| NFR-S17 | Provide a short privacy note if any data collection is introduced. |

### 8.3 Legal and licensing

| ID | Requirement |
|---|---|
| NFR-S18 | All 3D assets, textures, fonts, and soundtracks are original, commissioned, CC0, or licensed with documented terms. |
| NFR-S19 | No ASTROWORLD or other protected artwork, branding, likeness, or trade dress. |
| NFR-S20 | Credits and license names are visible in the finale/credits. |
| NFR-S21 | Local development music is never shipped without a license record. |

---

## 9. SEO and sharing

| ID | Requirement | Target |
|---|---|---|
| NFR-E01 | Unique title and meta description | Present in initial HTML |
| NFR-E02 | Open Graph and Twitter card metadata | Validated preview |
| NFR-E03 | Canonical URL | No duplicate room-state URLs |
| NFR-E04 | Crawlable project content | Four project titles/summaries/links in HTML |
| NFR-E05 | Structured data | Valid JSON-LD, no fabricated claims |
| NFR-E06 | `robots.txt` and `sitemap.xml` | Present and correct |
| NFR-E07 | Social image | 1200×630, legible, < 300 KB |
| NFR-E08 | Semantic headings | One H1, logical H2/H3 |
| NFR-E09 | Accessible link names | No "click here" |

SEO must not be sacrificed for the canvas. The HTML content is the canonical record; the 3D layer is an enhancement.

---

## 10. Maintainability and code quality

| ID | Requirement |
|---|---|
| NFR-M01 | TypeScript strict mode; no `any` in domain/content/state code without a documented reason. |
| NFR-M02 | Content, assets, visual components, animation, audio, and state live in separate modules with explicit dependency rules. |
| NFR-M03 | The room registry and scene registry are the only places that enumerate rooms/scenes. |
| NFR-M04 | Animation code is isolated from React rendering; GSAP timelines are created and cleaned up in dedicated modules/hooks. |
| NFR-M05 | The audio engine is framework-agnostic and testable without a browser audio device (mock context). |
| NFR-M06 | Every room module documents its asset budget, draw-call budget, and disposal responsibilities. |
| NFR-M07 | ESLint + Prettier (or equivalent) run in CI. |
| NFR-M08 | Critical pure logic has unit tests: registry validation, scroll-to-room mapping, audio state machine, quality-tier selection. |
| NFR-M09 | No dead code, unused dependencies, or commented-out experiments in the release branch. |
| NFR-M10 | README documents setup, build, test, asset pipeline, and deployment assumptions. |
| NFR-M11 | Dependency licenses are compatible with the project; GSAP's current free license is documented. |
| NFR-M12 | A fifth-room fixture test proves extensibility. |

### Dependency policy

- Prefer platform APIs over libraries when the platform is sufficient.
- Every dependency must have a named role, an owner, a license, and a removal path.
- Avoid two libraries that solve the same problem (for example, GSAP and Motion for the same scroll timeline).
- Pin exact versions in the lockfile; review upgrades deliberately.
- No dependency may phone home at runtime without approval.

---

## 11. Testability

| ID | Requirement |
|---|---|
| NFR-T01 | A deterministic test mode can disable WebGL, audio, and non-essential animation via query parameter or environment flag. |
| NFR-T02 | Playwright can reach the gate, each room, the index, the finale, and the fallback without pixel-perfect canvas assertions. |
| NFR-T03 | Accessibility scans run on the shell, each room dossier, the index, the finale, and the fallback. |
| NFR-T04 | Lighthouse CI enforces the budgets in section 3 where lab-measurable. |
| NFR-T05 | A bundle manifest reports JS/CSS/font/asset sizes and fails on budget exceedance. |
| NFR-T06 | `renderer.info` is exposed in development and captured in performance test reports. |
| NFR-T07 | Audio state transitions are unit-testable with a mock `AudioContext` and mock media elements. |
| NFR-T08 | Context loss and asset failure can be simulated in E2E. |

---

## 12. Quality gates

A phase is not complete until the relevant gates pass.

| Gate | Checks |
|---|---|
| Build | Typecheck, lint, production build, content validation |
| Unit | Registry, audio state machine, mapping, quality tier |
| E2E | Entrance, sound/silent, room nav, CTA, finale, fallback, replay |
| Accessibility | axe zero critical/serious; manual keyboard; screen reader; reduced motion; zoom/reflow |
| Performance | Lighthouse CI budgets; bundle manifest; renderer.info; real-device trace |
| Visual | Screenshots at defined scroll positions for each room; no unintended overlap |
| Legal | Asset license register complete; originality review |
| Security | CSP, headers, dependency audit, external link validation |

A green automated suite does not replace manual review. A manual review does not replace repeatable tests.

---

## 13. Open budgets to validate

These values are deliberately provisional. Phase 02 must replace them with measured baselines or explicitly revise them with approval.

| Budget | Why it may change | Decision point |
|---|---|---|
| 150 draw calls / room | Depends on art style and instancing | Room 01 vertical slice |
| 250k triangles desktop / 120k mobile | Depends on silhouettes and LOD | Room 01 vertical slice |
| 40 MB full journey | Depends on soundtrack length and texture quality | Asset pipeline freeze |
| 4.0 s mobile entrance | Depends on real device/network | Phase 02 device test |
| 60 fps desktop | Depends on postprocessing | Phase 04 effects review |
| −14 LUFS | Depends on genre and mix | Audio review |

Any revision must be recorded in `RISKS_AND_CONSTRAINTS.md` and reflected in `ACCEPTANCE_CRITERIA.md`.

---

## 14. What is not claimed

- No performance budget has been measured.
- No accessibility conformance has been verified.
- No browser/device matrix has been executed.
- No audio playback has been tested.
- No security headers have been deployed.
- No public deployment exists.

These are Phase 02+ obligations. Phase 01 defines the contract; it does not certify the product.
