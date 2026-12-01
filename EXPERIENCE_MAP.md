# AFTERWORLD — Experience Map

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Scope | Complete visitor journey, states, scroll/audio choreography, fallbacks |
| Implementation status | Not started |
| Related | `FUNCTIONAL_REQUIREMENTS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `PRODUCT_VISION.md` |

---

## 1. Purpose

This document maps the experience from first contact to exit, including what the visitor sees, hears, feels, and can do at each moment. It exists so that design, animation, audio, content, and engineering share one narrative contract before implementation.

It is not a wireframe or a visual design. It defines **sequence, state, intent, and control**.

---

## 2. Experience principles

1. **Every screen is a place, not a page.** Transitions move through space or signal, not between cards.
2. **The visitor is never trapped.** Every state offers a way forward, back, or out.
3. **Sound is invited, never imposed.** Silence is a first-class choice.
4. **Motion is meaning.** Movement indicates travel, weight, and change; it is not decoration.
5. **Content survives every layer.** If the 3D, audio, or JavaScript fails, the work remains.
6. **The finale answers the journey.** It resolves the visual and sonic arc and points to the work.

---

## 3. Emotional arc

| Beat | Visitor feeling | Experience intent | Primary tools |
|---|---|---|---|
| Arrival | Curiosity, slight unease | Something is waiting; this is not a normal portfolio | Dark threshold, fog/static, distant tone, the mark |
| Consent | Agency | I choose whether to enter with sound | Two clear choices, no pressure, skip available |
| Threshold | Anticipation | I am crossing into another place | Camera push, audio swell, title resolve |
| Room 01 | Awe, grounding | Scale and solitude; the first world establishes the rules | Monument, dust, low drone, long shadows |
| Room 02 | Immersion, weight | Descent and pressure; a different physics | Water, caustics, sub-bass, slow pulse |
| Room 03 | Energy, tension | Speed and signal; the world becomes electric | Neon, rain, arpeggio, glitch transition |
| Room 04 | Release, warmth | Growth and resolution; the journey opens | Bloom, rain, choir, rising motif |
| Finale | Clarity, closure | The four worlds were one body of work | Pull-back, combined motifs, index, contact |
| Exit | Satisfaction, recall | I remember the worlds and know what to do next | Project links, replay, credits |

The arc alternates scale and intimacy: monumental (01), enveloping (02), kinetic (03), organic (04). The finale returns to the threshold's darkness but with the four worlds visible inside it.

---

## 4. Journey structure

```text
[Arrival / Boot]
      |
      v
[The Gate] --(skip)------------------------------> [Project Index]
      |                                                   ^
      | (enter with sound / silently)                     |
      v                                                   |
[Threshold transition]                                    |
      |                                                   |
      v                                                   |
[Room 01: MONOLITH] <-> [Room 02: TIDAL] <-> [Room 03: CIRCUIT] <-> [Room 04: BLOOM]
      |                                                   |
      | (scroll or room index)                            |
      v                                                   |
[Finale: Constellation] --(replay)--> [The Gate]          |
      |                                                   |
      +--(project links / contact / credits)--------------+
```

Any state can divert to `Fallback` or `Lite`. The room index is available from every experience state.

---

## 5. Screen-by-screen map

### 5.1 Boot (0–3 s target)

**Visible**

- Background color and a poster frame, not a blank canvas.
- AFTERWORLD wordmark or a loading mark.
- A thin, honest progress line tied to essential assets.
- Project title and a one-line description in the DOM.

**Heard**

- Nothing. No audio context is created.

**Can do**

- Read the title and description.
- Tab to the skip link and go to the project index.
- Wait; no interaction is required.

**Must not**

- Show a fake percentage.
- Trap the visitor behind a spinner.
- Require WebGL to show the title or links.

**Exit conditions**

- Essential entrance assets ready → Gate.
- WebGL unavailable → Lite/Text journey with a notice.
- Fatal error → Error boundary with project index link.

---

### 5.2 The Gate

**Visible**

- A dark threshold: a structure, aperture, or signal field emerges from fog/static.
- The AFTERWORLD mark resolves.
- Two primary choices: **Enter with sound** and **Enter silently**.
- Secondary: **Skip to project index** and **Reduce motion** (if not already set by the OS).
- A small line naming the four worlds, so the visitor knows the scope.

**Heard**

- Silence until a choice is made.
- Optional ambient visual motion only; no audio.

**Can do**

- Choose sound or silence with keyboard, pointer, or touch.
- Toggle reduced motion before entering.
- Skip to the index.
- Read the project list below the fold if the visitor scrolls.

**Audio rules**

- The sound choice is the user gesture that creates/resumes the audio context.
- If `play()` or `resume()` fails, the experience continues silently with a notice and a retry control.
- The sound control appears immediately after entry and remains visible.

**Exit conditions**

- Enter → Threshold transition → Room 01.
- Skip → Project index.
- WebGL failure → Lite gate with the same two choices and a static poster.

---

### 5.3 Threshold transition (2–5 s)

**Visible**

- Camera moves through the gate; the previous world falls away.
- Room 01's environment resolves from dust/darkness.
- Room number and title appear as spatial typography, then settle into the dossier.

**Heard**

- Entrance drone resolves into Room 01's texture.
- A single transition hit or swell marks the crossing.
- No voice-over unless an original narrator is commissioned later.

**Can do**

- Skip the transition at any time.
- Scroll to accelerate or slow the transition within limits.
- Open the room index.

**Rules**

- Under reduced motion, the transition is a crossfade or cut, not a camera flight.
- The transition must not block input for longer than its duration.
- Rapid skipping must not stack timelines or audio gains.

---

### 5.4 Room template

Each room follows the same **contract**, with a different **grammar**.

#### Spatial beat 1 — Arrival (0–15% of room scroll)

- The environment establishes scale, palette, and light.
- The room number and title are legible.
- Sound enters at a low level and rises.

#### Spatial beat 2 — Context (15–40%)

- The dossier's first block: what it is, year, role, client.
- A spatial anchor (monolith, arch, tower, tree) holds the composition.
- The camera begins a slow move that reveals the next layer.

#### Spatial beat 3 — Challenge and approach (40–70%)

- The visual becomes more active: weather, particles, structural change.
- Copy explains the problem and the approach.
- A detail shot or macro moment rewards attention.

#### Spatial beat 4 — Outcome and invitation (70–100%)

- The environment resolves into a calmer, resolved state.
- Achievements and technologies appear.
- **Visit [Project]** is prominent and keyboard focusable.
- Next-room transition is primed and the next room begins preloading.

**Persistent in every room**

- Sound control (mute, volume, track name).
- Room index.
- Progress indicator (room N of M).
- Skip to finale.
- A visible focus style.

**DOM contract**

- One `h2` for the room title; `h3` for dossier sections.
- A definition list or structured blocks for facts.
- The CTA is a real link with an accessible name.
- The canvas is `aria-hidden="true"` or has a concise label; it never contains the only copy.

---

### 5.5 Room 01 — MONOLITH

| Aspect | Direction |
|---|---|
| Environment | Arid plain at dusk; a monumental slab; dust; long shadows; a low sun or artificial light |
| Palette | Bone, rust, charcoal, pale sky; one hot accent |
| Camera | Low, wide, slow; the monolith dominates the frame; the visitor looks up |
| Sound | Warm analog drone, granular sand, slow heartbeat; sparse, patient |
| Copy tone | Grounded, declarative, first-person |
| Transition out | Dust storm or shutter wipe into water |
| Emotional job | Establish the scale and seriousness of the journey |

**Risk:** A desert monolith is a common 3D motif. The room must earn its identity through light, sound, and copy, not the object alone.

---

### 5.6 Room 02 — TIDAL

| Aspect | Direction |
|---|---|
| Environment | Submerged hall; caustic light; suspended architecture; drifting particles |
| Palette | Deep teal, black, cyan, pearl |
| Camera | Enveloping, slower, slightly rolling; the visitor descends |
| Sound | Deep sub, water pressure, slow pulse, long reverb; a distant melodic fragment |
| Copy tone | Reflective, intimate, precise |
| Transition out | Surface break or signal interference into neon |
| Emotional job | Change the physics; make the visitor feel held and weightless |

**Risk:** Underwater scenes can become murky and low-contrast. Text scrims and a clear focal light are mandatory.

---

### 5.7 Room 03 — CIRCUIT

| Aspect | Direction |
|---|---|
| Environment | Neon transmission tower; wet concrete; electrical weather; cables and signal |
| Palette | Black, sodium orange, electric cyan, magenta; high contrast |
| Camera | Faster, lateral, tracking; brief accelerations; the visitor moves through structure |
| Sound | Arpeggiated synth, radio static, metallic percussion; a driving pulse |
| Copy tone | Direct, kinetic, technical |
| Transition out | Signal glitch or channel change into organic light |
| Emotional job | Raise the pulse; show range and energy |

**Risk:** Glitch and strobe effects can violate the three-flash rule and trigger discomfort. Cap flashes, offer reduced motion, and test.

---

### 5.8 Room 04 — BLOOM

| Aspect | Direction |
|---|---|
| Environment | Overgrown sanctuary; bioluminescent flora; warm rain; a vast canopy or opening |
| Palette | Deep green, amber, soft violet, warm white |
| Camera | Upward and outward; the space opens; the visitor is small but welcomed |
| Sound | Choral pads, organic percussion, a rising motif; the most melodic room |
| Copy tone | Generous, resolved, forward-looking |
| Transition out | Pollen burst or opening into the finale sky |
| Emotional job | Release the tension; make the finale feel earned |

**Risk:** Organic foliage is expensive. Use instancing, billboards, baked animation, or a video layer before adding millions of triangles.

---

### 5.9 Finale — Constellation

**Visible**

- The camera pulls back; the four environments appear as islands or signal sources in a dark field.
- Their colors and motifs combine without becoming mud.
- The AFTERWORLD mark returns.
- A closing statement.
- A project index: four cards or rows with title, year, role, and **Visit** link.
- Contact and social links.
- **Return to the Gate** and **View project index**.
- Credits and licensing.

**Heard**

- The four motifs combine into a closing theme.
- The mix resolves; no abrupt cut.
- Under reduced motion, the visual is a composed still or slow crossfade, but the audio arc remains optional.

**Can do**

- Open any project.
- Contact the owner.
- Replay the journey.
- Read credits.
- Navigate back to any room.

**Rules**

- The finale must not be a dead end.
- It must be reachable by scroll and by a direct skip control.
- It must remain fully usable in lite and no-WebGL modes.

---

## 6. Journey variants

### 6.1 Full experience, sound on

Gate (sound) → Threshold → Rooms 01–04 with crossfades → Finale with combined theme → Exit/replay.

### 6.2 Full experience, silent

Gate (silent) → Threshold → Rooms 01–04 with visual transitions only → Finale → Exit. Sound can be enabled at any time; enabling it starts the current room's track at a sensible point, not from the beginning of the journey.

### 6.3 Reduced motion

- No Lenis smoothing; native scroll.
- Gate fades in; no camera flight.
- Room changes are cuts or crossfades; no parallax or idle drift.
- Ambient particles are static or removed.
- The narrative and dossier remain unchanged.
- Audio remains optional.

### 6.4 Lite / text journey

- Static poster per room and full dossier.
- No WebGL, no scroll-driven camera.
- Room navigation via links/buttons.
- Optional audio; sound control remains.
- Reachable from the gate, the fallback, and the skip link.

### 6.5 Deep link to a room

- The page opens on the room's dossier and poster.
- A compact gate asks for sound or silence before starting that room's audio.
- No autoplay.
- The room index and next/previous controls work.
- The URL reflects the room without creating duplicate canonical content.

### 6.6 Return visit

- Mute/reduced-motion/quality preferences restored.
- No autoplay.
- A "Resume journey" or "Enter" prompt appears.
- Cached assets may speed the entrance, but the design does not assume them.

### 6.7 WebGL failure or context loss

- A non-blocking notice explains the fallback.
- The lite journey preserves all content, links, and sound control.
- The visitor can retry rendering or continue in lite mode.
- Scroll position is preserved where feasible.

### 6.8 Asset or audio failure

- Asset failure: retry once, then poster; navigation continues.
- Audio failure: continue silently, show a notice, offer retry on gesture.
- No error state is a dead end.

---

## 7. Scroll choreography

### 7.1 Progress model

Each room owns a normalized progress `p` from 0 to 1, derived from the room section's position in the viewport. The global journey progress is derived from the ordered room list, not a hardcoded four.

```text
p = clamp((scrollY - roomStart) / (roomEnd - roomStart), 0, 1)
```

Requirements:

- Reversing scroll reverses the timeline.
- The mapping is deterministic at 0, 0.5, and 1.
- Resizing recalculates bounds without jumping.
- Reduced motion uses the same progress but maps it to crossfades instead of camera travel.
- No scroll snapping in v1.

### 7.2 What scroll drives

| Channel | Full motion | Reduced motion |
|---|---|---|
| Camera position/orientation | Continuous path | Fixed per beat; crossfade |
| Lighting/fog | Gradual | Two or three discrete states |
| Particles/weather | Continuous | Static or off |
| Copy reveals | Staggered | Instant or simple fade |
| Audio intensity | Filter/gain automation | Same, but no visual motion dependency |
| Room transition | Spatial wipe | Crossfade/cut |

### 7.3 Timing rules

- The room's visual timeline must not lag more than ~100 ms behind scroll in normal use.
- `scrub` smoothing is allowed but must be disabled under reduced motion.
- Room transitions must complete within 1.5–3.0 s of scroll or navigation.
- A user who jumps via the index lands at the room's start beat, not mid-animation.

---

## 8. Audio map

| Moment | Sound | Control state |
|---|---|---|
| Boot | Silence | Control hidden or disabled until gate |
| Gate | Silence; optional UI hover tick only after interaction, and only if sound is enabled | "Sound off" until choice |
| Enter with sound | Entrance drone/swell | Playing; visible control |
| Enter silently | Silence | Muted; visible control offers enable |
| Room 01 | Monolith theme | Playing if enabled; track name shown |
| Transition 01→02 | Crossfade + water motif | Crossfade 1.5–3 s |
| Room 02 | Tidal theme | Playing if enabled |
| Transition 02→03 | Crossfade + signal hit | Crossfade |
| Room 03 | Circuit theme | Playing if enabled |
| Transition 03→04 | Crossfade + organic rise | Crossfade |
| Room 04 | Bloom theme | Playing if enabled |
| Finale | Combined theme | Playing if enabled; resolves |
| Tab hidden | Pause/duck | State preserved; no background playback |
| Exit | Fade or stop | Respect mute preference |

### 8.1 Audio state rules

- No audible playback before a gesture.
- The context is created/resumed inside the gesture that enables sound.
- UI reflects the real state (playing, muted, suspended, error).
- Loading a new track never stops the current one until the crossfade begins.
- Rapid room changes debounce and reuse gain nodes; no stacking.
- Missing or blocked audio never blocks navigation.

---

## 9. Navigation model

### 9.1 Persistent controls

| Control | Behavior | Keyboard |
|---|---|---|
| Sound | Mute/unmute + volume | Enter/Space; arrow keys on slider |
| Room index | Opens list of rooms | Enter/Space; Escape closes; focus returns |
| Progress | Shows room N of M and journey progress | Read-only; not a control unless links are provided |
| Skip to finale | Jumps to the finale | Enter/Space |
| Skip to index | Bypasses the experience | First focusable element |

### 9.2 Room-to-room

- Scroll is primary.
- Next/previous buttons are secondary and always available.
- The index allows direct jumps.
- The URL updates to the current room.
- Focus moves to the room heading after a user-initiated jump, not on every scroll.

### 9.3 Focus order

1. Skip link.
2. Sound control.
3. Room index trigger.
4. Current room heading and dossier.
5. Primary CTA.
6. Next/previous.
7. Finale/index.

Overlays trap focus only while modal and restore it on close.

---

## 10. State machine

```text
boot
 ├─> gate ──> entering ──> exploring(room) ⇄ transitioning ⇄ exploring(room)
 │                             │                                │
 │                             ├─> index (overlay)              │
 │                             ├─> credits (overlay)            │
 │                             └─> lite                         │
 ├─> lite (no WebGL / user choice)
 └─> fallback (fatal) ──> lite | retry | index

exploring(last) ──> finale ──> complete
complete ──> gate (replay) | index | external project
```

### 10.1 Transition guards

- Only one room timeline may own the camera at a time.
- Starting a transition cancels or blends the previous one; it never runs two full timelines.
- Audio crossfades are idempotent.
- Navigation during a transition is allowed and resolves to the latest target.
- A page visibility change pauses audio and non-essential animation.

---

## 11. Content requirements per screen

| Screen | Required content | Optional |
|---|---|---|
| Boot | Title, one-line description, four project names/links, progress | Poster |
| Gate | Wordmark, two choices, skip, reduced-motion control, world names | Short manifesto |
| Room | Number, title, subtitle, year, role, client, summary, challenge, approach, outcome, technologies, achievements, poster, alt text, CTA, soundtrack credit | Process images, quotes |
| Finale | Closing statement, four project links, contact, credits, replay | Social links, build notes |
| Index | All room cards with title/year/role/link | Filters (not v1) |
| Fallback | Explanation, retry, lite link, project index | Diagnostics in dev only |

No screen may depend on the canvas for required copy.

---

## 12. Error and edge-case map

| Situation | Visitor sees | System does |
|---|---|---|
| Slow network | Poster + progress + project list | Loads essential assets first; defers rooms |
| WebGL unsupported | Lite journey + notice | Skips renderer init; keeps audio optional |
| Context lost | Non-blocking notice + retry/lite | Attempts restore; preserves scroll |
| GLB/texture 404 | Room poster + copy | Retries once, then fallback |
| Audio blocked | Silent experience + notice | Catches rejection; offers retry on gesture |
| Tab hidden | No change | Pauses/ducks audio; pauses animation |
| Reduced motion toggled mid-journey | Immediate calmer mode | Disables smoothing/camera flights without reload |
| Rapid room jumps | Latest room wins | Cancels stale transitions and gains |
| Back button | Previous room or gate | Restores state without autoplay |
| Deep link to missing room | Index + notice | Validates room id; falls back safely |
| 320 px viewport | Stacked layout | Reflows; no horizontal scroll |
| 200% zoom | Larger type | Layout adapts; canvas letterboxes |
| No JS | Static HTML project list | Server-rendered/static content remains |

---

## 13. Fifth-room extensibility

The experience map must not assume four rooms. Adding a fifth room should produce:

- a fifth section in the scroll journey, in registry order;
- a fifth entry in the index and finale;
- a fifth soundtrack slot and crossfade plan;
- a fifth scene module loaded by `sceneId`;
- a fifth poster and dossier;
- correct progress labels ("Room 5 of 5");
- no change to the gate, navigation, audio engine, or layout core.

**Acceptance test:** a fixture room is added in a test build and the complete journey is walked with no core-code edits.

---

## 14. Journey success criteria

A journey is successful when a first-time visitor can:

1. Enter with or without sound without confusion.
2. Identify that there are four distinct project worlds.
3. Explain at least one project's purpose and their own role in it (for the owner).
4. Find and use the sound control.
5. Reach the finale and a project link.
6. Complete the journey with keyboard only.
7. Complete the journey with reduced motion enabled.
8. Complete the journey in lite mode without WebGL.
9. Leave without feeling trapped or tricked.

A reviewer should be able to reproduce each of these states from the acceptance criteria.

---

## 15. Open experience decisions

| ID | Decision | Needed by |
|---|---|---|
| ED-01 | Final project themes vs placeholder room identities | Phase 02 content freeze |
| ED-02 | Whether a narrator/voice-over exists | Phase 02 audio plan |
| ED-03 | Exact transition motifs per room pair | Phase 03 art direction |
| ED-04 | Whether the finale uses a combined theme or a new closing track | Phase 02 audio prototype |
| ED-05 | Whether the room index is a full-screen overlay or a side rail | Phase 03 UI design |
| ED-06 | Poster art style for lite/fallback | Phase 02 |
| ED-07 | Whether a "backstage" build-notes layer ships in v1 | Phase 05 content |

Until resolved, this map defines the contract, not the final art.
