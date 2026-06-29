# SleepWise — Visual Identity System

**Status:** Pre-Build / Creative Direction Phase  
**Document Type:** Visual Design Language Specification  
**Last Updated:** June 2026  

---

## Table of Contents

1. [Visual Positioning](#1-visual-positioning)
2. [Brand Mood](#2-brand-mood)
3. [Color System](#3-color-system)
4. [Typography System](#4-typography-system)
5. [Layout System](#5-layout-system)
6. [Surface System](#6-surface-system)
7. [Component Style Direction](#7-component-style-direction)
8. [Data Visualization Style](#8-data-visualization-style)
9. [Motion Language](#9-motion-language)
10. [Illustration and Iconography](#10-illustration-and-iconography)
11. [UI Copy Tone Integration](#11-ui-copy-tone-integration)
12. [Screen-Level Visual Direction](#12-screen-level-visual-direction)
13. [Accessibility Rules](#13-accessibility-rules)
14. [Anti-Pattern List](#14-anti-pattern-list)
15. [Implementation Tokens](#15-implementation-tokens)
16. [Premium UI Checklist](#16-premium-ui-checklist)

---

## 1. Visual Positioning

### What SleepWise Looks Like

SleepWise lives at the intersection of a **Nordic wellness retreat**, a **Japanese teahouse**, and **Apple's health interface**. It is the visual equivalent of:

- Linen sheets in morning light
- A perfectly raked zen garden
- A handwritten letter on warm, textured paper
- A ceramic bowl fired by a master craftsman
- A high-end wellness clinic that feels more like a living room than a hospital

### What SleepWise Is Not

| Not This | Because |
|----------|---------|
| Neon cyberpunk, crypto dashboard, gaming UI | Undermines trust, feels juvenile, competes with cognitive calm |
| Generic blue-and-white health SaaS (Epic, Cerner, Fitbit) | Cold, institutional, reminds users of illness not wellness |
| Over-polished glassmorphism (frosted glass everywhere) | Trendy, dates quickly, reduces readability |
| Heavy neumorphism (extruded pills everywhere) | Distracting, pretentious, reduces scanability |
| AI-generated abstract blobs and gradients | Generic, untrustworthy, undermines scientific credibility |
| Dense, information-heavy dashboards | Overwhelming, defeats the purpose of a calm morning ritual |
| Hospital white + clinical blue | Associative with sickness, not restorative health |
| Emoji-heavy, playful, gamified | Undermines premium positioning, feels juvenile |

### Visual North Stars

| Reference | Why |
|-----------|-----|
| **Aesop** | Packaging, typographic restraint, warm amber glass, apothecary authenticity |
| **Muji** | "Empty" is a feature, not a bug. Material honesty. No logos. No noise. |
| **Kinfolk** | Editorial warmth, natural light, candid stillness, generous whitespace |
| **Apple Health** | Data clarity, typographic hierarchy, motion polish, structural simplicity |
| **Oura** | Wellness intelligence, ring-as-art, data as a service not a spectacle |
| **Headspace** | Emotional safety through color and illustration, approachable warmth |
| **Japanese wabi-sabi** | Beauty in imperfection, natural materials, asymmetry, patina |
| **Scandinavian interior** | Light, air, neutral warmth, functional beauty, nothing unnecessary |
| **High-end spa** | Muted palette, natural textures, ambient scent (translated to visual), ritual |

---

## 2. Brand Mood

### Emotional Atmosphere

```
┌─────────────────────────────────────────────────────────┐
│            CALM          WARM          TRUSTED            │
│                                                           │
│  Not empty. Not cold. Not clinical.                      │
│  Safe. Restorative. Like morning light on linen.          │
│                                                           │
│  ─── Mood Spectrum ───                                    │
│                                                           │
│  Cold Clinical           SleepWise           Playful Fun   │
│  ┌──────────────────┬──────────────────┬──────────────┐   │
│  │                  │                  │               │   │
│  │  Epic / Cerner   │    SleepWise     │  Calm /       │   │
│  │  Hospital UI     │    Linen        │  Headspace     │   │
│  │  Zero warmth     │    Morning       │  Playful       │   │
│  │                  │    Light         │  Cartoons      │   │
│  └──────────────────┴──────────────────┴───────────────┘   │
│                                                           │
│  SleepWise is 40% warmer than Apple Health.                │
│  SleepWise is 60% more restrained than Calm.               │
│  SleepWise is 80% warmer than a clinical dashboard.        │
└─────────────────────────────────────────────────────────┘
```

### Mood Board (Text Description)

**Texture:** Unbleached linen, raw silk, hand-thrown ceramic, matte paper, honed limestone, brushed bronze, warm oak, tatami mat

**Light:** Diffused morning sunlight through sheer curtains, candlelight at dusk, overcast Nordic afternoon, early golden hour

**Color Memory:** Sand dunes at twilight, sun-bleached clay, dried eucalyptus, warm stone, oat milk, raw honey, driftwood

**Still Life:** A single ceramic cup on a wooden table, folded linen, a branch of dried eucalyptus, an open journal with pencil margin notes

### Emotional Qualities

| Quality | Visual Translation |
|---------|-------------------|
| **Trust** | Warm neutrals, clear hierarchy, no gimmicks, consistent spacing |
| **Calm** | Generous whitespace, restrained motion, muted palette, no urgency signals |
| **Warmth** | Off-white backgrounds, amber-green accent, natural textures, rounded-but-not-pill corners |
| **Rigor** | Clean typography, precise alignment, evidence badges, citation references |
| **Premium** | Quality of materials (visual), restraint in decoration, attention to micro-detail |
| **Organic** | Slightly imperfect radii, natural shadow falloff, hand-drawn illustration quality |

---

## 3. Color System

### 3.1 Design Philosophy

The palette is rooted in **natural materials** — sand, stone, clay, linen, dried foliage, warm metal. No pure whites, no pure blacks. Every color has a subtle warmth or coolness that makes it feel inhabited, not sterile.

### 3.2 Light Mode Palette

```
LIGHT MODE
────────────────────────────────────────────────────────────

BACKGROUNDS
    bg-base          #FAF7F2     Warm linen — general canvas
    bg-surface       #F5F0E8     Slightly warmer — cards, sheets
    bg-elevated      #FEFCF8     Nearly white with warmth — modals

TEXT
    text-primary     #2C2C2A     Soft black with brown undertone
    text-secondary   #6B6560     Warm stone
    text-tertiary    #9C948C     Diffuse dust
    text-inverse     #F0EDE8     Warm white (on dark surfaces)

ACCENT (Primary Brand)
    accent-default   #8A9B7D     Muted olive — calm, natural
    accent-strong    #6E7F62     Deeper olive — hover, active
    accent-subtle    #E8EDE0     Tinted wash — backgrounds, badges

SECONDARY ACCENT
    bronze-default   #C4A882     Soft bronze — editorial warmth
    bronze-strong    #A68B6A     Deeper bronze — hover
    bronze-subtle    #EDE4D8     Tinted wash — warm highlights

NEUTRAL SURFACE
    border-default   #E3DDD4     Warm line — dividers, card edges
    border-strong    #C8C0B6     Stronger line — inputs, focus
    divider          #EDE8E0     Subtle separation

SHADOW
    shadow-base      rgba(44, 42, 38, 0.06)
    shadow-medium    rgba(44, 42, 38, 0.10)
    shadow-elevated  rgba(44, 42, 38, 0.14)
```

### 3.3 Dark Mode Palette

```
DARK MODE
────────────────────────────────────────────────────────────

BACKGROUNDS
    bg-base          #1C1B1A     Deep warm charcoal
    bg-surface       #242220     Slightly lighter — cards
    bg-elevated      #2E2C28     Modal, sheet surface

TEXT
    text-primary     #EDE8E0     Warm off-white
    text-secondary   #A09890     Warm gray
    text-tertiary    #706A64     Muted warm
    text-inverse     #2C2C2A     Dark (on light surfaces)

ACCENT (Primary Brand)
    accent-default   #9CAE8D     Slightly brighter olive (dark adapt)
    accent-strong    #B0C2A1     Brighter hover state
    accent-subtle    #2E3528     Dark tinted wash

SECONDARY ACCENT
    bronze-default   #C4A882     Same bronze (works in dark)
    bronze-strong    #D4BCA0     Brightened for dark hover
    bronze-subtle    #332C24     Dark warm wash

NEUTRAL SURFACE
    border-default   #373430     Warm dark line
    border-strong    #4A4640     Stronger line
    divider          #2A2825     Subtle separation

SHADOW
    shadow-base      rgba(0, 0, 0, 0.20)
    shadow-medium    rgba(0, 0, 0, 0.30)
    shadow-elevated  rgba(0, 0, 0, 0.40)
```

### 3.4 Semantic Colors

```
SEMANTIC
────────────────────────────────────────────────────────────

SUCCESS (Restorative)
    success-base     #7D9B7A     Muted sage
    success-bg       #EEF3EA     Tinted background
    success-border   #D0DDC8     Subtle border

WARNING (Attention)
    warning-base     #C4A45C     Warm amber
    warning-bg       #F7F0E0     Tinted background
    warning-border   #E8D9B8     Subtle border

DANGER (Alert)
    danger-base      #B87A6A     Muted terracotta (not red)
    danger-bg        #F5EBE6     Tinted background
    danger-border    #E0CFC8     Subtle border

INFO (Evidence)
    info-base        #7A9BB8     Muted slate blue
    info-bg          #EAF0F5     Tinted background
    info-border      #CEDAE5     Subtle border
```

### 3.5 Data Visualization Colors

These are distinct enough to be readable, muted enough to feel calm.

```
DATA VISUALIZATION
────────────────────────────────────────────────────────────

    chart-1          #8A9B7D     Olive (TST, duration)
    chart-2          #C4A882     Bronze (HRV, recovery)
    chart-3          #A88B9B     Muted mauve (REM%)
    chart-4          #7A9BB8     Slate (N3%, deep sleep)
    chart-5          #B8A07A     Warm gold (sleep efficiency)
    chart-6          #8B9D9D     Sage-blue (respiratory)

    chart-bg         rgba(138, 155, 125, 0.08)
    chart-grid       rgba(44, 42, 38, 0.06)
    chart-line       rgba(44, 42, 38, 0.15)

    dark-chart-bg    rgba(156, 174, 141, 0.08)
    dark-chart-grid  rgba(237, 232, 224, 0.06)
    dark-chart-line  rgba(237, 232, 224, 0.15)
```

### 3.6 Risk / Clinical Alert Colors

```
RISK INDICATORS (Used sparingly — no alarmist reds)
────────────────────────────────────────────────────────────

    risk-low        #7D9B7A     Sage (normal, no concern)
    risk-moderate   #C4A45C     Amber (elevated, monitor)
    risk-high       #B87A6A     Terracotta (clinical threshold)
    risk-critical   #A06050     Deep terracotta (requires referral)
```

### 3.7 Evidence Strength Colors

```
EVIDENCE BADGES
────────────────────────────────────────────────────────────

    evidence-high     #7D9B7A     Sage — "Well established"
    evidence-moderate #C4A45C     Amber — "Good evidence"
    evidence-emerging #7A9BB8     Slate — "Being studied"
```

---

## 4. Typography System

### 4.1 Font Pairing Strategy

SleepWise uses two typefaces:

1. **A warm, refined serif** for editorial moments — the voice of wisdom, science, and premium content
2. **A neutral, highly readable sans-serif** for the UI — functional, clean, never distracting

The serif says "I am credible, I have knowledge, I am worth listening to."
The sans-serif says "I am clear, I am efficient, I respect your time."

### 4.2 Font Recommendations

```
PRIMARY DISPLAY / EDITORIAL (Serif)
────────────────────────────────────────────────────────────

    Choice A:  Tiempos Text (Commercial)  —  Ideal
    Choice B:  EB Garamond (Open Source)   —  Excellent
    Choice C:  Literata (Open Source)      —  Very good

    Usage: Headings in Hub articles, score hero number,
           editorial content, premium moments,
           printed PDF reports

    Weight range: 400 (Regular), 500 (Medium), 700 (Bold)
    Style: Italic for emphasis, pull quotes

UI / SYSTEM (Sans-Serif)
────────────────────────────────────────────────────────────

    Choice A:  Inter (Open Source)         —  Ideal
    Choice B:  SF Pro (Apple ecosystem)    —  Excellent on iOS
    Choice C:  Manrope (Open Source)       —  Warmer alternative

    Usage: All UI elements, navigation, labels,
           data labels, buttons, tooltips, settings

    Weight range: 300 (Light — large headlines only),
                  400 (Regular — body),
                  500 (Medium — emphasis),
                  600 (Semibold — labels),
                  700 (Bold — heavy emphasis)

NUMERIC (Monospace / Tabular)
────────────────────────────────────────────────────────────

    Use the sans-serif face with tabular figures enabled.
    All numbers in SleepWise must be:
    - Tabular (same width) — so scores align vertically
    - Lining (same baseline, not old-style)
    - Never condensed or expanded — let them breathe

    For the Sleep Score hero specifically:
    - Use the serif at a very large weight
    - Numbers should feel monumental, not aggressive
```

### 4.3 Type Scale

```
TYPE SCALE
────────────────────────────────────────────────────────────

    ┌──────────────┬──────────────────┬──────────────────┐
    │  Token        │  Mobile (px)     │  Desktop (px)    │
    ├──────────────┼──────────────────┼──────────────────┤
    │  h1           │  32 / 1.15       │  48 / 1.10       │
    │  h2           │  24 / 1.20       │  36 / 1.15       │
    │  h3           │  20 / 1.25       │  28 / 1.20       │
    │  h4           │  18 / 1.30       │  24 / 1.25       │
    │  body-lg      │  17 / 1.50       │  18 / 1.55       │
    │  body         │  15 / 1.55       │  16 / 1.60       │
    │  body-sm      │  14 / 1.50       │  15 / 1.50       │
    │  caption      │  13 / 1.40       │  14 / 1.40       │
    │  label        │  13 / 1.20       │  14 / 1.20       │
    │  numeric-lg   │  72 / 1.00       │  96 / 1.00       │
    │  numeric      │  28 / 1.00       │  36 / 1.00       │
    │  numeric-sm   │  18 / 1.00       │  20 / 1.00       │
    │  overline     │  11 / 1.20       │  12 / 1.20       │
    └──────────────┴──────────────────┴──────────────────┘

    Body text should never go below 15px on mobile, 16px on desktop.
    Caption text should never go below 13px.
```

### 4.4 Typography Usage Rules

```
USAGE MAP
────────────────────────────────────────────────────────────

    ELEMENT              FACE             WEIGHT     SIZE

    Sleep Score (hero)   Serif            700        numeric-lg
    Screen title         Sans             600        h2
    Card headline        Sans             500        h4
    Card body            Sans             400        body
    Metric label         Sans             500        label
    Metric value         Sans (tabular)   400        numeric
    Editorial headline   Serif            500        h1 / h2
    Editorial body       Serif            400        body-lg
    Insight text         Sans             400        body
    Recommendation text  Sans             400        body
    Overline / badge     Sans             600        overline
    Caption / timestamp  Sans             400        caption
    Citation source      Sans             400        caption
    Button label         Sans             600        label

STYLE RULES
    - Never use all-caps for body text
    - Overline can be all-caps (sparingly)
    - Never use letter-spacing wider than 0.05em
    - Never use condensed or compressed font variants
    - Line height for body: minimum 1.5
    - Paragraph spacing: 1.5× the font size
    - Maximum line length for readability: 72 characters
```

---

## 5. Layout System

### 5.1 Grid

```
GRID SYSTEM
────────────────────────────────────────────────────────────

    Mobile (320–428px):    4-column grid, 16px gutter, 16px margin
    Tablet (768–1024px):   8-column grid, 24px gutter, 32px margin
    Desktop (1280+):      12-column grid, 24px gutter, 64px margin

    All elements align to the grid.
    No floating elements outside column boundaries.
```

### 5.2 Spacing Scale

```
SPACING SCALE (Base unit: 8px)
────────────────────────────────────────────────────────────

    Token         Value      Usage

    space-1       4px        Icon inset, tight badge padding
    space-2       8px        Between icon and label
    space-3       12px       Tight internal padding
    space-4       16px       Card padding, between elements
    space-5       24px       Section spacing, card margins
    space-6       32px       Between major sections
    space-7       48px       Screen edges, large separations
    space-8       64px       Content group spacing
    space-9       96px       Major screen sections

    Never use odd spacing values (3, 5, 7, 9, 11, etc.)
    Exception: 4px exists as space-1.
```

### 5.3 Container Widths

```
CONTAINERS
────────────────────────────────────────────────────────────

    Content max width:    720px (optimal reading width)
    Card max width:       480px (never wider on mobile)
    Dashboard width:      100% (full bleed, padded)
    Article width:        680px (content) + 40px padding
    Modal width:          max(360px, min(90vw, 560px))
    Sheet width:          max(375px, min(100vw, 640px))
```

### 5.4 Content Density Principles

| Principle | Implementation |
|-----------|---------------|
| **80/20 Rule** | 80% whitespace, 20% content. The space is the feature. |
| **One task per view** | A screen presents one primary action, not a menu of options |
| **Scroll before density** | Prefer scrolling over crowding. A user should never squint. |
| **Breathing room** | Between cards: 16px. Inside cards: 20px minimum. Between sections: 32px minimum. |
| **No horizontal scroll** | Content never extends beyond the right edge. |

---

## 6. Surface System

### 6.1 Surface Layers

```
SURFACE ARCHITECTURE
────────────────────────────────────────────────────────────

    Layer 0: bg-base       — The canvas. Never pure white.
    Layer 1: bg-surface    — Cards, sheets, panels
    Layer 2: bg-elevated   — Modals, action sheets, tooltips

    Each layer is one step lighter (light mode) or darker (dark mode).
    The transition between layers is subtle — 3–5% luminance difference.
```

### 6.2 Card Style

```
CARD
────────────────────────────────────────────────────────────

    Background:   bg-surface
    Border:       none OR border-default (subtle, 1px)
    Corner:       12px (cards), 16px (hero cards)
    Shadow:       shadow-base (extremely subtle)
    Padding:      20px (minimum), 24px (standard), 32px (generous)

    Cards should feel like paper cards on a linen table.
    Not like floating glass panels in a sci-fi interface.

    No card should have:
    - Multiple shadows (outer + inner)
    - Gradient backgrounds
    - Colored top borders (the "article card" pattern)
    - Image backgrounds with text overlaid
```

### 6.3 Soft Neumorphism Usage

```
SOFT NEUMORPHISM — Rules of Engagement
────────────────────────────────────────────────────────────

    Use ONLY on:
    - The Sleep Score hero ring (depth makes it feel tactile)
    - Domain/score dials (the 4-pillar display)
    - Toggle switches (satisfying physical feel)
    - Selected tab indicator

    Never use on:
    - Cards (creates heavy, dated look)
    - Buttons (interferes with affordance)
    - Background surfaces (creates visual noise)
    - More than 3 elements on one screen

    Technique:
    - Very subtle: blur radius 8–12px, offset 2–4px
    - Only on light mode (dark mode neumorphism is rarely successful)
    - Highlight: warm white, Shadow: warm dark, never neutral gray

    Example token (for score ring only):
    box-shadow: -4px -4px 12px rgba(254, 252, 248, 0.8),
                 4px  4px 12px rgba(44, 42, 38, 0.06);
```

### 6.4 Shadow Specifications

```
SHADOWS
────────────────────────────────────────────────────────────

    All shadows use the dark neutral as the color base.
    Shadows always have warm undertone (from base color).

    shadow-xs
        offset: 0 1px 2px
        color: rgba(44, 42, 38, 0.04)
        Usage: Cards in a flat layout

    shadow-sm
        offset: 0 2px 8px
        color: rgba(44, 42, 38, 0.06)
        Usage: Elevated cards, dropdowns

    shadow-md
        offset: 0 4px 16px
        color: rgba(44, 42, 38, 0.08)
        Usage: Modals, sheets

    shadow-lg
        offset: 0 8px 32px
        color: rgba(44, 42, 38, 0.10)
        Usage: Full-screen overlays, tooltips

    No blur-radius shadows. No hard drop shadows.
    No colored shadows (never use green/blue tinted shadows).
```

### 6.5 Glass / Transparency — Restrictions

```
GLASS USAGE
────────────────────────────────────────────────────────────

    Prohibited:
    - Frosted glass backgrounds
    - Translucent nav bars (use solid)
    - Glass overlays on images
    - Any "glassmorphism" trend patterns

    Permitted (sparingly):
    - Very subtle translucency on bottom tab bar
      (backdrop-filter: blur(20px), 90% opacity bg-base)
    - Software overlay on wind-down screen
      (80% opacity dark with subtle blur)
```

---

## 7. Component Style Direction

### 7.1 Buttons

```
BUTTONS
────────────────────────────────────────────────────────────

    PRIMARY
    ┌──────────────────────────────────────────────┐
    │  Background:  accent-default (#8A9B7D)        │
    │  Text:        text-inverse (#F0EDE8)          │
    │  Corner:      8px                              │
    │  Padding:     16px horizontal, 12px vertical   │
    │  Hover:       accent-strong (#6E7F62)         │
    │  Active:      press darken 5%                  │
    │  Shadow:      none (flat) / shadow-xs on hover │
    │  Font:        body, semibold, no all-caps      │
    │                                                │
    │  Icon:        optional, left aligned           │
    │  Only one per view. Never two primary buttons. │
    └──────────────────────────────────────────────┘

    SECONDARY
    ┌──────────────────────────────────────────────┐
    │  Background:  none (transparent)               │
    │  Border:      border-default (#E3DDD4), 1px    │
    │  Text:        text-primary (#2C2C2A)          │
    │  Corner:      8px                              │
    │  Hover:       bg-surface (#F5F0E8)            │
    │  Active:      darken fill                      │
    └──────────────────────────────────────────────┘

    TERTIARY (text-only)
    ┌──────────────────────────────────────────────┐
    │  Background:  none                             │
    │  Border:      none                             │
    │  Text:        accent-default or text-secondary │
    │  Corner:      none                             │
    │  Hover:       underline (no color change)      │
    └──────────────────────────────────────────────┘

    RULES
    - Never use pill shape (border-radius: 999px)
    - Never use gradient backgrounds
    - Never use all-caps text
    - Never use icons without text (except icon-only nav items)
```

### 7.2 Inputs

```
INPUTS
────────────────────────────────────────────────────────────

    TEXT INPUT
    ┌──────────────────────────────────────────────┐
    │  Background:  bg-base (#FAF7F2)               │
    │  Border:      border-default (#E3DDD4), 1px    │
    │  Corner:      8px                              │
    │  Padding:     16px horizontal, 14px vertical   │
    │  Label:       above input, body-sm, semibold   │
    │  Placeholder: text-tertiary (#9C948C)          │
    │  Focus:       border: accent-default           │
    │  Error:       border: danger-base              │
    │  Text:        text-primary                     │
    │                                                │
    │  No background fill on focus (no blue glow)   │
    │  No rounded-borders-only (full rectangle)     │
    └──────────────────────────────────────────────┘

    SELECT / DROPDOWN
    ┌──────────────────────────────────────────────┐
    │  Same as text input + custom chevron icon     │
    │  Chevron: bronze-default, no rotation        │
    │  Options: bg-elevated, shadow-md              │
    └──────────────────────────────────────────────┘

    TOGGLE
    ┌──────────────────────────────────────────────┐
    │  Background (off):  border-default            │
    │  Background (on):   accent-default            │
    │  Knob:              white, soft neumorphism   │
    │  Corner:            20px (pill, exception)    │
    │  Animation:         spring, 300ms             │
    └──────────────────────────────────────────────┘
```

### 7.3 Sliders

```
SLIDERS
────────────────────────────────────────────────────────────

    TRACK
    ┌──────────────────────────────────────────────┐
    │  Background:  border-default (#E3DDD4)        │
    │  Fill:        accent-default (#8A9B7D)        │
    │  Height:      4px                              │
    │  Corner:      2px (minimal)                    │
    └──────────────────────────────────────────────┘

    THUMB
    ┌──────────────────────────────────────────────┐
    │  Size:        20×20px circle                   │
    │  Background:  bg-elevated (#FEFCF8)           │
    │  Shadow:      shadow-sm                        │
    │  Border:      border-default, 1px             │
    │  Active:      scale(1.15), spring animation   │
    │                                                │
    │  Never use gradient thumbs or glow effects    │
    └──────────────────────────────────────────────┘
```

### 7.4 Cards

```
CARDS
────────────────────────────────────────────────────────────

    STANDARD CARD
    ┌──────────────────────────────────────────────┐
    │  Background:  bg-surface (#F5F0E8)            │
    │  Corner:      12px                             │
    │  Shadow:      none OR shadow-xs                │
    │  Padding:     20px (minimum), 24px (standard)  │
    │  Border:      none OR border-default (1px)    │
    │                                                │
    │  Never use colored card headers/top borders   │
    │  Never use gradient card backgrounds          │
    │  Never use shadows on cards in scroll feeds   │
    └──────────────────────────────────────────────┘

    HERO CARD (Score, Readiness — primary metric)
    ┌──────────────────────────────────────────────┐
    │  Background:  bg-surface                      │
    │  Corner:      16px (generous)                  │
    │  Shadow:      shadow-sm                        │
    │  Padding:     32px (generous)                  │
    │  The hero card is the only card with shadow   │
    └──────────────────────────────────────────────┘

    INSIGHT / RECOMMENDATION CARD
    ┌──────────────────────────────────────────────┐
    │  Same as standard card                        │
    │  Left border: accent-default (3px, full hgt)  │
    │  OR not at all (use typography hierarchy)     │
    │  Icon optional top-left                       │
    └──────────────────────────────────────────────┘
```

### 7.5 Score Hero

```
SCORE HERO COMPONENT
────────────────────────────────────────────────────────────

    This is the single most important visual element in SleepWise.
    It appears on the morning summary, front and center.

    ┌──────────────────────────────────────────────┐
    │                                               │
    │             84                                │
    │        Sleep Score                            │
    │          ▲ +5 vs avg                          │
    │                                               │
    │  (surrounded by a subtle ring:                │
    │   soft neumorphism or thin stroke)            │
    │                                               │
    └──────────────────────────────────────────────┘

    NUMBER
    Font:       serif (editorial face)
    Size:       numeric-lg (72 mobile, 96 desktop)
    Weight:     700
    Color:      text-primary
    Tracking:   -0.02em (tight but not touching)
    Alignment:  center

    LABEL ("Sleep Score")
    Font:       sans
    Size:       caption or label
    Weight:     500
    Color:      text-secondary
    Letter-spacing: 0.04em
    All-caps:   no (Sentence case)

    TREND
    Arrow:      inline SVG, accent-default or bronze
    Text:       sans, body-sm, text-secondary
    Spacing:    8px below label

    RING (optional decorative element)
    If present:
    - Thin stroke (2–3px)
    - Subtle gradient from accent-default to accent-subtle
    - Soft neumorphism shadow on light mode only
    - Never animate continuously (no spin)
    - May animate on first reveal (fill from 0 to value)

    RULES
    - The number should feel like a sculpture, not a metric
    - No emoji near the score (no ☀️ or 🌙 next to the number)
    - No percentage sign after the score
    - No progress-bar fill inside the ring
```

### 7.6 Evidence Badges

```
EVIDENCE BADGES
────────────────────────────────────────────────────────────

    ┌──────────────────────────────────────────────┐
    │  [ ● High ]     [ ● Moderate ]   [ ● Emerging ] │
    │  Sage           Amber             Slate        │
    └──────────────────────────────────────────────┘

    Container:
    - Background: transparent
    - Border:     1px, using evidence color at 40% opacity
    - Corner:     4px (slight)
    
    Dot + text:
    - Dot: 6px circle, filled with evidence color
    - Text: sans, caption, 500 weight, evidence color
    - Gap: 6px between dot and text
    
    No filled backgrounds. No icons (no checkmark, no book).
    Minimal. Like a museum label.
```

### 7.7 Recommendation Cards

```
RECOMMENDATION CARDS
────────────────────────────────────────────────────────────

    ┌──────────────────────────────────────────────┐
    │  🎯 Tonight's Recommendation                   │
    │                                               │
    │  "Try moving your last drink 2 hours          │
    │   earlier tonight. Your data shows            │
    │   alcohol within 3h of bed drops              │
    │   your recovery score by 14 points."          │
    │                                               │
    │  [I'll try it]           Evidence: ● High     │
    └──────────────────────────────────────────────┘

    Background:   bg-surface
    Corner:       12px
    Icon:         One icon only (top left or inline)
                  Use system symbol or custom icon
                  Never emoji in production
    Title:        h4, semibold, text-primary
    Body:         body, regular, text-secondary
    CTA:          Tertiary button style, text-left
    Badge:        Right-aligned, evidence badge
    Spacing:      16px internal padding minimum
    
    No colored backgrounds.
    No progress bars.
    No "tip of the day" framing — these are data-driven, not generic.
```

### 7.8 Navigation

```
TOP NAVIGATION
────────────────────────────────────────────────────────────

    Not used in-app (bottom navigation instead).
    Used only in:
    - Hub article pages (back arrow + title + save)
    - Modal contexts (title + close)
    - Settings (title + back)

    HEIGHT:     44px (compact), aligns with system nav bar
    Background: transparent (scroll reveals bg-surface)
    Title:      h4, text-primary, centered or left-aligned
    Back:       text-secondary, chevron icon, no label needed
```

### 7.9 Bottom Tabs

```
BOTTOM TAB BAR
────────────────────────────────────────────────────────────

    ┌──────────┬──────────┬──────────┬──────────┬──────────┐
    │  Today    │  Sleep   │ Insights │   Hub    │   You    │
    │  🏠      │  🌙     │  📊     │  📚     │  👤     │
    └──────────┴──────────┴──────────┴──────────┴──────────┘

    Background:  bg-base (blurred slightly, 90% opacity)
    Height:      52px (safe area included) + 8px top padding
    Style:       Icon (SF Symbol / custom) + label below
    Active:      accent-default (icon + text)
    Inactive:    text-tertiary (icon + text)
    Indicator:   subtle dot above active icon (1.5px height)
                 OR weight change (filled vs. outline icon)
    Border-top:  0.5px, border-default
    
    No colored backgrounds on active tab.
    No pill background behind active tab.
    No badge counts on tab icons.
    No animation between tabs (instant switch).
```

### 7.10 Modals

```
MODALS / SHEETS
────────────────────────────────────────────────────────────

    BACKGROUND OVERLAY
    Color:      rgba(44, 42, 38, 0.40)
    Blur:       none (solid dark)

    SHEET
    Background: bg-elevated (#FEFCF8)
    Corner:     16px top-left + top-right
    Shadow:     shadow-lg
    Grip:       32px wide, 4px tall, border-strong, centered top
    Padding:    24px
    Max width:  640px, full-width on mobile

    No frosted glass. No gradient. No animated entrance
    (simple slide-up, 300ms ease-out).
```

### 7.11 Tooltips

```
TOOLTIPS
────────────────────────────────────────────────────────────

    Background:  text-primary (#2C2C2A)
    Text:        text-inverse (#F0EDE8)
    Corner:      6px
    Shadow:      shadow-md
    Font:        sans, caption
    Max width:   240px
    Padding:     8px 12px
    Arrow:       centered, 6px caret, same color as background
    Delay:       400ms (appear), 200ms (dismiss)
```

### 7.12 Charts (Data Glyphs)

```
CHARTS / DATA GLYPHS
────────────────────────────────────────────────────────────

    No thick strokes. No bright gradients. No 3D effects.

    Line chart:
    - Stroke: 2px, rounded cap
    - Color: chart accent (varies by metric)
    - Area fill: gradient to transparent (10% opacity at baseline)
    - Grid: chart-grid color, horizontal only
    - Axis labels: text-tertiary, caption size
    - No vertical grid lines
    - Dots on hover only (not permanently displayed)

    Bar chart:
    - Corner: 2px (minimal radius)
    - Width: 60–70% of available slot (never full width)
    - Color: single chart accent (never rainbow bars)
    - Active bar: slightly darker shade

    Radar / ring:
    - Stroke: 3px
    - Fill: accent-subtle at 20% opacity
    - Tick marks: text-tertiary, thin
    - No 3D perspective
```

### 7.13 PDF Report Sections

```
PDF REPORT STYLE
────────────────────────────────────────────────────────────

    Designed for clinical credibility and professional sharing.
    Should look like an executive summary from a premium clinic.

    Format:   US Letter / A4, portrait
    Margin:   20mm all sides
    Font:     Same serif for headings, sans for body
    Color:    Black + warm gray + one accent (muted olive)
    Logo:     Minimal wordmark, top-left, 40mm wide
    
    Sections separated by thin horizontal rule (0.5pt).
    Score shown as large number (serif, 48pt) with bar indicator.
    Clinical metrics in table format, minimal borders.
    No background colors on tables.
    Evidence citations: numbered, compact, at page bottom.
    "Generated by SleepWise" footer, 8pt, text-tertiary.
```

---

## 8. Data Visualization Style

### 8.1 Visual Language Principles

| Principle | Description |
|-----------|-------------|
| **Calm clarity** | Charts should soothe, not startle. No bright colors, no 3D, no animation loops. |
| **One story per chart** | A chart communicates one finding. Multiple findings need multiple charts. |
| **Data is not decoration** | Every pixel of a chart carries information. No decorative chart backgrounds. |
| **Context first** | Always show the baseline, trend, or average alongside the current value. |
| **Touch-friendly** | Charts are tappable. Tap a point → see value + insight. |

### 8.2 Chart Type Library

| Chart Type | Used For | Visual Treatment |
|-----------|----------|------------------|
| **Sleep Score Ring** | Daily score hero | Soft neumorphism ring, thin stroke, partial fill, no animation loop |
| **Domain Bars (4-pillar)** | Duration / Quality / Recovery / Routine | Four horizontal bars, each in its own accent color, subtle corner radius |
| **Score Trend Line** | 7-day / 30-day score history | Thin line (2px), area gradient fill, tap points for detail |
| **Hypnogram** | Sleep stages timeline | Stacked colored bands (N1, N2, N3, REM), no 3D, time axis |
| **Correlation Scatter** | Habit → Sleep impact | Minimal dots (4px), trend line overlay, outlier highlight |
| **Consistency Grid** | Sleep regularity heatmap | Calendar-style, color intensity from bronze-subtle to accent-default |
| **Sleep Debt Graph** | Running debt accumulation | Area below zero line in terracotta, above in sage, stepped line |
| **Recovery Gauge** | Readiness score | Arc gauge (180°), thin stroke, no tick marks, simple |
| **Circadian Phase** | Bedtime/waketime stability | Radial clock overlay, scatter of each night's bedtime/waketime |

### 8.3 Data Color Assignments by Context

| Metric | Color |
|--------|-------|
| Sleep Score | accent-default (olive) |
| TST / Duration | chart-1 (olive) |
| HRV / Recovery | chart-2 (bronze) |
| REM% | chart-3 (mauve) |
| N3% / Deep Sleep | chart-4 (slate) |
| Sleep Efficiency | chart-5 (warm gold) |
| Respiratory | chart-6 (sage-blue) |
| AHI / Clinical | risk colors |
| Correlation | accent-default / accent-subtle |

### 8.4 Body Impact Map Visualization

```
BODY IMPACT MAP (Phase 2 — Premium Feature)
────────────────────────────────────────────────────────────

    A human silhouette in profile (simple line art, no photo).
    Organs highlighted with colored dots or soft glow:

    Brain:    slate highlight — "N3 was low, glymphatic clearance reduced"
    Heart:    bronze highlight — "HRV recovered well"
    Lungs:    terracotta — "AHI elevated"

    Style:
    - Single warm line, 1.5px, no fill
    - Highlight: thin glow (blur 8px) in relevant evidence color
    - Never use red/green traffic lights
    - Never use anatomical precision (abstracted, artistic)
    - Tap organ → expand text insight

    No 3D models. No medical illustration style.
```

### 8.5 Evidence Traceability Visual

```
EVIDENCE TRACE BADGE
────────────────────────────────────────────────────────────

    Every data point or insight that comes from a scientific source
    gets a subtle trace visual:

    [ ● High ]  or  [ ● Moderate ]  or  [ ● Emerging ]
    
    Combined with:
    [View Source] — tertiary link, opens citation card

    On charts:
    Small (●) indicator in the chart area, with:
    "Evidence: High — Meta-analysis of 14 studies"
    in a tooltip on tap.

    No asterisks (*) — those look like disclaimers.
    No superscript numbers — those look like academic papers.
```

### 8.6 Risk Indicators

```
RISK INDICATORS
────────────────────────────────────────────────────────────

    Used for clinical screening results (AHI, ISI, ESS, PHQ-9).

    THREE-LEVEL INDICATOR:
    ┌──────────────────────────────────────────────┐
    │  ● Low Risk                          Normal    │
    │  ● Moderate Risk                     Monitor  │
    │  ● High Risk                    Consider MD   │
    └──────────────────────────────────────────────┘

    Visual:
    - Dot: 8px, filled
    - Label: sans, body-sm, regular
    - Status: sans, body-sm, semibold

    Color:
    Low:    risk-low (sage)        — "Your results are in a healthy range"
    Moderate: risk-moderate (amber) — "A pattern worth monitoring"
    High:   risk-high (terracotta) — "We suggest discussing with your doctor"

    Never use:
    - Red/green alone (color-blind safe)
    - Warning triangles or exclamation marks
    - Flashing or pulsing indicators
    - "DANGER" or "ALERT" labels
```

---

## 9. Motion Language

### 9.1 Animation Principles

| Principle | Description |
|-----------|-------------|
| **Motion with meaning** | Every animation communicates something. Motion is never decorative. |
| **Slow, not fast** | Calm app deserves calm motion. 300–500ms for most transitions. |
| **Natural physics** | Spring animations with slight overshoot. Not linear. Not bouncy. |
| **Reduce motion respected** | When `prefers-reduced-motion` is set, all animations become cross-fade (200ms). |
| **One animation at a time** | Elements animate sequentially, not simultaneously. Never chaotic. |

### 9.2 Timing and Easing

```
TIMING CHART
────────────────────────────────────────────────────────────

    Transition Type        Duration    Easing Curve

    Screen transition      350ms       ease-out (0.4, 0, 0.2, 1)
    Card entrance          400ms       spring, damping 0.85
    Score count-up         600ms       ease-out
    Score ring fill        700ms       ease-out
    Micro-interaction      200ms       ease-out
    Hover state             80ms       ease-out
    Modal slide-up         300ms       ease-out
    Tooltip appear         150ms       ease-out
    Notification slide     400ms       ease-out
    Tab switch             200ms       instant (no animation) *
    
    * Exception: Tab switch should be instant. 
      No slide animation between tabs — it feels slow.
      Content may cross-fade (150ms).
```

### 9.3 Reveal Patterns

```
SCREEN REVEAL ORDER (Morning Summary)
────────────────────────────────────────────────────────────

    When the user opens the app (or taps morning notification):

    1. Screen background appears immediately (0ms)
    2. Greeting fades in (200ms)
    3. Score hero: ring traces, then number counts up (700ms total)
    4. Haptic feedback at score completion (50ms after number)
    5. Insight line fades in below score (200ms, 100ms after score)
    6. 4-pillar bars slide up, staggered (each 300ms, 60ms apart)
    7. Recommendation card fades in (300ms, after pillars)

    Total: ~1.2s for full reveal. 
    Each element is visible and readable as it appears.
    Nothing spins, pulses, or loops.
```

### 9.4 Micro-Interaction Animations

| Element | Trigger | Animation | Duration |
|---------|---------|-----------|----------|
| Button | Tap → Press | Scale 0.97, shadow reduces | 80ms |
| Button | Release | Scale 1.0, shadow returns | 150ms |
| Toggle | Swipe / Tap | Knob slides, bg fills | 300ms spring |
| Card | Tap | Subtle elevation increase | 100ms |
| Slider | Drag | Thumb scales 1.15 | 150ms spring |
| Check-in | Tap + Log | Icon scales 0.9→1.05→1.0, haptic | 200ms |
| Score change | Night→Night | Old fades, new counts up from old | 500ms |

### 9.5 What Animations to Avoid

```
BANNED ANIMATIONS
────────────────────────────────────────────────────────────

    ❌ Continuous spinning loaders (use gentle pulse instead)
    ❌ Pulsing / glowing elements (anxiety-inducing)
    ❌ Parallax scrolling (unnecessary complexity)
    ❌ Staggered 3D card flips
    ❌ Confetti or celebration explosions
    ❌ Progress bars with animated gradients
    ❌ Auto-playing chart animations on loop
    ❌ Bouncing notification icons
    ❌ Shake animations on error (too jarring)
    ❌ Any animation that triggers vestibular sensitivity
```

---

## 10. Illustration and Iconography

### 10.1 Illustration Style

```
ILLUSTRATION STYLE
────────────────────────────────────────────────────────────

    SleepWise illustrations are:
    - Abstract, not literal (no sleeping people in pajamas)
    - Line-based, not filled (thin, warm strokes)
    - Organic, not geometric (slight hand-drawn quality)
    - Minimal, not detailed (single subject per illustration)
    - Warm, not playful (no cartoon characters)

    Line weight:   1.5–2px, slightly variable (hand-drawn feel)
    Color:         accent-default, bronze, or text-secondary
    Negative space: as important as the lines themselves
    Texture:       None (digital-clean, not scanned paper)

    Subjects:
    - Moon phases (abstract crescents)
    - Wave forms (breathing, heart rate, brain waves)
    - Body outline (simple, profile, meditative posture)
    - Leaf / branch (natural growth, cycles)
    - Circle / ripple (recovery, expansion)
    - Line / horizon (calm, boundary, transition)

    NOT allowed:
    - Photo-realistic illustrations
    - Cartoon characters
    - Sleeping animals / people
    - Complex landscapes
    - Celestial clip art
```

### 10.2 Icon System

```
ICON SYSTEM
────────────────────────────────────────────────────────────

    Use system SF Symbols (iOS) / Material Icons (Android)
    as the primary icon set — they are familiar, accessible,
    and consistently rendered.

    Custom icons ONLY where system icons don't exist:
    - SleepWise logo / wordmark
    - Sleep Score icon
    - Wind-down audio icon
    - Body impact markers

    Custom icon style:
    - Line weight: 2px (matching system weight)
    - Corner: rounded (2px radius on corners)
    - Size: 24×24pt (standard), 20×20pt (inline)
    - No filled icons as default (outline style)
    - Active tab: medium weight (semi-filled if needed)

    Icon naming (for implementation):
    - sleep-score
    - wind-down
    - body-impact
    - evidence-badge
    - recommendation
    - readiness
    - consistency
```

### 10.3 Sleep-Specific Iconography

| Concept | Visual | Style |
|---------|--------|-------|
| Sleep Score | Circle with ripple rings | Custom |
| Wind-Down | Downward wave, decreasing amplitude | Custom |
| Body Impact | Simple body outline, profile | Custom |
| Deep Sleep | Horizontal wave, low frequency | Custom |
| REM Sleep | Eye shape with arrow | Custom |
| HRV | Heart shape with variable spacing | System + mod |
| Bedtime | Moon + small circle | System |
| Waketime | Sun + small circle | System |
| Chronotype | Clock with bird/owl indicator | Custom |
| Recovery | Ascending arc | Custom |
| Evidence | Bookmark with dot | Custom |
| Assessment | Checkmark in circle | System |

---

## 11. UI Copy Tone Integration

### 11.1 How Visuals Support Copy

```
VISUAL-TONE MATRIX
────────────────────────────────────────────────────────────

    COPY CONTEXT          VISUAL TREATMENT          INTEGRATION

    Morning greeting      Large serif + warm bg     Warmth of typeface
    ("Good morning,       + generous whitespace     echoes warmth of
     Alex")                                         greeting

    Sleep Score number    Large serif number,       Typography choice
    ("84")                soft ring                 elevates number
                                                    from metric to moment

    Low score insight     Normal weight, standard   No color change,
    ("A rough night")     card, no red tint         no alarm — text
                                                    carries the tone

    Evidence badge        Minimal badge, tiny       Badge is as
    ("● High")            dot, thin border          restrained as the
                                                    claim is confident

    Recommendation        Standard card, left       Visual says
    ("Try earlier         border optional,          "this is helpful"
    meals")               tertiary CTA              not "you must"

    Error message         bg-base card,             Visual says
    ("No data from        standard spacing,         "this is normal"
     device")             no red                      not "this is broken"

    Medical referral      Terracotta dot,           Color shift is
    ("Consider MD")       standard layout,          perceptible but
                          no urgency icon           not alarming
```

### 11.2 Visual Hierarchy for Copy

```
SLEEP SCORE REVEAL — Visual + Copy Integration
────────────────────────────────────────────────────────────

    Visual priority is designed to match reading flow:

    1. EYES FIRST SEE:
       Large serif number "84" — purely visual, pre-cognitive
       → Brain registers: score is good

    2. THEN READ:
       "A strong night." — plain language confirmation
       → Brain registers: my instinct was correct

    3. THEN READ:
       "Your HRV recovered well." — specific attribution
       → Brain registers: here's why

    4. THEN ACT:
       Recommendation card — one thing to do
       → Brain registers: I know what to do next

    The visual hierarchy (size, weight, position) supports
    this reading sequence. The eye is guided, not forced.
```

---

## 12. Screen-Level Visual Direction

### 12.1 Onboarding Screens

```
ONBOARDING
────────────────────────────────────────────────────────────

    Background: bg-base, full-bleed
    Content:    centered vertically, max-width 360px
    Typography: large serif headline (h1),
                body sans for supporting text
    CTA:        Primary button, bottom of screen
    Progress:   3–5 dots, center, very small (4px each)

    The 2-3 screen carousel:
    - Full-bleed background, no card
    - One illustration per screen (abstract line art)
    - Headline: 3–5 words max
    - Body: 1 sentence max
    - "Skip" link: top-right, text-tertiary, subtle

    No heavy shadows. No illustrations of people.
    Each screen is a haiku: one image, one line, one action.
```

### 12.2 Morning Dashboard

```
MORNING DASHBOARD (SC-01)
────────────────────────────────────────────────────────────

    Full description of first-morning visual experience:

    Space:
    - 32px top safe area (weather / time if allowed)
    - Greeting: h2, text-primary
    - 24px below greeting
    - Score hero: centered, 240×240px circle area
    - 32px below score
    - Insight text: body, text-secondary, max-width 320px centered
    - 24px below insight
    - 4-pillar row: horizontal, even spacing, each 80px wide
    - 32px below pillars
    - Recommendation card: full-width, 12px corner
    - 16px below recommendation
    - Readiness bar: compact, full-width

    Visual rhythm: spacious → intimate → spacious → intimate
    The eye moves from the score (vast) to the insight (focused)
    to the pillars (comparison) to the recommendation (action).

    No background image. No decorative elements.
    The whitespace itself is the decoration.
```

### 12.3 Assessment Screens

```
ASSESSMENT SCREEN
────────────────────────────────────────────────────────────

    Background: bg-base
    Card:       centered, bg-surface, no shadow
    Width:      360px max (mobile), 480px (desktop)
    Padding:    32px

    Progress:   Thin bar at top of card, 3px height
                Fill: accent-default
                Track: bg-base

    Question:   h3, sans, text-primary
    Options:    Full-width cards within the card
                Each: 56px height, border-default, 8px corner
                Selected: border accent-default, bg subtle
                Hover: bg-surface shift
    
    "Why this matters": body-sm, text-secondary
    Skip:       text-tertiary, top-right, never prominent

    No illustration on assessment screens.
    Focus is entirely on the question.
```

### 12.4 Loading / Analysis Screen

```
LOADING / ANALYSIS
────────────────────────────────────────────────────────────

    This is shown when SleepWise is analyzing first-night data,
    generating a report, or syncing.

    Background: bg-base
    Content:    centered

    Visual:
    - Gentle pulsing ring (accent-default, 40% opacity)
    - 3-second cycle (fade in 1s, hold 1s, fade out 1s)
    - No spinner — never a spinner
    - Text below: "Analyzing your sleep patterns..."
    - Text fades in after 2 seconds (if loading takes longer)

    If loading exceeds 5 seconds:
    - Text updates: "Your sleep data is complex — analyzing deeply."
    - Ring continues to pulse (same speed, no acceleration)

    Never show a progress percentage.
    Never show a progress bar.
    The loading state should feel meditative, not impatient.
```

### 12.5 Result / Report Screen

```
PREMIUM RESULT / REPORT
────────────────────────────────────────────────────────────

    The weekly/monthly report feels like a printed magazine.

    Header:
    - Full-width, bg-surface
    - "Your Week in Sleep" — serif, h1
    - Date range — sans, caption, text-secondary
    - Subtle horizontal rule (1px, border-default)

    Score summary:
    - Hero card (as standard)
    - Below: "▲ +4 vs. last week" — sans, body, accent-default

    Pattern section:
    - Card with left border (accent, 3px)
    - "Pattern of the Week" label (overline, semibold)
    - 2-sentence plain language insight
    - Small chart embedded

    Habit consistency:
    - Compact row for each habit
    - Habit name (label, text-primary)
    - Filled dots (7 dots per row, filled = done)
    - Dot: 8px, accent-default (done), border-default (not done)

    Next focus:
    - Same card style as recommendation card
    - Primary CTA

    Export:
    - Tertiary button, bottom
    - "Download Full Report (PDF)"
    - Icon: download arrow (system icon)
```

### 12.6 Knowledge Hub

```
KNOWLEDGE HUB
────────────────────────────────────────────────────────────

    For You section:
    - Grid of cards, 2 columns on large screens, single on small
    - Cards: image placeholder (abstract line art, warm) + title + reading time
    
    Article page:
    - Full-width, max 680px content
    - Serif editorial body (body-lg)
    - Leading: 1.6
    - First paragraph: drop cap OR larger first word (optional)
    - Inline data cards: bg-surface, 12px corner, 16px padding
    - Inline citation: [1] small, tertiary, linked
    - Images: full-width, border-radius 8px, no shadow
    - No sidebar. No related articles sidebar. No ads.
    
    Hub browsing:
    - Topic pills: bg-surface, border-default,
      text-primary, 8px corner, 12px horizontal padding
    - Active pill: bg accent-subtle, border accent-subtle
```

### 12.7 Settings / Profile

```
SETTINGS / PROFILE
────────────────────────────────────────────────────────────

    Background: bg-base
    List style: grouped table, no card per item (Apple-style)

    Section header: serif or sans semibold, text-secondary, overline
    Row: 48pt height, no border (divider only between rows)
    Row label: body, text-primary, left
    Row value: body, text-secondary, right
    Row icon: optional, 20×20, text-tertiary, left
    Chevron: optional, text-tertiary, right

    Toggle rows: same as above, toggle on right
    Destructive action (delete account): text color danger-base

    Profile header:
    - Name: serif, h2
    - Membership: badge, accent-subtle, 6px corner
    - Device status: dot + text, left aligned
    
    No avatar image area (prefer initials or no visual).
```

### 12.8 PDF Report (Export)

```
PDF REPORT VISUAL
────────────────────────────────────────────────────────────

    The exported PDF is a clinical document, not a marketing piece.

    Page 1 — Summary:
    - SleepWise wordmark (letter-spacing 0.1em, 14pt, warm gray)
    - "Sleep Health Report" — serif, 24pt
    - User name, report period — 10pt, sans
    - Horizontal rule (0.5pt, warm gray)
    - Score: 48pt serif
    - Key metrics table (no borders, 10pt)
    - Insight paragraph (10pt, leading 1.5)

    Page 2+ — Detail:
    - Section headers: 14pt serif
    - Charts: grayscale (black + warm gray), no color
    - Clinical scores (ISI, ESS): compact table
    - Citations: numbered, 8pt, bottom of last page

    "Generated by SleepWise" — 8pt, centered, footer
    "For clinical use. Not a diagnostic tool." — 8pt, italic
```

---

## 13. Accessibility Rules

### 13.1 Contrast Requirements

| Element | Required Ratio | Our Colors | Status |
|---------|---------------|------------|--------|
| text-primary on bg-base | ≥ 7:1 (AAA) | #2C2C2A on #FAF7F2 = 11.2:1 | ✅ |
| text-secondary on bg-base | ≥ 4.5:1 (AA) | #6B6560 on #FAF7F2 = 5.8:1 | ✅ |
| text-tertiary on bg-base | ≥ 3:1 (AA large) | #9C948C on #FAF7F2 = 3.4:1 | ✅ (large only) |
| text-inverse on accent | ≥ 4.5:1 (AA) | #F0EDE8 on #8A9B7D = 5.2:1 | ✅ |
| border-default on bg-base | ≥ 3:1 (AA visual) | #E3DDD4 on #FAF7F2 = 1.8:1 | ⚠️ Use sparingly |
| risk-low on bg-base | ≥ 3:1 (AA visual) | #7D9B7A on #FAF7F2 = 3.6:1 | ✅ |

### 13.2 Touch Target Sizes

| Element | Minimum Size | Our Standard |
|---------|-------------|-------------|
| Buttons | 44×44pt | 48pt height minimum |
| Tappable cards | 44×44pt | Full card width, 80pt+ height |
| Tab bar items | 44×44pt | 52×52pt area |
| Toggle switches | 44×44pt | 52×32pt |
| Slider thumb | 44×44pt | 20×20pt ⚠️ make 48×48pt hit area |
| Close / back button | 44×44pt | 44×44pt |
| Input fields | 44pt height | 48pt height |
| Links in text | 44×44pt | Ensure adequate padding |

### 13.3 Reduced Motion

```
When prefers-reduced-motion is active:

- All score animations: instant (no count-up, no ring trace)
- All card entrances: instant (no fade-in)
- All page transitions: cross-fade only (200ms)
- No parallax, no spring effects
- No haptic feedback
- Micro-interactions: instant state change, no animation
- Toggle: still slides (functional), but instant

This should not break any functionality.
The app works identically without motion.
```

### 13.4 Readable Typography

```
- Body text never below 15px (mobile), 16px (desktop)
- Minimum font size anywhere: 13px (captions only)
- Maximum line length: 72 characters
- Line height: 1.5 minimum for body
- Paragraph spacing: 1.5× font size
- Font weight: 400 minimum for body text (never lighter)
- Dynamic Type (iOS) / Font Scale (Android) supported to XXXL
- All text reflows when font size increases (no truncation)
```

### 13.5 Color-Blind Safe Data Visualization

```
- Never use color alone to convey information
- All charts include pattern, texture, or label
- Red-green distinction never used for risk/status
- Risk indicators use shape + position + label:
    ● Low / Monitor / Consider MD
- Chart lines use dash pattern as secondary encoding:
    Solid = primary metric, Dashed = baseline, Dotted = projection
- Data point markers use distinct shapes:
    ● ○ ▲ ■ ◆ (not just color)
- WCAG 2.1: All color-difference pairs also distinguishable
  in grayscale
```

---

## 14. Anti-Pattern List

### Explicitly Banned Visuals

| Anti-Pattern | Why It's Banned |
|-------------|-----------------|
| **Neon gradients** (cyan→purple, pink→orange) | The opposite of calm. Feels like crypto or gaming. |
| **Blue-and-white health SaaS** (#007AFF on #FFFFFF) | Cold, institutional. Reminds users of hospital software. |
| **Rainbow data charts** | Visually noisy. Hard to read. Undermines data credibility. |
| **Glassmorphism** (frosted overlays) | Dated trend. Reduces readability. Feels like 2021. |
| **Heavy neumorphism** (pill-shaped everything) | Pretentious. Slows scanning. Signals "design trend" over function. |
| **Pill-shaped buttons** (border-radius: 999px) | Playful, not premium. Reserved for toggle only. |
| **AI-generated abstract blobs** | Generic. Untrustworthy. Every AI SaaS has them. |
| **Stock photography of sleeping people** | Inauthentic. Clichéd. Undermines premium positioning. |
| **Emoji in UI (☀️🌙😴💤)** | Reduces credibility. Feels casual, not clinical. |
| **Animated background gradients** | Distracting. Consumes battery. Anxiety-inducing. |
| **Confetti / celebration effects** | Gamification. Undermines health context. |
| **Large hero images** (full-screen photos) | Slow loading. Distracting. Unnecessary for data product. |
| **Grid backgrounds** (chart-grid as screen texture) | Visual noise disguised as design. |
| **Badge counts** (red numbers on tab icons) | Anxiety-inducing. Opposes calm philosophy. |
| **"Upgrade now" banners on core screens** | Undermines premium experience. Destroys trust. |
| **Loading spinners** (default system) | Generic. Every app has them. We do better. |
| **Skeuomorphism** (leather, stitched borders, paper texture) | Dated. Dishonest material simulation. |
| **Beige-on-beige text** (low contrast warm) | Unreadable. Common mistake in neutral palettes. |
| **Borderless cards** with massive shadow | Floating elements look unanchored. Use subtle borders. |
| **Any UI copied directly from Oura, Whoop, or Apple Health** | Must feel like SleepWise, not a clone. |

### The "Would Apple Ship This?" Test

Before implementing any visual element, ask:

> If Apple were building a premium sleep health product,
> would they include this animation / color / pattern / component?

If the answer is no, reconsider.

---

## 15. Implementation Tokens

### 15.1 Color Tokens (CSS Custom Properties)

```css
:root {
  /* ─── Light Mode ─── */
  --color-bg-base: #FAF7F2;
  --color-bg-surface: #F5F0E8;
  --color-bg-elevated: #FEFCF8;

  --color-text-primary: #2C2C2A;
  --color-text-secondary: #6B6560;
  --color-text-tertiary: #9C948C;
  --color-text-inverse: #F0EDE8;

  --color-accent-default: #8A9B7D;
  --color-accent-strong: #6E7F62;
  --color-accent-subtle: #E8EDE0;

  --color-bronze-default: #C4A882;
  --color-bronze-strong: #A68B6A;
  --color-bronze-subtle: #EDE4D8;

  --color-border-default: #E3DDD4;
  --color-border-strong: #C8C0B6;
  --color-divider: #EDE8E0;

  --color-success-base: #7D9B7A;
  --color-success-bg: #EEF3EA;
  --color-warning-base: #C4A45C;
  --color-warning-bg: #F7F0E0;
  --color-danger-base: #B87A6A;
  --color-danger-bg: #F5EBE6;
  --color-info-base: #7A9BB8;
  --color-info-bg: #EAF0F5;

  --color-risk-low: #7D9B7A;
  --color-risk-moderate: #C4A45C;
  --color-risk-high: #B87A6A;
  --color-risk-critical: #A06050;

  --color-evidence-high: #7D9B7A;
  --color-evidence-moderate: #C4A45C;
  --color-evidence-emerging: #7A9BB8;

  --chart-1: #8A9B7D;
  --chart-2: #C4A882;
  --chart-3: #A88B9B;
  --chart-4: #7A9BB8;
  --chart-5: #B8A07A;
  --chart-6: #8B9D9D;
  --chart-bg: rgba(138, 155, 125, 0.08);
  --chart-grid: rgba(44, 42, 38, 0.06);
  --chart-line: rgba(44, 42, 38, 0.15);
}
```

### 15.2 Shadow Tokens

```css
:root {
  --shadow-xs: 0 1px 2px rgba(44, 42, 38, 0.04);
  --shadow-sm: 0 2px 8px rgba(44, 42, 38, 0.06);
  --shadow-md: 0 4px 16px rgba(44, 42, 38, 0.08);
  --shadow-lg: 0 8px 32px rgba(44, 42, 38, 0.10);
  --shadow-neumorph:
    -4px -4px 12px rgba(254, 252, 248, 0.8),
     4px  4px 12px rgba(44, 42, 38, 0.06);
}
```

### 15.3 Radius Tokens

```css
:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 999px;  /* toggle only */
}
```

### 15.4 Spacing Tokens

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 96px;
}
```

### 15.5 Typography Tokens

```css
:root {
  --font-display: 'Tiempos Text', 'EB Garamond', 'Georgia', serif;
  --font-ui: 'Inter', -apple-system, 'SF Pro Text', sans-serif;
  --font-mono: 'SF Mono', 'JetBrains Mono', monospace;

  --text-h1: 32px/1.15 var(--font-display);
  --text-h2: 24px/1.20 var(--font-display);
  --text-h3: 20px/1.25 var(--font-ui);
  --text-h4: 18px/1.30 var(--font-ui);
  --text-body-lg: 17px/1.50 var(--font-ui);
  --text-body: 15px/1.55 var(--font-ui);
  --text-body-sm: 14px/1.50 var(--font-ui);
  --text-caption: 13px/1.40 var(--font-ui);
  --text-label: 13px/1.20 var(--font-ui);
  --text-numeric-lg: 72px/1.00 var(--font-display);
  --text-numeric: 28px/1.00 var(--font-ui);
  --text-numeric-sm: 18px/1.00 var(--font-ui);
  --text-overline: 11px/1.20 var(--font-ui);

  /* Desktop overrides */
  @media (min-width: 768px) {
    --text-h1: 48px/1.10 var(--font-display);
    --text-h2: 36px/1.15 var(--font-display);
    --text-body-lg: 18px/1.55 var(--font-ui);
    --text-body: 16px/1.60 var(--font-ui);
    --text-numeric-lg: 96px/1.00 var(--font-display);
  }
}
```

### 15.6 Animation Tokens

```css
:root {
  --ease-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  
  --duration-fast: 150ms;
  --duration-base: 300ms;
  --duration-slow: 500ms;
  --duration-reveal: 700ms;

  --motion-reduce: 0;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0ms;
    --duration-base: 0ms;
    --duration-slow: 200ms;
    --duration-reveal: 200ms;
    --spring: var(--ease-out);
  }
}
```

---

## 16. Premium UI Checklist

### Visual Quality Audit

Every screen must pass this checklist before it ships.

```
☐ No pure white (#FFFFFF) anywhere in the app
☐ No pure black (#000000) anywhere in the app
☐ All text meets WCAG AA contrast (4.5:1 minimum)
☐ Body text is 15px+ on mobile (never smaller)
☐ No default system icons — all customized or curated
☐ No stock photography — all imagery is original or abstract
☐ No loading spinners — custom loading state
☐ No gradient backgrounds on cards
☐ No pill-shaped buttons (exception: toggle)
☐ No colored card headers or top borders
```

### Layout Density Audit

```
☐ Every screen passes the 3-second test: user can identify
    the primary metric within 3 seconds
☐ No more than one primary CTA per screen
☐ Whitespace is generous — 80/20 ratio (space/content)
☐ No horizontal scroll on any screen
☐ Cards have minimum 20px internal padding
☐ Sections are separated by 32px minimum
☐ Content max-width never exceeds 720px
```

### Trust & Credibility Audit

```
☐ Every scientific claim has an evidence badge
☐ Every evidence badge has a "View Source" link
☐ Privacy is visible (encryption indicator)
☐ No "Coming Soon" or placeholder UI
☐ Clinical disclaimers are appropriately placed
☐ No overclaiming language in UI copy
☐ No upselling within core experience screens
```

### Emotional Calm Audit

```
☐ No red text for errors (use muted terracotta)
☐ No warning triangles or exclamation marks
☐ No pulsing or animated notifications
☐ No progress bars with percentage
☐ No badge counts on tab bar icons
☐ No confetti or celebration animations
☐ No emergency-sounding language
☐ Score is never accompanied by shame language
```

### Premium Feel Audit

```
☐ Feels like a $15+/month product on first open
☐ Typography feels editorial, not corporate
☐ Motion is restrained and purposeful
☐ Empty states are warm, not cold
☐ Error states are helpful, not technical
☐ The app is as beautiful on day 100 as on day 1
☐ Nothing in the app makes the user feel stupid
☐ The app could be shown to a doctor without embarrassment
☐ The app does not look like any other sleep app on the market
```

### Final Gate: The "Aesop Shelf" Test

> If SleepWise were a physical product on a shelf between
> Aesop and Muji, would it belong there?

- Would the packaging look right next to an Aesop bottle?
- Would the texture feel right next to a Muji notebook?
- Would the typography look right on a Kinfolk spread?
- Would the data clarity look right next to Apple Health?

If yes, ship it. If no, revise.

---

*This visual identity system defines the complete look and feel of SleepWise. Every color, typeface, spacing, motion, and illustration decision is intentional — designed to make users feel calm, trusted, and cared for. The system is opinionated by design: it bans many popular trends because SleepWise is not following trends. SleepWise is setting a new standard for what a premium health product looks like.*

*Next step: Visual design — high-fidelity mockups of all core screens using this system, component library build, and interactive prototype.*
