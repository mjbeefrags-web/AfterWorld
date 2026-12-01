# AFTERWORLD — Competitive Analysis

| Field | Value |
|---|---|
| Status | Draft for Gate 01 approval |
| Version | 0.1 |
| Date | 2026-12-01 |
| Phase | 01 — Discovery, research, requirements |
| Scope | Immersive portfolios, studio showcases, audio-reactive experiences, cultural reference |
| Implementation status | Not started |

---

## 1. Purpose

This document answers three questions:

1. What are the strongest reference experiences, and what specifically makes them work?
2. Where do they leave gaps that AFTERWORLD can own?
3. What must AFTERWORLD avoid so that "inspired by" does not become imitation?

The comparison is about **experience architecture and production choices**, not visual style. AFTERWORLD must have its own identity.

---

## 2. Selection criteria

Benchmarks were selected because they meet at least three of these criteria:

- recognized by a major web awards body or widely discussed in the creative development community;
- demonstrates a coherent world or narrative, not just a 3D background;
- has a distinctive approach to scroll, sound, or spatial navigation;
- publishes enough production detail to evaluate trade-offs;
- exposes a useful gap in accessibility, performance, or content clarity.

The set is deliberately small. A long list of pretty sites would not improve the decisions.

---

## 3. Benchmark set

| # | Experience | Type | Why it is relevant | Primary lesson |
|---|---|---|---|---|
| B1 | Immersive Garden website | Studio showcase | Modular 3D, backstage content, KTX pipeline | Content depth and asset discipline can coexist with atmosphere |
| B2 | Lusion website | Studio showcase | Baked simulation, static site, hybrid real-time/offline | Not everything needs to be real-time |
| B3 | Bruno Simon portfolio | Game-like world | WebGPU/TSL, mobile tiers, spatial audio | Performance tiers and audio licensing are product decisions |
| B4 | Noomo Beat | Audio-reactive AI experience | Sound-driven 3D scroll; personalization | Audio can lead the visuals; accessibility is often the weak point |
| B5 | EDOLUS | Cinematic WebGL narrative | GSAP/GLSL, sound design, scroll | A strong directorial through-line beats a collection of effects |
| B6 | Active Theory studio work | Studio showcase | Long-running WebGL craft benchmark | Strong art direction and technical polish set the ceiling |
| B7 | ASTROWORLD (cultural reference) | Album era / world-building | Zone identity, entrance, collective memory | The *feeling* of a world is the inspiration, not its assets |

B6 and B7 are contextual benchmarks, not feature-by-feature comparisons. They are included to keep the ambition honest and the originality boundary explicit.

---

## 4. Deep dives

### 4.1 B1 — Immersive Garden

**What it is:** A studio website that presents projects as an atmospheric digital journey, with bas-relief 3D, Roman numerals as spatial anchors, and a "backstage" section that explains the technical and creative process. [C1]

**What works:**

- **Content depth.** The site is not only a mood; it explains the work and the process.
- **A repeatable visual system.** Roman numerals act as navigation anchors across sections, giving the experience coherence without making every page identical.
- **A real asset pipeline.** Server-side KTX compression, channel packing, and automated `gltf-transform` exports keep the visuals feasible.
- **A deliberate balance of minimalism and complexity.** The case study says more time was spent removing elements than adding them.

**Trade-offs:**

- Vue/Nuxt + Strapi/Node is a heavier stack than a four-project static portfolio needs.
- The experience is studio-scale; reproducing the content operation is out of scope.
- The visual language is specific to Immersive Garden. It should not be copied.

**What AFTERWORLD takes:**

- A "backstage" layer, but lighter: a concise build-notes panel or credits section.
- A repeatable visual anchor per room (a numeral, sigil, or spatial marker) that aids navigation.
- A pipeline-first mindset.
- Ruthless editing.

**What AFTERWORLD rejects:**

- A CMS and backend for four projects.
- A single minimalist mood across all rooms. AFTERWORLD needs four distinct identities.

---

### 4.2 B2 — Lusion

**What it is:** A studio site built around real-time interaction, with a precomputed Houdini cloth simulation, vertex animation textures, a pre-rendered video combined with a small GLTF scene, and a purely static deployment. It took roughly a year, on and off. [C2]

**What works:**

- **Baking as authorship.** The studio decided which interactions needed real-time response and which could be precomputed.
- **Hybrid rendering.** A high-quality offline video plus a small live 3D layer produced a result that would have been too expensive to render fully in real time.
- **A static site.** No backend was required to deliver a rich experience.
- **Craft in the details.** The cloth, the character, the camera constraints, and the light all serve the concept.

**Trade-offs:**

- The production timeline is long.
- The approach requires Houdini/offline rendering skills.
- The site is a studio showcase, not a four-project narrative.

**What AFTERWORLD takes:**

- A "bake before you real-time" rule.
- Permission to use video/stills for expensive moments.
- A static deployment assumption.
- A vertical-slice approach to prove the pipeline.

**What AFTERWORLD rejects:**

- A year-long scope for v1.
- Replicating a single interactive trick as the whole identity.

---

### 4.3 B3 — Bruno Simon portfolio

**What it is:** A game-like 3D portfolio with a Blender-built world, a drivable car, weather and seasons, instancing, GPU-compressed textures, DRACO geometry, a mobile quality preset, and a commissioned CC0 soundtrack with spatial audio. It took a little over a year. [C3]

**What works:**

- **A memorable core interaction.** Driving a car through a portfolio is instantly explainable.
- **Performance engineering as part of the design.** Instancing, culling, merged geometry, palette textures, and quality presets are not afterthoughts.
- **Sound design as emotion and UX.** Music, environment, objects, vehicle, and UI sounds form a coherent system.
- **A clear content layer.** Projects are presented inside the world, but the work remains the destination.
- **A generous license.** The code and music are open, which builds goodwill.

**Trade-offs:**

- The experience is a game; it requires physics, collision, input, and a large world.
- A year-long build is not a realistic v1 for AFTERWORLD.
- A fully 3D interface can be less legible than a DOM overlay for project details.

**What AFTERWORLD takes:**

- A clear, repeatable core interaction: scroll as travel.
- Quality tiers and a mobile preset from day one.
- A licensed soundtrack and a visible sound control.
- Instancing and asset compression as defaults.

**What AFTERWORLD rejects:**

- Physics, vehicles, multiplayer, achievements, and a large open world.
- A fully 3D UI. Project details stay in accessible HTML.

---

### 4.4 B4 — Noomo Beat

**What it is:** An AI audiovisual experience where music shapes a 3D environment, with personalized tracks, a 3D scroll experience, focus mode, and shareable outputs. It won Site of the Day on 2024-11-27 with an overall score of 7.6/10. [C4]

**What works:**

- **Sound leads.** The visuals are generated from, or synchronized to, the music. The experience is unimaginable without audio.
- **Personalization.** The visitor's choices produce a unique result, which gives the experience a reason to be interactive.
- **A clear visual identity.** A restrained palette and a strong central motif make the experience recognizable.
- **Shareability.** The output can be shared, extending the experience beyond the session.

**Trade-offs:**

- The Dev Award tells a more nuanced story: overall 7.55/10, but **Accessibility 6.8/10**, Semantics/SEO 7.2/10. [C4]
- Audio-reactive experiences can be overwhelming and hard to pause or reduce.
- Personalization adds backend/AI scope that AFTERWORLD does not need.

**What AFTERWORLD takes:**

- The idea that a room's sound and image should be inseparable.
- A strong, restrained palette per room.
- A shareable finale or project index, without a backend.

**What AFTERWORLD rejects:**

- AI generation and personalization.
- Audio that cannot be easily muted or reduced.
- Accessibility as a secondary concern.

---

### 4.5 B5 — EDOLUS

**What it is:** A cinematic WebGL journey into AI infrastructure, using GLSL, GSAP, scroll, mouse interaction, and dynamic sound design. It won Site of the Day on 2026-10-04 with an overall score of 7.2/10. [C5]

**What works:**

- **A directorial through-line.** The site is a journey with a beginning, middle, and end, not a set of disconnected scenes.
- **A consistent visual language.** Dark, luminous, industrial, and precise.
- **Sound design as atmosphere.** The audio supports the cinematic pacing.
- **Technical ambition.** Real-time 3D, shaders, and scroll are used in service of the narrative.

**Trade-offs:**

- The Dev Award accessibility score is **7.2/10**, with semantics/SEO at 7.6/10 and markup at 7.6/10. [C5]
- A single dark palette can make multiple sections feel similar.
- The content is a corporate narrative, not a four-project portfolio.

**What AFTERWORLD takes:**

- A strong directorial arc from entrance to finale.
- Sound and image designed together.
- A cinematic pace with intentional quiet moments.

**What AFTERWORLD rejects:**

- A single palette across all rooms.
- Atmosphere that obscures the project facts.

---

### 4.6 B6 — Active Theory (contextual)

Active Theory is a long-running studio benchmark for WebGL craft and art direction. Their work is useful as a ceiling reference for polish, motion, and technical confidence, but not as a feature template for AFTERWORLD. [C6]

**What AFTERWORLD takes:**

- The expectation that the experience feels authored at every scale, from the loading state to the final frame.
- The discipline of a strong studio identity.

**What AFTERWORLD rejects:**

- Reproducing a studio-showcase structure. AFTERWORLD is a personal project narrative with four distinct worlds.

---

### 4.7 B7 — ASTROWORLD (cultural reference)

ASTROWORLD is a cultural reference for the *feeling* of an amusement park as a world: a gate, distinct zones, a sense of scale, a soundtrack that binds the place together, and a collective memory around the imagery. [C7]

It is **not** a design source. AFTERWORLD must not reproduce:

- the ASTROWORLD logo, wordmark, typography, or trade dress;
- album artwork, character designs, costumes, or mascots;
- the actual theme park layout, rides, or branded environments;
- Travis Scott's likeness, voice, or musical compositions;
- any protected asset from the era.

The inspiration is structural and emotional: **a threshold, four zones, a continuous soundtrack, and a finale that makes the journey feel complete.** Those are general narrative devices, not protected assets.

---

## 5. Feature comparison

Legend: ● strong, ◐ partial, ○ absent, ? unknown/not verifiable.

| Capability | B1 Immersive Garden | B2 Lusion | B3 Bruno Simon | B4 Noomo Beat | B5 EDOLUS | AFTERWORLD target |
|---|---|---|---|---|---|---|
| Memorable entrance | ● | ● | ● | ● | ● | ● |
| Four independent project worlds | ○ | ○ | ◐ | ○ | ○ | ● |
| Scroll-driven camera narrative | ● | ● | ◐ | ● | ● | ● |
| Per-room soundtrack | ◐ | ◐ | ● | ● | ● | ● |
| Persistent sound control | ◐ | ◐ | ● | ◐ | ◐ | ● |
| Project facts and outcomes | ● | ● | ● | ◐ | ◐ | ● |
| Direct "visit website" CTA | ● | ● | ● | ● | ● | ● |
| Room index / direct navigation | ● | ● | ● | ◐ | ◐ | ● |
| Finale with closure | ◐ | ◐ | ◐ | ◐ | ● | ● |
| Reduced-motion path | ? | ? | ? | ? | ? | ● |
| Keyboard path | ? | ? | ◐ | ? | ? | ● |
| Text-first fallback | ? | ? | ○ | ? | ? | ● |
| Mobile quality tiers | ● | ● | ● | ● | ● | ● |
| Static hosting | ○ (CMS) | ● | ● | ? | ● | ● |
| Config-driven room model | ○ | ○ | ○ | ○ | ○ | ● |
| No backend required | ○ | ● | ◐ | ? | ● | ● |

The table is based on public descriptions and case studies. "?" means the public material does not establish the capability; it is not a claim that the site fails it.

---

## 6. Where AFTERWORLD can differentiate

### 6.1 Four worlds, one contract

Most immersive portfolios are either one continuous world or a collection of unrelated campaign pages. AFTERWORLD can offer four genuinely distinct environments while keeping a single navigation, audio, accessibility, and performance contract. That is an architectural differentiator, not just an art-direction one.

### 6.2 Accessibility as part of the concept

The reference set shows that immersive work often scores lower on accessibility. AFTERWORLD can make the "silent path" and the "reduced-motion path" feel like intentional modes, not degraded versions. The same content, the same project links, the same sense of place.

### 6.3 Content clarity inside spectacle

Many immersive sites are beautiful but vague about what the project actually is. AFTERWORLD can pair each room's atmosphere with a compact dossier: role, challenge, approach, outcome, stack, and a direct link. The visitor should leave knowing what was made, not only how it felt.

### 6.4 A real finale

A four-room journey needs a resolution. The finale can bind the four motifs together, show the project constellation, and offer a clear next action. This is a narrative differentiator; many portfolio experiences simply stop.

### 6.5 Extensibility as a promise

A typed room registry means the portfolio can grow without a rewrite. This is valuable to the owner and demonstrates engineering judgment to the audience.

### 6.6 Performance honesty

A visible quality mode, a static fallback, and measured budgets are part of the craft. The site should not pretend that every device can run the full spectacle.

---

## 7. What we must not copy

| Risk | Example | Guardrail |
|---|---|---|
| Visual imitation | Recreating ASTROWORLD's gate, logo, or theme-park zones | Original environments, names, palettes, and models; document references |
| Trade dress | Using a recognizable amusement-park layout or branded signage | No branded rides, mascots, or signage; original spatial grammar |
| Music | Using a commercial track without a license | CC0, commissioned, or documented license only |
| Artist likeness | Using a recognizable performer's face or voice | No likeness; original narrator or no narrator |
| Website design | Copying a reference's layout, transitions, or UI | Use references for principles, not pixels; keep a design provenance log |
| Code | Copying proprietary code or assets | Use open-source dependencies under their licenses; original implementation |
| "Inspired by" claim as a defense | Assuming a vibe is legally safe | Legal review before launch; original assets and naming |

---

## 8. Positioning statement

> **AFTERWORLD is the immersive portfolio that remembers the work.**
>
> It turns four projects into four distinct worlds, connected by a single scroll journey and a soundtrack you choose to enter. Unlike demo-first WebGL showcases, it keeps the project facts, the visit link, and an accessible path in the foreground. Unlike a conventional portfolio, it gives each project a place you can feel.

### Competitive frame

- **Against conventional portfolios:** more memorable, more emotional, still legible.
- **Against WebGL showcases:** more content, more accessible, more honest about performance.
- **Against game-like worlds:** lower interaction overhead, faster to understand, easier to maintain.
- **Against campaign microsites:** one coherent universe, four independent identities, a reusable system.

---

## 9. Competitive risks

| Risk | Signal | Mitigation |
|---|---|---|
| "Another WebGL portfolio" fatigue | Visitors have seen many 3D portfolios; novelty alone is not enough | Lead with a strong concept and project clarity; make the entrance and finale distinctive |
| Audio annoyance | Visitors leave or mute immediately | Opt-in sound, persistent control, silent path, tasteful mix |
| Mobile failure | High bounce on phones | Mobile-first budgets, quality tiers, static fallback, real-device testing |
| Accessibility criticism | Award juries and users notice | WCAG 2.2 AA target, manual testing, accessible content layer |
| Imitation criticism | Resemblance to ASTROWORLD or a reference site | Originality guardrails, provenance log, legal review |
| Content thinness | Beautiful rooms with little substance | Required dossier fields and content freeze before build |
| Scope creep | Four rooms plus multiplayer/CMS/AI | Explicit non-goals; vertical slice; gate reviews |
| Performance regression | Effects added late without budgets | CI budgets, renderer.info, device lab, quality tiers |

---

## 10. Opportunities

1. **Own the "accessible immersive portfolio" position.** It is rare and defensible.
2. **Publish a build notes / backstage layer.** It demonstrates judgment and attracts peers.
3. **Make the finale shareable.** A static social image and a project index give the experience a life beyond the session.
4. **Use the room registry as a reusable system.** It can become a template for future project launches.
5. **Create a distinctive sound identity.** Commissioned motifs that recur across rooms can make the portfolio memorable in a way visuals alone cannot.
6. **Show performance craft.** A quality mode and a static path are not compromises; they are evidence of seniority.

---

## 11. Sources

All URLs accessed 2026-12-01.

- **[C1]** Immersive Garden, "Case Study: Immersive Garden's New Website," Awwwards, 2025-03-04. https://awwwards.com/case-study-immersive-gardens-new-website.html
- **[C2]** Lusion, "Case Study of Lusion by Lusion: Winner of Site of the Month May," Awwwards, 2019-06-17. https://www.awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html
- **[C3]** Bruno Simon, "Bruno's Portfolio Case Study," Awwwards, 2026-03-11. https://awwwards.com/brunos-portfolio-case-study.html
- **[C4]** Awwwards, "Noomo Beat" site page, SOTD 2024-11-27, overall 7.6/10, Dev Award 7.55/10, Accessibility 6.8/10. https://awwwards.com/sites/noomo-beat
- **[C5]** Awwwards, "EDOLUS" site page, SOTD 2026-10-04, overall 7.2/10, Dev Award 7.82/10, Accessibility 7.2/10. https://awwwards.com/sites/edolus
- **[C6]** Awwwards, Active Theory studio profile and award history. https://www.awwwards.com/active-theory/
- **[C7]** ASTROWORLD is referenced as cultural context only. No copyrighted assets are used or reproduced. Public context: https://www.awwwards.com/websites/experience-design/ (category reference), and general cultural coverage of the album era. This is not a design source.

### Notes on comparison fairness

- Award scores reflect a jury's composite view at a point in time; they are not controlled benchmarks.
- Case studies are self-reported and may omit failures or costs.
- Browser support and performance vary by device, network, and region.
- "?" in the feature matrix means "not established by public material," not "absent."
