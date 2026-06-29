# SLEEPWISE — High-Fidelity Screen Design Specifications

**Status:** Pre-Visual Design — Implementation-Ready Specifications  
**Document Type:** Screen-Level Design Specification  
**Last Updated:** June 2026  

**Screens:** Morning Brief (BP-04), Evening Reflection, Sleep Story (BP-08), Assessment Question Flow (BP-06)

**Design Process:** 6-Step Design Methodology per screen — Think, Design, Critique, Improve, Review, Final Specification  

**Reference Documents:**
- DESIGN_DNA.md — Immutable design principles
- VISUAL_IDENTITY_SYSTEM.md — Color palette, typography, layout, components, motion
- UI_BLUEPRINT.md — Structural blueprints for all 27 screens
- PRODUCT_EXPERIENCE_DESIGN.md — UX architecture and user journeys
- SCIENTIFIC_KNOWLEDGE_BASE.md — Clinical evidence and variables
- ART_DIRECTION_EXPLORATION.md — Creative direction (hybrid model: A + B + C)

---

## SCREEN 1 — MORNING BRIEF (BP-04)

---

### STEP 1 — THINK

**Why this screen exists**

The Morning Brief is the single most important screen in SleepWise. It is the first thing a user sees every day. It must deliver a complete emotional arc — from disorientation to grounded understanding — in under 5 seconds. It is not a dashboard. It is a greeting.

**Why this layout**

The layout follows a vertical reveal sequence that mirrors waking up: first you become aware of yourself (greeting), then you register your state (score), then you understand why (insight), then you decide what to do (recommendation). This is not an arbitrary hierarchy. It is the natural cognitive sequence of a person becoming conscious.

Central alignment forces focus. The score deserves to be alone. Left-aligned text would feel like reading; centered feels like receiving.

**Why this interaction**

The slow score reveal (1.5s) is a deliberate anti-pattern. Most apps show data instantly. SleepWise delays the score because anticipation creates meaning. The 400ms pause after the greeting lets the user register their own name before data arrives. The ring traces before the number appears because the container should exist before the content.

**Alternatives rejected**

| Alternative | Rejected Because |
|-------------|------------------|
| Score in top-left corner with feed below | Feels like a dashboard, not a morning ritual |
| Full-screen chart as hero | Too much cognitive load for a groggy user |
| Horizontal card layout for pillars | Each pillar needs vertical space to breathe |
| Multiple recommendations | One is enough. Two suggests the first wasn't important |
| Score reveal under 500ms | Too fast. Feels transactional, not meaningful |
| Animated background | Distracting at 6 AM. The score is the animation |
| Notification-style card stack | Feels endless. Should feel finite and complete |
| Readiness strip in primary view | Duplicates Recovery Journey screen |

---

### STEP 2 — DESIGN

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                                                        │
│                Good morning, Alex.                     │
│                                                        │
│                                                        │
│                    ┌──────────┐                        │
│                   ╱     84     ╲                       │
│                  │    Sleep    │                       │
│                   ╲   Score   ╱                        │
│                    └──────────┘                        │
│                       ▲ +5                             │
│                   Best in 2 weeks                      │
│                                                        │
│         Your HRV recovered well last night.             │
│      It's 8% above your 30-day average — your          │
│              best in two weeks.                        │
│                                                        │
│    ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────┐ │
│    │  Duration │  │  Quality │  │ Recovery │  │Routine│ │
│    │  7h 12m   │  │   82%    │  │   76%    │  │  83% │ │
│    │ (on track)│  │ (typical)│  │(blw tgt) │  │(cons) │ │
│    │  ████████ │  │  ██████  │  │  █████   │  │█████ │ │
│    └──────────┘  └──────────┘  └──────────┘  └──────┘ │
│                                                        │
│    ┌──────────────────────────────────────────────┐    │
│    │  🫎 Tonight's Recommendation                  │    │
│    │                                              │    │
│    │  "Your data shows alcohol within 3h of       │    │
│    │   bed drops your recovery score by 14        │    │
│    │   points. Try moving your last drink         │    │
│    │   earlier tonight."                     ● H  │    │
│    │                                              │    │
│    │  ┌──────────────────────────────────┐        │    │
│    │  │       I'll try it               │        │    │
│    │  └──────────────────────────────────┘        │    │
│    └──────────────────────────────────────────────┘    │
│                                                        │
│              [Today]  [Sleep]  [Insights]  [Hub]  [You]│
└──────────────────────────────────────────────────────┘
```

**Design Decisions:**

1. **Greeting** — Serif (EB Garamond or Tiempos), 24/1.2, 600 weight, text-primary (#2C2C2A). Warm, human, unhurried. The name is the only personalized element. Centered with 48px breathing room above. Pauses 400ms before score begins.

2. **Score Hero** — The number is 72px serif weight 700 on mobile (96px on desktop). The ring is 3px stroke, bronze-default (#C4A882), 0.5px base stroke (#E3DDD4) as fallback, with extremely subtle soft neumorphism shadow (-4px -4px 12px rgba(254,252,248,0.8), 4px 4px 12px rgba(44,42,38,0.06)). The ring traces clockwise from 12 o'clock over 700ms. The number counts up from 0 over 600ms (starts 100ms after ring begins). A single gentle haptic at completion. The "Sleep Score" label is overline style (11px, 600 weight, 0.04em tracking, text-secondary). The trend is inline (arrow + "+5 vs. average" in accent-default #8A9B7D).

3. **Insight** — Sans-serif (Inter), 15/1.55, 400 weight, text-secondary (#6B6560), centered, max 320px width. One sentence only. The insight names something specific: "Your HRV recovered well" not "Your sleep was good." No evidence badge here (evidence lives in the detail screens).

4. **4-Pillar Row** — Four compact cards, each 80px wide, evenly spaced (16px gap). Each has label (overline, 10px, 600, text-tertiary), value (18px, sans, 600, text-primary), context word in parentheses (11px, 400, text-tertiary: "(on track)" / "(typical)" / "(below target)" / "(consistent)"), and bar (4px height, accent color from data viz palette — not semantic). Bars show percentage of personal target. On first 3 visits: subtle tooltip "Each pillar shows how your sleep compares to your personal 30-day target." — auto-dismisses after 4s, never repeats.

5. **Recommendation Card** — bg-surface (#F5F0E8), 12px radius, no shadow. 3px left border in accent-default (#8A9B7D). Icon top-left (moon crescent — custom line art, 1.5px stroke, bronze-default #C4A882, 20×20px). Body text 14px, 1.5 line height, text-secondary. Evidence badge ("● H") right-aligned, caption size. CTA is a tertiary button (text-only, accent-default, "I'll try it"). On tap: transitions to "✓ Logged" for 1.5s, then returns. Card opacity shifts 5% on commitment.

6. **Bottom Navigation** — Standard 5-tab bar. "Today" tab highlighted (accent-default). Inactive tabs: text-tertiary. 52px height, bg-base 90% + backdrop-blur(20px). 0.5px top border, border-default.

**Spacing:** 48px greeting to score. 24px score to insight. 32px insight to pillars. 32px pillars to recommendation. 16px recommendation to bottom bar. Generous gaps are intentional. The screen takes 2-3 scrolls on mobile. Scrolling is not a failure — it is reading.

**Texture:** No background texture. No pattern. The bg-base (#FAF7F2) is the texture — warm, like unbleached linen. The score ring provides the only tactile visual element.

---

### STEP 3 — CRITIQUE

**As Apple's Human Interface Team:**
- The centered layout is correct for this context, but the 4-pillar row may be tight on iPhone SE (320px width). Mitigation: pillar labels truncate at 5 chars ("Dur." "Qual." "Rec." "Rout.") at <360px width.
- The recommendation card left border at 3px is visually heavy. Reduce to 2px while keeping the editorial distinction between data (above) and advice (card).
- The score reveal animation at 1.5s may feel slow to power users on day 90. Mitigation: after 30 consecutive opens, accelerate to 600ms.

**As IDEO:**
- The screen assumes the user wakes at 6 AM. If opened after noon, show score immediately (no reveal animation) with "Your morning score: 84."
- The 4-pillar breakdown lacks context — what is "83% Routine" compared to? Mitigation applied: added context words "(consistent)" below each value.

**As Pentagram:**
- Typographic hierarchy is strong: serif greeting → serif monumental score → sans insight → sans pillars → sans recommendation. Three engagement levels.
- Score ring neumorphism may not hold up on bright outdoor displays. Mitigation: added 0.5px visible border as fallback.

**As Oura's Design Team:**
- Missing trajectory context for returning users. Mitigation added: "Best in 2 weeks" line below trend.
- Readiness strip removed — belongs exclusively in Recovery Journey.

**As Aesop's Creative Director:**
- Emoji ("🌙") violates brand guidelines against emoji in UI. Replaced with custom moon crescent icon.
- "Sleep Score" label weight reduced to caption size so the number remains hero.

**As Nielsen Norman Group:**
- First-time users may not understand pillar bars. Mitigation: tooltip on first 3 visits.
- "I'll try it" button needs clear feedback on tap. Mitigation: checkmark + "Logged" transition.

**As Accessibility Specialist:**
- Score reveal animation may trigger vestibular sensitivity. Mitigation: respect prefers-reduced-motion — show instantly, no trace, no count-up.
- Users sharing devices may prefer generic greeting. Mitigation: optional "Display name" setting.

---

### STEP 4 — IMPROVE

**Changes applied:**
1. Pillar context words added
2. Score ring fallback stroke added (0.5px border-default)
3. Readiness strip removed (belongs in Recovery Journey)
4. Emoji replaced with custom icon
5. Trajectory context added for 30+ day users
6. Adaptive animation speed (30-opens threshold)
7. First-visit pillar tooltip
8. "I'll try it" button feedback animation

---

### STEP 5 — REVIEW AGAIN

**Would Apple ship this?** Yes — after the changes. The improved version has the clarity, restraint, and motion quality of Apple Health. The score reveal is the kind of considered moment Apple builds. The typographic hierarchy follows HIG. The screen works in dark mode.

**Would Oura ship this?** Yes. The trajectory context ("Best in 2 weeks") and adaptive animation speed show an understanding that the product relationship evolves.

**Would this look AI-generated?** No. AI-generated UIs place everything in cards, use generic icons, and center-align text without hierarchy. This screen uses three distinct type treatments, custom illustration, and generous whitespace. AI would not produce the 1.5s reveal sequence or remove the readiness strip for editorial discipline.

**Would this feel expensive?** Yes. Warm linen background, bronze ring, generous spacing. The slow reveal communicates "we took time to make this right." The one-recommendation discipline signals confidence.

**Would this feel calm?** Yes. There is nothing urgent on this screen. The score does not flash red if low. The recommendation does not demand action. Calm is achieved.

**Would this increase trust?** Yes. The evidence badge on the recommendation is a visible commitment to transparency. The trajectory context shows the product remembers.

---

### STEP 6 — FINAL DESIGN SPECIFICATION

```
SCREEN: Morning Brief
PATH: Tab 1 (Today) — default before noon
FILE: BP-04_morning_brief.md

LAYOUT
  ├── Status bar (transparent, system default)
  ├── 32px spacer
  ├── GREETING — serif, 24/1.2, 600, text-primary (#2C2C2A)
  │   "Good morning, Alex." — centered, single line
  ├── 48px spacer
  ├── SCORE HERO — centered container, 200×200px (mobile), 240×240px (desktop)
  │   ├── Ring — 3px stroke, bronze-default (#C4A882), 0.5px base (#E3DDD4)
  │   │   partial fill proportional to score, clockwise from 12 o'clock
  │   │   soft neumorphism: shadow -4px -4px 12px rgba(254,252,248,0.8),
  │   │   4px 4px 12px rgba(44,42,38,0.06)
  │   ├── Number — serif, 72/1.0 (mobile), 96/1.0 (desktop), 700, text-primary
  │   ├── Label — sans, 11px, 600, 0.04em tracking, text-secondary (#6B6560)
  │   │   "Sleep Score" — sentence case, centered
  │   └── Trend — sans, 14px, 500, accent-default (#8A9B7D)
  │       "▲ +5 vs. average" — inline arrow + text
  ├── 8px spacer
  ├── TRAJECTORY — sans, 13px, 400, text-tertiary (#9C948C)
  │   "Best score in 2 weeks." or "Building baseline — 12 nights tracked."
  ├── 24px spacer
  ├── INSIGHT — sans, 15/1.55, 400, text-secondary, centered, max 320px width
  │   One sentence. Never uses quotation marks.
  ├── 32px spacer
  ├── 4-PILLAR ROW — equal width, 4 columns, 16px gap
  │   Each pillar:
  │   ├── Label — sans, 10px, 600, 0.03em tracking, text-tertiary, centered
  │   ├── Value — sans, 18/1.2, 600, text-primary, centered
  │   ├── Context — sans, 11px, 400, text-tertiary, centered
  │   │   "(on track)" / "(typical)" / "(below target)" / "(consistent)"
  │   ├── Bar — 4px height, data viz color per pillar, 12px radius
  │   │   Width proportional to value vs. personal 30-day target
  │   └── Tooltip on first 3 visits: auto-dismisses after 4s
  ├── 32px spacer
  ├── RECOMMENDATION CARD — bg-surface (#F5F0E8), 12px radius, no shadow
  │   2px left border: accent-default (#8A9B7D)
  │   Internal padding: 20px
  │   ├── Icon — moon crescent, custom line, 20×20px, bronze-default
  │   ├── Header — sans, 16/1.3, 600, text-primary "Tonight's Recommendation"
  │   ├── Body — sans, 14/1.5, 400, text-secondary
  │   ├── Evidence badge — right-aligned, inline, evidence color
  │   ├── CTA — text button (tertiary), 14px, 500, accent-default
  │   │   "I'll try it" → on tap: "✓ Logged" (1.5s) → returns
  │   └── Card opacity shifts 5% on commitment
  └── BOTTOM TAB BAR — 52px, bg-base 90% + backdrop-blur(20px)

ANIMATION — First 30 opens (full — 1.5s total):
  1. Greeting appears — 0ms
  2. Ring traces from 12 o'clock — 700ms, ease-out
  3. Number counts up from 0 — 600ms, ease-out (starts at 100ms)
  4. Haptic (single tap) — 50ms, at score arrival
  5. Trajectory + insight fade in — 200ms, 100ms after score
  6. Pillars slide up — 300ms each, 60ms stagger, after insight
  7. Recommendation fades in — 300ms, after pillars

After 30 opens (fast — 600ms total):
  Greeting appears. Score appears instantly. All content fades in — 200ms.

prefers-reduced-motion: Everything appears instantly. No trace, no count-up.

PILLAR ACCENT COLORS
  Duration:  chart-1 (#8A9B7D) — olive
  Quality:   chart-5 (#B8A07A) — warm gold
  Recovery:  chart-2 (#C4A882) — bronze
  Routine:   chart-6 (#8B9D9D) — sage-blue

RESPONSIVE
  Mobile (<428px): 24px margins, pillar labels truncate at 5 chars
  Tablet (768-1024): 48px margins, score at 240px
  Desktop (1280+): centered column max 480px, score at 280px

EMPTY STATE — First night, no data:
  Greeting: "Good morning, Alex. Welcome to SleepWise."
  No score. Moon crescent illustration (40×40px, bronze).
  Text: "Your first Sleep Score will appear after your first night."
  No pillars. No recommendation.

  Device disconnected:
  Greeting: "Good morning, Alex." No score.
  Warning icon (amber #C4A45C).
  Text: "We didn't receive data from your device. Tap to check connection."
  CTA: "Check connection"

ERROR STATE — Analysis failed:
  Greeting: "Good morning, Alex."
  Score shows last available score with note: "(from last night)"
  Text: "Tonight's analysis was interrupted. Your raw data is safe."
  No recommendation.

ACCESSIBILITY
  - Score number announced as "Your Sleep Score: 84" (not digit-by-digit)
  - Ring fill has no essential information (number is primary)
  - Recommendation CTA: 44pt minimum touch target
  - prefers-reduced-motion: instant reveal, no animation
  - Greeting supports Dynamic Type up to XXXL
```

---

## SCREEN 2 — EVENING REFLECTION

---

### STEP 1 — THINK

**Why this screen exists**

The Evening Reflection is the daily wind-down ritual. It transitions the user from daytime activity to nighttime rest. It is the only screen in SleepWise that uses a dark background with warm accents — a visual circadian cue. The screen should feel like candlelight, not a screen.

**Why this layout**

This screen inverts the Morning Brief's logic. Morning is about receiving information (score, insight). Evening is about giving information (check-in) and receiving an experience (wind-down audio). The flow is: check-in → readiness context → wind-down reward.

Dark background because: it is the only screen that consistently appears within 1 hour of bedtime; blue light at night suppresses melatonin — warm dark mode is circadian-friendly; the darkness signals that the active day is over.

**Why this interaction**

The check-in uses buttons, not sliders or inputs. Buttons are faster (one tap vs. drag + position). At night, fine motor control is worse. Buttons respect that. Each check-in item has exactly 3-4 options — no paralysis by analysis.

The wind-down audio is the hero action. It is positioned as a reward, not a chore. The user completes the check-in and is immediately offered a curated experience.

**Alternatives rejected**

| Alternative | Rejected Because |
|-------------|------------------|
| Bright/light mode | Would stimulate rather than calm |
| Full check-in form with all questions visible | Overwhelming at night. One at a time is better |
| Score or data as primary element | Evening is not for analysis |
| Multiple audio choices | Choice is work. Curated selection reduces friction |
| Bedtime alarm as primary | Alarms feel like obligations |
| No check-in (ambient only) | Users want to log context. Improves morning insights |

---

### STEP 2 — DESIGN

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                                                        │
│                    🫎                                  │
│                                                        │
│                Your wind-down                          │
│             begins in 15 minutes                       │
│                                                        │
│         A quick check-in helps personalize             │
│                your evening.                           │
│                                                        │
│    ┌──────────────────────────────────────────────┐    │
│    │  Quick check-in                               │    │
│    │                                              │    │
│    │  Today's stress                               │    │
│    │  [Low]  [Medium]  [High]                     │    │
│    │                                              │    │
│    │  Caffeine today                               │    │
│    │  [0]  [1]  [2]  [3+]                        │    │
│    │                                              │    │
│    │  Alcohol tonight                              │    │
│    │  [0]  [1]  [2]  [3+]                        │    │
│    │                                              │    │
│    │  + Log meal & exercise                       │    │
│    └──────────────────────────────────────────────┘    │
│                                                        │
│         Your readiness: 78 · Moderate recovery         │
│    An early night would help reset your sleep balance  │
│                                                        │
│    ┌──────────────────────────────────────────────┐    │
│    │  🎧  Tonight's Wind-Down                      │    │
│    │                                              │    │
│    │  Body Scan for Sleep                         │    │
│    │  15 minutes · Guided                          │    │
│    │                                              │    │
│    │  ┌──────────────────────────────────────┐    │    │
│    │  │              ▶ Play                  │    │    │
│    │  └──────────────────────────────────────┘    │    │
│    │  Plays in background · You can lock your phone│    │
│    │                                    ...       │    │
│    └──────────────────────────────────────────────┘    │
│                                                        │
│    Smart alarm: 6:30 AM (±15 min) · [Adjust]           │
│                                                        │
│              [Today]  [Sleep]  [Insights]  [Hub]  [You]│
└──────────────────────────────────────────────────────┘
```

**Design Decisions:**

1. **Background** — bg-base in dark mode (#1C1B1A). Full-screen. No cards have background — they use 1px borders in #373430 to define their boundaries on the dark surface. The entire screen gently warms as bedtime approaches (ambient color temperature shift from #1C1B1A to #221F1A over 30 minutes — imperceptible to conscious attention).

2. **Moon icon** — The only illustration on screen. Custom line art (1.5px, bronze-default #C4A882), 40×40px, centered. A thin crescent. No glow, no animation.

3. **Headline** — "Your wind-down begins in 15 minutes." Serif, 20/1.25, 500 weight, text-primary (#EDE8E0). Updates dynamically. If no bedtime set: "Time to wind down." Centered.

4. **Bridge text** — "A quick check-in helps personalize your evening." Sans, 14/1.4, 400, text-secondary (#A09890). Separates narrative headline from utility check-in.

5. **Check-in card** — bg-surface dark (#242220), 12px radius, 1px border #373430. 3 core questions always visible. Each row: label (sans, 13px, text-secondary, left) + button group (right). Buttons: 32px height, 44×44pt touch target via padding, bg transparent, 1px border #373430, text text-secondary, 6px radius. Selected: border bronze (#C4A882), text bronze, bg bronze-subtle (#332C24). Collapsible toggle: "+ Log meal & exercise" (caption, text-tertiary). Shows meal timing + exercise on tap. Pre-populated from prior logs.

6. **Readiness line** — Compact. Updates in real-time as check-in completes. "Your readiness: 78 · Moderate recovery." Color: 70+ = #9CAE8D, 50-70 = #C4A45C, <50 = #B87A6A. If sleep debt > 2h: "An early night would help reset your sleep balance."

7. **Wind-down card** — bg-surface dark, border #373430, 12px radius, padding 20px. Play button: 48px height, bronze 1px border, 8px radius, text bronze. Caption below: "Plays in background · You can lock your phone." "..." indicator at bottom expands to show alternatives.

8. **Smart alarm** — "Smart alarm: 6:30 AM (±15 min) · [Adjust]." Adjust opens time picker.

9. **Bottom nav** — Present but dimmed (text-tertiary at 50% opacity). "Today" tab at 70%.

**Spacing:** 32px moon to headline. 8px headline to bridge. 16px bridge to check-in. 24px check-in to readiness. 32px readiness to wind-down. 24px wind-down to alarm.

**Motion:** Screen appears instantly (no entry animation — user came intentionally). Check-in buttons: 150ms border transition. Readiness updates: instant. "..." expansion: 200ms fade. Play: audio cross-fade 500ms.

---

### STEP 3 — CRITIQUE

**As Apple:**
- Check-in button groups need 44×44pt tap area (achieved via padding around 32px buttons).
- Gradual temperature shift only applies when screen is visible — negligible battery impact.

**As IDEO:**
- 20 taps maximum for check-in may feel like work at night. Mitigation: condensed to 3 core questions, 2 collapsible. Max 12 taps, typical 8.

**As Pentagram:**
- Transition from serif headline to sans check-in is abrupt. Mitigation: added bridge text.

**As Oura:**
- Readiness score updating in real-time as check-in progresses is a delightful touch.
- Sleep debt display as "3.2h" may cause anxiety. Mitigation: reframed as "An early night would help reset your sleep balance."

**As Nielsen Norman Group:**
- Check-in should pre-populate from prior data. Mitigation: pre-select values from earlier logs.
- Play button should clarify background playback. Mitigation: caption added.

**Weaknesses identified:**
1. Check-in required too many taps → condensed to 3 core + 2 collapsible
2. "Also:" link for alternative wind-downs was easily missed → "..." expansion
3. Sleep debt caused anxiety → reframed as future-oriented
4. No pre-population → pre-selected from prior data
5. Play behavior unclear → caption added
6. Abrupt headline-to-check-in transition → bridge text added

---

### STEP 4 — IMPROVE

1. Condensed check-in: 3 core questions (stress, caffeine, alcohol). Meal timing and exercise collapsible.
2. Bridge text added between headline and check-in.
3. Sleep debt reframed as "An early night would help reset your sleep balance."
4. Pre-populated check-in from prior logs.
5. Play button clarity caption added.
6. "..." expansion indicator for alternative wind-downs.

---

### STEP 5 — REVIEW AGAIN

**Would Apple ship this?** Yes. The warm dark palette is distinct from iOS's standard dark mode. The check-in is efficient. The wind-down audio is positioned as a moment, not a control.

**Would Oura ship this?** Yes. The real-time readiness update and pre-populated check-in show system intelligence.

**Would this look AI-generated?** No. The custom moon illustration, warm dark palette (not standard blue-dark), serif headline combined with sans utility text, and temperature shift are all human decisions.

**Would this feel expensive?** Yes. The custom illustration, warm dark palette, pre-populated check-in, and curated wind-down recommendation signal craft.

**Would this feel calm?** Yes — the condensation to 3 core questions means the check-in takes under 15 seconds, followed immediately by wind-down audio.

**Would this increase trust?** Yes. Pre-populated check-in signals the product remembers. Evidence badge on wind-down (if applicable) further increases trust.

---

### STEP 6 — FINAL DESIGN SPECIFICATION

```
SCREEN: Evening Reflection
PATH: Tab 1 (Today) — after 7 PM local time or within 1h of set bedtime
FILE: BP-04_evening_reflection.md

STATE: Full-screen dark mode
  bg-base:         #1C1B1A
  bg-surface:      #242220
  border cards:    #373430 (1px)
  radius cards:    12px

LAYOUT
  ├── Status bar (light content on dark background)
  ├── 32px spacer
  ├── MOON ICON — custom crescent, 1.5px stroke, bronze #C4A882, 40×40px
  ├── 24px spacer
  ├── HEADLINE — serif, 20/1.25, 500, text-primary (#EDE8E0)
  │   "Your wind-down begins in [X] minutes."
  │   (X = minutes until bedtime. No bedtime: "Time to wind down.")
  ├── 8px spacer
  ├── BRIDGE TEXT — sans, 14/1.4, 400, text-secondary (#A09890)
  │   "A quick check-in helps personalize your evening."
  ├── 16px spacer
  ├── CHECK-IN CARD — bg-surface, border #373430, radius 12px, padding 20px
  │   3 core (always visible), 2 collapsible:
  │   Core 1: "Today's stress"     [Low] [Medium] [High]
  │   Core 2: "Caffeine today"     [0] [1] [2] [3+]
  │   Core 3: "Alcohol tonight"    [0] [1] [2] [3+]
  │   Collapsible: "+ Log meal & exercise"
  │     "Last meal"     [>4h] [3-4h] [2-3h] [<2h]
  │     "Exercise"      [None] [Light] [Moderate] [Vigorous]
  │   Button styles:
  │     Default: bg transparent, border #373430, text #A09890, 6px radius
  │     Selected: border #C4A882, text #C4A882, bg #332C24
  │     Touch: 44×44pt via padding, animation 150ms
  │   Pre-populated from prior logs
  ├── 16px spacer
  ├── READINESS LINE — sans, 14px, 400, text-secondary
  │   "Your readiness: 78 · Moderate recovery"
  │   Color: 70+ #9CAE8D, 50-70 #C4A45C, <50 #B87A6A
  │   Updates in real-time as check-in completes
  │   If sleep debt > 2h: "· An early night would help reset your balance."
  ├── 32px spacer
  ├── WIND-DOWN CARD — bg-surface, border #373430, 12px radius, p20
  │   ├── Icon — headphones, custom line, 20×20px, bronze
  │   ├── Header — sans, 16/1.3, 600, text-primary "Tonight's Wind-Down"
  │   ├── Title — sans, 15/1.4, 500, text-primary "Body Scan for Sleep"
  │   ├── Detail — sans, 13px, 400, text-tertiary "15 min · Guided"
  │   ├── PLAY BUTTON — 48px height, bronze 1px border, 8px radius
  │   │   text bronze, 15px, 500, play triangle icon 12px
  │   │   on tap: audio begins, becomes pause icon
  │   │   caption: "Plays in background · You can lock your phone."
  │   └── "..." expansion (text-tertiary) — alternative wind-downs list
  ├── 24px spacer
  └── SMART ALARM — sans, 14px, 400, text-secondary
      "Smart alarm: 6:30 AM (±15 min) · [Adjust]"
      [Adjust]: text link, 14px, accent-default, opens time picker

AMBIENT TEMPERATURE SHIFT
  When visible between 7 PM and bedtime:
  bg-base shifts #1C1B1A → #221F1A over 30 min (~0.05° per minute)
  Only active when screen is in foreground

BOTTOM NAV — Present, 52px, bg #1C1B1A at 90% + blur(20px)
  Tabs at 50% opacity. "Today" at 70%.

MOTION — Entry: instant. Check-in: 150ms border. Readiness: instant.
  "..." expansion: 200ms fade. Play: audio cross-fade 500ms.
  prefers-reduced-motion: all transitions instant or 200ms cross-fade.

EMPTY STATE (first evening)
  Same layout. Check-in available.
  Readiness line: "We'll have your first readiness score after 3 nights."

ACCESSIBILITY
  - Screen reader announces check-in question + selected option
  - "Why this matters" on check-in questions (tappable expander)
  - All touch targets ≥ 44pt
  - prefers-reduced-motion: no button transitions, instant data
```

---

## SCREEN 3 — SLEEP STORY (BP-08)

---

### STEP 1 — THINK

**Why this screen exists**

The Sleep Story is the user's deep-dive into a single night's sleep. While the Morning Brief provides a curated summary (score + one insight), the Sleep Story gives the full narrative: the hypnogram, all metrics, vital signs, stage breakdown, and contextual factors. It transforms raw data into a story that the user can read and understand.

The Sleep Story exists because some users want to understand *why* they scored the way they did. It serves the 20% of users who dive deeper (per the 80/20 rule from DESIGN_DNA.md) without punishing the 80% who never leave the Morning Brief.

**Why this layout**

The layout follows the narrative structure of a night: from overview (date, title) → the full timeline (hypnogram, the hero element) → key metrics (TST, SOL, WASO, SE) → vital signs (HRV, HR, RR, temp) → sleep stages (N1-N3, REM breakdown) → context tags (what affected sleep) → comparison (vs. baseline). This order tells a complete story from broadest to most specific.

The hypnogram is the hero because it is the most information-dense element on the screen. It communicates the entire night at a glance. Everything else supports the hypnogram.

**Why this interaction**

The hypnogram is tappable — tap to expand to full-screen timeline with time-axis detail. Each metric is tappable for definition + value context. Each vital sign card is tappable to expand to a 7-day trend chart. Night-to-night navigation via swipe creates a pagination model that feels like flipping pages in a journal.

The hypnogram renders with a left-to-right trace animation (500ms) because it tells a story that unfolds over time. The trace mimics the actual passage of the night and helps the user read the timeline correctly.

**Alternatives rejected**

| Alternative | Rejected Because |
|-------------|------------------|
| Tabular data view for all metrics | Loses the narrative quality. Data alone is cold. |
| Hypnogram as secondary element | It is the single richest visualization — must be hero |
| Top-to-bottom metric list | No hierarchy. Everything competes for attention. |
| Score ring at top | Score is already in Morning Brief. This is the detail view. |
| Static hypnogram (no animation) | The left-to-right trace helps users orient to the timeline |
| Full-screen hypnogram by default | Users want context (metrics + stages) visible at once |
| Color-coded by "good/bad" stages | No stage is bad. The data viz palette is neutral by design. |

---

### STEP 2 — DESIGN

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                Sleep Story                             │
│              Jun 28, 2026                              │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  ░░░░░████████████████████████████████████│        │
│    │  ░████████████████████████████████████████░│        │
│    │  ██████████████████████████████████████████│ hypno │
│    │  ██████████████████████████████████████████│ gram  │
│    │  ██████████████████████████████████████████│       │
│    │  ██████████████████████████████████████████│       │
│    │  23:00    12:00    01:00    02:00    03:00│       │
│    │                    04:00    05:00    06:00│       │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐│
│    │Duration │  │Fall asleep│  │ Awake   │  │Efficiency│ │
│    │ 7h 12m  │  │   14m   │  │  22m    │  │   88%   │ │
│    │ ████████│  │  ██████ │  │  █████  │  │ ████████│ │
│    └─────────┘  └─────────┘  └─────────┘  └─────────┘│
│                                                        │
│    ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐            │
│    │ HRV  │  │  HR  │  │  RR  │  │ Temp │            │
│    │ 38ms │  │58 bpm│  │16/min│  │35.8°C│            │
│    │ +4 ⬆ │  │ -3 ⬇ │  │normal│  │stable│            │
│    └──────┘  └──────┘  └──────┘  └──────┘            │
│                                                        │
│    ── Night Stages ──                                   │
│    N3 Deep   ████████████████████░░░░░░░  1h 48m  25% │
│    REM       ██████████████████░░░░░░░░░  1h 36m  22% │
│    N2 Light  ████████████████████████████  3h 12m  44% │
│    N1        ██████░░░░░░░░░░░░░░░░░░░░░  24m     5%  │
│                                                        │
│    ── What affected your sleep ──                      │
│    [Caffeine] [Alcohol] [Stress: High]                 │
│                                                        │
│    ── vs. your 7-day average ──                        │
│    TST +12m    HRV +4ms    REM +2%                     │
│                                                        │
│              [Today]  [Sleep]  [Insights]  [Hub]  [You]│
└──────────────────────────────────────────────────────┘
```

**Design Decisions:**

1. **Page Title** — "Sleep Story" in serif (EB Garamond/Tiempos), 24/1.2, 500 weight, text-primary. Date below: "Jun 28, 2026" in sans, 13px, text-tertiary. The title uses "Story" rather than "Data" or "Log" per the vocabulary of DESIGN_DNA.md (sleep data → sleep story, hypnogram → night-time story).

2. **Hypnogram** — Full-width (100vw - 2× margin), 120px height. Rendered via Canvas or SVG (not DOM elements). Five colored bands for sleep stages, stacked vertically, each with a distinct muted color from the data viz palette:
   - Wake: #C4A882 (bronze, 30% opacity)
   - REM: #A88B9B (muted mauve, chart-3)
   - N1: #B8A07A (warm gold, 50% opacity of chart-5)
   - N2: #8A9B7D (olive, chart-1)
   - N3: #7A9BB8 (slate, chart-4)
   Time axis at bottom: hours from bedtime to waketime. Tick marks every hour, text-tertiary, 11px. Current time indicator (vertical line, accent-default, if viewing in real-time). Left-to-right trace animation (500ms) on first render.

3. **Metric Row** — 4 columns, equal width, 12px gap. Each card: compact, no background, no border — just label (overline, 10px, 600, text-tertiary), value (sans, 18/1.2, 600, text-primary), and thin bar (4px, accent from data viz palette). Tappable → shows tooltip with definition + context.

4. **Vital Signs Row** — Horizontal scroll with snap. Cards: 100px wide, bg-surface (#F5F0E8), 12px radius, 1px border border-default, padding 12px. Each card: metric name (sans, 11px, 600, text-tertiary, uppercase via overline), value (sans, 22/1.0, 600, text-primary), trend indicator (sans, 12px: "⬆ +4" for above avg, "⬇ -3" for below, or "normal"/"stable" for within range). Trend positive: accent-default. Trend negative: text-secondary. Tappable → expands to 7-day trend chart.

5. **Stage Breakdown** — Section header in overline (sans, 11px, 600, 0.04em tracking, text-tertiary). Four horizontal bars, each 28px height, rounded 4px. Each bar: stage abbreviation + label (12px, 600, text-primary, left), bar fill (color from data viz palette), duration + percentage (12px, 400, text-tertiary, right). Bars are sized proportionally to each stage's percentage of TST, not relative to any external standard.

6. **Context Tags** — Section header in overline. Tags: bg accent-subtle, 11px, 400, text-secondary, 4px radius padding 4px 8px. Each tag represents a user-logged factor (caffeine, alcohol, stress, meal timing, exercise). Tags are not interactive — they are labels, not filters.

7. **Comparison Strip** — Section header in overline. Compact: metric name (bold) + delta value. Positive deltas in accent-default, negative in text-secondary. Shown as "TST +12m  |  HRV +4ms  |  REM +2%". Comparison is vs. 7-day average by default. Expandable to show vs. 30-day average.

**Spacing:** 24px title to date. 16px date to hypnogram. 16px hypnogram to metrics. 24px metrics to vital signs. 24px vital signs to stages. 16px stages to context. 16px context to comparison. 24px comparison to bottom nav. Standard 8px grid throughout.

---

### STEP 3 — CRITIQUE

**As Apple's Human Interface Team:**
- The hypnogram at 120px height may not show enough detail for users who want to see micro-awakenings. Mitigation: default 120px, but pinch-to-zoom expands to 280px with finer granularity. Double-tap resets.
- The vital signs horizontal scroll is acceptable here (the only horizontal scroll in the product) because it serves a clear purpose: fitting 4+ cards without vertical bloat. However, ensure snap behavior is well-calibrated (1 card per snap, not partial).
- The stage breakdown bars compete visually with the hypnogram — both show stage data. Mitigation: the hypnogram shows *when* during the night; the stage bars show *how much* of each. They serve different purposes. Keep both but reduce the stage breakdown visual weight (smaller text, thinner bars at 16px height).

**As IDEO:**
- The user has just seen their Morning Brief with a curated score. Now they're seeing the full detail. The transition from Brief → Story should feel like expansion, not repetition. Mitigation: the Morning Brief score number and Sleep Story hypnogram should not appear on the same screen hierarchy. Brief is the summary. Story is the detail. Never show both at once.
- The "What affected your sleep" section is retrospective but useful. Consider adding a small insight next to each tag: "Caffeine (12h before bed) — may have increased SOL by 5 min." This turns labels into learning.

**As Pentagram:**
- The typographic hierarchy is clean: serif title → sans metrics → sans stages. But the vital signs cards introduce a third pattern (horizontal scroll cards). Consider whether vertical stacking of vital signs as a 2×2 grid would be more harmonious. Decision: keep horizontal scroll on mobile (saves vertical space), use 2×2 grid on desktop (1280+).

**As Oura's Design Team:**
- Strong alignment with Oura's approach to sleep data — the hypnogram as hero, metrics as supporting narrative. The stage breakdown bars are clearer than Oura's ring-based stage display. Oura would approve.
- Missing: the user's subjective morning freshness rating. The Sleep Story shows objective data but not the user's perception. Mitigation: if the user completed the morning check-in (subjective freshness), show it as a small tag at the top: "Felt: Rested" or "Felt: Tired." Surface this data — it's valuable context.

**As Nielsen Norman Group:**
- The hypnogram's y-axis (sleep depth) is not labeled. Users may not understand that higher bands = lighter sleep, lower = deeper. Mitigation: add a small legend below the hypnogram: "Wake · REM · Light · Deep" with corresponding color dots. Only show on first 3 visits.
- The metric row bars lack a clear scale. What does 80% fill on "Duration" mean? Mitigation: bars are proportional to personal 30-day target. Add subtle "(target)" note below each bar label, or show on tooltip tap.

**As Accessibility Specialist:**
- The hypnogram must have a text alternative: "You spent 25% of the night in deep sleep, 22% in REM, 44% in light sleep, and 5% awake."
- The horizontal scroll of vital signs must be keyboard-navigable (left/right arrow keys).
- Stage breakdown bars must have an accessible data table fallback.
- Color is not the only differentiator for sleep stages — use patterns or labels for each stage band.

**Weaknesses identified:**
1. Hypnogram y-axis is not labeled for depth understanding
2. Metric bars lack scale context for first-time users
3. Vital signs horizontal scroll may not be keyboard accessible
4. Missing subjective morning freshness tag
5. Stage breakdown and hypnogram appear to show duplicate data
6. Hypnogram at 120px may be too compressed for detailed analysis
7. No pinch-to-zoom on hypnogram for power users

---

### STEP 4 — IMPROVE

1. **Hypnogram legend** — Added below hypnogram on first 3 visits: "Wake · REM · Light · Deep" with 4px color dots, displayed for 4 seconds, then hidden.

2. **Metric bar context** — Bars labeled with context on tooltip. First-time tooltip: "Bars show how each metric compares to your 30-day target."

3. **Vital signs accessibility** — Added left/right arrow navigation for keyboard. Cards are focusable. Tab order: hypnogram → metrics → vitals → stages → tags.

4. **Morning freshness tag** — Added at top right of metric row if user completed morning check-in: "Felt: Rested" in compact tag style (accent-subtle, 11px). If no check-in: not shown.

5. **Hypnogram clarity** — Default 120px height with pinch-to-zoom expanding to 280px. Double-tap to reset. Added subtle y-axis depth labels on the left edge (first visit only): "Wake" at top, "Deep" at bottom — two reference points.

6. **Stage breakdown visual weight reduced** — Bars reduced to 16px height. Text reduced to 12px. The hypnogram remains the hero; stage breakdown provides precise percentages as a supporting table.

7. **Context tag insights** — Each tag now has a subtle one-line insight below on tap: "Caffeine within 6h of bed may increase sleep onset latency." Shown as a tooltip on first tap, then available on long-press.

8. **Hypnogram accessibility text** — Full text description generated: "Your sleep timeline: you fell asleep at 23:14, reached deep sleep by 23:52, had your first REM period at 01:08..."

---

### STEP 5 — REVIEW AGAIN

**Would Apple ship this?** Yes. The hypnogram as a narrative element rather than a clinical chart is distinctively Apple-like. The left-to-right trace animation, the tappable metrics with contextual tooltips, and the pinch-to-zoom all feel like Apple's approach to health data. The horizontal scroll for vitals is the weakest element — Apple prefers vertical scrolling — but the alternative (4-row vertical) would create excessive scroll depth.

**Would Oura ship this?** Yes — and they would borrow several ideas. The stage breakdown bars are clearer than Oura's ring approach. The context tags with actionable insights go beyond Oura's current offering. The morning freshness integration is something Oura tracks but doesn't surface well.

**Would this look AI-generated?** No. The combination of: (1) a full-width hypnogram as hero, (2) horizontal scroll for vitals, (3) serif title with sans data, and (4) the left-to-right trace animation are not patterns an AI would generate. AI would default to card-based metric grid with generic charts.

**Would this feel expensive?** Yes. The hypnogram rendering (Canvas/SVG with trace animation), the pinch-to-zoom, the tappable metric tooltips, and the context tag insights all require significant engineering investment. The visual restraint — no bright colors, no card backgrounds, no heavy shadows — signals confidence in the data itself.

**Would this feel calm?** Yes. The screen is scrollable, not dense. The hypnogram provides an immediate visual understanding of the night without requiring interpretation. The objective data presentation (no "good/bad" color coding) prevents anxiety. The stage breakdown uses neutral chart colors, not semantic colors.

**Would this increase trust?** Yes. Showing the full hypnogram and all raw metrics signals transparency. The context tags showing user-logged factors demonstrate that SleepWise connects inputs to outcomes. The comparison strip shows the user is not being judged against an external standard but against their own baseline.

---

### STEP 6 — FINAL DESIGN SPECIFICATION

```
SCREEN: Sleep Story
PATH: Tab 2 (Sleep) → tap on any date in history / tap "Sleep Story" from Morning Brief insight
FILE: BP-08_sleep_story.md

LAYOUT
  ├── Status bar (transparent, system default)
  ├── 16px spacer
  ├── PAGE TITLE — serif, 24/1.2, 500, text-primary (#2C2C2A)
  │   "Sleep Story"
  ├── DATE — sans, 13px, 400, text-tertiary (#9C948C)
  │   "Jun 28, 2026"
  ├── (optional) FRESHNESS TAG — sans, 11px, 400, accent-subtle bg
  │   "Felt: Rested" — only if morning check-in completed
  ├── 16px spacer
  ├── HYPNogram — full-width (100vw - 32px margins), 120px height
  │   Rendered via Canvas/SVG. Left-to-right trace 500ms.
  │   5 stage colors from data viz palette:
  │     Wake: #C4A882 30% opacity
  │     REM:  #A88B9B (chart-3)
  │     N1:   #B8A07A 50% opacity (chart-5 reduced)
  │     N2:   #8A9B7D (chart-1)
  │     N3:   #7A9BB8 (chart-4)
  │   Time axis: hours from bedtime to waketime, text-tertiary 11px
  │   Current time indicator: vertical line, accent-default (if real-time)
  │   Pinch-to-zoom: expands to 280px max height
  │   Double-tap: reset to 120px
  │   Legend (first 3 visits, auto-dismiss 4s): "Wake · REM · Light · Deep"
  │   Text alternative (screen reader): full timeline description
  ├── 16px spacer
  ├── METRIC ROW — 4 columns, equal width, 12px gap
  │   Each metric:
  │   ├── Label — sans, 10px, 600, text-tertiary, centered
  │   ├── Value — sans, 18/1.2, 600, text-primary, centered
  │   ├── Bar — 4px height, data viz color, width = % of 30-day target
  │   └── Tap → tooltip: definition + context
  │   Metrics: TST (chart-1), SOL (chart-5), WASO (chart-3), SE (chart-2)
  ├── 24px spacer
  ├── VITAL SIGNS — horizontal scroll, snap per card
  │   Cards: 100px wide, bg-surface (#F5F0E8), radius 12px, border 1px #E3DDD4
  │   Internal padding: 12px
  │   Each card:
  │   ├── Name — sans, 11px, 600, text-tertiary
  │   ├── Value — sans, 22/1.0, 600, text-primary
  │   ├── Trend — sans, 12px, 400
  │   └── Tap → expand to 7-day trend chart (sheet slides up, 300ms)
  │   Cards: HRV (chart-2), HR (chart-6), RR (chart-1), Temp (chart-5)
  ├── 24px spacer
  ├── STAGE BREAKDOWN — overline header
  │   Each stage (16px height bar, 12px text):
  │   ├── Label — "N3 Deep" / "REM" / "N2 Light" / "N1"
  │   ├── Bar — color from data viz palette, proportional to TST%
  │   ├── Duration — "1h 48m"
  │   └── Percentage — "25%"
  │   Horizontal layout. Bars are visual, percentages are precise.
  ├── 16px spacer
  ├── CONTEXT TAGS — overline header: "What affected your sleep"
  │   Tags: bg accent-subtle, 11px, 400, text-secondary, 4px radius
  │   Padding: 4px 8px. Inline wrap.
  │   Tap → tooltip: "Caffeine within 6h of bed may increase SOL by 5min"
  ├── 16px spacer
  ├── COMPARISON STRIP — overline header: "vs. your 7-day average"
  │   Compact: "TST +12m  |  HRV +4ms  |  REM +2%"
  │   Positive: text-primary. Negative: text-secondary.
  │   Expandable to 30-day: tap arrow
  ├── 24px spacer
  └── BOTTOM TAB BAR — 52px, bg-base 90% + blur(20px)
      Active: "Sleep" tab, accent-default

NAVIGATION WITHIN SCREEN
  Swipe left/right → navigate between nights (pagination, not infinite scroll)
  Tap hypnogram → expand to full-screen timeline overlay
  Tap metric → tooltip with definition + current value context
  Tap vital sign → 7-day trend chart (bottom sheet)
  Tap tag → context insight tooltip
  Swipe left/right on vital signs → scroll cards

MOTION
  Hypnogram trace: 500ms, ease-out, left to right
  Content fade in: 200ms (entire screen, not staggered)
  Metric tooltip: 150ms fade, auto-dismiss 4s
  Vital sign sheet: slide up 300ms ease-out
  Night navigation: slide left/right 250ms ease-out
  prefers-reduced-motion: no trace, no slide, instant data

EMPTY STATE — No data for selected date
  "We don't have sleep data for this date."
  No hypnogram. No metrics. Illustration: moon behind cloud (custom, bronze).

  Partial data:
  "We have partial data for this night."
  Metrics that are available shown. Missing: grey text "unavailable."

RESPONSIVE
  Mobile (<428px): 24px margins, vital signs horizontal scroll
  Tablet (768-1024): 48px margins, hypnogram 180px height, vitals 2×2 grid
  Desktop (1280+): centered column max 640px, hypnogram 240px height, vitals 2×2 grid

ACCESSIBILITY
  - Hypnogram full text description generated programmatically
  - Metric row: announced as individual values with context
  - Vital sign cards: focusable, left/right arrow navigation
  - Stage breakdown: accessible data table (name, minutes, percentage)
  - Swipe navigation: also accessible via left/right arrow buttons
  - prefers-reduced-motion: no hypnogram trace, no expand animation
```

---

## SCREEN 4 — ASSESSMENT QUESTION FLOW (BP-06)

---

### STEP 1 — THINK

**Why this screen exists**

The Assessment Question Flow is the container for all clinical and non-clinical assessments in SleepWise: Insomnia Severity Index (ISI), Epworth Sleepiness Scale (ESS), chronotype estimator, MEQ-SA, PSQI, and custom health check-ins. It must serve as a consistent, trustworthy container for any question type — from 5-question estimators to 19-question clinical instruments.

This screen exists because assessments are inherently anxiety-provoking for many users. A clinical questionnaire can feel like a test. The design must neutralize that anxiety and reframe the experience as a conversation.

**Why this layout**

One question per screen. No scrollable list of 20 questions. Each question is a single screen with a large, tappable response area. This accomplishes three things: (1) each question gets the user's full attention, (2) progress is measured in screens completed (a psychological reward), and (3) the user never feels overwhelmed by the total length of the assessment.

Progress indicator at top: thin bar + counter ("3 of 7"). The bar fills incrementally, subtly rewarding completion without requiring celebration. The counter is small — it answers "how much longer?" but does not dominate.

**Why this interaction**

Response options are full-width cards (56px height), not radio buttons or segmented controls. Cards provide the largest possible touch target and the clearest visual boundary for selection. The selected state is a border shift (from border-default to accent-default) — no checkmarks, no radio dots, no color fill. The border shift is calm but unmistakable.

The "Why this matters" expander normalizes each question. It transforms a clinical question ("How often do you have trouble falling asleep?") into educational content ("This is one of the key indicators sleep doctors use to assess insomnia."). It is collapsed by default — visible only to users who want context.

The "Skip" link exists because some questions may not apply. However, it is visually secondary (caption, text-tertiary, centered below options) — available but not encouraged.

**Alternatives rejected**

| Alternative | Rejected Because |
|-------------|------------------|
| All questions on one scrollable page | Overwhelming for clinical assessments (ISI has 7, PSQI has 19) |
| Radio buttons for options | Small touch target, poor mobile ergonomics |
| Swipe-to-answer | Novel but not accessible. Increases cognitive load. |
| No progress indicator | Creates anxiety — user doesn't know how much remains |
| Timed questions | Clinical assessments require reflection, not speed |
| Visual response (thumbs/sliders) | Not appropriate for clinical Likert scales |
| Animated transitions between questions | Adds motion without purpose. Cross-fade is sufficient |

---

### STEP 2 — DESIGN

```
┌──────────────────────────────────────────────────────┐
│ ████████████████████░░░░░░░░   3 of 7                │
│ <                                                        │
│                                                          │
│                                                          │
│                                                          │
│     During the past 2 weeks, how often have you had      │
│     trouble falling asleep within 30 minutes?            │
│                                                          │
│     Why this matters                                     │
│                                                          │
│                                                          │
│    ┌──────────────────────────────────────────┐          │
│    │  Not during the past 2 weeks             │          │
│    └──────────────────────────────────────────┘          │
│    ┌──────────────────────────────────────────┐          │
│    │  Less than once a week                   │          │
│    └──────────────────────────────────────────┘          │
│    ┌──────────────────────────────────────────┐          │
│    │  Once or twice a week                    │          │
│    └──────────────────────────────────────────┘          │
│    ┌──────────────────────────────────────────┐          │
│    │  Three or more times a week              │          │
│    └──────────────────────────────────────────┘          │
│                                                          │
│                                                          │
│                   Skip this question                      │
│                                                          │
└──────────────────────────────────────────────────────┘
```

**Design Decisions:**

1. **Progress Bar** — 3px height, full-width at top of content area. Track: bg-base (or border-default in dark mode). Fill: accent-default (#8A9B7D). No animation — fills instantly on question advance. The bar is thin enough to be unobtrusive but visible enough to communicate progress.

2. **Question Counter** — "3 of 7" in sans, 13px, text-tertiary, right-aligned. Small, secondary. Never says "Question 3 of 7" — just "3 of 7." The terseness is intentional: the user can do the math.

3. **Back Button** — "<" chevron in text-tertiary, top-left. 44×44pt touch target. Returns to previous question with answer preserved. No label — the chevron is universally understood.

4. **Question Text** — Sans-serif (Inter), h2 size (24/1.2 on mobile), 500 weight, text-primary, left-aligned. The question is the most important element on screen — it gets the largest type, the most space around it, and the user's full attention. Never bold (500 is emphatic but not aggressive).

5. **"Why This Matters" Expander** — Collapsed: text link, body-sm (14px), accent-default, with ">" indicator. Expanded: 1-2 sentence explanation in text-secondary, body-sm, with optional evidence badge. The expander is positioned close to the question (8px below) because it is context for the question. It is collapsed by default — visible only on tap. The evidence badge appears only if the explanation has scientific backing.

6. **Response Options** — Full-width cards, 56px height (accommodates text comfortably + provides 44pt+ touch target), bg-surface (#F5F0E8), 12px radius, 1px border border-default (#E3DDD4). Text: 15px, 400, text-primary, left-aligned with 16px horizontal padding. Selected state: border shifts to accent-default (#8A9B7D), bg becomes accent-subtle (#E8EDE0) at 50% opacity. No checkmark. No radio dot. No icon. The border shift alone signals selection.

7. **Transition Between Questions** — Content cross-fade (150ms ease-out). The progress bar fill updates. No slide (slide animations feel like a slideshow, not a conversation). The user stays in place; only the content changes.

8. **"Skip" Link** — Body-sm (14px), text-tertiary, centered, 32px below last option. Only visible if the assessment allows skipping (some clinical assessments require all questions). The link is small but tappable (44px minimum height via padding).

9. **Assessment Name** — Shown only in the progress bar row on first question: "Insomnia Severity Index" in caption (13px), text-tertiary, left-aligned above the bar. After first question, the name disappears — only the counter and bar remain.

**Spacing:** 16px progress bar row to question text. 24px spacer above question text. 48px between question text and option cards (generous space so the question breathes). 8px between options. 32px between last option and "Skip" link.

---

### STEP 3 — CRITIQUE

**As Apple's Human Interface Team:**
- The decision to use cross-fade transitions instead of slide is correct for a clinical assessment context. Slide animations suggest linear progression; cross-fade suggests contemplation. However, the 150ms cross-fade may feel jarring if content text has significantly different lengths. Mitigation: 200ms cross-fade with a very subtle 8px upward drift on the question text (to suggest forward movement without full slide).
- The "Skip" link is easy to accidentally tap when reaching for the last option. Mitigation: add 16px vertical padding between last option and "Skip," or use a longer press threshold. Recommendation: increase gap to 48px.
- The selected state (border shift only) may not be visible enough for users with low vision. Mitigation: selected state also applies a subtle background tint (accent-subtle at 50% opacity) in addition to the border shift.

**As IDEO:**
- The single-question-per-screen model respects the user's cognitive pacing. However, for 19-question assessments like PSQI, 19 screens may feel exhausting. Consider batch mode: after 10 questions, show a "Halfway there" pause with optional break. Decision: add a subtle counter message at question 10 of 19: "Halfway there. You're doing great." in caption, text-secondary, shown for 2 seconds then fading.
- The "Why This Matters" feature turns each question into a learning moment. This is excellent for engagement but the content must be carefully written to avoid biasing responses. Recommend reviewing all "Why This Matters" text with a clinical psychologist.

**As Pentagram:**
- The typographic hierarchy is clean but the gap between the back button ("<") and the progress bar at top creates a slightly unbalanced top margin. Consider unifying into a single top bar: back button (left) + assessment name (center) + counter (right). Decision: implement a unified top bar. Back on left. Assessment name centered (title of assessment). Counter right. Bar below.
- The response cards have no visible structure when empty (no icon, no indicator). This is a feature, not a bug — but consider adding a subtle chevron or arrow at the right edge of each card to signal "tappable." Decision: no chevrons. Cards without indicators look clean and calm. Affordance comes from card borders (which look like buttons, not labels).

**As Oura's Design Team:**
- Oura uses a similar single-question flow for their daily check-in. The key difference: SleepWise's "Why This Matters" expander goes beyond Oura by educating users about why each question is clinically relevant. This is a meaningful differentiator.
- Missing: a visual indicator of the user's previous responses for recurring assessments (ISI taken monthly). "Last month you answered: Once or twice a week" would help users track changes. Mitigation: for recurring assessments, show "Your previous response" as a subtle label below the question, in text-tertiary, 13px, only on questions where the user's answer has changed or is relevant.

**As Nielsen Norman Group:**
- Users may not understand that they can change their answer. The back button exists but there's no explicit "change your mind" affordance. Mitigation: after selecting an option, add a subtle "Tap to change" in caption, text-tertiary, below the selected option. This normalizes revision.
- The progress bar fills incrementally but users may not notice the incremental change on a 7-question test. Mitigation: ensure the bar width change (14.3% per question on ISI) is visually perceptible — minimum 15px change per step. Test with screen readers.

**As Accessibility Specialist:**
- Response options must be implemented as buttons (not divs with click handlers). Each button requires a label that includes the question context: "For trouble falling asleep within 30 minutes: Not during the past 2 weeks."
- Selected state must be conveyed through more than color: border change + background change + aria-selected="true".
- The "Why This Matters" expander must be keyboard accessible (Enter/Space to toggle).
- Progress must be announced by screen readers on each question advance: "Question 3 of 7."
- The "Skip" link must have a clear accessible name: "Skip this question."

**Weaknesses identified:**
1. Selected state relies solely on border shift — low visibility
2. "Skip" link too close to last option — accidental taps
3. 19-question assessment may feel exhausting without midpoint acknowledgment
4. No visual indicator of previous response for recurring assessments
5. Users may not know they can change their answer
6. Top navigation elements (back, title, counter) feel disjointed
7. Transition speed may feel jarring with varying text lengths

---

### STEP 4 — IMPROVE

1. **Selected state enhanced** — Border shift + accent-subtle background at 50% opacity. Both visual channels communicate selection.

2. **"Skip" spacing increased** — 48px vertical gap between last option and "Skip" link to prevent accidental taps.

3. **Midpoint acknowledgment** — At question 10 of any assessment ≥ 15 questions: "Halfway there." appears as a caption, text-secondary, fading in for 2 seconds after the 10th question loads.

4. **Previous response indicator** — For recurring assessments: "Your previous response: [answer]" in text-tertiary, 13px, below the question text. Only shown on questions where the user previously answered differently or the user has assessment history.

5. **"Tap to change" affordance** — After selection: subtle "Tap to change" in caption, text-tertiary, 4px below the selected card. Appears 500ms after selection, fades out after 4 seconds unless user hovers/taps again.

6. **Unified top bar** — Back button (left) + assessment name (center, caption, text-secondary) + question counter (right). The progress bar runs below this row, full-width.

7. **Transition refined** — 200ms cross-fade with 8px upward drift on question text. Options fade in 50ms after question text (staggered entrance draws eye to question first).

8. **Clinical bias review** — All "Why This Matters" text to be reviewed by clinical psychologist before shipping.

---

### STEP 5 — REVIEW AGAIN

**Would Apple ship this?** Yes. The single-question-per-screen approach, the thin progress bar, the clean card responses — all align with Apple's HIG for forms. The "Why This Matters" expander adds educational value without adding cognitive load. The previous-response indicator for recurring assessments is the kind of thoughtful detail Apple appreciates.

**Would Oura ship this?** Yes, with respect. Oura's daily check-in uses a similar pattern but with fewer questions and emoji-based responses. SleepWise's clinical rigor (ISI, ESS, PSQI) requires a different interface — and the "Why This Matters" feature is something Oura does not offer.

**Would this look AI-generated?** No. The absence of radio buttons, the use of full-width cards instead of list items, the "Why This Matters" expander with evidence badges, and the previous-response indicator are all human decisions. AI would generate a standard form with radio inputs, a page indicator, and a "Submit" button.

**Would this feel expensive?** Yes — for a form. Most apps render assessments as generic HTML forms. SleepWise treats each question as a full-screen experience with custom card components, education expanders, and a progress indicator that feels bespoke. The attention to transition quality (cross-fade + upward drift) signals investment.

**Would this feel calm?** Yes. One question at a time prevents overwhelm. The left-aligned question text at 24px is easy to read. The cards are large and generous. The absence of timers, progress urgency, or right/wrong framing keeps the experience reflective. The midpoint acknowledgment for long assessments provides pacing empathy.

**Would this increase trust?** Yes. The "Why This Matters" feature demonstrates that SleepWise is transparent about why it asks each question. The previous-response indicator shows the product remembers the user's history. The clinical framing ("This isn't a diagnosis") sets proper expectations. The absence of data-selling signals (no "we need this for research") maintains trust.

---

### STEP 6 — FINAL DESIGN SPECIFICATION

```
SCREEN: Assessment Question Flow
PATH: Assessment Hub (BP-05) → tap assessment → enters flow
FILE: BP-06_question_flow.md

STATE: One question per screen. Assessment name varies.

LAYOUT
  ├── Status bar (transparent, system default)
  ├── 8px spacer
  ├── TOP BAR — row, 44px height
  │   ├── Back button — "<" chevron, text-tertiary, 44×44pt touch target
  │   ├── (center) Assessment name — sans, 13px, 400, text-secondary
  │   └── (right) Question counter — sans, 13px, 400, text-tertiary "3 of 7"
  ├── PROGRESS BAR — 3px height, full-width
  │   ├── Track: border-default (#E3DDD4)
  │   └── Fill: accent-default (#8A9B7D), width proportional to progress
  ├── 24px spacer
  ├── QUESTION TEXT — sans, 24/1.2 (mobile), 28/1.2 (desktop), 500, text-primary
  │   Left-aligned. Max 560px width.
  ├── 8px spacer
  ├── "WHY THIS MATTERS" — body-sm (14px), accent-default, text link
  │   Collapsed: "Why this matters  >"
  │   Expanded: 1-2 sentence explanation + optional evidence badge
  │   Transition: 200ms height expansion
  ├── 24px spacer (48px on first question)
  ├── RESPONSE OPTIONS — vertical list, full-width max 560px
  │   Each option:
  │   ├── Card — bg-surface (#F5F0E8), 12px radius, 1px border
  │   │   border-default (#E3DDD4), 56px height, padding 0 16px
  │   ├── Text — sans, 15px, 400, text-primary, left-aligned
  │   ├── Selected state:
  │   │   border: accent-default (#8A9B7D), 1px
  │   │   bg: accent-subtle at 50% opacity (#E8EDE0 50%)
  │   │   aria-selected="true"
  │   ├── Hover state: border border-strong (#C8C0B6)
  │   └── Gap between options: 8px
  │   Number of options: varies (3-5 per assessment type)
  ├── 24px spacer
  ├── "TAP TO CHANGE" — caption (13px), text-tertiary, centered
  │   Appears 500ms after selection. Fades out after 4s.
  │   Not visible if user has not yet selected.
  ├── 24px spacer
  ├── "SKIP THIS QUESTION" — body-sm (14px), text-tertiary, centered
  │   48px below last option. 44px touch target via padding.
  │   Only shown if assessment allows skipping.
  ├── 48px spacer (bottom safe area)
  └── No bottom tab bar (full-screen flow, tabs hidden)

PREVIOUS RESPONSE INDICATOR (recurring assessments only)
  Below question text, before "Why This Matters":
  "Your previous response: [answer]" — sans, 13px, 400, text-tertiary
  Only shown if user has previous assessment data.

MIDPOINT ACKNOWLEDGMENT (assessments ≥ 15 questions)
  At question 10: caption (13px), text-secondary, centered
  "Halfway there." Appears for 2 seconds after question loads.
  Fade in: 300ms. Hold: 2s. Fade out: 300ms.

TRANSITION
  Between questions: 200ms content cross-fade
  Question text drifts up 8px during transition (suggests forward movement)
  Options fade in 50ms after question text
  Progress bar fill updates instantly (no animation)
  prefers-reduced-motion: instant content swap (100ms max)

SPECIAL QUESTION TYPES
  Yes/No questions: same card layout, 2 options
  Scale questions (ISI frequency): 4-5 options, same card layout
  Time questions (chronotype): cards with time ranges (e.g., "Before 6 AM")
  Slider questions (subjective): single slider with endpoints labeled
    Slider: 4px track, 20px thumb, accent-default fill
    Labels at endpoints (text-secondary, body-sm)

ADAPTIVE BEHAVIOR
  ISI: all 7 questions required. No skip. "Why This Matters" always available.
  ESS: 8 questions. Skip allowed. Adaptive notes at score > 16 threshold.
  Chronotype (5Q): 5 questions. No skip. Result after last question.
  MEQ-SA (19Q): 19 questions. Skip allowed. Midpoint at Q10. Result after last.
  PSQI (19Q): 19 questions. No skip. Midpoint at Q10. Multi-part questions
    (some questions have sub-items).

EMPTY/ERROR STATES
  Response save failed (offline):
    Toast: "Couldn't save your response. It will sync when you're back online."
    No data loss. Toast auto-dismisses after 3s.
  Question load failed:
    "We couldn't load this question. Please try again."
    Retry button: secondary style.

RESPONSIVE
  Mobile (<428px): 24px margins, cards full-width
  Tablet (768-1024): 48px margins, cards max 480px
  Desktop (1280+): centered column max 560px, cards max 520px

ACCESSIBILITY
  - Response options are HTML buttons with full question context in label
  - Selected state: border + background + aria-selected
  - "Why This Matters" is button with aria-expanded
  - Progress announced: "Question 3 of 7"
  - Skip button: "Skip this question" accessible name
  - prefers-reduced-motion: instant content swap
  - VoiceOver: question text is first element focused after header
  - Dynamic Type supported up to XXXL
  - Keyboard: Tab between options, Enter to select, Backspace for back
```

---

## Appendix: Cross-Screen Motion Reference

```
MOTION COMPARISON — All Four Screens
──────────────────────────────────────────────

MORNING BRIEF
  Entry: 1.5s sequential reveal (greeting → ring → number → insight → pillars → rec)
  Adaptive: After 30 opens → 600ms instant reveal
  Reduce motion: instant appear, 200ms group fade

EVENING REFLECTION
  Entry: Instant (no animation)
  Check-in: 150ms border transition
  Wind-down play: audio cross-fade 500ms
  Temperature shift: 30 min ambient drift (imperceptible)
  Reduce motion: instant transitions

SLEEP STORY
  Entry: 200ms content fade, hypnogram trace 500ms left-to-right
  Night nav: 250ms slide left/right
  Vital sign sheet: 300ms slide up
  Metric tooltip: 150ms fade, 4s auto-dismiss
  Reduce motion: no trace, instant data, no slide

QUESTION FLOW
  Entry: 200ms cross-fade between questions
  Question text: 8px upward drift during transition
  Options: 50ms stagger after question text
  "Why This Matters": 200ms height expansion
  Midpoint: 300ms fade in, 2s hold, 300ms fade out
  Reduce motion: 100ms instant content swap
```

---

## Appendix: Implementation Notes

```
IMPLEMENTATION PRIORITY (recommended order)
──────────────────────────────────────────────
  1. Question Flow — Most reusable component. Powers all assessments.
     Build first. Test with all 5 assessment types.
  2. Morning Brief — Core daily screen. The signature moment.
     Score hero component required. Recommendation card component.
  3. Sleep Story — Most complex screen. Hypnogram rendering.
     Canvas/SVG component. Metric interaction system.
  4. Evening Reflection — Dark mode variant. Check-in logic.
     Pre-population from prior data. Wind-down audio integration.

KEY COMPONENTS NEEDED (extracted from all 4 screens)
  - Score Hero (ring + number + label + trend + animation)
  - Evidence Badge (3 levels: High/Moderate/Emerging)
  - Recommendation Card (left border, icon, text, CTA)
  - Pillar Row (4 column, bars, labels, context words)
  - Hypnogram (Canvas/SVG, 5-stage colors, trace animation)
  - Metric Card (label + value + bar, tappable)
  - Vital Sign Card (name + value + trend, tappable, horizontal scroll)
  - Question Card (full-width, border states, tap to select)
  - Progress Bar (thin, accent fill, no animation)
  - Check-in Button Group (3-4 options, border states, pre-population)
  - Wind-down Card (play button, alternatives, background playback indicator)
  - Context Tag (accent-subtle bg, tappable for insight tooltip)

DARK MODE COMPATIBILITY
  All 4 screens have light and dark variants.
  Evening Reflection is dark-only (appears only after 7 PM).
  Color mappings use VISUAL_IDENTITY_SYSTEM.md tokens throughout.
  No hardcoded hex values — use CSS custom properties.
```

---

*End of High-Fidelity Screen Specifications*
