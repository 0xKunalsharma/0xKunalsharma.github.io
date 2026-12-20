# Hidden Starlight Cameo Easter Egg

Add a quiet, completely hidden Easter egg that preserves the restrained academic portfolio on first load while rewarding curious visitors with 3 original anime-style pixel sprites, glowing drifting butterflies, and a short poetic line.

## User Review & Critical Decisions

> [!IMPORTANT] Confirmed Decisions from Clarification
> - **Sprite set**: 3 original anime-style pixel-mosaic sprites (inspired by serene game/anime moods—no ripped copyrighted sprites).
> - **Secret triggers**: Support all three triggers: (1) typing `shore`, `wuwa`, or `keeper` anywhere outside inputs, (2) clicking the upper sky / moon / stars area of the hero panorama 3 times, and (3) clicking a tiny glowing pixel speck tucked into the footer meadow.
> - **Reveal effect**: The discovered cameo floats in with glowing pixel butterflies and a short poetic line.

- **Default for cameo behavior**: Non-blocking corner vignette that gently fades out after ~9 seconds (or closes immediately on click / `Esc`), with a quiet click-to-cycle option so visitors can discover all 3 cameos.
- **Zero clutter for first-time readers**: No visible buttons, labels, tooltips, or nav changes hint at the Easter egg; it stays hidden from print/CV output too.

---

## 1. Overview & Core Concept

- **What It Does**: Gives your notebook a quiet "if you know, you know" secret featuring three tiny handcrafted pixel-art cameos:
  1. **Starlight Keeper** *(Shorekeeper-inspired mood)* — flowing pale-cerulean hair, white-and-indigo mantle, glowing cyan butterfly.
     *"Between waves of noise, a quiet signal waits."*
  2. **Moonlight Wanderer** — silver bob, midnight scarf, faint crescent hairpin, tiny star mote.
     *"Even the sky forgets to rush after midnight."*
  3. **Sakura Archivist** — warm chestnut hair, cream cardigan, amber ribbon, drifting blossom.
     *"Some equations are just poems waiting for a hat."*
- **Target Audience / Persona**: Friends, Wuthering Waves players, and curious explorers who poke at the sky, footer meadow, or keyboard—invisible to anyone just skimming your papers or CV.
- **Key Value**: Adds authentic personal charm without compromising the calm, ultra-minimal academic layout you dialed in.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Keyboard trigger**: While reading the page (not inside search or text inputs), typing `shore`, `wuwa`, or `keeper` immediately summons the next cameo.
  2. **Sky trigger**: Clicking the upper third of the hero panorama (moon/stars zone) 3 times quickly summons a cameo—without blocking normal character dialogue clicks on the lower two-thirds.
  3. **Footer meadow trigger**: A single subtle, softly twinkling pale-blue pixel speck rests near the edge of the footer meadow; clicking it directly summons the cameo (other clicks still boost the cat-and-Tux chase as before).
  4. **Reveal & dismissal**: A tiny pixel vignette gently appears above the bottom-right corner with 5 glowing fluttering pixel butterflies and the cameo's poetic line in italic serif. Clicking the sprite cycles to the next cameo; pressing `Esc` or clicking `×` dismisses it immediately.
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Crisp `crispEdges` pixel-mosaic sprites styled to harmonize with the existing Mistral-inspired panorama and Tufa editorial typography.
  - *Color Palette & Mood*: Pale cerulean (`#8CE6F0`), indigo ink (`#2D3A58`), warm paper cream (`#FAF8F5`), soft amber gold (`#F8BE54`), and blossom pink (`#E8B0C2`)—crisp on both warm paper and dark ink themes.
  - *Typography & Hierarchy*: Quiet italic serif line paired with tiny monospace cameo counter (`1 / 3`) and label.
  - *Component Styling & Layout*: Lightweight floating corner frame (no dimming backdrop, no scroll lock, `print:hidden` so PDF CV exports stay spotless).
- **Interactive Feedback & Motion**:
  - Gentle vertical bob on the sprite and soft drifting/pulsing motion on the pixel butterflies; respects `prefers-reduced-motion` by displaying cleanly with no floating animation.
  - Reuses the existing opt-in chiptune sound (`chirp`) only if the user already turned sound ON.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Original Hand-Crafted Pixel Sprites Instead of External Images**
  - *Chosen Approach*: Draw all 3 cameos and butterflies as crisp inline pixel-grid SVGs matching the site's existing icon craft.
  - *Why*: Zero external asset requests, instant load, works offline and on GitHub Pages subpaths, crisp at any DPR, and respects IP by using original homage designs rather than ripped game sprites.
  - *Alternatives Considered*: Embedding third-party GIFs/PNGs (heavy, blurry, broken hotlinks, copyright risk).

- **Decision 2: Non-Blocking Corner Vignette Instead of Fullscreen Overlay**
  - *Chosen Approach*: Appear softly in the bottom-right corner and auto-dismiss after ~9 seconds.
  - *Why*: Feels serene, magical, and respectful of the reader's flow—more like a secret encounter than a pop-up interruption.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
Secret Triggers (Zero Visible UI Chrome)
  ├── Global Keyboard Listener  ("shore" / "wuwa" / "keeper" outside inputs)
  ├── Hero Panorama Upper Sky   (3 rapid clicks on moon/stars band)
  └── Footer Meadow Pixel Speck (click tiny twinkling cerulean dot)
                │
                ▼
     App State (cameoIndex | null, revealToken)
                │
                ▼
   ┌──────────────────────────────────────────┐
   │  Hidden Cameo Overlay (bottom-right)     │
   │  • 3 original crispEdges pixel sprites   │
   │  • 5 glowing CSS-animated butterflies    │
   │  • Poetic italic line + subtle counter   │
   │  • Click to cycle · Esc / × / auto-fade  │
   │  • print:hidden · reduced-motion aware   │
   └──────────────────────────────────────────┘
```

### Data Model & State
- **Cameo Definitions**: Compact static array holding `id`, `name`, `quote`, and accent palette tokens for the 3 original pixel sprites.
- **Trigger State**: Ephemeral React state (`cameoIndex: number | null`, `cameoKey: number`) plus a rolling keyboard buffer ref and sky-click counter ref—zero localStorage pollution, zero external APIs.

### Interactive Component & State Mapping
- **Keyboard Buffer**: Ignores events when focus is inside inputs/textareas or modifier keys are held; clears buffer after 2.5 seconds of inactivity or after a secret word matches.
- **Hero Panorama Hook**: Detects upper-band clicks (`y < 38%` of canvas height) and fires an optional `onSecretSkyTrigger` callback on 3 clicks within 2.8 seconds, preserving all existing dialogue click behavior.
- **Footer Meadow Speck**: Adds a tiny glowing pixel speck drawn on the footer canvas with a generous-but-discrete hit box right over the speck; clicking it fires `onSecretTrigger` while keeping chase-boost clicks everywhere else unchanged.
- **Overlay Lifecycle**: Resets a ~9-second auto-hide timer on each reveal/cycle; cleans up timer and `Escape` listener on unmount.
- **Verification**: Run TypeScript check and production compilation together once edits complete.
