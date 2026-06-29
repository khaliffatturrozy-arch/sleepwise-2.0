# SLEEPWISE — AI Design Context

**Purpose:** Single source of truth for UI generation. Every sentence directly influences implementation.

---

## BRAND PERSONALITY

SleepWise is a premium evidence-based sleep intelligence platform. Brand quadrant: warm + authoritative. Archetype: Sage + Caregiver. Personality: knowledgeable never condescending, calm never boring, direct never harsh, scientific never cold, aspirational never exclusionary. Visual kinship: Aesop simplicity, Muji restraint, Kinfolk editorial warmth, Apple Health data clarity, Oura wellness intelligence, Headspace emotional safety, Scandinavian interior light, Japanese wabi-sabi imperfection. The product is a ritual object, not a dashboard. The relationship is between the user and their sleep — the interface is a mediator.

---

## EMOTIONAL GOALS

| Screen | User Enters Feeling | User Leaves Feeling |
|--------|-------------------|-------------------|
| Landing | Skeptical, comparing | Intrigued, welcomed |
| Authentication | Guarded, impatient | Trusting, valued |
| Onboarding | Uncertain, curious | Prepared, accompanied |
| Loading Analysis | Impatient, restless | Patient, calm |
| Morning Brief | Disoriented, not fully awake | Grounded, oriented |
| Sleep Story | Curious about the night | Fascinated, informed |
| Assessment | Vulnerable, reflective | Understood, proactive |
| Evidence | Skeptical of claim | Trusting, informed |
| Knowledge Hub | Curious to learn | Informed, empowered |
| History | Reflective about patterns | Pattern-aware, insightful |
| Reports | Wondering about progress | Accomplished, clear |
| Settings | Wanting control | In control |
| Error / Offline | Anxious about interruption | Reassured, patient |

---

## DESIGN DNA SUMMARY

15 immutable principles. Every design decision traces to one of these.

1. **Calm before information** — The first thing a user feels must be calm. Information arrives only after the user is settled.
2. **Evidence before opinion** — Every claim traceable to a source. Evidence badge is native, not a footnote.
3. **Whitespace is communication** — Empty space signals importance. A cluttered interface signals everything is equally unimportant.
4. **Motion should guide, never entertain** — Every animation serves comprehension. Decorative motion is noise.
5. **Trust over decoration** — Predictable behavior, transparent data, consistent language, restraint. When in doubt, remove.
6. **Editorial over dashboard** — Every screen is a page in a publication. Narrative arc. Hierarchy chosen by a human.
7. **Human over AI** — Imperfect asymmetry, intentional typography, copy with personality. Nothing should feel generated.
8. **Silence over noise** — Every element must justify its existence. If it does not help understanding, trust, or action, remove it.
9. **One thing at a time** — One primary visual anchor per screen. Depth is revealed progressively.
10. **Fewer is not enough. Only enough is enough.** — The goal is not minimalism. The goal is the right elements and nothing else.
11. **Data belongs to the user** — One-tap export. Self-service deletion. Transparent interpretation.
12. **Permanence over trends** — No visual trends (glassmorphism, neumorphism, cyberpunk). Must look as good in 2031.
13. **Hard things are hard** — Do not pretend otherwise with false cheerfulness. Meet the user where they are.
14. **Consistency is a form of honesty** — Same action, same result, same position, same meaning. Everywhere.
15. **The interface is not the product. Understanding is.** — The best interface is the one the user forgets.

---

## VISUAL IDENTITY SUMMARY

Quiet luxury. Warm neutral. Khaki, linen, sand, charcoal, muted olive, soft bronze. Calm wellness. Premium editorial. Human-centered. Evidence-based health. Soft neumorphism used only on the score ring. Organic depth. Natural shadows. Spacious layout. Generous whitespace (80% space, 20% content). The interface should feel like a high-end wellness clinic that resembles a living room.

Must not look like: hospital software, fitness tracker, crypto dashboard, gaming UI, meditation app clone, AI-generated SaaS, blue/purple gradient app, glassmorphism trend, neon cyberpunk.

---

## COLOR PALETTE

### Light Mode
```
bg-base          #FAF7F2     Warm linen
bg-surface       #F5F0E8     Slightly warmer — cards
bg-elevated      #FEFCF8     Near-white warmth — modals

text-primary     #2C2C2A     Soft black with brown undertone
text-secondary   #6B6560     Warm stone
text-tertiary    #9C948C     Diffuse dust
text-inverse     #F0EDE8     Warm white

accent-default   #8A9B7D     Muted olive
accent-strong    #6E7F62     Deeper olive — hover
accent-subtle    #E8EDE0     Tinted wash

bronze-default   #C4A882     Soft bronze — editorial
bronze-strong    #A68B6A     Deeper bronze
bronze-subtle    #EDE4D8     Warm wash

border-default   #E3DDD4     Warm line
border-strong    #C8C0B6     Stronger line
divider          #EDE8E0     Subtle separation
```

### Semantic Colors
```
success-base     #7D9B7A     Muted sage
warning-base     #C4A45C     Warm amber
danger-base      #B87A6A     Muted terracotta
info-base        #7A9BB8     Muted slate

risk-low         #7D9B7A     Sage
risk-moderate    #C4A45C     Amber
risk-high        #B87A6A     Terracotta
```

### Data Viz Colors
```
chart-1  #8A9B7D  Olive — TST, duration
chart-2  #C4A882  Bronze — HRV, recovery
chart-3  #A88B9B  Muted mauve — REM%
chart-4  #7A9BB8  Slate — N3%, deep sleep
chart-5  #B8A07A  Warm gold — sleep efficiency
chart-6  #8B9D9D  Sage-blue — respiratory
chart-bg rgba(138, 155, 125, 0.08)
chart-grid rgba(44, 42, 38, 0.06)
```

### Dark Mode
```
bg-base          #1C1B1A     Warm charcoal
bg-surface       #242220     Slightly lighter
bg-elevated      #2E2C28     Modal surface
text-primary     #EDE8E0     Warm off-white
text-secondary   #A09890     Warm gray
text-tertiary    #706A64     Muted warm
accent-default   #9CAE8D     Brighter olive for dark
border-default   #373430     Warm dark line
```

### Rules
No pure white (#FFFFFF). No pure black (#000000). No blue as primary or accent color. Never red/yellow/green traffic-light colors. Color is never the only differentiator — always pair with text, position, or shape.

---

## TYPOGRAPHY

### Font Pairing
- **Editorial (serif)** — Tiempos Text or EB Garamond or Literata. For: score hero number, editorial content, greetings, pull quotes, PDF reports.
- **UI (sans-serif)** — Inter or SF Pro or Manrope. For: all UI elements, navigation, labels, data, buttons, tooltips.
- **Numeric** — Sans-serif with tabular figures. Every number must be tabular (same width) for vertical alignment. Never condensed.

### Type Scale
```
Token           Mobile     Desktop    Face   Weight
h1              32/1.15    48/1.10    serif  500
h2              24/1.20    36/1.15    serif  500
h3              20/1.25    28/1.20    sans   500
h4              18/1.30    24/1.25    sans   600
body-lg         17/1.50    18/1.55    sans   400
body            15/1.55    16/1.60    sans   400
body-sm         14/1.50    15/1.50    sans   400
caption         13/1.40    14/1.40    sans   400
label           13/1.20    14/1.20    sans   500
numeric-lg      72/1.00    96/1.00    serif  600
numeric         28/1.00    36/1.00    sans   400
numeric-sm      18/1.00    20/1.00    sans   400
overline        11/1.20    12/1.20    sans   600
```

### Rules
Body text never below 15px mobile, 16px desktop. Caption never below 13px. Line height for body minimum 1.5. Maximum line length 72 characters. Never use all-caps (except overlines at 11–12px). Never use letter-spacing wider than 0.05em. Never use condensed fonts. Never use justified text.

---

## LAYOUT RULES

### Grid
Mobile (320–428): 4 columns, 16px gutter, 16px margin. Tablet (768–1024): 8 columns, 24px gutter, 32px margin. Desktop (1280+): 12 columns, 24px gutter, 64px margin.

### Spacing Scale
Base unit: 8px. Values: 4, 8, 12, 16, 24, 32, 48, 64, 96. Never use odd spacing values. Content max width: 720px. Card max width: 480px. 80% whitespace, 20% content. Minimum card padding: 20px. Minimum section spacing: 32px.

### Container Widths
Content max width: 720px (optimal reading). Card max width: 480px. Dashboard: 100% full bleed with padding. Article width: 680px content + 40px padding. Modal: max(360px, min(90vw, 560px)).

---

## COMPONENT PHILOSOPHY

**Button** — Rectangle, 8px radius, 48px min height. Primary: bg accent-default, text text-inverse. Secondary: transparent, 1px border. Tertiary: text only. Never pill shape (radius 999px). Never gradient. Never all-caps. One primary button per screen max.

**Card** — bg-surface, 12px radius, no shadow or shadow-xs, 20px padding min. Never with colored top border. Never with gradient. Cards nest one level deep maximum.

**Score Hero** — Serif numeric-lg, centered, with thin decorative ring (3px, soft neumorphism). "Sleep Score" label below (overline style). Trend indicator below label.

**Evidence Badge** — Colored dot (6px) + strength word. No filled background. Colors: high (sage #7D9B7A), moderate (amber #C4A45C), emerging (slate #7A9BB8).

**Recommendation Card** — Standard card with left accent border (3px). One icon top-left. One action only. Evidence badge right-aligned.

**Input** — bg-base, 1px border border-default, 8px radius, 48px height, 16px horizontal padding. Label above (body-sm, semibold). Focus: border accent-default.

**Toggle** — Pill shape (radius 999px — only exception). Off: border-default bg. On: accent-default bg. Knob: white. Spring animation 300ms.

**Slider** — Track: 4px, border-default bg, accent-default fill. Thumb: 20×20px circle, bg-elevated, shadow-sm.

**Tooltip** — bg text-primary, text text-inverse, 6px radius, shadow-md, max width 240px. Appear on tap (not hover), 400ms delay, max 3 sentences.

**Chart** — 2px stroke primary data, 1px reference, horizontal grid only, no area fills (bar and line only), data labels always present, source line below.

**Navigation** — 5-tab bottom bar. bg-base at 90% opacity with backdrop blur(20px). Height 52px. Active tab: accent-default. Inactive: text-tertiary. No badge counts. No animation between tabs (instant).

**Loading** — Breathing ring (60×60px, accent-default, 2px, pulsing at 6 breaths/min). Status text updates every 5 seconds. No spinner. No progress bar. No percentage.

**Empty State** — Normalizes absence. Describes what happens next. Same visual quality as any other screen. Never "No data found." Never sad illustrations.

**Error State** — Plain language. Never says "error" — uses "interruption" or "pause." Always includes action button. No red tint background. No shaking.

**Success State** — Checkmark + one word. Auto-dismisses 1.5s. Never requires tap to dismiss. No confetti. No celebration.

---

## MOTION RULES

Micro-interaction: 80ms. State change: 150ms. Element appear: 200ms. Card expansion: 400ms. Score ring trace: 700ms. Score count-up: 600ms. Morning Brief full reveal: 1500ms max. Screen-to-screen: no animation (instant).

Default easing: cubic-bezier(0.4, 0, 0.2, 1). Enter: cubic-bezier(0, 0, 0.2, 1). Spring: toggle only. Linear: never. Bounce: never.

Elements arrive sequentially, not simultaneously. Primary element first. Pause 150ms. Secondary elements grouped. Pause 150ms. Tertiary elements.

Animation must never: loop, pulse continuously, parallax, bounce, shake, confetti, auto-play. prefers-reduced-motion: all animations become instant or 200ms cross-fade.

---

## ACCESSIBILITY RULES

WCAG 2.1 AA minimum. Touch targets: 48×48pt minimum. Contrast: text-primary on bg-base 11.2:1 (AAA), text-secondary on bg-base 5.8:1 (AA). Dynamic Type supported to XXXL. Screen readers: content navigable, labels on all interactive elements, score announced as "Your Sleep Score: 84" not digit-by-digit. Color-blind safe: color + shape + text + position, never color alone. Reduced motion: all animations become instant cross-fade.

---

## COPYWRITING RULES

Speak in sentences, not labels. "Your HRV was 32ms — 8% below your average." not "HRV: 32ms." One claim per sentence. Evidence is part of the vocabulary (every claim has strength badge). Use the user's name at start of every major interaction.

Use: Sleep Story, Morning Brief, Evening Reflection, Weekly Story, Monthly Journey, Evidence, Insight, Pattern, Your Rhythm.

Never use: Dashboard, Submit, Complete, AI Analysis, Algorithm, Biohack, Optimize, Hack, Leverage, Revolutionary, Bad/Good/Poor sleep, Should/Must/Always/Never, Fix/Problem, Error/Failed, Alert/Warning, Upgrade/Pro.

---

## ANTI-PATTERNS

Never: neon gradients, blue/purple health SaaS palette, rainbow data charts, glassmorphism, heavy neumorphism (except score ring), pill-shaped buttons, AI-generated abstract blobs, stock photography of sleeping people, emoji in UI, animated background gradients, confetti/celebration, large hero images, grid backgrounds, badge counts on tabs, "Upgrade now" banners on core screens, loading spinners, beige-on-beige low contrast, floating cards with massive shadows.

---

## LANDING PAGE BLUEPRINT

Full-screen. bg-base. Centered content. No sign-up wall. Brand wordmark (top center, small). Abstract illustration or ambient gradient (centered, 40% vw mobile, 50% vh desktop). Headline (serif, h1, centered): "Your sleep, finally understood." Body (sans, centered, max 360px). 3-pillar row (icon + label + one-liner each): "Data with purpose" / "Science you can trust" / "Privacy by design." Primary CTA "Begin" (centered, full-width, max 320px). Secondary text "Already have an account? Sign in." No authentication required. Only screen without bottom navigation. Entry animation: fade in 500ms, ambient gradient pulses at 3s cycle. Exit: transition to Onboarding.

---

## DASHBOARD BLUEPRINT

Used for afternoon/evening visits (morning uses Morning Brief instead). Greeting (serif, h2): "Afternoon, Alex." Quick summary row: compact score "Last night: 84" + trend + divider + readiness "Today: 78." Feed of cards (vertical scroll, max 6 cards): Evening check-in prompt (if after 6 PM), daily tip (science fact + evidence badge), habit streak (compact dot indicator), Knowledge Hub suggestion (personalized), recovery tip (if readiness low). Cards: bg-surface, 12px radius, full-width. Entry: fade in 200ms, cards staggered 60ms each. Tap card → navigate to relevant screen.

---

## ASSESSMENT BLUEPRINT

One question per screen. Full-screen. Progress bar (3px, top, accent fill on base track). Question counter (caption, text-tertiary): "3 of 7." Back button (top-left). Question text (h2, sans, text-primary, centered or left). "Why this matters" expander (text link, optional). Response options (vertical list, card-style, 56px height, border-default, selected: border accent). Tap option → 300ms pause → next question cross-fades (150ms). Types: ISI (7 questions, quarterly), ESS (8 questions, quarterly), Chronotype (5 questions, once). Adaptive routing possible. Responses stored locally, synced when online.

---

## SLEEP STORY BLUEPRINT

Night detail screen. Page title "Sleep Story" (serif, h2). Date (caption, text-secondary). Hypnogram (full-width, 120px height, colored bands for N1/N2/N3/REM/Wake, left-to-right trace animation 500ms, tappable for full-screen). 4-column metric row: TST / SOL / WASO / SE. Vital signs row (horizontal scroll, cards): HRV / Resting HR / Resp rate / Body temp. Stage breakdown (4 bars, horizontal): N3 / REM / N2 / N1 with percentages. Context tags (accent-subtle bg pills): caffeine, alcohol, stress. Comparison strip: "vs. your 7-day average" with deltas. Swipe left/right → navigate between nights. Entry: fade in 200ms.

---

## BODY IMPACT BLUEPRINT

Body systems affected by sleep. Page title "Your Body, Last Night" (serif, h2). Abstract body silhouette (profile view, single line, 1.5px, 240px height, SVG). Highlight dots on affected systems (brain: slate, heart: bronze, lungs: terracotta if AHI high). Each dot with subtle glow (8px blur). System detail cards (vertical list): system name, status text, evidence badge. Tap dot → scroll to card. Tap card → expand detail. Entry: fade in 200ms, cards staggered 60ms. Empty state: "Body insights need at least 3 nights of data."
