# SLEEPWISE — UI BLUEPRINT MASTER

**Status:** Pre-Visual Design — Structural Specification  
**Document Type:** Screen Blueprint Catalog  
**Last Updated:** June 2026  

**Purpose:** This document specifies every screen in SleepWise before any visual mockup is created. Each blueprint defines structure, behavior, states, and transitions — not colors, not CSS, not code.

---

## Blueprint Index

| ID | Screen | Phase | Type |
|-----|--------|-------|------|
| BP-01 | Landing | MVP | System |
| BP-02 | Authentication | MVP | System |
| BP-03 | Onboarding | MVP | Flow |
| BP-04 | Morning Brief | MVP | Core |
| BP-05 | Assessment Hub | MVP | Core |
| BP-06 | Question Flow | MVP | Core |
| BP-07 | Loading Analysis | MVP | System |
| BP-08 | Sleep Story | MVP | Core |
| BP-09 | Recovery Journey | MVP | Core |
| BP-10 | Evidence | MVP | Core |
| BP-11 | Body Impact | Ph2 | Core |
| BP-12 | Knowledge Hub | Ph1 | Core |
| BP-13 | Article Reader | Ph1 | Core |
| BP-14 | Dashboard | MVP | Core |
| BP-15 | History | MVP | Core |
| BP-16 | Reports | Ph1 | Core |
| BP-17 | Settings | MVP | System |
| BP-18 | Profile | MVP | System |
| BP-19 | Subscription | MVP | System |
| BP-20 | Notification Center | Ph1 | System |
| BP-21 | Help | MVP | System |
| BP-22 | PDF Export | Ph2 | System |
| BP-23 | 404 | MVP | Utility |
| BP-24 | Maintenance | MVP | Utility |
| BP-25 | Loading | MVP | Utility |
| BP-26 | Offline | MVP | Utility |
| BP-27 | Success | MVP | Utility |

---

## BP-01 — Landing

### Specification

```
PURPOSE          First impression. Communicate the product philosophy
                 before asking for anything. No sign-up wall.

EMOTIONAL GOAL   From skepticism to intrigue. "This is different."

INFORMATION PRIORITY
    1. Product philosophy (one sentence)
    2. Visual atmosphere (abstract illustration or ambient gradient)
    3. Value signals (3pillars, worded as benefits)
    4. Entry action (single CTA: "Begin")

COMPONENT ORDER (top to bottom)
    [
      Status bar (system default, transparent background),
      Full-screen container (bg-base, centered content),
      Brand wordmark (top center, small, warm),
      Vertical spacer (48px),
      Abstract illustration or ambient gradient (centered, 60% vw max),
      Vertical spacer (32px),
      Headline (serif, large, centered): "Your sleep, finally understood.",
      Body (sans, centered, max 360px wide): One sentence value prop.
      Vertical spacer (24px),
      3-pillar row (compact, icon + label + one-liner each):
        Pillar 1: "Data with purpose" / "Every metric has meaning"
        Pillar 2: "Science you can trust" / "Every claim is sourced"
        Pillar 3: "Privacy by design" / "Your data belongs to you"
      Vertical spacer (32px),
      Primary button: "Begin" (centered, full-width, max 320px),
      Text link: "Already have an account? Sign in"
        (centered, caption size, text-secondary),
    ]

INTERACTION FLOW
    1. App opens → ambient gradient begins slow pulsing (1 cycle / 3s)
    2. Text and elements fade in sequentially (200ms stagger)
    3. User taps "Begin" → transitions to Onboarding (BP-03)
    4. User taps "Sign in" → transitions to Authentication (BP-02)

TRANSITION IN      Fade in (500ms).
TRANSITION OUT     Fade out + scale content slightly (300ms, ease-out).

EMPTY STATE        N/A — screen has no dynamic data.

ERROR STATE        N/A — screen has no network dependency.

ACCESSIBILITY
    - All text meets WCAG AA
    - Buttons have 48pt minimum height
    - Illustration has no essential information (decorative only)
    - Screen reader reads headline as first element
    - Reduce motion: no pulsing gradient, static only

MOBILE              Full-screen. Centered content, 24px margins.
                    Illustration at 40% vw max. Single column.

DESKTOP             Centered content box (max 480px width).
                    Larger illustration (50% vh max).
                    Background may show subtle texture.

IMPLEMENTATION NOTES
    - No authentication required for this screen
    - This is the only screen without bottom navigation
    - "Begin" creates anonymous session if no sign-in
    - Load time target: < 1.5s (preload assets on splash)
    - No video backgrounds (battery, performance)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                                                        │
│                     SleepWise                          │
│                      wordmark                          │
│                                                        │
│                                                        │
│                   ┌──────────────┐                     │
│                   │              │                     │
│                   │  abstract    │                     │
│                   │  illustration│                     │
│                   │  or gradient │                     │
│                   │              │                     │
│                   │              │                     │
│                   └──────────────┘                     │
│                                                        │
│            Your sleep, finally understood.              │
│                                                        │
│     ┌─────┐   ┌──────────┐   ┌───────────────────┐   │
│     │icon1│   │   icon2  │   │      icon3        │   │
│     │Data │   │  Science │   │     Privacy       │   │
│     │with │   │ you can  │   │       by          │   │
│     │purpose│  │  trust  │   │     design        │   │
│     └─────┘   └──────────┘   └───────────────────┘   │
│                                                        │
│                   ┌──────────────┐                     │
│                   │              │                     │
│                   │    Begin     │                     │
│                   │              │                     │
│                   └──────────────┘                     │
│                                                        │
│              Already have an account? Sign in           │
│                                                        │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-02 — Authentication

### Specification

```
PURPOSE          Authenticate user with minimum friction.
                 Passwordless by default (magic link).

EMOTIONAL GOAL   Welcomed, not interrogated. "This takes 10 seconds."

INFORMATION PRIORITY
    1. Title ("Welcome back" or "Create your account")
    2. Input (email or phone — single field)
    3. CTA ("Send magic link" or "Continue")
    4. Alternative methods (Apple, Google)
    5. Privacy reassurance (one line)

COMPONENT ORDER
    [
      Back button (top-left, chevron),
      Title (serif, large, centered): "Welcome" or "Create your account",
      Subtitle (sans, centered, text-secondary): One line context.
      Vertical spacer (32px),
      Single input field (email, full-width, labeled),
      Vertical spacer (16px),
      Primary button: "Send magic link" or "Continue",
      Vertical spacer (24px),
      Divider with text: "or" (thin line + centered text),
      Social sign-in buttons (Apple, Google — icon + label),
      Vertical spacer (24px),
      Privacy text (caption, centered, text-tertiary):
        "No passwords to remember. Your data is encrypted."
    ]

INTERACTION FLOW
    1. Enter email → tap "Send magic link"
    2. Button changes to "Sent!" with checkmark (1.5s)
    3. User opens email, taps magic link → app opens, authenticated
    4. If app cannot open link → fallback: "Enter code sent to email"
    5. Social sign-in: Apple/Google OAuth flow

TRANSITION IN      Slide up from bottom (300ms, ease-out).
TRANSITION OUT     Slide down (200ms, ease-in).

EMPTY STATE        N/A.

ERROR STATE
    Error 1 — Invalid email:
      Input border shifts to muted terracotta.
      Text below input: "Please enter a valid email address."
      No shaking or pulsing.
    Error 2 — Network failure:
      Inline message below button:
      "Connection interrupted. Check your network and try again."
      Button remains tappable.

ACCESSIBILITY
    - Email input has auto-capitalize off, autocorrect off
    - Magic link: support for Universal Links (iOS) / App Links (Android)
    - Social buttons have visible labels (not icon-only)
    - Screen reader: label + hint on input field
    - Keyboard type: email (with @ and . accessible)

MOBILE              Full-screen. Single column. Keyboard
                    pushes content up (scroll to keep CTA visible).

DESKTOP             Centered card (max 400px). No background change.

IMPLEMENTATION NOTES
    - Magic link expires in 15 minutes
    - Rate limit: 3 attempts per email per 5 minutes
    - Social sign-in returns to same screen if cancelled
    - No password creation flow — passwordless only
    - Session token stored securely (HTTP-only cookie or keychain)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│ < back                                                │
│                                                        │
│                                                        │
│              Create your account                        │
│                                                        │
│        Enter your email to get started.                │
│        We'll send you a magic link — no password       │
│        needed.                                         │
│                                                        │
│                                                        │
│        ┌──────────────────────────────────────┐        │
│        │                                      │        │
│        │      Email                          │        │
│        │                                      │        │
│        └──────────────────────────────────────┘        │
│                                                        │
│        ┌──────────────────────────────────────┐        │
│        │                                      │        │
│        │        Send magic link              │        │
│        │                                      │        │
│        └──────────────────────────────────────┘        │
│                                                        │
│        ──────── or ────────                            │
│                                                        │
│        ┌──────────────────────────────────────┐        │
│        │  [apple icon]  Continue with Apple   │        │
│        └──────────────────────────────────────┘        │
│        ┌──────────────────────────────────────┐        │
│        │  [google icon]  Continue with Google │        │
│        └──────────────────────────────────────┘        │
│                                                        │
│     No passwords to remember. Your data is encrypted.  │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-03 — Onboarding

### Specification

```
PURPOSE          Introduce the product, connect device, collect
                 basic profile, set expectations for first night.

EMOTIONAL GOAL   Prepared, not overwhelmed. The onboarding feels
                 like someone setting up a guest room for you.

INFORMATION PRIORITY
    Step 1: Product philosophy (3 screens, one idea each)
    Step 2: Device connection (choose wearable)
    Step 3: Permissions (granular, user chooses)
    Step 4: Basic profile (name, age, timezone, wake goal)
    Step 5: Chronotype (5 quick questions)
    Step 6: First night expectations

COMPONENT ORDER (per step)
    [
      Progress indicator (thin bar, top, 3px height),
      Back button (top-left, visible after step 1),
      Step content (centered, varies by step),
      Illustration or device icon (step-dependent),
      Headline (serif, large),
      Body (sans, centered),
      Action (button or device selector or input),
      "Skip" link (bottom, text-tertiary, only for non-essential steps)
    ]

INTERACTION FLOW
    Step 1: 3 screen carousel, swipable + dot indicators
      - Screen 1: "Your sleep, finally understood."
      - Screen 2: "Personalized guidance — not generic tips."
      - Screen 3: "Privacy by design — your data stays yours."
      CTA after screen 3: "Set up your SleepWise"
    
    Step 2: Device selection
      - Horizontal scroll of device cards (Apple Health, Oura,
        Whoop, Garmin, Fitbit, Manual)
      - Tap card → opens device-specific permission flow
      - Multi-select allowed (connected devices are additive)
      - "Skip device" available (manual logging mode)
    
    Step 3: Permissions (within device flow)
      - List of data types SleepWise will access
      - Each with toggle (user can granularly allow/deny)
      - "Sleep schedule" | "Heart rate" | "HRV" | "Respiratory"
      - Primary CTA: "Allow selected" | "Skip for now"
    
    Step 4: Profile
      - Name (text input, autofocus)
      - Age range (picker: 18–29, 30–44, 45–59, 60+)
      - Timezone (auto-detected, editable)
      - Optional: "What time do you usually wake?"
        (time picker, sets initial smart alarm context)
    
    Step 5: Chronotype (simplified MEQ, 5 questions, one per screen)
      (See BP-06 Question Flow for interaction pattern)
    
    Step 6: First night screen
      - Illustration (abstract night/rest)
      - Headline: "You're all set."
      - Body: "Sleep as you normally do tonight. We'll have
        your first Sleep Score waiting when you wake up."
      - CTA: "I'm ready" → navigates to Morning Brief (BP-04)
        in "first night waiting" empty state

TRANSITION IN      Fade in (300ms).
TRANSITION OUT     Fade out (200ms).
WITHIN STEP        Content cross-fade (150ms).

EMPTY STATE        N/A.

ERROR STATE
    Device connection fails:
      "We couldn't connect to [device name]. Tap to retry."
      Alternative CTA: "Continue without device"

ACCESSIBILITY
    - Carousel dots accessible as swipe + page indicator
    - Device cards tappable with VoiceOver
    - Chronotype questions use button group (not picker wheels)
    - Allow skip with confirmation on any step
    - Full onboarding can be restarted from Settings

MOBILE              Vertical scroll per step. Progress bar at top.
                    Full-width cards for device selection.

DESKTOP             Centered column (max 480px). Same flow.

IMPLEMENTATION NOTES
    - Onboarding is replayable from Settings
    - Progress is saved per step (crash recovery)
    - Device connection uses HealthKit / Health Connect APIs
    - Chronotype responses stored and refined later via ML
    - Total time target: < 3 minutes for full flow
```

### Wireframe (Step 6 — First Night)

```
┌──────────────────────────────────────────────────────┐
│ ○ ○ ○ ○ ○ ○ (progress: step 6 of 6)                  │
│                                                        │
│                                                        │
│                                                        │
│                   ┌──────────────┐                     │
│                   │              │                     │
│                   │   abstract   │                     │
│                   │  night rest  │                     │
│                   │ illustration │                     │
│                   │              │                     │
│                   └──────────────┘                     │
│                                                        │
│                                                        │
│                 You're all set.                         │
│                                                        │
│        Sleep as you normally do tonight.               │
│        We'll analyze your data and have                │
│        your first Sleep Score waiting                  │
│        when you wake up.                               │
│                                                        │
│                                                        │
│                                                        │
│                   ┌──────────────┐                     │
│                   │              │                     │
│                   │  I'm ready   │                     │
│                   │              │                     │
│                   └──────────────┘                     │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-04 — Morning Brief

### Specification

```
PURPOSE          Core daily screen. The user's first interaction
                 with the product each day. Presents Sleep Score,
                 one insight, and one recommendation.

EMOTIONAL GOAL   Grounded, oriented, cared for. The calmest moment
                 in the user's digital day.

INFORMATION PRIORITY
    1. Greeting (user's name, serif, warm)
    2. Sleep Score (large numeric, serif, centered, revealed slowly)
    3. Trend indicator (direction vs. baseline, compact)
    4. Score ring (thin decorative ring, soft neumorphism)
    5. Insight (one sentence, plain language)
    6. 4-pillar breakdown (Duration, Quality, Recovery, Routine)
    7. Recommendation (one card, one action)
    8. Readiness gauge (compact, secondary)

COMPONENT ORDER
    [
      Ambient time/weather (optional integration, top edge, small),
      Greeting: "Good morning, [name]." (serif, h1, centered),
      Vertical spacer (16px),
      Score reveal container (centered):
      [
        Score ring (3px stroke, partial fill),
        Score number (numeric-lg, serif, centered inside ring),
        "Sleep Score" label (overline, centered, below number),
        Trend indicator (arrow + text, compact, below label),
      ],
      Vertical spacer (16px),
      Insight text (sans, body, centered, max 320px wide),
      Vertical spacer (24px),
      4-pillar row (evenly spaced, horizontal):
      [
        Pillar 1: Duration / value / bar indicator,
        Pillar 2: Quality / value / bar indicator,
        Pillar 3: Recovery / value / bar indicator,
        Pillar 4: Routine / value / bar indicator,
      ],
      Vertical spacer (24px),
      Recommendation card (bg-surface, left accent border):
      [
        Icon (top-left),
        Headline: "Tonight's recommendation" (h4, semibold),
        Body: personalized recommendation text (sans, body),
        Evidence badge (right-aligned, "● High"),
        CTA: "I'll try it" (tertiary button, text-style),
      ],
      Vertical spacer (16px),
      Readiness gauge (compact arc or bar):
      [
        "Today's Readiness" label,
        Value / total, brief context text,
      ],
    ]

INTERACTION FLOW
    Morning entry (first open before noon):
      1. App opens (or notification tapped)
      2. Greeting appears immediately (0ms)
      3. Score ring traces (700ms), number counts up (600ms)
      4. Haptic at score completion
      5. Insight fades in (200ms)
      6. Pillars slide up (staggered, 300ms each, 60ms gap)
      7. Recommendation card fades in (300ms)
    
    Afternoon/evening entry:
      Opens to Dashboard (BP-14) instead.
      Small notification chip at top: "Your morning score: 84"

TRANSITION IN      See entry sequence above — 1.5s total reveal.
TRANSITION OUT     Content cross-fades to next screen (150ms).

EMPTY STATE
    First night — no data yet:
      "Welcome to SleepWise. Your first score will appear
       here after your first night of sleep."
      Illustration of moon/rest (abstract).
    
    Device disconnected:
      "We haven't received data from your device.
       Tap to check the connection."
      Large device icon + reconnect CTA.

ERROR STATE
    Score computation failed:
      "Something interrupted your sleep analysis.
       Your raw data is safe. We'll retry shortly."
      No action needed — auto-retry.
    
    No data from device:
      "Your device didn't record sleep data last night.
       This can happen if the device was charging or
       not worn. No data lost."

ACCESSIBILITY
    - Score number is announced as "Your Sleep Score: 84"
      by screen reader (not digit-by-digit)
    - Ring fill has no essential information (number is primary)
    - Recommendation CTA must be tappable (44pt min)
    - Reduce motion: score appears instantly, no count-up
    - Greeting supports Dynamic Type up to XXXL

MOBILE              Full-screen. Content centered and scrollable.
                    Score ring at 200×200px max.
                    Pillars wrap to 2×2 on very narrow screens.

DESKTOP             Centered column (max 480px). Score ring at
                    280×280px. Ambient data in top bar.

IMPLEMENTATION NOTES
    - Pre-compute score before user wakes (push notification
      triggers data fetch)
    - Offline: use last cached score, show "offline" indicator
    - Recommendation changes daily (not per-session)
    - User can dismiss recommendation (swipe left)
    - 4-pillar breakdown uses different accent per pillar
      from data viz palette
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│               Good morning, Alex.                      │
│                                                        │
│                                                        │
│                    ┌──────┐                            │
│                    │      │                            │
│                    │  84  │                            │
│                    │      │                            │
│                    └──────┘                            │
│                 Sleep Score                            │
│                    ▲ +5 vs avg                         │
│                                                        │
│         Your HRV recovered well last night.             │
│       It's 8% above your 30-day average — your         │
│                best in 2 weeks.                        │
│                                                        │
│    ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐            │
│    │7h 12m│  │  82% │  │  76% │  │  83% │            │
│    │Duration│ │Quality│  │Recovry│  │Routine│           │
│    └──────┘  └──────┘  └──────┘  └──────┘            │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │ ⋮ Tonight's Recommendation                │        │
│    │                                          │        │
│    │ "Your data shows alcohol within 3h of   │        │
│    │  bed drops your recovery by 14 points.  │        │
│    │  Try moving your last drink earlier."   │ ● High  │
│    │                                          │        │
│    │ [I'll try it]                            │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    Today's Readiness: 78/100                            │
│    Moderate recovery — normal day ahead                 │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-05 — Assessment Hub

### Specification

```
PURPOSE          Central location for all clinical and contextual
                 assessments (ISI, ESS, chronotype, health context).

EMOTIONAL GOAL   Proactive health self-monitoring, not medical testing.
                 "Let's see how you're doing — no pressure."

INFORMATION PRIORITY
    1. Page title ("Sleep Health Check")
    2. Next due assessment (highlighted, CTA)
    3. Completed assessments (compact list, scores + dates)

COMPONENT ORDER
    [
      Page title: "Sleep Health Check" (serif, h2),
      Body: "Regular check-ins help us track your progress.
             Complete them at your own pace." (sans, body-sm),
      Vertical spacer (24px),
      Due assessment card (bg-surface, left accent border):
      [
        Headline: "Your quarterly check-in is due" (h4),
        Description: "Insomnia Severity Index · 2 minutes",
        "Why this matters" tooltip text,
        CTA: "Begin check-in" (primary button),
        "Skip this time" (text link, secondary),
      ],
      Vertical spacer (32px),
      Completed assessments list:
      [
        Section label: "History" (overline),
        Assessment row (tappable):
          Name / Date completed / Score / Trend arrow
        Assessment row:
          Name / Date completed / Score / Trend arrow
        Assessment row:
          Name / Date completed / Score / Trend arrow
      ],
      Vertical spacer (16px),
      Text link: "View all assessment history"
    ]

INTERACTION FLOW
    1. Tap "Begin check-in" → opens Question Flow (BP-06)
    2. Tap completed assessment → opens result summary
    3. "Skip this time" → dismisses due card, shows next due date

TRANSITION IN      Fade in (200ms). Cards stagger (60ms each).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE
    No assessments completed:
      "No check-ins yet. Your first one helps us understand
       your sleep patterns better. It takes about 2 minutes."

ERROR STATE
    Failed to load assessment data:
      "Your assessment history is temporarily unavailable."
      Refresh CTA.

ACCESSIBILITY
    - Assessment durations are announced (e.g., "2 minutes")
    - Tappable rows have disclosure indicator
    - "Skip this time" is accessible as button (not just text)

MOBILE              Vertical scroll. Full-width cards.

DESKTOP             Max width 560px. Two-column layout for history.

IMPLEMENTATION NOTES
    - Quarterly cadence: ISI and ESS every 3 months
    - Chronotype done once (repeat if user declines result)
    - Health context updated annually or on trigger
    - Assessment reminders are separate from daily notifications
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                Sleep Health Check                      │
│                                                        │
│        Regular check-ins help us track your            │
│        progress. Complete them at your own pace.       │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  Your quarterly check-in is due           │        │
│    │                                          │        │
│    │  Insomnia Severity Index · 2 minutes     │        │
│    │  "Helps us understand your sleep         │        │
│    │   patterns over time"                    │        │
│    │                                          │        │
│    │  ┌────────────────────────────────┐      │        │
│    │  │       Begin check-in          │      │        │
│    │  └────────────────────────────────┘      │        │
│    │                  Skip this time          │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    ─── History ───                                     │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  Chronotype Assessment        >          │        │
│    │  June 2026 · Evening Chronotype          │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  Epworth Sleepiness Scale      >         │        │
│    │  May 2026 · Score: 6 (normal)            │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│           View all assessment history                   │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-06 — Question Flow

### Specification

```
PURPOSE          Display one assessment question at a time.
                 Collect response and advance to next question.
                 Compatible with ISI, ESS, chronotype, and custom.

EMOTIONAL GOAL   Reflective, not interrogated. The pace of a
                 conversation, not a form.

INFORMATION PRIORITY
    1. Question number and total (subtle progress)
    2. Question text (large, primary)
    3. Response options (card-style, vertical list)
    4. "Why this matters" (collapsible, optional)
    5. Navigation (back, skip if allowed)

COMPONENT ORDER
    [
      Progress bar (thin, top, 3px, bg-base track, accent fill),
      Question counter (caption, text-tertiary): "3 of 7",
      Back button (top-left, chevron, text-tertiary),
      Vertical spacer (48px),
      Question text (h2, sans, text-primary, centered or left),
      Vertical spacer (8px),
      "Why this matters" expander (text-secondary, small):
      [
        Collapsed: "Why this matters" (text link, small),
        Expanded: 1-2 sentence explanation + optional evidence badge,
      ],
      Vertical spacer (24px),
      Response options (list, vertical, full-width):
      [
        Option 1 (card, border-default, 56px height):
          Label text (sans, body, text-primary),
          (selected: border shifts to accent),
        Option 2,
        Option 3,
        Option 4 (if applicable),
        Option 5 (if applicable),
      ],
      Vertical spacer (32px),
      "Skip" link (centered, caption, text-tertiary, optional),
    ]

INTERACTION FLOW
    1. Question appears (content cross-fade from previous)
    2. User reads question
    3. User taps option → option highlights (selected state)
    4. Progress bar advances slightly
    5. 300ms pause (user sees their selection)
    6. Next question cross-fades in
    7. Repeat until last question
    8. After last selection → transitions to result or completion

    Back navigation:
      Tap back → previous question with answer preserved
      User can change answer → new selection updates stored value

TRANSITION IN      Content cross-fade (150ms). No slide.

TRANSITION OUT     Content cross-fade (150ms).

EMPTY STATE        N/A.

ERROR STATE
    Response not saved (rare — offline):
      "Your response couldn't be saved. It will sync
       when you're back online."
      No data loss — retry on reconnection.

ACCESSIBILITY
    - Options are buttons (not list items)
    - Selected state announced: "Selected: [option text]"
    - Progress announced as "Question 3 of 7"
    - Screen reader: question text is first element after header
    - "Why this matters" expander announced as button
    - Back navigation preserved

MOBILE              Single question per screen, full height.
                    Response options fill available space.
                    Progress bar at top edge.

DESKTOP             Centered column (max 560px). Same flow.

IMPLEMENTATION NOTES
    - Questions load from local JSON (no network needed)
    - Responses stored locally, synced when online
    - Each assessment type has its own question bank
    - Adaptive routing: answers can skip/redirect question flow
    - Timer optional (ISI has no timer; user-paced)
    - Crash recovery: resume from last answered question
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│ ████████████░░░░░░░░░░   3 of 7                      │
│ <                                                      │
│                                                        │
│                                                        │
│                                                        │
│     During the past 2 weeks, how often have you        │
│     had trouble falling asleep within 30 minutes?      │
│                                                        │
│     Why this matters >                                 │
│                                                        │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │                                          │        │
│    │  Not during the past 2 weeks             │        │
│    │                                          │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │                                          │        │
│    │  Less than once a week                   │        │
│    │                                          │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │                                          │        │
│    │  Once or twice a week                    │        │
│    │                                          │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │                                          │        │
│    │  Three or more times a week              │        │
│    │                                          │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│                                                        │
│                   Skip this question                    │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-07 — Loading Analysis

### Specification

```
PURPOSE          Shown when the system is analyzing sleep data,
                 generating a report, or processing an assessment.
                 The user is waiting — this screen holds space calmly.

EMOTIONAL GOAL   Patient, not anxious. The waiting itself feels
                 like a restful pause.

INFORMATION PRIORITY
    1. Pulsing indicator (ring or ambient shape)
    2. Status text (updates every 5 seconds)
    3. Estimated duration (optional, text only)

COMPONENT ORDER
    [
      Centered container:
      [
        Breathing ring (60×60px, accent-default, 2px stroke,
          pulsing at 6 breaths/min — 3s inhale, 3s exhale),
        Vertical spacer (24px),
        Status text (sans, body, text-secondary, centered):
          "Analyzing your heart rate variability..."
        (text changes every 5 seconds through a cycle of 4 messages),
      ],
    ]

    Status message cycle:
      "Analyzing your heart rate variability..."
      "Comparing to your baseline..."
      "Looking at your sleep architecture..."
      "Preparing your morning brief..."
      (repeats from start if still loading after 20 seconds)

INTERACTION FLOW
    User waits. No action required.
    System completes → auto-navigate to result screen.
    No cancel button — user should not need to cancel.

TRANSITION IN      Fade in (300ms). Ring begins pulsing immediately.
TRANSITION OUT     Content cross-fade to destination (200ms).

EMPTY STATE        N/A.

ERROR STATE
    Analysis failed:
      Status text changes: "Analysis encountered an
      interruption. Your data is safe. Retrying..."
      Ring continues pulsing (no change in behavior).
      Auto-retry up to 3 times.
      After 3 failures: "We couldn't complete the analysis.
      Tap to try again." with retry CTA.
      User can dismiss to return to previous screen.

ACCESSIBILITY
    - Status text announced by screen reader on each change
    - "Loading" is announced as "Analyzing your sleep data"
    - Reduce motion: ring is static, text updates only
    - No time estimate announced (avoid pressure)

MOBILE              Full-screen. Centered. Nothing else visible.

DESKTOP             Same. Centered. Background may show subtle
                    ambient texture.

IMPLEMENTATION NOTES
    - Loading analysis should rarely exceed 10 seconds
      (pre-compute where possible)
    - Status text changes are exact (not "almost done")
    - No progress percentage ever
    - No spinner ever
    - Pulse animation uses CSS animation (no JS timer)
    - Battery-aware: reduce animation rate if low power
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│                        ┌──┐                            │
│                        │  │                            │
│                        │  │  ← breathing ring          │
│                        │  │    (pulses gently)         │
│                        └──┘                            │
│                                                        │
│                                                        │
│         Analyzing your heart rate variability...        │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-08 — Sleep Story

### Specification

```
PURPOSE          Detailed view of a single night's sleep.
                 Shows hypnogram, all metrics, and context.

EMOTIONAL GOAL   Fascinated by the night's story. "I can see
                 exactly what happened while I was asleep."

INFORMATION PRIORITY
    1. Date label ("Last Night" or specific date)
    2. Hypnogram (sleep stages timeline, full-width)
    3. Key metrics row (TST, SOL, WASO, SE)
    4. Vital signs (HRV, resting HR, respiratory rate, temp)
    5. Stage breakdown (N1, N2, N3, REM — percentages + minutes)
    6. Context tags (user-logged factors: caffeine, alcohol, etc.)
    7. Comparison (vs. 7-day or 30-day average)
    8. Related insight (if applicable)

COMPONENT ORDER
    [
      Page title: "Sleep Story" (serif, h2),
      Date: "Jun 28, 2026" (caption, text-secondary),
      Vertical spacer (16px),
      Hypnogram container (full-width, 120px height):
      [
        Timeline axis (hours from bedtime to waketime),
        Colored bands (N1, N2, N3, REM, Wake — stacked vertically,
          each with distinct muted color from data viz palette),
        Current time indicator (vertical line, if viewing in real-time),
      ],
      Vertical spacer (16px),
      Metric row (4 columns, equal width):
      [
        Metric: TST / 7h 12m / label: "Duration",
        Metric: SOL / 14m / label: "Fall asleep",
        Metric: WASO / 22m / label: "Awake",
        Metric: SE / 88% / label: "Efficiency",
      ],
      Vertical spacer (24px),
      Vital signs row (horizontal scroll, cards):
      [
        Card: HRV / 38ms / "above average" / trend,
        Card: Resting HR / 58 bpm / "below average" / trend,
        Card: Resp rate / 16 /min / "normal" / trend,
        Card: Body temp / 35.8°C / "stable" / trend,
      ],
      Vertical spacer (16px),
      Stage breakdown (4 bars, horizontal):
      [
        Bar: N3 / 1h 48m / 25% of total / accent color,
        Bar: REM / 1h 36m / 22% of total / accent color,
        Bar: N2 / 3h 12m / 44% of total / accent color,
        Bar: N1 / 24m / 5% of total / accent color,
      ],
      Vertical spacer (16px),
      Context tags section:
      [
        "What affected your sleep" (overline),
        Tag row: Caffeine (12h) / Alcohol (1 drink) / Stress (High)
          (Each tag: bg accent-subtle, text-sm, rounded)
      ],
      Comparison strip:
      [
        "vs. your 7-day average" (overline),
        Mini comparison: TST +12m / HRV +4ms / REM +2%
          (positive in text-primary, negative in text-secondary)
      ],
    ]

INTERACTION FLOW
    1. Tap hypnogram → expand to full-screen timeline
    2. Tap metric → show detail tooltip (definition + value context)
    3. Tap vital sign card → expand to trend chart (7 days)
    4. Swipe left/right → navigate between nights

TRANSITION IN      Fade in (200ms). Hypnogram renders left to right
                    (500ms trace animation).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE        "No sleep data for this date."
                   (standard empty state pattern)

ERROR STATE        Hypnogram data partial:
                     "We have partial data for this night.
                      Some metrics may be unavailable."
                     Show available data, grey-out missing sections.

ACCESSIBILITY
    - Hypnogram: described as text summary
      ("You spent 25% of the night in deep sleep...")
    - Metric row: announced as individual values
    - Swipe navigation: also accessible via left/right arrows
    - Charts have data table fallback for screen readers

MOBILE              Vertical scroll. Hypnogram full-width (100vw).
                    Vital signs in horizontal scroll (snap).
                    Stage breakdown as compact bars.

DESKTOP             Hypnogram at 100% width with min 400px height.
                    Vital signs in 2×2 grid (no horizontal scroll).
                    Side-by-side comparison panel.

IMPLEMENTATION NOTES
    - Hypnogram rendered via Canvas or SVG (not DOM elements)
    - Touch on hypnogram shows tooltip with exact time and stage
    - Night-to-night swipe uses pagination (not infinite scroll)
    - Data is cached locally (available offline for 90 days)
    - Stage breakdown colors from data viz palette (not semantic)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                Sleep Story                             │
│              Jun 28, 2026                              │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  ████████████████████████████████████████│        │
│    │  ████░░░░████████████░░░░████████████░░░│        │
│    │  ████░░░░████████████░░░░██████████░░░░░│ hypno │
│    │  ██░░░░░░████████████░░░░████░░░░░░░░░░│ gram  │
│    │  23:00    01:00    03:00    05:00    06:48│       │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐            │
│    │7h 12m│  │ 14m  │  │ 22m  │  │ 88%  │            │
│    │Duration│  │Fallaslp│  │ Awake │  │Effcncy│           │
│    └──────┘  └──────┘  └──────┘  └──────┘            │
│                                                        │
│    ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐            │
│    │HRV   │  │HR    │  │RR    │  │Temp  │            │
│    │38ms  │  │58 bpm│  │16/min│  │35.8°C│            │
│    │+4 avg│  │-3 avg│  │normal│  │stable│            │
│    └──────┘  └──────┘  └──────┘  └──────┘            │
│                                                        │
│    ── Sleep Stages ──                                   │
│    N3 Deep    ████████████████████░░░░░░░  1h 48m      │
│    REM        ██████████████████░░░░░░░░░  1h 36m      │
│    N2 Light   ████████████████████████████  3h 12m     │
│    N1 Light   ██████░░░░░░░░░░░░░░░░░░░░░  24m         │
│                                                        │
│    ── What affected your sleep ──                      │
│    [Caffeine] [Alcohol] [Stress: High]                │
│                                                        │
│    ── vs. your 7-day average ──                        │
│    TST +12m    HRV +4ms    REM +2%                     │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-09 — Recovery Journey

### Specification

```
PURPOSE          Shows the user's recovery state — autonomic
                 readiness, sleep debt, HRV trend, and daily
                 guidance based on recovery status.

EMOTIONAL GOAL   Informed about their body's readiness.
                 "I know what kind of day to expect."

INFORMATION PRIORITY
    1. Readiness score (0–100, arc gauge)
    2. Recovery status label (Well-recovered / Moderate / Elevated need)
    3. HRV trend (line chart, 7-day)
    4. Sleep debt (accumulation chart)
    5. Guidance text (one sentence per recovery state)

COMPONENT ORDER
    [
      Page title: "Recovery Journey" (serif, h2),
      Vertical spacer (16px),
      Readiness gauge (centered, 180° arc):
      [
        Arc track (thin, border-default),
        Arc fill (accent color, proportional to score),
        Score number (centered within arc),
        "Readiness" label (below number),
      ],
      Status label (sans, semibold): "Well-recovered" / etc.,
      Vertical spacer (8px),
      Guidance text (sans, body, text-secondary):
        "Your body is ready for a normal day. Consider
         going easy on high-intensity exercise.",
      Vertical spacer (24px),
      HRV trend section:
      [
        "Heart Rate Variability" (overline),
        Mini line chart (7-day, thin line, 2px stroke),
        Context: "Trending up 8% this week",
      ],
      Sleep debt section:
      [
        "Sleep Debt" (overline),
        Debt bar (zero line centered, positive/negative bars):
          Current debt: 3.2 hours,
          Context: "Accumulated over the past week.
           Recovery would take 2 early nights.",
      ],
    ]

INTERACTION FLOW
    1. Tap readiness gauge → expand to see sub-scores
    2. Tap chart → expand to full-screen trend
    3. Guidance text updates based on recovery state
    4. Recovery state determined by: HRV + HR + sleep debt + subjective

TRANSITION IN      Fade in (200ms). Arc fills (400ms).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE
    "We need 3 nights of data to calculate your
     recovery baseline. Check back soon."

ERROR STATE
    "Recovery data is temporarily unavailable."
    Show cached data from last session if available.

ACCESSIBILITY
    - Readiness score announced as "Your readiness is 78 out of 100"
    - Arc gauge value available audibly (not visual-only)
    - Charts have data table fallback

MOBILE              Vertical scroll. Arc gauge at 160px diameter.
                    Charts full-width.

DESKTOP             Side-by-side layout: gauge + charts.
                    Larger arc (200px diameter).

IMPLEMENTATION NOTES
    - Recovery score computed from: HRV (40%), HR (20%),
      sleep debt (20%), subjective freshness (20%)
    - Sleep debt calculation uses rolling 14-day window
    - HRV trend shows 7-day by default, 30-day on expand
    - Guidance text varies by recovery band (3 bands)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│               Recovery Journey                         │
│                                                        │
│                    ┌──────┐                            │
│                   ╱  78   ╲                           │
│                  │  Read-  │  ← arc gauge              │
│                   ╲ iness ╱                            │
│                    └──────┘                            │
│                                                        │
│              Well-recovered                             │
│        Your body is ready for a normal day.             │
│     Consider going easy on high-intensity exercise.     │
│                                                        │
│    ── Heart Rate Variability ──                        │
│    ┌──────────────────────────────────────────┐        │
│    │    ╱╲    ╱╲    ╱╲    ╱╲    ╱╲             │        │
│    │   ╱  ╲  ╱  ╲  ╱  ╲  ╱  ╲  ╱  ╲           │  chart │
│    │  ╱    ╲╱    ╲╱    ╲╱    ╲╱    ╲          │        │
│    │ █████████████████████████████████████      │        │
│    │ M  T  W  T  F  S  S                       │        │
│    └──────────────────────────────────────────┘        │
│    Trending up 8% this week                             │
│                                                        │
│    ── Sleep Debt ──                                     │
│    │  debt: 3.2 hours                                  │
│    │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░█               │
│    │ ───────────────────────────────────── zero line   │
│    │ ██░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░             │
│    │ Accumulated over the past week.                   │
│    │ 2 early nights would bring this to zero.          │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-10 — Evidence

### Specification

```
PURPOSE          Display the scientific source behind a claim.
                 Three expandable layers: badge → citation → full source.

EMOTIONAL GOAL   Trusted, informed. "I can see exactly where this
                 information comes from."

INFORMATION PRIORITY
    1. Claim text (the original statement with evidence badge)
    2. Citation (title, authors, year, journal)
    3. Evidence strength (visual badge: High / Moderate / Emerging)
    4. Full source (PMID, DOI, link to study)

COMPONENT ORDER
    Layer 1 (Badge — inline with claim):
      [
        Claim text (sans, body),
        Evidence badge (colored dot + strength word, inline):
        [
          Dot (6px, evidence color),
          Label: "High" | "Moderate" | "Emerging",
        ],
      ],
    
    Layer 2 (Citation — expands on tap):
      [
        Citation title (sans, semibold, body-sm),
        "Published in [Journal], [Year]" (sans, caption),
        "Authors: [Last, First et al.]" (sans, caption),
        Evidence strength line with full label:
          "Evidence: High — Meta-analysis of 14 studies",
      ],
    
    Layer 3 (Full source — expands on tap):
      [
        PMID: [number],
        DOI: [doi],
        "View full study" (text link → in-app browser),
        "Copy citation" (text link),
      ],

INTERACTION FLOW
    1. User sees claim with badge inline ("● High")
    2. User taps badge → card expands (400ms) to show citation
    3. User taps "View full study" → opens in-app browser to PubMed/DOI
    4. User taps "Copy citation" → formats and copies to clipboard

TRANSITION IN      Card expands from center (400ms, ease-out).
TRANSITION OUT     Card collapses (200ms, ease-in).

EMPTY STATE        N/A — Evidence is only shown attached to a claim.

ERROR STATE
    Citation link failed:
      "Unable to open the study. You can copy the citation
       and search manually."
      Citation text remains available (no data lost).

ACCESSIBILITY
    - Badge color is accompanied by text ("High")
    - Expandable card has accessibility label for state
    - Citation text selectable (copy/paste)
    - In-app browser has standard accessibility (zoom, reader)

MOBILE              Evidence expands inline within the parent card.
                    Full-screen modal for in-app browser.

DESKTOP             Same. Evidence expands inline. Browser opens
                    as modal or split view (tablet).

IMPLEMENTATION NOTES
    - Citation data stored in local JSON (bundled with app)
    - Updated via OTA content updates (not app store submission)
    - PMIDs and DOIs validated at build time
    - Collection curated by scientific advisory board
    - Each citation has a unique ID referenced by insight/recommendation
    - Citation library is searchable from Settings
```

### Wireframe

```
LAYER 1 — BADGE ONLY (inline default state):

    Your data shows alcohol within 3h of bed
    drops your recovery by 14 points.         [● High]

────────────────────────────────────────────────────────────

LAYER 2 — EXPANDED (on tap):

    ┌──────────────────────────────────────────┐
    │  Your data shows alcohol within 3h of    │
    │  bed drops your recovery by 14 points.   │
    │                                          │ [● High]
    │  ──────────────────────────────────────  │
    │  Alcohol and sleep I: effects on normal  │
    │  sleep                                   │
    │  Published in Alcoholism: Clinical and   │
    │  Experimental Research, 2013             │
    │  Authors: Ebrahim, I. et al.             │
    │  Evidence: High — Systematic review of   │
    │  20 studies                              │
    │  ──                                      │
    │  [View full study]  [Copy citation]      │
    └──────────────────────────────────────────┘
```

---

## BP-11 — Body Impact

### Specification

```
PURPOSE          Show which body systems were affected by the
                 user's sleep patterns. Visual + text summary.

EMOTIONAL GOAL   Connected to their body. "I can feel what
                 my sleep does to my whole system."

INFORMATION PRIORITY
    1. Body silhouette (abstract line drawing, profile)
    2. Affected systems (highlighted organs with colored dots)
    3. System detail (text: what happened + why it matters)
    4. Evidence badge

COMPONENT ORDER
    [
      Page title: "Your Body, Last Night" (serif, h2),
      Vertical spacer (16px),
      Body illustration container (centered, 240px height):
      [
        Abstract body silhouette (single line, profile view,
          shoulder and neck visible),
        Highlight dots on affected systems:
          Brain (slate) / Heart (bronze) / Lungs (terracotta if AHI high)
        Each dot has a subtle glow (8px blur, system color),
      ],
      Vertical spacer (24px),
      System detail cards (vertical list):
      [
        Card 1: Brain (affected positively):
          Icon + "Your brain" + "Deep sleep was above average.
            Glymphatic clearance was likely well-supported."
          Evidence: "● Moderate" badge,
        
        Card 2: Heart (affected — needs attention):
          Icon + "Your heart" + "HRV was 12% below baseline.
            Your heart worked harder than usual last night."
          Evidence: "● High" badge,
        
        Card 3: Lungs (normal):
          Icon + "Your lungs" + "Respiratory rate was stable.
            No signs of breathing disruption."
          No badge (normal finding),
      ],
      "Learn more about your body's sleep response"
        (text link → Knowledge Hub article),
    ]

INTERACTION FLOW
    1. Tap body system (dot or silhouette) → scrolls to relevant card
    2. Tap card → expand detail (including evidence source)
    3. No animation on body illustration (static)

TRANSITION IN      Fade in (200ms). Cards stagger (60ms each).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE
    "Body insights need at least 3 nights of data.
     Check back after building your baseline."

ERROR STATE
    "Body system data is temporarily unavailable."
    (Rare — this screen depends on computed metrics)

ACCESSIBILITY
    - Body systems listed as text below illustration
    - Illustration has alt text:
      "Body diagram showing brain and heart activity"
    - Highlight colors are accompanied by text labels
    - Cards are announced with system name and status

MOBILE              Vertical scroll. Body illustration at 180px
                    height. Cards full-width.

DESKTOP             Side-by-side: illustration on left, cards on right.
                    Larger illustration (300px height).

IMPLEMENTATION NOTES
    - Body illustration is SVG (scales cleanly)
    - System highlighting determined by metric thresholds
      (not by ML — rule-based for Phase 1)
    - Phase 2: add animation (subtle pulse on affected systems)
    - Each system card links to relevant Knowledge Hub article
    - Only affected systems shown (never blank cards)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│             Your Body, Last Night                      │
│                                                        │
│                                                        │
│                 ┌──────────┐                           │
│                ╱    ●brain │                           │
│               │   ╱        │  ← abstract body drawing  │
│               │  ╱         │                           │
│               │ ●heart     │                           │
│                ╲           │                           │
│                 └──────────┘                           │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  🧠 Your Brain                           │        │
│    │  Deep sleep was above average.           │        │
│    │  Glymphatic clearance was likely         │ ● Mod. │
│    │  well-supported.                         │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  ❤️ Your Heart                           │        │
│    │  HRV was 12% below baseline. Your        │        │
│    │  heart worked harder than usual.         │ ● High │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  🫁 Your Lungs                           │        │
│    │  Respiratory rate was stable. No signs   │        │
│    │  of breathing disruption.                │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    Learn more about your body's sleep response >       │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-12 — Knowledge Hub

### Specification

```
PURPOSE          Central library of sleep science content.
                 Personalized feed + browse + saved collections.

EMOTIONAL GOAL   Curious, informed. "There's always something
                 new to learn about my sleep."

INFORMATION PRIORITY
    1. Personalized feed ("For You" — based on user's data)
    2. Top topic navigation (horizontal pills)
    3. Content cards (grid or list)

COMPONENT ORDER
    [
      Page title: "Knowledge Hub" (serif, h2),
      Search bar (input, full-width, placeholder: "Search sleep science..."),
      Topic scroll (horizontal, snap):
      [
        Pill: "For You" (active/default),
        Pill: "Sleep Science",
        Pill: "Circadian",
        Pill: "Stress",
        Pill: "Nutrition",
        Pill: "Exercise",
        Pill: "Sleep Disorders",
        Pill: "Mental Health",
      ],
      Vertical spacer (16px),
      "For You" section header: "Based on your recent patterns"
        (overline, left-aligned),
      Content grid (2 columns on large, single on small):
      [
        Card 1:
          Abstract illustration (top, 80px height, topic-color accent),
          Title (h4, semibold), "3 min read",
          Preview text (2 lines, text-secondary),
          Evidence badge if applicable,
        Card 2: same structure,
        Card 3: same structure,
        Card 4: same structure,
      ],
      Vertical spacer (24px),
      "Saved" section (if user has saved content):
      [
        Section header: "Saved" (overline),
        Horizontal scroll of saved cards,
      ],
    ]

INTERACTION FLOW
    1. Tap topic pill → filters content grid (no page navigation)
    2. Tap card → opens Article Reader (BP-13)
    3. Tap search → focus search bar, show recent searches
    4. Swipe topic pills → horizontal scroll
    5. Pull to refresh → content updates

TRANSITION IN      Fade in (200ms). Cards stagger (60ms each).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE
    No content in topic:
      "No articles yet for this topic. New content
       is added regularly."
    No saved content:
      "Save articles to read later by tapping the
       bookmark icon while reading."

ERROR STATE
    Content failed to load:
      "Content is temporarily unavailable.
       Check your connection and try again."

ACCESSIBILITY
    - Topic pills are buttons (accessibility trait: tab)
    - Cards have "Read article" as accessibility hint
    - Grid items navigable via arrow keys (TV focus)
    - Search has clear button

MOBILE              Single column grid. Topic pills horizontal
                    scroll (no wrap). Cards full-width.

DESKTOP             2-column grid. Topic pills wrap to 2 rows.
                    Sidebar for saved content if space.

IMPLEMENTATION NOTES
    - Content served via CDN with offline cache
    - "For You" personalization based on user's sleep data
      and reading history
    - Content tagged with topic, reading time, evidence strength
    - New content badge (small dot on topic pill if unseen)
    - Search indexes titles, previews, and tags
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                Knowledge Hub                          │
│                                                        │
│    ┌──────────────────────────────────────┐            │
│    │  Search sleep science...             │            │
│    └──────────────────────────────────────┘            │
│                                                        │
│    [For You] [Sleep Science] [Circadian] [Stress]...  │
│                                                        │
│    ── Based on your recent patterns ──                 │
│                                                        │
│    ┌────────────────┐  ┌────────────────┐             │
│    │   illustration  │  │   illustration │             │
│    │                 │  │                │             │
│    │  Why Your HRV  │  │  Understanding │             │
│    │  Matters       │  │  Sleep Debt    │             │
│    │  4 min read    │  │  3 min read    │             │
│    └────────────────┘  └────────────────┘             │
│    ┌────────────────┐  ┌────────────────┐             │
│    │   illustration  │  │   illustration │             │
│    │                 │  │                │             │
│    │  Alcohol &     │  │  Morning Light │             │
│    │  Sleep Arch.   │  │  & Circadian   │             │
│    │  5 min read    │  │  3 min read    │             │
│    │  ● High        │  │  ● High        │             │
│    └────────────────┘  └────────────────┘             │
│                                                        │
│    ── Saved ──                                         │
│    [card]  [card]  [card]  (horizontal scroll)        │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-13 — Article Reader

### Specification

```
PURPOSE          Full reading experience for Knowledge Hub content.
                 Editorial layout with inline data cards and citations.

EMOTIONAL GOAL   Immersed, learning. "I understand my sleep better."

INFORMATION PRIORITY
    1. Title (serif, editorial)
    2. Metadata (reading time, topic, evidence badge)
    3. Body content (serif text, generous leading)
    4. Inline data cards (user's own data, contextual)
    5. Inline citations (linked)
    6. Related content (bottom)

COMPONENT ORDER
    [
      Top bar: back arrow + "Article" label + save/bookmark icon,
      Full-width top illustration (abstract, topic-accent),
      Title (serif, h1, generous leading),
      Metadata row:
        Reading time: "4 min read" · Topic: "Sleep Science" · Evidence: "● High",
      Vertical spacer (16px),
      Body (serif, body-lg, 1.6 leading, 72 char max width):
      [
        Paragraph 1,
        Inline data card (bg-surface, 12px corner):
          "Your Data" header
          Personalized stat: "On nights you exercised,
           your HRV was 8% higher."
          Small chart or comparison bar,
        Paragraph 2,
        Pull quote (serif, italic, large, centered, bronze accent):
          "Sleep is the single most effective thing we can do
           to reset our brain and body health."
          — Matthew Walker, PhD
        Paragraph 3,
        Inline citation: "Reduced HRV is associated with
         cardiovascular risk [1]",
        Paragraph 4,
      ],
      "References" section (overline):
        [1] Citation text (caption, linked)
        [2] Citation text (caption, linked)
        Evidence badge at bottom,
      Vertical spacer (24px),
      One-tap action card:
        "Apply this to your sleep"
        Specific CTA based on article topic,
      Vertical spacer (16px),
      "Related" section:
        Horizontal scroll of 2-3 related article cards,
    ]

INTERACTION FLOW
    1. Scroll to read (natural, no scroll-jacking)
    2. Tap citation number → scroll to reference section
    3. Tap reference → open Evidence component (BP-10)
    4. Tap inline data card → expand with more detail
    5. Tap save → bookmark icon fills, content saved
    6. Tap related article → open new Article Reader

TRANSITION IN      Slide up from bottom (300ms, ease-out).
TRANSITION OUT     Slide down (200ms, ease-in).

EMPTY STATE        N/A — reader always has content.

ERROR STATE
    Content failed to load:
      "This article couldn't be loaded. Tap to retry."
      Minimal — full error card with retry.

ACCESSIBILITY
    - Body text adjustable via Dynamic Type
    - Citations are links (VoiceOver: "Reference 1, opens footnote")
    - Inline data cards announced as separate landmarks
    - Images have alt text
    - Pull quotes identified as quotations
    - References section is a proper list

MOBILE              Full-screen. Content left-aligned, 24px margins.
                    No sidebar. No sticky elements.

DESKTOP             Centered column (max 720px). Optional "on this page"
                    sidebar for longer articles (scroll-linked).

IMPLEMENTATION NOTES
    - Content is Markdown rendered to native components
    - Images loaded lazily, with blur placeholder
    - Reading progress indicator (thin bar at top, optional)
    - Offline: cached content available without connection
    - Inline data cards are dynamic (personalized per user)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│ < Article                                    [save]  │
│──────────────────────────────────────────────────────│
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │                                          │        │
│    │         abstract illustration             │        │
│    │                                          │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    Why Your HRV Matters                                │
│    for Your Sleep Recovery                             │
│                                                        │
│    4 min read · Recovery · ● High                      │
│                                                        │
│    Heart rate variability (HRV) is one of the           │
│    most powerful indicators of your body's              │
│    recovery state...                                    │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  YOUR DATA                               │        │
│    │  On nights you exercised, your HRV       │        │
│    │  was 8% higher than sedentary nights.    │        │
│    │  This is consistent with research on     │        │
│    │  exercise-mediated vagal tone.           │        │
│    │                                          │        │
│    │  Exercise nights: ██████████ 42ms        │        │
│    │  Rest nights:     ████████░ 38ms         │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    When your HRV is higher, your body is in a           │
│    parasympathetic state — "rest and digest."           │
│    This is the state where healing happens.             │
│                                                        │
│    "HRV reflects the capacity of your nervous           │
│     system to adapt to stress."                         │
│                                                        │
│    Low HRV is associated with reduced recovery          │
│    and increased cardiovascular risk [1].               │
│                                                        │
│    ── References ──                                     │
│    [1] Thayer et al., 2010. Heart rate variability,    │
│    prefrontal neural function... Biological            │
│    Psychology. [View]                                  │
│                                                        │
│    ── Apply this ──                                     │
│    Try adding 20 minutes of moderate exercise           │
│    to your afternoon routine.                           │
│    [Add to my focus]                                    │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-14 — Dashboard

### Specification

```
PURPOSE          Secondary home screen. Used for afternoon/evening
                 visits when the Morning Brief is no longer the focus.
                 Shows a feed of cards: tips, streaks, hub suggestions.

EMOTIONAL GOAL   Oriented, lightly engaged. "Let me check in."

INFORMATION PRIORITY
    1. Time-appropriate greeting ("Afternoon, Alex" or "Evening, Alex")
    2. Today's quick summary (compact score + readiness)
    3. Feed cards (prioritized by relevance and time)

COMPONENT ORDER
    [
      Greeting (serif, h2): "Afternoon, Alex" (or "Evening"),
      Quick summary row:
      [
        Compact score: "Last night: 84" + trend,
        Divider (vertical, thin),
        Readiness: "Today: 78" + readiness label,
      ],
      Vertical spacer (16px),
      Feed (vertical scroll):
      [
        Card: Evening check-in prompt (if after 6 PM):
          "Your wind-down begins in 45 minutes"
          Mini check-in: stress/caffeine/alcohol (inline, compact),
        
        Card: Daily tip:
          Icon + "Did you know?" + short science fact,
          Evidence badge,
        
        Card: Habit streak:
          "Morning light: 5-day streak 🔥",
          Compact bar or dot indicator,
        
        Card: Knowledge Hub suggestion:
          "Based on your elevated WASO:"
          "Read: 5 Ways to Reduce Night Wakings",
          "3 min read" + "● High",

        Card: Recovery tip (if readiness is low):
          "Your recovery is trending down. Consider
           an early night tonight.",
      ],
    ]

INTERACTION FLOW
    1. Scroll feed (vertical, natural)
    2. Tap card → navigate to relevant screen
    3. Evening check-in card: inline tap to log (no page navigation)

TRANSITION IN      Fade in (200ms). Cards staggered (60ms each).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE        Same as Morning Brief empty state (BP-04).

ERROR STATE        Feed failed to load:
                     Show cached feed if available.
                     "Some content couldn't load."

ACCESSIBILITY
    - Feed is a standard scroll view
    - Cards have accessibility traits: button
    - Check-in inline elements are tappable (44pt min)
    - No auto-play, no video, no animated cards

MOBILE              Full-width feed. Cards edge-to-edge with padding.

DESKTOP             2-column grid for cards. Quick summary row
                    remains single line at top.

IMPLEMENTATION NOTES
    - Feed content is computed client-side (cache priority)
    - Card order: check-in (if evening) > daily tip > streak >
      hub suggestion > recovery (if applicable)
    - Feed should never feel overwhelming — max 6 cards visible
    - Pull to refresh (subtle, no animation)
    - This screen is the "default" for afternoon/evening visits
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                Afternoon, Alex.                         │
│                                                        │
│       Last night: 84 ▲      Today: 78 | Well-recovered │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  🌙 Your wind-down begins in 45 minutes  │        │
│    │  Quick check-in:                         │        │
│    │  Stress: [Low] [Med] [High]             │        │
│    │  Caffeine: [0] [1] [2] [3+]             │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  💡 Did you know?                        │        │
│    │  Your body temperature drops about 1°C   │        │
│    │  during sleep. This drop helps initiate  │        │
│    │  and maintain sleep.                     │ ● High │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  🔥 Morning light: 5-day streak          │        │
│    │  █████░░░ 5 of 7 days this week          │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  Based on your elevated WASO:            │        │
│    │  5 Ways to Reduce Night Wakings          │        │
│    │  3 min read                          ● H │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-15 — History

### Specification

```
PURPOSE          Browse past sleep data. Calendar navigation
                 + daily score preview + ability to revisit
                 any night's Sleep Story.

EMOTIONAL GOAL   Reflective, pattern-aware. "I can see my journey."

INFORMATION PRIORITY
    1. Navigation (calendar or date picker)
    2. Date (selected day)
    3. Score for selected date (compact)
    4. Mini Sleep Story summary (TST, key metrics, trend)

COMPONENT ORDER
    [
      Page title: "History" (serif, h2),
      Date navigation (horizontal):
      [
        Left arrow (<) / Date label: "June 2026" / Right arrow (>)
      ],
      Calendar strip (horizontal, 7 days visible):
      [
        Day cards (compact, tappable):
          Day name (Mon) / Date (28) / Score (84) if available,
          Today highlighted,
          Days with data have accent dot,
          Days without data are dimmed,
      ],
      Vertical spacer (16px),
      Selected day detail:
      [
        Date: "Jun 28, 2026" (semibold),
        Score: 84 + trend arrow (compact),
        Mini metric row: TST 7h12m · HRV 38ms · SE 88%,
        CTA: "View full Sleep Story" → opens BP-08 for that date,
      ],
      Vertical spacer (24px),
      Monthly summary (below calendar):
      [
        "This month" (overline),
        Average score: 82,
        Best night: Jun 24 (score: 88),
        Consistency: 22 of 30 days tracked,
        "View monthly report" (text link → BP-16),
      ],
    ]

INTERACTION FLOW
    1. Swipe calendar strip → scroll through days
    2. Tap day → selected day detail updates below
    3. Tap month arrows → change month (calendar strip updates)
    4. Tap "View full Sleep Story" → opens BP-08 for selected date

TRANSITION IN      Fade in (200ms). Calendar strip from left.
TRANSITION OUT     Fade out (200ms).

EMPTY STATE
    No data for selected date:
      "No sleep data for this date."
      Calendar shows dots for days with data.

ERROR STATE
    History failed to load:
      "Your sleep history is temporarily unavailable."

ACCESSIBILITY
    - Calendar strip: each day is a button
    - Selected date announced: "Selected, June 28, score 84"
    - Month navigation: "Previous month" / "Next month"
    - Dots indicating data are accompanied by text

MOBILE              Horizontal calendar strip (snap to nearest day).
                    Detail below. Full-width detail card.

DESKTOP             Full month calendar grid (traditional layout).
                    Detail panel on right. Side-by-side.

IMPLEMENTATION NOTES
    - Calendar data is fully local (no network for history)
    - Stores 90 days of detailed data, aggregates for older data
    - Calendar dots: green for tracked, gray for partial, none for missing
    - Swipe left/right on detail area = navigate adjacent days
    - "View full Sleep Story" preserves date context
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                   History                               │
│                                                        │
│            <  June 2026  >                              │
│                                                        │
│     Mon  Tue  Wed  Thu  Fri  Sat  Sun                  │
│     24    25    26    27    28    29    30             │
│     ●     ●     ●     ●    84●    ●    ─              │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  Jun 28, 2026                             │        │
│    │                                          │        │
│    │       84                    ▲ +5 vs avg  │        │
│    │  TST 7h 12m   HRV 38ms   SE 88%         │        │
│    │                                          │        │
│    │       View full Sleep Story >            │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    ── This Month ──                                     │
│    Average score: 82                                    │
│    Best night: Jun 24 (88)                              │
│    Consistency: 22 of 30 days tracked                   │
│    View monthly report >                                │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-16 — Reports

### Specification

```
PURPOSE          Weekly and monthly narrative reports.
                 Pattern discovery, habit tracking, progress summary.

EMOTIONAL GOAL   Accomplished, pattern-aware. "I can see my
                 progress over time."

INFORMATION PRIORITY
    1. Report period label ("Your Week in Sleep" or "June 2026")
    2. Average score (large) + trend vs. previous period
    3. Pattern insight (one-sentence discovery)
    4. Habit consistency (visual grid or dots)
    5. Next period focus (one recommendation)

COMPONENT ORDER
    [
      Period navigation: "< Last Week" · "This Week" · "Next Week >"
        (or month variant),
      Vertical spacer (16px),
      Report header:
      [
        "Your Week in Sleep" (serif, h2),
        Date range: "Jun 22 – Jun 28, 2026" (caption, text-secondary),
      ],
      Vertical spacer (16px),
      Average score hero (compact):
      [
        Score number (h1, serif),
        Trend: "▲ +4 vs. last week" (accent color if positive),
      ],
      Vertical spacer (24px),
      Pattern card (left accent border):
      [
        "Pattern of the Week" (overline),
        "Your data shows a clear pattern: nights after
         exercise → +9 point score average."
        Mini chart or comparison bars,
      ],
      Vertical spacer (24px),
      Habit consistency section:
      [
        "Your Habits" (overline),
        7-dot grid per habit (each dot represents one day):
        [
          "Caffeine curfew"  ●●●●●●○  6 of 7,
          "Wind-down"       ●●●●○○○  4 of 7,
          "Morning light"   ●●●●●○○  5 of 7,
          "Screen curfew"   ●●○○○○○  2 of 7  ⬅ focus,
        ],
      ],
      Vertical spacer (24px),
      Next focus card:
      [
        Focus icon,
        "Next week's focus: Screen curfew",
        "Users who reduce screen time by 50% see
         +7 point improvement. Try 4 nights.",
        CTA: "Accept focus" (primary button),
      ],
      Vertical spacer (16px),
      "Download full report (PDF)" (text link),
      "Share with physician" (text link, secondary),
    ]

INTERACTION FLOW
    1. Swipe left/right → previous/next period
    2. Tap pattern card → expand with more data
    3. Tap habit row → see trend (this week vs. last week)
    4. Tap "Accept focus" → sets focus for next period, confirms inline
    5. Tap download PDF → generates and opens share sheet

TRANSITION IN      Fade in (200ms). Period transition: slide (150ms).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE
    "Your first weekly report will be ready after
     7 nights of data. Check back soon."

ERROR STATE
    "This report couldn't be generated."
    Retry CTA. Data is safe (cached).

ACCESSIBILITY
    - Period navigation: "Previous period" / "Next period"
    - Habit dots: labeled as "Day 1: completed" / "Day 2: not completed"
    - Charts have text summaries
    - Download button accessible

MOBILE              Vertical scroll. Full-width cards.
                    Habit dots as compact horizontal rows.

DESKTOP             Wider layout. Side-by-side: pattern + habits.
                    Larger charts. More whitespace.

IMPLEMENTATION NOTES
    - Reports generated on-device (no network)
    - PDF generation uses same layout engine (print stylesheet)
    - Weekly reports: available on Sunday/Monday
    - Monthly reports: available on 1st of month
    - Pattern discovery uses simple correlation (not ML for MVP)
    - "Accept focus" sets a goal that is tracked in next report
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│       < Last Week    This Week    Next Week >         │
│                                                        │
│              Your Week in Sleep                        │
│              Jun 22 – Jun 28, 2026                     │
│                                                        │
│                   82                                   │
│               ▲ +4 vs. last week                       │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  Pattern of the Week                      │        │
│    │  Nights after exercise →                  │        │
│    │  +9 point score average.                  │        │
│    │  ┌────┐  ┌────┐                          │        │
│    │  │ ██ │  │ ██ │  Exercise nights         │        │
│    │  │ ░░ │  │ ██ │  Rest nights             │        │
│    │  └────┘  └────┘                          │        │
│    │  73 avg   82 avg                         │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    ── Your Habits ──                                    │
│    Caffeine curfew  ●●●●●●○  6 of 7                    │
│    Wind-down        ●●●●○○○  4 of 7                    │
│    Morning light    ●●●●●○○  5 of 7                    │
│    Screen curfew    ●●○○○○○  2 of 7              focus │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  🎯 Next week: Screen curfew             │        │
│    │  Users who reduce screen time by 50%     │        │
│    │  see +7 point improvement. Try 4 nights. │        │
│    │  ┌────────────────────────────┐          │        │
│    │  │      Accept focus         │          │        │
│    │  └────────────────────────────┘          │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    Download full report (PDF)   Share with physician   │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-17 — Settings

### Specification

```
PURPOSE          All user-configurable preferences.
                 Grouped list with search and contextual help.

EMOTIONAL GOAL   In control. "I can make this product work
                 exactly how I want."

INFORMATION PRIORITY
    1. Search bar (for finding settings)
    2. Grouped sections (Apple-style, not card-style)
    3. Each row: label + current value + disclosure indicator

COMPONENT ORDER
    [
      Page title: "Settings" (serif, h2),
      Search bar (input, placeholder: "Search settings..."),
      Vertical spacer (16px),
      Section list:
      [
        Section 1: "Notifications" (overline)
          Row: "Morning Brief" / toggle
          Row: "Evening Reflection" / toggle
          Row: "Weekly Report" / toggle
          Row: "Knowledge Drops" / toggle
          Row: "Smart Alarm" / toggle
          Row: "Notification schedule" / "Quiet hours: 10 PM – 7 AM" >
        
        Section 2: "Your Schedule" (overline)
          Row: "Typical wake time" / "6:30 AM" >
          Row: "Typical bedtime" / "10:15 PM" >
          Row: "Wind-down reminder" / "30 min before bed" >
          Row: "Weekend schedule" / "Follow weekday" toggle
        
        Section 3: "Devices" (overline)
          Row: "Apple Health" / "Connected" > (with checkmark)
          Row: "Oura Ring" / "Not connected" > (with add icon)
          Row: "Whoop Band" / "Not connected" > (with add icon)
        
        Section 4: "Data & Privacy" (overline)
          Row: "Encryption status" / "Active" (with shield icon)
          Row: "Export all data" / text link
          Row: "Delete account" / text link (danger-base color)
        
        Section 5: "Support" (overline)
          Row: "Help & FAQ" >
          Row: "Contact us" >
          Row: "About SleepWise" / "Version 1.0.0" >
      ],
    ]

INTERACTION FLOW
    1. Tap toggle → immediate state change (no confirmation)
    2. Tap row with > → opens detail screen or picker
    3. Tap "Export all data" → generates archive, opens share sheet
    4. Tap "Delete account" → confirmation flow (2-step)
    5. Search → filters visible sections (live, 200ms debounce)

TRANSITION IN      Slide from right (300ms, ease-out).
TRANSITION OUT     Slide to left (200ms, ease-in).

EMPTY STATE        N/A — settings are always present.

ERROR STATE
    Setting failed to save:
      "Your change couldn't be saved. Try again."
      Retry on next tap.

ACCESSIBILITY
    - Toggles: accessibility label with state
    - Rows: 48pt minimum height
    - Search: "Search settings" as placeholder
    - Section headers: UIAccessibilityElement trait

MOBILE              Full-screen grouped list. Search at top.

DESKTOP             Sidebar + detail panel (iPad style).
                    Search bar prominent.

IMPLEMENTATION NOTES
    - Settings sync across devices via iCloud/account
    - Toggles have no animation (instant state change)
    - "Delete account" requires re-authentication
    - Encryption badge: check at app open, update if revoked
    - Device connections: tap → OS permission flow
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                   Settings                              │
│                                                        │
│    ┌──────────────────────────────────────┐            │
│    │  Search settings...                  │            │
│    └──────────────────────────────────────┘            │
│                                                        │
│    ── Notifications ──                                  │
│    Morning Brief                           [on]        │
│    Evening Reflection                     [on]        │
│    Weekly Report                          [on]        │
│    Knowledge Drops                       [off]        │
│    Smart Alarm                            [on]        │
│    Notification schedule                   >          │
│                                                        │
│    ── Your Schedule ──                                  │
│    Typical wake time                     6:30 AM  >   │
│    Typical bedtime                      10:15 PM  >   │
│    Wind-down reminder              30 min before  >   │
│    Weekend schedule               Follow weekday [on]│
│                                                        │
│    ── Devices ──                                        │
│    Apple Health                      Connected  >     │
│    Oura Ring                       Not connected  +   │
│    Whoop Band                      Not connected  +   │
│                                                        │
│    ── Data & Privacy ──                                │
│    Encryption status                   ● Active       │
│    Export all data                                     │
│    Delete account                                      │
│                                                        │
│    ── Support ──                                       │
│    Help & FAQ                              >          │
│    Contact us                              >          │
│    About SleepWise               Version 1.0.0  >     │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-18 — Profile

### Specification

```
PURPOSE          User's personal information and health context.
                 Chronotype, sleep goals, health conditions.

EMOTIONAL GOAL   Known. "SleepWise knows me."

INFORMATION PRIORITY
    1. User name + membership level
    2. Chronotype (confirmed/adjusted)
    3. Sleep goal (duration target, bedtime target)
    4. Health context (optional: conditions, medications)

COMPONENT ORDER
    [
      Page title: "Profile" (serif, h2),
      Vertical spacer (16px),
      Profile header:
      [
        Name: "Alex" (serif, h1),
        Membership badge: "Premium" or "Free" (accent-subtle bg, small),
      ],
      Vertical spacer (24px),
      Chronotype card:
      [
        "Your Chronotype" (overline),
        Label: "Evening type" (h4, semibold),
        Description: "Your natural peak is late afternoon.
         Your ideal bedtime is around 11 PM.",
        "Last updated: June 2026" (caption),
        "Refine chronotype" (text link → re-run assessment),
      ],
      Vertical spacer (16px),
      Sleep goal card:
      [
        "Your Sleep Goal" (overline),
        Target: "7.5 hours per night" (h4),
        Current average (30 days): "7h 12m",
        "Adjust goal" (text link → picker),
      ],
      Vertical spacer (16px),
      Health context card:
      [
        "Health Context" (overline),
        "Conditions" (if any): "None added" or list,
        "Medications" (if any): "None added" or list,
        "This helps us personalize your insights.
         Only you can see this information."
        "Add health context" (text link → input form),
      ],
      Vertical spacer (16px),
      "Edit profile" (text link),
    ]

INTERACTION FLOW
    1. Tap "Refine chronotype" → opens Question Flow (re-assessment)
    2. Tap "Adjust goal" → opens time picker (sleep duration target)
    3. Tap "Add health context" → opens input form (conditions, medications)
    4. Tap "Edit profile" → editable fields for name, timezone

TRANSITION IN      Fade in (200ms). Cards stagger (60ms each).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE        N/A — profile always has name.

ERROR STATE        Profile save failed: "Your changes couldn't be saved."

ACCESSIBILITY
    - Chronotype label announced
    - Goal adjusts via accessible stepper (not just picker)
    - Health context fields are optional (announced as such)

MOBILE              Vertical scroll. Full-width cards.

DESKTOP             2-column: left profile + right details.

IMPLEMENTATION NOTES
    - Chronotype is estimated initially, refined over time via ML
    - Health context is never sent to server without explicit opt-in
    - "Edit profile" opens modal, not separate page
    - Goal adjustment affects recommendation engine and smart alarm
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                   Profile                               │
│                                                        │
│                Alex                                    │
│             [Premium]                                  │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  Your Chronotype                          │        │
│    │  Evening type                             │        │
│    │  Your natural peak is late afternoon.     │        │
│    │  Your ideal bedtime is around 11 PM.      │        │
│    │  Last updated: June 2026                  │        │
│    │  Refine chronotype >                      │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  Your Sleep Goal                          │        │
│    │  7.5 hours per night                      │        │
│    │  30-day average: 7h 12m                   │        │
│    │  Adjust goal >                            │        │
│    └──────────────────────────────────────────┘        │
│    ┌──────────────────────────────────────────┐        │
│    │  Health Context                           │        │
│    │  Conditions: None added                   │        │
│    │  Medications: None added                  │        │
│    │  This helps us personalize your insights. │        │
│    │  Only you can see this information.       │        │
│    │  Add health context >                     │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    Edit profile >                                       │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-19 — Subscription

### Specification

```
PURPOSE          Current plan, features by tier, upgrade/downgrade path.

EMOTIONAL GOAL   Valued, clear on value. "This is worth what I pay."

INFORMATION PRIORITY
    1. Current plan (name, price, status)
    2. Feature comparison (current vs. next tier)
    3. CTA (upgrade or manage)

COMPONENT ORDER
    [
      Page title: "Membership" (serif, h2),
      Vertical spacer (16px),
      Current plan card (accent border):
      [
        Plan name: "Premium" (h3),
        Price: "$14.99/month" or "$119.99/year",
        Status: "Active" or "Expiring [date]",
        "Next billing: Jul 15, 2026" (caption),
      ],
      Vertical spacer (24px),
      Feature comparison (3-column for desktop, stacked for mobile):
      [
        Column 1: "Free"
          Features list with checkmarks or dashes,
          "Current" badge if applicable,
        
        Column 2: "Premium" (highlighted)
          Features list with checkmarks,
          "Current" badge if applicable,
        
        Column 3: "Pro" (dimmed if not available)
          Features list with checkmarks,
          CTA: "Upgrade to Pro" if not current,
      ],
      Vertical spacer (16px),
      "Manage subscription" (text link → platform subscription page),
      "Restore purchases" (text link),
      Cancel subscription section:
      [
        "Cancel membership" (text link, danger-base),
        Confirmation flow: 2-step with retention offer step,
      ],
    ]

INTERACTION FLOW
    1. Tap feature comparison → highlight differences
    2. Tap "Upgrade" → platform purchase flow (App Store / Play Store)
    3. Tap "Manage" → opens platform subscription settings
    4. Tap "Cancel" → first: show retention message
       ("Before you go, here's what you achieved...")
       second: confirm cancellation

TRANSITION IN      Fade in (200ms).
TRANSITION OUT     Fade out (200ms).

EMPTY STATE        User has no active subscription:
                     Show Free tier details prominently.
                     Upgrade CTA is primary.

ERROR STATE        Purchase failed:
                       "Your purchase couldn't be completed.
                        Your card was not charged."
                       Retry CTA.

ACCESSIBILITY
    - Prices announced with currency
    - Feature comparison accessible as table
    - Purchase flow uses platform sheet (not in-app)

MOBILE              Vertical scroll. Feature comparison as
                    expandable sections (not side-by-side).

DESKTOP             3-column comparison table visible.

IMPLEMENTATION NOTES
    - Subscription managed by platform (App Store / Play Store)
    - Purchase flow is outside app (platform sheet)
    - Receipt validation server-side
    - Retention offer: 1 month free (shown once per 12 months)
    - Cancel does not delete data (account stays on free tier)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                  Membership                             │
│                                                        │
│    ┌──────────────────────────────────────────┐        │
│    │  Premium — Active                         │        │
│    │  $14.99/month                             │        │
│    │  Next billing: Jul 15, 2026               │        │
│    └──────────────────────────────────────────┘        │
│                                                        │
│    ── Compare Plans ──                                  │
│                                                        │
│    ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│    │  Free    │  │ Premium │  │   Pro    │          │
│    │          │  │ (you)   │  │          │          │
│    ├──────────┤  ├──────────┤  ├──────────┤          │
│    │ Daily    │  │ Daily    │  │ Daily    │          │
│    │ Score    │  │ Score    │  │ Score    │          │
│    │ 48h hist │  │ Full     │  │ Full     │          │
│    │ 3 recs/wk│  │ history  │  │ history  │          │
│    │          │  │ Unlimited│  │ Unlimited│          │
│    │          │  │ recs     │  │ recs     │          │
│    │          │  │ Wind-down│  │ Wind-down│          │
│    │          │  │ audio    │  │ audio    │          │
│    │          │  │ Smart    │  │ Smart    │          │
│    │          │  │ alarm    │  │ alarm    │          │
│    │          │  │ Weekly   │  │ Weekly   │          │
│    │          │  │ report   │  │ report   │          │
│    │          │  │          │  │ Correlat.│          │
│    │          │  │          │  │ Clinical │          │
│    │          │  │          │  │ Coach    │          │
│    │          │  │          │  │ PDF exp. │          │
│    │          │  │          │  │ Family   │          │
│    └──────────┘  └──────────┘  └──────────┘          │
│                                                        │
│    Manage subscription >                                │
│    Restore purchases                                    │
│                                                        │
│    Cancel membership                                    │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-20 — Notification Center

### Specification

```
PURPOSE          View recent notifications and manage notification
                 preferences. History of what SleepWise has sent.

EMOTIONAL GOAL   Informed, in control. "I see what I've been sent."

INFORMATION PRIORITY
    1. Notification list (reverse chronological)
    2. Group by date (Today, Yesterday, This Week, Earlier)
    3. Each notification: icon + title + body + time + read/unread

COMPONENT ORDER
    [
      Page title: "Notifications" (serif, h2),
      "Manage preferences" (text link, top-right → BP-17 Notifications section),
      Vertical spacer (16px),
      Notification list:
      [
        Group: "Today" (overline, sticky header),
        Row 1:
          Icon (sleep score) / "Your Sleep Score: 84" / "8:02 AM" / unread dot,
        Row 2:
          Icon (wind-down) / "Time to wind down" / "Prior night 9:45 PM" / read,
        
        Group: "Yesterday" (overline),
        Row 3:
          Icon (weekly report) / "Your weekly report is ready" / "8:00 AM" / read,
        Row 4:
          Icon (insight) / "Pattern found: exercise" / "2:30 PM" / read,
        
        Group: "Earlier This Week" (overline),
        Row 5, etc.,
      ],
      "Mark all as read" (text link, bottom),
    ]

INTERACTION FLOW
    1. Tap notification → open relevant screen (deep link)
    2. Swipe to dismiss notification (removes from list)
    3. Tap "Manage preferences" → scrolls Settings to Notifications section
    4. Tap "Mark all as read" → all unread dots disappear

TRANSITION IN      Slide from right (300ms, ease-out).
TRANSITION OUT     Slide to left (200ms, ease-in).

EMPTY STATE
    "No notifications yet."
    "SleepWise only sends what matters. You'll see your
     first notification after your first night of sleep."

ERROR STATE        N/A — notifications are local data.

ACCESSIBILITY
    - Each notification: button trait
    - Unread dot: "Unread notification" accessibility label
    - Groups: proper header traits

MOBILE              Full-screen list. Swipe to dismiss.

DESKTOP             List + detail panel (if notification has body content).

IMPLEMENTATION NOTES
    - Notifications stored locally (history: 30 days)
    - Push notifications are ephemeral (not stored if not tapped)
    - In-app notification center shows push + in-app notifications
    - Deep link mapping: each notification type → target screen
    - "Mark all as read" is instant (no animation)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│               Notifications              Manage >      │
│                                                        │
│    ── Today ──                                          │
│                                                        │
│    ●  [score] Your Sleep Score: 84           8:02 AM   │
│         Above your average. Key insight inside.        │
│                                                        │
│    ○  [bell]  Time to wind down           9:45 PM      │
│         Your readiness tonight: 78                     │
│                                                        │
│    ── Yesterday ──                                      │
│                                                        │
│    ○  [report] Weekly report ready         8:00 AM     │
│         Your average: 82 (+4 vs last week)             │
│                                                        │
│    ○  [bulb]  Pattern found: exercise      2:30 PM     │
│         Nights after exercise → +9 score               │
│                                                        │
│    ── This Week ──                                      │
│                                                        │
│    ○  [bell]  Time to wind down           Tue 9:45 PM  │
│         Your readiness tonight: 72                     │
│                                                        │
│    ○  [score] Your Sleep Score: 76         Tue 8:02 AM │
│         Below your average. See what changed.          │
│                                                        │
│              Mark all as read                           │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-21 — Help

### Specification

```
PURPOSE          FAQ, onboarding reset, contact support.

EMOTIONAL GOAL   Supported. "I can find answers quickly."

INFORMATION PRIORITY
    1. Search bar (for finding help topics)
    2. Common topics (expanded FAQ sections)
    3. Contact support (bottom)

COMPONENT ORDER
    [
      Page title: "Help" (serif, h2),
      Search bar (input, placeholder: "How can we help?"),
      Vertical spacer (16px),
      FAQ sections (expandable accordion):
      [
        Section 1: "Getting Started" (tappable header)
          Expanded rows:
          "How does SleepWise track my sleep?"
          "Which devices are supported?"
          "What if I don't have a wearable?"
        
        Section 2: "Your Data" (tappable header)
          Expanded rows:
          "Is my data private?"
          "Can I export my data?"
          "How is my Sleep Score calculated?"
        
        Section 3: "Subscriptions" (tappable header)
          Expanded rows:
          "What's included in each plan?"
          "How do I cancel?"
          "Can I switch between plans?"
        
        Section 4: "Troubleshooting" (tappable header)
          Expanded rows:
          "My device isn't syncing"
          "My score seems wrong"
          "The app is behaving unexpectedly"
      ],
      Vertical spacer (24px),
      Contact support:
      [
        "Still need help?" (overline),
        "Contact us" (primary button),
        "Average response time: within 2 hours"
          (caption, text-secondary),
      ],
      "Reset onboarding" (text link, bottom, text-tertiary):
        "Go through the setup process again."
    ]

INTERACTION FLOW
    1. Tap search → filter FAQ rows (live)
    2. Tap section header → expand/collapse (accordion)
    3. Tap FAQ row → open detail (inline or push)
    4. Tap "Contact us" → open support form or email

TRANSITION IN      Slide from right (300ms, ease-out).
TRANSITION OUT     Slide to left (200ms, ease-in).

EMPTY STATE        N/A — FAQ content is static.

ERROR STATE        Support form failed to send:
                     "Your message couldn't be sent. Try emailing
                      support@sleepwise.com directly."

ACCESSIBILITY
    - Accordion headers: buttons with expanded/collapsed trait
    - Search results update live
    - Contact form has proper field labels

MOBILE              Full-screen vertical scroll. Accordion items.

DESKTOP             Sidebar: topics. Main: detail content.
                    Search at top.

IMPLEMENTATION NOTES
    - FAQ content is local (no network required)
    - Updates delivered via OTA content bundle
    - Support form requires network
    - Average response time displayed (fetched from server)
    - "Reset onboarding" clears local state (confirmation dialog)
```

### Wireframe

```
┌──────────────────────────────────────────────────────┐
│                                                        │
│                     Help                                │
│                                                        │
│    ┌──────────────────────────────────────┐            │
│    │  How can we help?                    │            │
│    └──────────────────────────────────────┘            │
│                                                        │
│    ▼ Getting Started                                   │
│        How does SleepWise track my sleep?              │
│        Which devices are supported?                    │
│        What if I don't have a wearable?                │
│                                                        │
│    ▷ Your Data                                         │
│    ▷ Subscriptions                                     │
│    ▷ Troubleshooting                                   │
│                                                        │
│                                                        │
│    Still need help?                                     │
│    ┌──────────────────────────────────────┐            │
│    │          Contact us                  │            │
│    └──────────────────────────────────────┘            │
│    Average response time: within 2 hours                │
│                                                        │
│    Reset onboarding                                     │
│                                                        │
└──────────────────────────────────────────────────────┘
```

---

## BP-22 — PDF Export

### Specification

```
PURPOSE          Generate and share a clinical-grade sleep report
                 as a PDF. Available from Reports, Profile, and History.

EMOTIONAL GOAL   Professional, shareable. "I can show this to my doctor."

INFORMATION PRIORITY
    1. Report header (user name, period, generated date)
    2. Sleep Score + key metrics summary
    3. Clinical screening scores (if available)
    4. Trend visualization
    5. Citations

COMPONENT ORDER (PDF layout — not screen)
    [
      Page header:
        SleepWise wordmark (top-left, small, warm gray, letter-spaced)
        "Sleep Health Report" (serif, 24pt)
        User name / Report period / Generated date (sans, 10pt)
        Horizontal rule (0.5pt, warm gray)
      
      Page 1 — Summary:
        Sleep Score (48pt serif, centered)
        Key metrics table (no borders, 10pt):
          TST: 7h 12m / SE: 88% / HRV: 38ms / RHR: 58bpm
        Insight paragraph (10pt, leading 1.5)
        Trend: mini line chart (grayscale)
      
      Page 2 — Clinical (if available):
        "Clinical Screening" (serif, 14pt)
        ISI: 12 (Subthreshold) — trend over last 4 quarters
        ESS: 6 (Normal) — trend over last 4 quarters
        Apnea Risk: Low — based on screening
      
      Page 3 — Recommendations:
        "Personalized Recommendations" (serif, 14pt)
        3-4 recommendations with evidence badges
      
      Final page — Methodology:
        "How Your Sleep Score Is Calculated" (serif, 14pt)
        "Evidence Sources" (serif, 14pt)
        Citations: numbered list (8pt, caption)
        "Generated by SleepWise" (8pt, centered, footer)
        "For clinical use. Not a diagnostic tool." (8pt, italic, footer)
    ]

INTERACTION FLOW
    1. User taps "Download PDF" on Reports or "Export" on Profile
    2. Loading state: "Generating your report..."
       (same as BP-07 but with specific text)
    3. PDF generated (2-5 seconds depending on data volume)
    4. Share sheet opens with PDF attached
    5. User can save, print, email, or send to any share target

TRANSITION IN      Fade to loading state (200ms).
TRANSITION OUT     Share sheet opens (system sheet).

EMPTY STATE        Need minimum data:
                     "We need at least 7 nights of data to
                      generate a meaningful report."

ERROR STATE        Generation failed:
                     "Your report couldn't be generated.
                      Your data is safe. Please try again."

ACCESSIBILITY
    - PDF is accessibility-tagged (screen reader compatible)
    - Charts within PDF have text alternatives
    - Share sheet is system standard (accessible)

MOBILE              Report generated on-device. Share sheet opens.
                    No preview within app (system handles preview).

DESKTOP             Report generated locally. Preview available
                    before sharing. Print option.

IMPLEMENTATION NOTES
    - PDF generated entirely on-device (no data sent to server)
    - Uses native PDF rendering (iOS: UIGraphicsPDFRenderer)
    - Fonts embedded or referenced (same as app typography)
    - Charts rendered as vector graphics (not images)
    - Color palette converts to grayscale for clinical readability
    - "Generated by SleepWise" includes app version + timestamp
    - File naming: "SleepWise_Report_[Name]_[Period].pdf"
```

### Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│  SleepWise                           Sleep Health Report     │
│                                        Alex · June 2026      │
│                                        Generated Jun 28, 2026│
│─────────────────────────────────────────────────────────────│
│                                                               │
│                                                               │
│                             84                                │
│                                                               │
│  ────── Summary Metrics ────────────────────────────────────  │
│                                                               │
│  Total Sleep Time          7h 12m    Heart Rate Variability  │
│  Sleep Efficiency           88%      Resting Heart Rate      │
│  Deep Sleep               1h 48m     Respiratory Rate        │
│                                                               │
│  Your sleep this month showed improvement in consistency.     │
│  Your average Sleep Score increased 4 points vs. last month, │
│  primarily driven by improved sleep regularity.               │
│                                                               │
│  [mini trend chart — grayscale line]                          │
│                                                               │
│  ────── Clinical Screening ────────────────────────────────  │
│                                                               │
│  Insomnia Severity Index (ISI):         12 (Subthreshold)     │
│  Epworth Sleepiness Scale (ESS):        6 (Normal)            │
│  Apnea Risk Screening:                  Low risk              │
│                                                               │
│  ────── Recommendations ───────────────────────────────────  │
│                                                               │
│  1. Consistent bedtime: Your data shows +12% score on         │
│     days with consistent bedtime. Target ±30 min window.     │
│                                                               │
│  2. Evening wind-down: Try our 10-min body scan before bed    │
│     to reduce SOL (currently averaging 28 min).               │
│                                                               │
│  ────── Methodology & Sources ─────────────────────────────  │
│                                                               │
│  Sleep Score is a composite of duration, quality, recovery,   │
│  and routine. Each component is weighted by clinical impact.  │
│                                                               │
│  References:                                                  │
│  1. Cappuccio FP, et al. Sleep duration and all-cause         │
│     mortality. Sleep. 2010. PMID: 20469800                    │
│  2. Thayer JF, et al. HRV and prefrontal neural function.     │
│     Biol Psychol. 2010. PMID: 20152218                        │
│                                                               │
│  Generated by SleepWise v1.0.0    Not a diagnostic tool.     │
└─────────────────────────────────────────────────────────────┘
```

---

## BP-23 through BP-27 — Utility Screens

### BP-23 — 404

```
PURPOSE          Unknown route / page not found.

EMOTIONAL GOAL   Not frustrated. "This was a wrong turn."

CONTENT
    "This page doesn't exist." (serif, centered)
    "The link may be broken, or the page may have moved."
    CTA: "Go to Today" (primary button, navigates to home)

DESIGN
    Minimal. No illustration. No animation.
    Standard bg-base. Centered content.
    No navigation element (page doesn't exist within app context).

BEHAVIOR
    Auto-redirect to home after 10 seconds of inactivity.
```

### BP-24 — Maintenance

```
PURPOSE          Server-side maintenance or downtime.

EMOTIONAL GOAL   Not worried. "This is temporary."

CONTENT
    "SleepWise is taking a moment." (serif, centered)
    "We'll be back shortly. Your data is safe."
    No CTA (nothing user can do).

DESIGN
    Breathing ring (same as BP-07).
    Text updates after 30 seconds: "Still working on it.
     Thank you for your patience."
    No countdown. No progress bar.

BEHAVIOR
    Auto-retry connection every 15 seconds (silent).
    On reconnection → navigate to previous screen.
    Max retry: 20 attempts → show "We're still experiencing
     downtime. We'll notify you when we're back."
```

### BP-25 — Loading (Generic)

```
PURPOSE          Generic loading state for any content fetch.

EMOTIONAL GOAL   Patient. "Something is happening."

CONTENT
    Breathing ring (60×60px, accent-default, 2px stroke).
    Status text: "Loading..." (changes to contextual text if available)
    No cancel. No spinner. No progress.

DESIGN
    Centered. Nothing else.
    Text appears after 500ms if loading persists.
    At 5 seconds: "Taking a bit longer than usual."
    At 10 seconds: error state (see below).

BEHAVIOR
    Timeout at 15 seconds → error state:
      "This is taking longer than expected.
       Check your connection or try again."
      CTA: "Try again" (retries the failed operation).
```

### BP-26 — Offline

```
PURPOSE          User has no network connection.

EMOTIONAL GOAL   Not concerned. "The app still works."

CONTENT
    Subtle indicator (not full-screen — banner at top):
      "You're offline. Your data will sync when connected."
    Icon: signal-off (small, text-tertiary).
    
    Most of the app continues to work:
      - Morning Brief: cached score
      - Sleep Story: cached data (90 days)
      - History: fully local
      - Knowledge Hub: cached content
      - Settings: fully local
    
    Only affected: Knowledge Hub new content, PDF export (iCloud),
    subscription verification.

DESIGN
    Banner: 32px height, bg-surface, border-bottom.
    App content below operates normally.
    No full-screen offline state.

BEHAVIOR
    Banner appears on network loss.
    Banner disappears on network restoration (200ms fade).
    No haptic. No alert.
    Queue outbound data for sync on reconnection.
```

### BP-27 — Success (Generic)

```
PURPOSE          Generic success acknowledgment.

EMOTIONAL GOAL   Satisfied. "That worked."

CONTENT
    Checkmark icon (40×40px, accent-default, thin stroke).
    "Done." (serif, centered)
    Brief contextual text (1 sentence).
    
    Auto-dismisses after 1.5 seconds.
    User can also tap anywhere to dismiss immediately.

DESIGN
    Overlay (bg-base, 80% opacity).
    Centered content. No button.
    No haptic (unless action was physical: alarm, logging).
    No confetti. No celebration.

BEHAVIOR
    Auto-dismiss → returns to previous screen or navigates.
    Overlay fades out (200ms).
    Does not block user from tapping behind it
    (tap anywhere = dismiss).
    Never requires user to tap "OK."
```

---

## Appendix — Screen Count Summary

| Category | Count | Screens |
|----------|-------|---------|
| System | 4 | Landing, Authentication, Sleep Story, Dashboard |
| Core | 7 | Morning Brief, Assessment Hub, Question Flow, Recovery Journey, Evidence, Body Impact, History |
| Content | 2 | Knowledge Hub, Article Reader |
| Reports | 1 | Reports |
| Settings | 4 | Settings, Profile, Subscription, Notification Center |
| Support | 1 | Help |
| Export | 1 | PDF Export |
| Utility | 5 | 404, Maintenance, Loading, Offline, Success |
| Flow | 1 | Onboarding (multi-step) |
| Loading | 1 | Loading Analysis |
| **Total** | **27** | |

---

*This UI Blueprint Master specifies every screen in SleepWise. Each blueprint is a complete structural specification — purpose, emotional goal, component order, interaction flow, states, accessibility, and behavior. These are not mockups. They are architectural blueprints from which any visual designer can produce consistent, on-brand UI.*

*Next step: Visual design — high-fidelity screen designs using the visual identity system, component library build, and interactive prototype.*
