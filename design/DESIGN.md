---
name: "La Constellation"
description: "Nocturnal, quiet-luxury editorial design system for a poetic 25-chapter journey through the night sky."
---

## Overview

**La Constellation** is an immersive, contemplative web experience structured as a poetic traversal through a night sky across 25 chapters and 5 acts. Designed in a nocturnal quiet-luxury editorial style, it relies on vast negative space, whisper-quiet typography, and starlight-on-void contrast rather than interface chrome. There are no navigation bars, no heavy UI cards, and no bright gradients—only sky, starlight, hairline geometry, and literary voice.

- **Audience:** Contemplative readers, art-book and cinema lovers, desktop visitors seeking a slow, uninterrupted nocturnal atmosphere.
- **Emotional tone:** Sacred, unhurried, intimate, astronomical.

## Colors

The palette is anchored in three exact user-defined colors—**Night Sky** (`#04060F`), **Ivory Starlight** (`#F5F0E1`), and **Constellation Blue** (`#8FB4FF`)—supported by deep navy-neutral surface tiers and muted starlight text tones derived from the tonal spread.

- **Night Sky (`surface`, `night-sky`):** `#04060F` — near-black navy void that avoids harsh `#000000` halation while preserving infinite depth.
- **Ivory Starlight (`on-surface`, `ivory-starlight`):** `#F5F0E1` — warm astronomical ivory used for primary poetic serif text, star points, and hairline button outlines.
- **Constellation Blue (`primary`, `constellation-blue`):** `#8FB4FF` — pale celestial blue reserved for thin constellation vector lines, subtle progress hairlines, and quiet focus accents.

```yaml
colors:
  night-sky: "#04060F"
  ivory-starlight: "#F5F0E1"
  constellation-blue: "#8FB4FF"
  primary: "#8FB4FF"
  on-primary: "#001A41"
  secondary: "#A9AAB8"
  on-secondary: "#04060F"
  surface: "#04060F"
  on-surface: "#F5F0E1"
  surface-container: "#0B1021"
  on-surface-container: "#F5F0E1"
  surface-container-low: "#070A16"
  on-surface-container-low: "#E0E1F0"
  on-surface-muted: "#8E909D"
  outline: "#F5F0E1"
  outline-subtle: "#2D303B"
```

## Typography

A disciplined dual-font pairing separates literary voice from astronomical metadata. **Cormorant Garamond** carries every poetic sentence, chapter title, and finale statement with delicate hairline serifs and generous leading. **Inter** is reserved exclusively for tiny, wide-tracked uppercase labels, act indicators, chapter counters (`tabular-nums`), and discreet audio/replay controls.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 72px
    fontWeight: 300
    lineHeight: 78px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 300
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 52px
    fontWeight: 300
    lineHeight: 60px
    letterSpacing: 1.5px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 300
    lineHeight: 36px
    letterSpacing: 0.75px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 50px
    letterSpacing: 0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0.2px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0.25px
  body-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 20px
    fontWeight: 300
    lineHeight: 30px
    letterSpacing: 0.25px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 300
    lineHeight: 24px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 2.8px
  label-sm:
    fontFamily: "Inter"
    fontSize: 10px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 2.4px
```

## Layout & Spacing

Desktop-first full-bleed viewport framing (`1440x900` reference canvas) with generous outer safe margins (`56px`) and vast uninterrupted sky. Content is never boxed into cards; asymmetric two-column compositions on chapter scenes pair a left-aligned poetic sentence with a compact `4:5` photograph on the right, separated by open void.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 56px
```

## Elevation & Depth

Flat, atmospheric depth achieved through starlight luminance, radial halos around focal stars, and 1px hairline borders rather than drop shadows or frosted glass. A barely perceptible film-grain texture (`opacity: 0.03`) unifies the sky across all screens.

## Shapes

Sharp or softly softened editorial geometry. Outlined buttons remain crisp or subtly rounded (`2px`–`4px`), while chapter photographs use gentle `8px` rounded corners framed by a `1px` ivory hairline at low opacity.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is slow, celestial, and unhurried. Stars twinkle subtly without jarring flashes; button hovers softly brighten the ivory border and text; transitions decelerate gently like drifting telescope optics. Honors `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 300ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 800ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  star-twinkle:
    duration: 4200ms
    delay: 0ms
    timingFunction: ease-in-out
```

## Voice & Content Strategy

- **Tone of voice:** Poetic, spare, French literary register—intimate second-person address ("tu", "ton nom") paired with quiet astronomical precision.
- **Capitalisation:** Sentence case for poetic titles and verses (`Ce que la nuit garde`, `Tu n'as jamais été perdu.`); uppercase with wide tracking for act labels and eyebrows (`UNE TRAVERSÉE EN 25 ÉTOILES`, `ACTE II`); lowercase for discreet interface controls (`son`, `rejouer`).
- **Numbers:** Two-digit zero-padded chapter counters (`07 / 25`) using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
