# AFTERWORLD — Product Vision

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Implementation status | Not started |
| Related documents | `RESEARCH_REPORT.md`, `COMPETITIVE_ANALYSIS.md`, `FUNCTIONAL_REQUIREMENTS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `EXPERIENCE_MAP.md`, `TECH_STACK_EVALUATION.md`, `RISKS_AND_CONSTRAINTS.md`, `ACCEPTANCE_CRITERIA.md` |

---

## 1. Vision statement

**AFTERWORLD is a cinematic, scroll-driven portfolio that treats four projects as four worlds.**

The visitor passes through a threshold, travels through four distinct environments, hears each place before they understand it, and leaves with a clear memory of the work rather than a list of links.

The experience should feel like discovering an abandoned entertainment complex at night: monumental, intimate, a little unreal, and deliberately authored. It must not reproduce the artwork, branding, characters, typography, or protected trade dress of any existing album, theme park, or website. The inspiration is experiential, not visual: world-building, zone identity, sound, scale, and the feeling of moving through a place.

---

## 2. The promise

A hiring manager, creative director, or potential client should be able to say, after three minutes:

> "I remember the four worlds, I understand what this person made, and I want to see the work."

A visitor should never have to fight the site to get that answer. The experience must be memorable and legible, immersive and operable, ambitious and honest about what it can run on.

### One-sentence pitch

> Four projects. Four worlds. One continuous journey through sound, space, and scroll.

---

## 3. The problem

Most developer and designer portfolios communicate competence through a grid of screenshots, a list of technologies, and a contact link. They are efficient, interchangeable, and immediately forgettable.

The alternative is often worse: a technically impressive WebGL demo that hides the work, ignores mobile performance, assumes a mouse, autoplays audio, and offers no path for a visitor who cannot or does not want the full spectacle.

AFTERWORLD exists to resolve that tension:

- The work must be **the destination**, not a decoration.
- The experience must be **authored**, not a template with a 3D background.
- The spectacle must be **optional and degradable**, not a gate.
- The sound must be **part of the place**, not a surprise.
- The engineering must be **visible in its restraint**, not only in its effects.

---

## 4. Audience

| Audience | What they need | What AFTERWORLD gives them |
|---|---|---|
| Hiring managers and recruiters | Fast evidence of role, scope, and outcomes | A clear project dossier inside each room, plus a skippable journey and an index |
| Creative directors and studio leads | Taste, craft, technical range, directorial intent | A coherent art direction, distinct room identities, and a visible craft bar |
| Potential clients | Confidence that the person can ship | Real project links, outcomes, performance discipline, and a contact path |
| Peers and creative developers | Technique and process | A "backstage" layer: stack, constraints, and build notes where appropriate |
| Visitors on weak devices or assistive technology | Equivalent content and control | A text-first, reduced-motion, silent, and static-image path that retains the narrative |
| Search engines and link previews | Indexable, shareable content | Semantic HTML, metadata, and a complete non-canvas content layer |

### Primary audience

Creative directors, studio leads, and hiring managers who review many portfolios and remember very few.

### Secondary audience

Peers, potential collaborators, and clients who want to inspect the work and the craft.

---

## 5. Product goals

| ID | Goal | Why it matters | Evidence of success |
|---|---|---|---|
| G1 | Create an entrance that establishes a world in under 10 seconds | The first impression must justify the journey | Visitors enter with sound or silently; entrance is skippable; no audio before gesture |
| G2 | Make four project rooms feel independent | Each project deserves its own visual and sonic identity | Four distinct palettes, environments, camera languages, and soundtracks |
| G3 | Turn scrolling into travel, not a progress bar | The scroll should be the narrative device | Camera, light, sound, and copy are choreographed to scroll progress |
| G4 | Present the work with clarity | Spectacle without content is a demo | Every room answers: what, role, challenge, approach, outcome, link |
| G5 | Make the experience operable by everyone | Immersive sites frequently fail accessibility | WCAG 2.2 AA target, keyboard path, reduced motion, silent path, text fallback |
| G6 | Keep the experience fast and stable | A portfolio that stutters loses the audience | Performance budgets, quality tiers, lazy loading, graceful fallbacks |
| G7 | Make a fifth room a content change, not a rewrite | The portfolio must outlive this version | Typed room registry drives navigation, scroll, audio, preload, and finale |

### Non-goals for v1

- A multiplayer world, game, or persistent user account.
- A CMS, admin UI, or backend service.
- A full case-study article for every project. Rooms contain a concise dossier; deeper pages can come later.
- A mobile app or native wrapper.
- A public launch, deployment, or domain purchase without explicit approval.
- Reproduction of ASTROWORLD or any other copyrighted world, artwork, logo, costume, character, or trade dress.
- Autoplaying music.
- A 3D scene that is required to read the content.

---

## 6. Design pillars

### 6.1 World before interface

The visitor should feel inside a place, not on top of a webpage. UI is a quiet layer: a room index, a sound control, a project invitation. It never competes with the environment.

### 6.2 Four rooms, four grammars

Each room gets its own:

- palette and material language;
- scale and camera behavior;
- particle or atmospheric system;
- transition motif;
- soundtrack and sonic texture;
- typographic treatment.

Shared systems provide navigation, audio, loading, accessibility, and performance. Identity lives in the room module, not in global styles.

### 6.3 Sound is architecture

Music is not a background track. It is the room's atmosphere and the transition between worlds. The visitor must opt in, can leave at any time, and can always see the current state.

### 6.4 Scroll is the engine, not the enemy

The page uses native scroll with optional smoothing. The visitor can use a wheel, trackpad, keyboard, scrollbar, or touch. Nothing is hijacked. Each room has a beginning, middle, and end that can be skipped.

### 6.5 Spectacle must degrade

The same story is available as:

1. Full motion + 3D + sound.
2. Reduced motion + simplified 3D or stills + sound optional.
3. Lite/static mode with images and HTML.
4. No-JS content list with project links.

No path is a punishment. The content is always reachable.

### 6.6 Content is the source of truth

Room copy, links, credits, soundtracks, and metadata live in typed configuration. Visual components read that configuration. Animation reads that configuration. Navigation reads that configuration. Nothing is duplicated by hand.

### 6.7 Original by construction

The experience may evoke a feeling of a theme-park-like world, but every environment, name, logo, palette, model, texture, sound, and transition must be original or properly licensed. "Inspired by" is not a license.

---

## 7. The world

### 7.1 The Gate

A dark threshold. A structure emerges from fog or static. The AFTERWORLD mark resolves. Two choices:

- **Enter with sound** — the primary invitation; starts the audio context inside the user gesture.
- **Enter silently** — the same visual journey without music; sound can be enabled later.

The gate is not a fake loading screen. The first frame renders as soon as the essential entrance assets are ready; the rest streams behind it. A skip control is always available.

### 7.2 The four rooms

Each room is a project environment. The working titles below are provisional art-direction slots, not final project names. They will be replaced by the real project identities when content is supplied.

| Room | Working title | Environment hypothesis | Sonic hypothesis | Transition motif |
|---|---|---|---|---|
| 01 | MONOLITH | Arid plain at dusk, monumental slab, long shadows, dust | Warm analog drone, granular sand, slow heartbeat | Dust storm / shutter |
| 02 | TIDAL | Submerged hall, caustic light, suspended architecture | Deep sub, water pressure, slow pulse, reverb | Water surface / descent |
| 03 | CIRCUIT | Neon transmission tower, wet concrete, electrical weather | Arpeggiated synth, radio static, metallic percussion | Signal glitch / channel change |
| 04 | BLOOM | Overgrown sanctuary, bioluminescent flora, warm rain | Choral pads, organic percussion, rising motif | Pollen burst / opening |

The actual project may be a brand, product, game, tool, or experiment. The room treatment must be derived from that project's world, not forced into the placeholder theme. The registry supports any theme tokens and any scene module.

### 7.3 The Finale

After Room 04, the camera pulls back. The four environments appear as islands or signal sources in a dark field. Their musical motifs combine. The AFTERWORLD mark returns, followed by:

- a project index with all four links;
- a short closing statement;
- contact and social links;
- "Return to the Gate" / replay;
- credits and licensing notes.

The finale is a resolution, not a dead end. It closes the emotional arc and gives the visitor a clear next action.

---

## 8. What makes this different

| Common immersive portfolio pattern | AFTERWORLD response |
|---|---|
| One continuous world with project sections | Four independent worlds with distinct grammars, connected by a shared threshold |
| 3D hides the content | Semantic HTML dossier in every room; canvas is an enhancement |
| Audio autoplays or is hidden in a corner | Explicit sound choice at the gate; persistent, visible, keyboard-accessible control |
| Desktop-first spectacle | Mobile quality tiers, touch-native scroll, reduced-motion and lite paths |
| "Look what I can render" | "Look what I made, and here is the evidence" |
| Hardcoded project list | Typed registry; a fifth room is a data + scene module addition |
| Accessibility as an afterthought | Accessibility is a design pillar and a gate criterion |
| Copying an existing aesthetic | Original world-building with explicit originality guardrails |

The competitive analysis in `COMPETITIVE_ANALYSIS.md` explains the reference set and the specific gaps AFTERWORLD can own.

---

## 9. Success definition

### 9.1 Qualitative success

A first-time visitor can describe:

- the entrance;
- at least two room identities;
- one specific project and what it does;
- how to turn the sound off;
- how to reach the work without the 3D experience.

A peer can inspect the project and see:

- a clear separation between content, visuals, animation, and state;
- a deliberate asset and performance strategy;
- evidence that accessibility was designed, not patched.

### 9.2 Measurable success (targets, to be validated in later phases)

| Signal | Target | Phase |
|---|---|---|
| Entrance becomes interactive | ≤ 4.0 s on reference mobile / Fast 4G; ≤ 2.5 s desktop | 02/07 |
| LCP (HTML poster or entrance frame) | ≤ 2.5 s at p75 | 07 |
| INP | ≤ 200 ms at p75 | 07 |
| CLS | ≤ 0.1 at p75 | 07 |
| Desktop frame rate | 60 fps target; no sustained < 45 fps in room scroll | 04/07 |
| Mobile frame rate | 30 fps minimum; 60 fps where hardware allows | 04/07 |
| Room completion | ≥ 70% of visitors who enter reach Room 02; ≥ 40% reach the finale (instrumented only if analytics approved) | 08 |
| Accessibility | WCAG 2.2 AA; zero critical/serious axe violations; manual keyboard and screen-reader pass | 06/07 |
| Content completeness | 4/4 rooms with URL, copy, credits, alt text, licensed soundtrack | 05 |
| Extensibility | A fifth fixture room appears in nav, scroll, preload, audio plan, and finale without core changes | 03/07 |

These are targets, not measurements. No performance or accessibility claim is valid until tested on the defined devices and documented in the phase report.

---

## 10. Scope

### In scope for v1

- One static site, one continuous experience.
- Entrance, four project rooms, finale.
- Per-room soundtrack, crossfades, persistent sound control.
- Project dossier per room and "Visit website" link.
- Room index and direct navigation.
- Scroll-driven 3D with reduced-motion and static fallbacks.
- Typed room configuration and scene registry.
- Accessibility, performance, SEO, and error handling requirements.
- Test plan and acceptance criteria.

### Out of scope for v1

- Backend, database, authentication, CMS, comments, likes, accounts.
- Multiplayer, leaderboards, user-generated content.
- Payments or e-commerce.
- Localization. English only for v1; copy structure should not block future localization.
- Full case-study pages, blog, or press kit.
- Custom audio synthesis or generative music. Soundtracks are authored files.
- Public deployment or domain configuration.

---

## 11. Assumptions

| ID | Assumption | If false |
|---|---|---|
| A1 | Four real projects with live HTTPS URLs will be supplied before content freeze | Use clearly marked placeholders and block launch; do not ship dead CTAs |
| A2 | Four soundtracks with documented licenses will be supplied | Use CC0/commissioned development placeholders only; block public launch until licensed |
| A3 | Original 3D art can be created or commissioned for four rooms | Reduce to 2.5D/Stills/lite mode; re-scope the visual ambition |
| A4 | The site is a static frontend with no backend requirement | Re-evaluate architecture only if a real requirement appears |
| A5 | Target browsers support WebGL2 | Serve the static/text path; do not require WebGL |
| A6 | The primary language is English | Add localization in a later phase |
| A7 | The experience is reviewed on real mobile hardware, not only emulation | Treat performance as unverified; do not claim mobile readiness |
| A8 | No analytics or third-party trackers are required for v1 | Add privacy review and consent before instrumentation |

---

## 12. Constraints

- No implementation or Phase 02 work before Gate 01 approval.
- No public deployment without explicit approval.
- No backend unless research proves a requirement. Current research does not.
- No autoplay of audible music.
- No copyrighted ASTROWORLD artwork, branding, protected assets, or existing site designs.
- Local music files are development assets until licensing is documented.
- Every performance claim must be measured; every accessibility claim must be tested.
- The repository is currently empty and is not a Git repository. Phase 02 must initialize version control with approval.

---

## 13. Gate 01 status

This document is part of the Phase 01 deliverable set. It defines the vision and the boundaries for the work; it does not prove that the experience can be built within the desired performance or schedule. Those questions are addressed in `TECH_STACK_EVALUATION.md`, `RISKS_AND_CONSTRAINTS.md`, and `ACCEPTANCE_CRITERIA.md`.

**Phase 01 recommendation:** PASS, contingent on the user's review of the nine documents and resolution of the open content inputs in `RISKS_AND_CONSTRAINTS.md`.

**No implementation has started. No package files, source code, assets, or deployment configuration exist in the repository.**
