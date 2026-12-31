---
name: "Atulya Juyal — Card Catalog Portfolio"
description: "An antique walnut-and-brass library card catalog where pulling drawers reveals ruled linen index cards proving grounded AI engineering."
colors:
  mahogany-deep: "#140c07"
  mahogany-mid: "#26180f"
  walnut-frame: "#24160c"
  walnut-body: "#3a2516"
  oak-face: "#6e492b"
  oak-face-deep: "#4f331d"
  oak-open: "#8c5e36"
  brass-hi: "#f0cf80"
  brass-mid: "#d7b25f"
  brass-low: "#9a732b"
  brass-dark: "#432f11"
  linen-paper: "#f6eedb"
  linen-mid: "#ebe1ca"
  linen-back: "#ddd1b7"
  linen-edge: "#706046"
  ink-carbon: "#1b1815"
  ink-muted: "#4b4338"
  cobalt-ink: "#274c8c"
  cobalt-hover: "#1d3c70"
  crimson-stamp: "#b5382b"
  emerald-clear: "#1c6b47"
  parchment-light: "#f3ead8"
  parchment-muted: "#d8c8ab"
typography:
  display:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "3.85rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Golos Text, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.05em"
rounded:
  card: "2px"
  drawer: "2px"
  pull: "3px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "18px"
  lg: "28px"
  xl: "44px"
components:
  button-cobalt:
    backgroundColor: "{colors.cobalt-ink}"
    textColor: "{colors.linen-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "10px 18px"
  button-cobalt-hover:
    backgroundColor: "{colors.cobalt-hover}"
  button-crimson:
    backgroundColor: "{colors.linen-paper}"
    textColor: "{colors.crimson-stamp}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "10px 16px"
  button-brass:
    backgroundColor: "{colors.brass-mid}"
    textColor: "{colors.walnut-frame}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "8px 14px"
  linen-card:
    backgroundColor: "{colors.linen-paper}"
    textColor: "{colors.ink-carbon}"
    rounded: "{rounded.card}"
    padding: "30px 44px 26px"
  drawer-button:
    backgroundColor: "{colors.oak-face}"
    textColor: "{colors.walnut-frame}"
    rounded: "{rounded.drawer}"
    padding: "14px 16px"
---

# Design System: Atulya Juyal — Card Catalog Portfolio

## Overview

**Creative North Star: "The Antique Reading-Room Card Catalog"**

This portfolio rejects generic dark-neon developer templates and flat SaaS bento grids in favor of a single, cohesive physical object: a warm-lit walnut-and-brass library card catalog sitting in an evening reading room. Every system in Atulya Juyal's resume becomes an addressable, pullable drawer — indexing `myRAG`, `myPR`, the NeGD internship, credentials, and the downloadable PDF resume as ruled cotton-linen index cards.

Material authenticity carries the entire aesthetic: dark mahogany room lighting frames a beveled oak cabinet whose brass label plates and pulls catch warm lamp highlights. Clicking a drawer shifts it forward physically and deals a fresh linen index card directly over the previous card on a uniform-height, tilted three-deep stack — zero blank gap, zero page scroll.

**Key Characteristics:**
- Tactile molded-oak cabinet with cornice crown, recessed dark drawer cavities, riveted brass label holders holding typed paper slips, and arched SVG brass cup-pulls (`Overview`, `Credentials`, `Project myRAG`, `Project myPR`, `Internship`, `Resume` — no numbers, no search bar).
- Ruled aged cotton-linen index cards (`#f7f0de`) with woven paper-fiber texture, vertical crimson margin line, double-crimson top filing rule, layered paper-deck edges, and die-cut brass grommeted rod-holes.
- Fixed comfortable stage size (`max-width: 1290px; height: min(636px, calc(100dvh - 82px))`) centered inside `100dvh` so normal laptop windows fill cleanly and fullscreen adds balanced mahogany margins without resizing the cards.
- Instantaneous simultaneous overlap transitions (`AnimatePresence mode="sync"`) with zero blank frame and `justify-content: flex-start` safe card bodies so headings never clip.

## Colors

Warm evening timber and aged cotton stock establish calm authority, while cobalt library ink and crimson stamp ink handle every semantic cue with zero neon.

### Primary
- **Cobalt Library Ink** (`#274c8c`): Primary CTAs (`PULL myRAG →`, `Live Demo`), call numbers, active stage chips, and selection highlights.
- **Crimson Stamp Ink** (`#b5382b`): Horizontal index-card filing rule, rotated verification stamps, resume download outline buttons, and blocked/removed diff cues.

### Secondary
- **Brushed Brass** (`#f0cf80` highlight, `#d7b25f` mid, `#9a732b` low, `#432f11` edge): Drawer label plates, pulls, header Resume PDF bar, corner pins on Reading Table sheets, and focus rings on dark wood surfaces.
- **Emerald Clear Ink** (`#1c6b47`): Deployment stamps (`DEPLOYED · RENDER`, `VERIFIED RECORD`), safe PII-filtered output panels, and verified diff additions.

### Neutral
- **Mahogany Room** (`#140c07` deep, `#26180f` mid): Full-bleed evening library backdrop receiving a radial warm brass lamp pool.
- **Walnut & Oak Timber** (`#24160c` frame, `#3a2516` cabinet body, `#6e492b`–`#4f331d` drawer face, `#8c5e36` active open drawer): Architectural container hierarchy.
- **Cotton Linen Stock** (`#f6eedb` active card, `#ebe1ca` middle stack card, `#ddd1b7` rear stack card, `#706046` edge rule): High-contrast reading surfaces hosting `#1b1815` carbon ink and `#4b4338` muted ink.
- **Parchment** (`#f3ead8` primary, `#d8c8ab` secondary): Typography set directly over dark mahogany and walnut regions.

### Named Rules
**The Two-Ink Paper Rule.** On cotton-linen stock, only cobalt library ink (`#274c8c`) and crimson stamp ink (`#b5382b`) carry emphasis, reserving emerald (`#1c6b47`) strictly for cleared/verified states and amber highlight (`rgba(232, 184, 70, 0.42)`) strictly for matched chunks and clamped anchors.
**The Brass-Means-Action Rule.** Brushed brass never decorates prose; it identifies physical controls, handles, label plates, corner pins, and primary download actions over timber.

## Typography

**Display & Headline Font:** `Libre Baskerville` (Georgia fallback) — crisp scholarly book serif anchoring `Atulya Juyal`, drawer headings, certification titles, and Reading Table titles.
**Body Font:** `Golos Text` (system sans fallback) — clean humanist reading sans keeping project descriptions and card prose effortless to scan.
**Label & Code Font:** `JetBrains Mono` (system monospace fallback) — reserved strictly for call numbers (`01`–`06`), drawer plates, Python diff lines, stamps, dates, and technical stack tags.

### Hierarchy
- **Display** (`700`, `clamp(2.15rem, 3.8vw, 3.85rem)`, line-height `1.04`, tracking `-0.02em`): Primary `Atulya Juyal` index-card heading.
- **Headline** (`700`, `clamp(1.65rem, 2.5vw, 2.25rem)`, line-height `1.15`, tracking `-0.015em`): Project, internship, and credentials card titles.
- **Title** (`700`, `1.5rem`, line-height `1.25`): Reading Table archival sheet headings.
- **Body** (`400`, `1rem` / `16.5px` hero prose, line-height `1.62`, max measure `62ch`): Scannable summaries and resume bullet points.
- **Label** (`600`, `0.72rem`–`0.78rem`, tabular numerals): Brass drawer call numbers, stamps, diff lines, and action buttons.

## Layout

- **Primary Stage:** Fixed-size two-column desktop grid (`382px minmax(0, 1fr)`, `44px` gap, `max-width: 1290px`, `height: min(636px, calc(100dvh - 82px))`) centered inside `.catalog-main` so normal windows fit tightly and fullscreen adds balanced top/bottom mahogany margins without enlarging the cabinet or cards.
- **Breakpoints:**
  - `≤ 1080px` & `≤ 640px`: Single-column viewport-locked stage with a compact horizontal scrollable brass-holder paper-slip tab strip (`flex-direction: row; overflow-x: auto; min-width: 0; max-width: 100%`).

## Elevation & Depth

Physical mass replaces glowing halos. Ambient overhead lamp lighting softens the room while hard directional shadows seat every timber frame, brass plate, and paper stack realistically.

### Shadow Vocabulary
- **Cabinet mass:** `0 28px 64px rgba(0, 0, 0, 0.72)` plus subtle warm inner top rim (`inset 0 1px 0 rgba(255, 220, 170, 0.16)`).
- **Linen card stack:** `0 30px 72px rgba(0, 0, 0, 0.68)` over middle (`rotate(-1.1deg)`) and rear (`rotate(1.9deg)`) cards.
- **Reading Table sheets:** `0 20px 44px rgba(0, 0, 0, 0.45)` resting flat on dark mahogany with subtle brass corner pins.
- **Recessed rod-hole:** `inset 0 4px 8px rgba(0, 0, 0, 0.72)` framed by a `3px` antique brass rim.

## Shapes

- Sharp architectural corners (`2px` radius on cards and drawers, `3px` on drawer pulls) honor real milled oak and cut cotton index stock.
- Only rivets, match indicator dots, corner pins, and the punched bottom rod-hole are circular.
- Zero pill buttons, zero glassmorphism blurs, zero neon borders, and zero gradient text.

## Components

- **Brass Drawer Button (`drawer-btn` / `drawer-brass`):** Milled oak drawer front carrying a riveted brushed-brass label plate and molded brass pull handle. Active open state shifts physically right (`x: 12` desktop) with brighter amber-oak finish and `PULLED` caption; search non-matches dim to `0.42` opacity while matches show a crimson indicator dot.
- **Catalog Query Input (`catalog-search`):** Recessed dark-walnut slip with brass search icon, `/` keyboard shortcut hint, live match count status bar, and `Esc` reset.
- **Cobalt Primary Button (`btn-cobalt`):** Flat cobalt library-ink rectangular CTA (`10px 18px`), darkening to `#1d3c70` on hover.
- **Crimson Outline Action (`btn-crimson`):** Transparent on linen with `1.5px` crimson border, inverting solidly to crimson fill with linen ink on hover.
- **Ink Stamp Badge (`ink-stamp`):** Slightly rotated (`-1.5deg`) monospace rectangular rubber-stamp seal (`STAMP: VERIFIED`, `422 FALLBACK READY`, `DEPLOYED · RENDER`).
- **Interactive Proof Box (`proof-box`):** Warm ivory inset ledger card (`#fbf7ec`) framing synthetic demos with a clear `SYNTHETIC EXAMPLE` amber-highlight tag.
- **Reading Table Sheet (`ledger-sheet`):** Flat archival linen summary sheet pinned at upper corners with radial brass pins.

## Do's and Don'ts

### Do:
- **Do** keep all text on `#f6eedb` linen stock in `#1b1815` carbon, `#4b4338` muted, `#274c8c` cobalt, `#b5382b` crimson, or `#1c6b47` emerald for rock-solid contrast.
- **Do** label every illustrative snippet (`SYNTHETIC EXAMPLE`, `SYNTHETIC SAMPLE`, `SYNTHETIC INPUT`) and trace all claims strictly to `PRODUCT.md` / `Atulya_Juyal_Resume.pdf`.
- **Do** keep Reading Table ledger content `opacity: 1` by default so jump-scrolling or static captures never hit invisible sections.
- **Do** support keyboard navigation (`/` search focus, `1–6` drawer jump, `↑/↓` tab cycling, `Esc` reset) and `prefers-reduced-motion: reduce`.
- **Do** constrain flex/grid containers holding horizontally scrollable mobile drawers with `min-width: 0; max-width: 100%`.

### Don't:
- **Don't** introduce neon glows, purple/cyan gradients, rounded SaaS pill chips, or gradient headline text.
- **Don't** invent latency metrics, uptime figures, user counts, or benchmark claims.
- **Don't** replace brass drawer plates or real `lucide-react` icons with emoji glyphs.
- **Don't** hide essential resume links or project summaries exclusively inside collapsed interactive states — mirror them on the Reading Table below.
