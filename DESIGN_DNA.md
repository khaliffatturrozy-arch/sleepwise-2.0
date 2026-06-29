# SLEEPWISE — DESIGN DNA

**Status:** Immutable — Version 1.0  
**Document Type:** Core Design Constitution  
**Last Updated:** June 2026  

**This document defines the identity of SleepWise, not its interface.**  
Every visual, interaction, and content decision across the next five years must trace back to a principle in this document.

---

## Table of Contents

1. [Core Design Philosophy](#1-core-design-philosophy)
2. [Emotional Journey](#2-emotional-journey)
3. [Design Principles](#3-design-principles)
4. [Component Philosophy](#4-component-philosophy)
5. [Information Hierarchy](#5-information-hierarchy)
6. [Signature Moments](#6-signature-moments)
7. [Brand Rituals](#7-brand-rituals)
8. [Design Language](#8-design-language)
9. [Motion DNA](#9-motion-dna)
10. [Illustration DNA](#10-illustration-dna)
11. [Premium Checklist](#11-premium-checklist)

---

## 1. Core Design Philosophy

### What SleepWise Believes

**Sleep is not a metric. It is a relationship.**

Every design decision flows from this belief. A metric can be optimized, gamified, and displayed on a dashboard. A relationship cannot. A relationship requires trust, patience, and a willingness to listen rather than dictate.

SleepWise exists not to track sleep, but to help users **understand their relationship with rest** — and through that understanding, improve it. The interface is a mediator between the user and their own biology. A good mediator does not shout. It translates, clarifies, and then steps aside.

### Why Every Screen Should Feel Calm

Calm is not a visual style. It is a **cognitive state** that the interface must protect.

The average smartphone user receives 46 notifications per day. Their attention is fractured before they even open SleepWise. If the app adds to that fracture — if it demands, alerts, competes — it becomes part of the problem it claims to solve.

Every screen in SleepWise must pass the **Rest Test**:

> *Would this screen help someone fall asleep if they saw it five minutes before bed?*

If the answer is no, the screen needs to be redesigned. This applies to error states, loading screens, and data tables — every surface a user can encounter. There is no "functional mode" that is exempt from calm.

Calm does not mean slow. It means **predictable, unhurried, and free of surprise**. A calm interface never startles. It never demands. It presents itself and waits.

### Why Every Interaction Should Reduce Cognitive Load

**Cognitive load is the enemy of insight.**

When a user opens SleepWise to understand their sleep, every unnecessary decision — every extra tap, every ambiguous label, every decorative animation — consumes cognitive bandwidth that should be spent on reflection.

The interface should follow the **Principle of Least Cognitive Resistance**:

> *The path from "I wonder how I slept" to "I understand how I slept" should require the fewest possible mental operations.*

This means:
- No puzzle-solving to find a metric
- No deciphering of chart types
- No questioning of whether an insight applies to them
- No second-guessing about what action to take next

An interaction is well-designed when the user forgets the interface entirely and thinks only about their sleep.

### Why Data Should Feel Understandable Instead of Overwhelming

Data is not the product. **Understanding** is the product.

SleepWise collects dozens of physiological variables every night. Displaying all of them would be overwhelming. Curating them down to what matters, contextualizing them against the user's baseline, and translating them into plain language — that is the design work.

**The 80/20 Rule of Sleep Data:**
- 80% of users need only the Sleep Score, one insight, and one recommendation
- 20% of users will dive deeper — the interface must support them without punishing the 80%

The interface must never force a user to become a sleep scientist to benefit from the product. Depth is available but never required. Complexity is hidden but never lost.

---

## 2. Emotional Journey

### The Arc of Every Interaction

Every user interaction with SleepWise follows a three-act emotional structure:

```
ACT 1: ARRIVAL ────── State: Curious, Uncertain, Seeking
ACT 2: DISCOVERY ──── State: Engaged, Learning, Surprised
ACT 3: RESOLUTION ──── State: Understood, Grounded, Ready
```

### Journey Map: First Visit to Power User

```
─────────────────────────────────────────────────────────────────────

LANDING (First Launch)
    Before:  Skeptical, comparing, "another health app"
    After:   Intrigued, welcomed, "this feels different"
    Design Response:
        - No login wall. The first thing you see is the philosophy.
        - 3-screen carousel, one idea per screen, generous space
        - Warm gradient, no blue, no generic health imagery
        - "Begin" is the only action. No "Try Free" or "Sign Up."
    Emotional Gap Closed: Skepticism → Curiosity

─────────────────────────────────────────────────────────────────────

ASSESSMENT (First Check-In)
    Before:  Guarded, "how many questions?", privacy-conscious
    After:   Reflective, "that was actually interesting"
    Design Response:
        - One question per screen. Full-screen. Nothing else.
        - "Why this matters" optional link — respect their time
        - Progress as a thin, silent line — never a percentage
        - Language: "Tell us about your relationship with sleep"
          Not: "Complete the sleep quality assessment"
    Emotional Gap Closed: Guarded → Engaged

─────────────────────────────────────────────────────────────────────

LOADING (First Analysis)
    Before:  Impatient, "is it working?", tempted to leave
    After:   Patient, "I can wait for this"
    Design Response:
        - No spinner. No progress bar. No percentage.
        - Gentle pulsing ring — one breath cycle (3s in, 3s out)
        - Text: "Listening to your first night..." — then updates:
          "Understanding your rhythm..." → "Almost there..."
        - Each text update at 5-second intervals — no faster
        - The interface breathes at 6 breaths per minute
    Emotional Gap Closed: Impatient → Calm

─────────────────────────────────────────────────────────────────────

RESULT (First Morning)
    Before:  Anticipating, "will it be good or bad?", vulnerable
    After:   Seen, understood, "it gets me"
    Design Response:
        - The score does not appear for 1.5 seconds — it reveals
        - Score is language-first: "A strong night." before the number
        - No judgment. No "good" or "bad." Just observation.
        - The insight names something specific the user can feel:
          "Your HRV recovered well last night."
        - One recommendation. Not a list. One.
    Emotional Gap Closed: Vulnerable → Understood

─────────────────────────────────────────────────────────────────────

DASHBOARD (Daily Returning)
    Before:  Habitual, reaching for the phone, not fully awake
    After:   Oriented, grounded, "I know where I stand"
    Design Response:
        - Greeting first. The user's name. Morning light.
        - Score is the anchor — the largest thing on screen
        - Everything below the score is optional reading
        - The user should have their answer in 3 seconds
        - After 3 seconds, they stay for the insight — not the data
    Emotional Gap Closed: Disoriented → Grounded

─────────────────────────────────────────────────────────────────────

KNOWLEDGE (First Deep Read)
    Before:  Curious, "I want to understand my body better"
    After:   Informed, "I can connect my data to real science"
    Design Response:
        - Editorial layout — serif body, generous leading
        - Inline data cards: "Your HRV on days you exercised: +8%"
        - Every claim has a visible evidence badge
        - The article knows what the user has experienced
        - Citations are present but never intrusive
    Emotional Gap Closed: Curious → Informed

─────────────────────────────────────────────────────────────────────

HISTORY (30-Day Review)
    Before:  Reflective, "has anything actually changed?"
    After:   Empowered, "I can see my progress"
    Design Response:
        - The trend line is the hero — not the individual points
        - Context: "Your sleep regularity has improved 18%"
        - The milestone markers: "First 7-day streak of 80+ scores"
        - Month-over-month: directly comparable, aligned, clear
        - The chart is a story, not a dashboard
    Emotional Gap Closed: Uncertain → Empowered

─────────────────────────────────────────────────────────────────────
```

### The Emotional Contract

Every screen in SleepWise makes a silent promise to the user:

> *"I will not waste your attention. I will not confuse you. I will not shame you. I will tell you one true thing about your sleep, and I will tell you what to do with it."*

If a screen breaks this contract, it must be redesigned — regardless of its functional completeness.

---

## 3. Design Principles

### The 15 Immutable Principles

Every designer, engineer, and content creator working on SleepWise must internalize these principles. A screen that violates any of them must not ship.

```
PRINCIPLE 1
────────────────────────────────────────────────────────────────────
CALM BEFORE INFORMATION

    The first thing a user should feel is calm. Not curiosity.
    Not excitement. Not urgency. Calm.

    Information arrives only after the user is settled. The
    interface does not assault with data — it opens with presence.

    A screen that does not feel calm when empty will never feel
    calm when full.

PRINCIPLE 2
────────────────────────────────────────────────────────────────────
EVIDENCE BEFORE OPINION

    Every claim in SleepWise must be traceable to a source.
    Design the visibility of that source into the interface —
    not as a footnote, but as a native element.

    The evidence badge is not a legal disclaimer. It is a
    signal of respect for the user's intelligence.

    If we cannot cite it, we do not say it.

PRINCIPLE 3
────────────────────────────────────────────────────────────────────
WHITESPACE IS COMMUNICATION

    Empty space in SleepWise is not "blank." It is a statement.

    Whitespace communicates:
    - This information is important enough to be alone
    - You do not need to rush
    - The silence between data points is meaningful

    A cluttered interface communicates the opposite:
    - Everything is equally important (therefore nothing is)
    - You must scan quickly
    - Your attention is a resource to be harvested

PRINCIPLE 4
────────────────────────────────────────────────────────────────────
MOTION SHOULD GUIDE, NEVER ENTERTAIN

    Every animation serves one purpose: to help the user
    understand what is happening.

    - A number counting up communicates "this value is new"
    - A card fading in communicates "this information just arrived"
    - A ring tracing communicates "your score is being assembled"

    Motion that does not serve comprehension is decoration.
    Decoration is noise. Noise is the enemy of calm.

PRINCIPLE 5
────────────────────────────────────────────────────────────────────
TRUST OVER DECORATION

    When faced with a choice between making something look
    "beautiful" and making it look "trustworthy," choose
    trustworthy every time.

    Trust comes from:
    - Predictable behavior (buttons always look like buttons)
    - Transparent data (sources are visible)
    - Consistent language (same term means the same thing everywhere)
    - Restraint (nothing is added without purpose)

    Decoration that weakens trust — gradients that obscure text,
    shadows that lift cards too high, colors that suggest emotion
    without data — must be removed.

PRINCIPLE 6
────────────────────────────────────────────────────────────────────
EDITORIAL OVER DASHBOARD

    SleepWise treats every screen as a page in a publication,
    not a panel in a control room.

    Editorial design says:
    - There is a narrative arc to this information
    - You are meant to read from top to bottom
    - The hierarchy was chosen by a human, not an algorithm

    Dashboard design says:
    - Scan quickly and find what you need
    - Everything is simultaneously available
    - You are the pilot of this control panel

    SleepWise is editorial. The user is a reader, not a pilot.

PRINCIPLE 7
────────────────────────────────────────────────────────────────────
HUMAN OVER AI

    The interface should never feel like it was generated.

    Signs of human design:
    - Asymmetry that feels intentional, not accidental
    - Typography that respects the grid but has occasional
      moments of grace (a pull quote, a drop cap)
    - Color choices that feel chosen, not optimized
    - Copy that has personality, not just clarity

    Signs of AI design (to be avoided):
    - Perfect symmetry everywhere
    - Generic gradients
    - Cards that all look identical
    - Copy that is technically correct but emotionally neutral

PRINCIPLE 8
────────────────────────────────────────────────────────────────────
SILENCE OVER NOISE

    Every element in SleepWise must justify its existence.
    If an element is not earning its place, it is introducing
    noise.

    Ask of every element:
    - Does this help the user understand their sleep?
    - Does this help the user trust the information?
    - Does this help the user take action?

    If the answer to all three is no, remove it.

    Silence is the sound of a well-edited interface.

PRINCIPLE 9
────────────────────────────────────────────────────────────────────
ONE THING AT A TIME

    A screen in SleepWise communicates one piece of information
    at a time. Multiple pieces of information are sequenced,
    not stacked.

    This does not mean screens cannot have depth. It means
    depth is revealed progressively. The user always knows
    where to look because there is always a primary visual
    anchor — and only one.

PRINCIPLE 10
────────────────────────────────────────────────────────────────────
FEWER IS NOT ENOUGH. ONLY ENOUGH IS ENOUGH.

    Minimalism for its own sake is as bad as decoration for
    its own sake. The goal is not the fewest possible elements.
    The goal is the right elements and nothing else.

    If removing an element reduces understanding, the interface
    has too few elements. If adding an element increases
    understanding, the interface had too few.

    "Enough" is discovered through testing, not assumed
    through philosophy.

PRINCIPLE 11
────────────────────────────────────────────────────────────────────
THE DATA BELONGS TO THE USER

    Every number, chart, and trend displayed in SleepWise is
    a representation of the user's own biology. The interface
    is a guest in their personal data.

    This means:
    - Data export must be one tap
    - Data deletion must be self-service
    - Data interpretation must be transparent
    - Data never leaves without explicit consent

    Design these capabilities as features, not footnotes.

PRINCIPLE 12
────────────────────────────────────────────────────────────────────
PERMANENCE OVER TRENDS

    SleepWise is designed for a 5+ year product lifecycle.
    Every design decision must be evaluated against whether
    it will look as good in 2031 as it does in 2026.

    This means:
    - No visual trends (glassmorphism, neumorphism, cyberpunk)
    - No platform-specific patterns that may change
    - No cultural references that will date
    - No colors that belong to a specific moment in design history

    SleepWise should look like it was always here, not like
    it was designed yesterday.

PRINCIPLE 13
────────────────────────────────────────────────────────────────────
HARD THINGS ARE HARD. DO NOT PRETEND OTHERWISE.

    Sleep science is complex. Understanding one's own sleep
    can be emotionally difficult. The interface must not
    pretend otherwise with false cheerfulness or over-
    simplification.

    When a user has a low score, the interface does not say:
    "You'll do better tomorrow!" — which dismisses their
    experience.

    It says: "A difficult night. Your body knows how to recover.
    Let's look at what might have contributed."

    The interface meets the user where they are — not where
    we wish they were.

PRINCIPLE 14
────────────────────────────────────────────────────────────────────
CONSISTENCY IS A FORM OF HONESTY

    When the same action always produces the same result,
    the interface is telling the truth. When buttons change
    position, when labels change meaning, when interactions
    behave differently in different contexts — the interface
    is being dishonest.

    SleepWise values predictability over novelty. A user
    should never have to learn the same thing twice.

PRINCIPLE 15
────────────────────────────────────────────────────────────────────
THE INTERFACE IS NOT THE PRODUCT. UNDERSTANDING IS.

    This is the most important principle. Users do not open
    SleepWise to look at a beautiful screen. They open it to
    understand something about themselves.

    Every pixel on the screen should serve the goal of
    understanding. If a beautiful animation distracts from
    understanding, it must go. If a plain text label serves
    understanding better than an elegant chart, use the label.

    The best interface is the one the user forgets.
    What remains is the understanding.
```

---

## 4. Component Philosophy

### Why Components Exist in SleepWise

Components in SleepWise are not design system abstractions. They are **communication tools** — each one designed to serve a specific cognitive function. A component is justified only if it makes information easier to understand, trust, or act upon.

### Component Manifesto

```
BUTTON
────────────────────────────────────────────────────────────
Why it exists:
To say "this is the action worth taking."

In a calm interface, every action competes for the user's
attention. The button's job is to win that competition —
not through visual noise, but through placement, spacing,
and the quiet confidence of being the only element that
invites touch.

A button in SleepWise never shouts. It sits where the user
naturally looks after understanding the information above it.
It uses no icon — the text is the action. It wears no gradient —
the user should trust it because of where it is, not how
it glows.

Design rule: One primary button per screen. If there must
be a secondary action, it is text only. Two primary buttons
is a design failure — the screen has not been edited enough.

CARD
────────────────────────────────────────────────────────────
Why it exists:
To say "this information belongs together."

A card groups related information so the user can process
it as a unit. It creates visual breathing room around a
single idea.

Cards in SleepWise do not float. They are not elevated from
the surface. They are distinguished by a subtle border or
by internal padding — not by shadows that suggest they are
"above" other content.

A card should never contain more than one insight. If a card
contains multiple pieces of information, it is not a card —
it is a page that has not yet been broken into sections.

Design rule: Cards nest one level deep. A card never contains
another card. If nesting is required, the information structure
needs to be redesigned.

INPUT
────────────────────────────────────────────────────────────
Why it exists:
To invite the user to share something about themselves.

An input in SleepWise is not a data collection tool. It is
an invitation. The user is making a deposit of personal
information, and the input should honor that.

The design must communicate:
- What kind of information is being requested
- That the information will be handled with care
- That there is no rush to provide it

Inputs have a single line (no multi-line unless journaling).
They use a bottom border, not a full box — the information
flows into the page, not into a container.

Design rule: An input should never appear on a screen with
more than three other inputs. If there are more than four,
the form should be broken into multiple screens.

SLIDER
────────────────────────────────────────────────────────────
Why it exists:
To capture a gradient of human experience that cannot be
reduced to discrete options.

Sleep, mood, stress, energy — these are not binary states.
The slider exists because human experience is continuous,
and forcing it into categories would be dishonest.

The slider has no numeric label by default. The user should
feel their answer, not calculate it. A haptic pulse at each
quintile provides tactile feedback without visual noise.

Design rule: The slider track is 4px high. The thumb is
20px. The thumb should never have a numeric label hovering
above it — that turns a feeling into a calculation.

RING
────────────────────────────────────────────────────────────
Why it exists:
To represent a whole that is greater than the sum of its parts.

The Sleep Score is a composite of many variables. The ring
communicates that the score is not a single number — it is
a circle, a cycle, a complete picture.

The ring is the only component in SleepWise that uses soft
neumorphism. This is deliberate: the ring is the closest we
come to a physical object. It should feel like it could be
touched.

The ring never animates continuously. It fills once — on
reveal — and then sits in stillness. A spinning ring would
be a loading indicator. The Sleep Score ring is not loading.
It has arrived.

Design rule: The ring is always 3px stroke. The fill color
never changes based on score quality (no green for good,
no red for bad). The number itself carries the meaning.
The ring is context, not judgment.

BADGE
────────────────────────────────────────────────────────────
Why it exists:
To provide an immediate, visual answer to the question:
"Should I trust this?"

Evidence badges exist because SleepWise makes claims about
sleep science, and every claim must earn its credibility.

The badge is minimal — a dot and a word. It does not draw
attention to itself. It is present for the user who looks
for it and invisible to the user who does not.

Design rule: The badge has no background, no border, no icon.
A colored dot (6px) and a word in caption size. That is all.
The three colors are never red, yellow, or green — they are
sage, amber, and slate.

TOOLTIP
────────────────────────────────────────────────────────────
Why it exists:
To provide depth without clutter.

Not every user needs to understand RMSSD or N3 sleep
architecture. But some do. The tooltip exists so that depth
is available but never required.

A tooltip in SleepWise never contains critical information.
No user should ever miss something important because they
did not tap a tooltip. Tooltips contain context, elaboration,
and curiosity — not essentials.

Design rule: Tooltips appear on tap, not hover. They are
triggered by a small "i" icon or by tapping the term itself.
They contain at most three sentences. They disappear on the
next tap anywhere.

EVIDENCE (Full Component)
────────────────────────────────────────────────────────────
Why it exists:
To make the scientific foundation of every claim visible.

The evidence component is the most unique element in
SleepWise. It transforms a vague health claim — "sleep
is important for your heart" — into a traceable statement:
"Reduced HRV is associated with increased cardiovascular
mortality. [Cappuccio et al., 2010, Sleep — Meta-analysis]"

The evidence component has three states:
1. Badge only (the user sees "● High" and moves on)
2. Badge + title (the user taps and sees the citation title)
3. Full citation (the user taps again and sees the complete
   reference with link)

Each state is one tap deeper. The user controls how much
evidence they want.

Design rule: The evidence component appears on every screen
that contains a scientific claim. No exceptions. If a claim
cannot be cited, it is not displayed.

RECOMMENDATION
────────────────────────────────────────────────────────────
Why it exists:
To close the gap between information and action.

Data without action is entertainment. SleepWise shows data
so that the user can act on it — and the recommendation
component is the bridge.

A recommendation is not a tip. It is a personalized insight
with a specific action. It says: "Your data shows X. Try Y.
Expect Z."

The recommendation always includes:
- What the user's data shows (evidence)
- What to do (action)
- What outcome to expect (motivation)
- The evidence strength (trust)

Design rule: One recommendation per day. Never more. A
second recommendation suggests the first was not important
enough.

CHARTS
────────────────────────────────────────────────────────────
Why they exist:
To make patterns visible that text cannot describe.

The human visual system can detect patterns in a chart that
would take paragraphs to describe in text. Charts exist not
because they look "data-driven" — they exist because they
are the most efficient way to communicate change over time.

Every chart in SleepWise must answer one question:
"What should the user understand after looking at this?"

If the chart does not have a clear answer to that question,
it is decoration. Remove it.

Design rule: Charts have no more than two data series. A
chart with three or more series is not a communication tool —
it is a puzzle. The grid uses horizontal lines only. Vertical
lines add noise without information.

TIMELINE (Hypnogram)
────────────────────────────────────────────────────────────
Why it exists:
To show the user their sleep as a story that unfolded
over hours.

A hypnogram is not a chart — it is a timeline. It tells
the story of a night: when the user fell asleep, when they
entered deep sleep, when they dreamed, when they woke.

The timeline should be read like a narrative. The x-axis is
time. The y-axis is sleep depth. The user should be able to
see at a glance: "I got most of my deep sleep before midnight"
or "I was awake for a long period around 3 AM."

Design rule: The timeline uses distinct, muted colors for
each stage (N1, N2, N3, REM, Wake). The colors come from
the data visualization palette — never from the semantic
palette. Sleep stages are not "good" or "bad."

NAVIGATION
────────────────────────────────────────────────────────────
Why it exists:
To orient the user within the product.

Navigation in SleepWise serves one purpose: to answer
"where am I?" and "where can I go?" It does not promote,
suggest, or distract.

The bottom tab bar is the only persistent navigation. It
has five items. The user's current location is indicated
by a subtle weight change — no colored indicator, no badge,
no glow.

Navigation changes should not animate. The user decides
where to go, and the interface follows instantly. Animation
would imply the interface has its own timing.

Design rule: The navigation never changes based on context.
The same five items in the same order, always. No "smart"
navigation that rearranges based on usage — that is dishonest.

LOADING
────────────────────────────────────────────────────────────
Why it exists:
To hold space while the system works.

Loading is not a technical necessity to be minimized. It is
a moment of anticipation — and in that moment, the interface
can either create anxiety or create calm.

SleepWise loading states do not show progress. They do not
show estimated time. They do not apologize for the wait.
Instead, they create a meditative space — a gentle pulse,
a changing message that tells the user what is happening
behind the screen.

"Analyzing your heart rate variability..."
"Comparing to your baseline..."
"Preparing your morning brief..."

Each message is a window into the system. The user is not
waiting — they are being informed.

Design rule: The loading state changes its message every
5 seconds. It never uses a progress bar, percentage, or
spinner. It pulses at 6 breaths per minute — the rhythm
of calm.

EMPTY STATE
────────────────────────────────────────────────────────────
Why it exists:
To be present when there is nothing to say.

Empty states are the most neglected screens in most products.
They are treated as technical edge cases. In SleepWise, they
are treated as full design opportunities.

An empty state says: "There is no data here yet, and that
is perfectly fine. Here is what will happen when there is."

It never says: "No data found" — which sounds like an error.
It never uses an illustration of a sad cloud or an empty box.

The empty state is warm, patient, and forward-looking.

Design rule: Empty states always include:
- A statement normalizing the absence ("Your first score
  will appear after tonight's sleep.")
- What will happen next ("We'll analyze your data and have
  your morning brief ready at wake-up.")
- The same visual quality as any other screen

ERROR STATE
────────────────────────────────────────────────────────────
Why it exists:
To acknowledge that something went wrong without creating
anxiety.

Errors in SleepWise are never the user's fault. The interface
does not say "you made a mistake" — it says "something
interrupted the connection."

Error states are calm. They use the standard background
color (no red tint). They include:
- What happened (plain language, no error codes)
- What it means for the user (nothing is lost)
- What to do about it (specific action)

The error state never uses the word "error." It uses
"interruption" or "pause" — words that imply temporariness
rather than failure.

Design rule: Error states always include an action button.
An error with no action is a dead end. The user should never
be left staring at an unsolvable problem.

SUCCESS STATE
────────────────────────────────────────────────────────────
Why it exists:
To close the loop.

Every action the user takes — logging a habit, completing
a wind-down, finishing an assessment — needs acknowledgment.
The success state is that acknowledgment.

In SleepWise, success states are quiet. A checkmark.
A word. A subtle haptic. No fanfare.

The success state says: "Done. That mattered. Here is what
changed."

Design rule: Success states last 1.5 seconds and then
transition to the next state. They never require user
interaction to dismiss. The user should never have to
tap "OK" on a success message — that is double work.

PDF
────────────────────────────────────────────────────────────
Why it exists:
To make SleepWise data portable and clinically useful.

The PDF report exists because sleep health is not contained
within an app. It lives in conversations with doctors, in
referrals, in treatment plans. The PDF bridges that gap.

The PDF is designed as a clinical document — clean,
printable, grayscale-compatible, citation-inclusive. It
uses the same typographic system as the app but in a layout
suitable for letter-sized paper.

The PDF always includes:
- The user's name and the report period
- Sleep Score and key metrics
- Clinical screening scores (ISI, ESS) if available
- Trend visualization
- Evidence citations
- "Generated by SleepWise" with date

Design rule: The PDF is generated on-device. User data
never leaves the device for report generation. The PDF
is the user's document — SleepWise is just the printer.
```

---

## 5. Information Hierarchy

### The Law of the First Glance

When a user opens any screen in SleepWise, their eye must naturally land on the most important information within **one second**. If it takes longer than one second to find the primary message, the hierarchy has failed.

### Hierarchy Rules

```
RULE 1: THE PRIMARY ELEMENT IS ALONE

    The single most important piece of information on any
    screen occupies its own zone, visually separated from
    everything else by at least 48px of whitespace.

    Nothing competes with the primary element. Not a chart.
    Not a navigation bar. Not a call-to-action.

    The primary element is:
    - The Sleep Score on the morning brief
    - The sleep stage on the sleep detail screen
    - The trend on the insights screen
    - The article title on the knowledge screen
    - The user's name on the profile screen

RULE 2: SECONDARY INFORMATION IS GROUPED

    Once the user has registered the primary element, they
    look for supporting information. This information lives
    in a clearly defined zone below the primary element —
    typically the 4-pillar breakdown, the key insight, or
    the trend comparison.

    Secondary elements are grouped with consistent spacing
    (16px between items, 32px between groups). They are
    visually similar in weight — no item in the secondary
    group is more prominent than another.

RULE 3: TERTIARY INFORMATION IS AVAILABLE, NOT VISIBLE

    Details, definitions, historical context, and evidence
    sources are available on demand — through tap, not
    through default visibility.

    The user should never feel they are "missing" something
    they did not tap on. Tertiary information enriches the
    experience for those who want depth but never punishes
    those who do not.

RULE 4: ACTIONS FOLLOW INFORMATION

    The user should understand before they act.

    The call-to-action (recommendation, next step, button)
    always appears after the information it relates to.
    An action that precedes understanding creates confusion.
    An action that follows understanding creates confidence.

RULE 5: VISUAL WEIGHT MATCHES INFORMATION WEIGHT

    Size, color intensity, and position must correspond
    to informational importance.

    - The most important element is the largest
    - The second most important element is the next largest
    - Color is reserved for the most important 1–2 elements
    - Neutral tones signal "supporting information"

    A violation of this rule confuses users even if they
    cannot articulate why. They just know it "feels wrong."
```

### Visual Weight Reference

```
INFORMATION TYPE          SIZE          COLOR           POSITION

Primary metric            Largest       text-primary    Center / top
Secondary metrics         Body size     text-secondary  Below primary
Trend / comparison        Body size     accent          Right of metric
Insight (text)            Body size     text-secondary  Below metrics
Evidence badge            Caption       evidence color  Below insight
Recommendation            Body size     text-primary    Below insight
CTA                       Label         accent          Bottom of card
Navigation                Label         text-tertiary   Bottom of screen
Timestamp                 Caption       text-tertiary   Top or bottom edge
Citation                  Caption       text-tertiary   Bottom of card
```

---

## 6. Signature Moments

### What Makes a Moment "Signature"

A signature moment is an interaction that the user will remember — not because of what it does, but because of **how it makes them feel**. These moments are the emotional peaks of the product experience. They are designed with the same care that an architect brings to the entrance of a building.

### The Seven Signature Moments

```
MOMENT 1: MORNING GREETING
────────────────────────────────────────────────────────────
When: Every morning, first open after waking
What happens:
    The app opens to the user's name. Not a notification.
    Not a dashboard. The user's name, in a warm typeface,
    centered, generous space around it.

    "Good morning, Alex."

    The greeting pauses for 400ms before anything else appears.
    In that pause, the user registers: this is for me.

Why this matters:
    Most apps greet you with data. SleepWise greets you
    with your name. It centers the person, not the metrics.
    The pause communicates presence, not urgency.

Design rules:
    - The greeting is the first thing to appear
    - It uses the editorial serif (warmth)
    - It remains visible as the score reveals
    - The user's name is in a color that matches their
      chosen accent (a subtle personalization)
    - Never "Good morning!" — always "Good morning, [name]."

MOMENT 2: ASSESSMENT COMPLETION
────────────────────────────────────────────────────────────
When: After completing the ISI, ESS, or chronotype assessment
What happens:
    The final question fades out. A pause of 600ms. Then,
    instead of a "results" page, the user sees a single
    sentence acknowledging what they shared.

    For ISI: "Thank you. This gives us a clearer picture
    of your relationship with sleep."

    For ESS: "Thank you. Understanding your daytime
    experience helps us connect the dots."

Why this matters:
    Assessments are vulnerable acts. The user has shared
    personal information about their struggles. The signature
    moment acknowledges their vulnerability before moving
    to analysis. It says: "I see you. Thank you for trusting me."

Design rules:
    - The acknowledgment appears before any score or result
    - It uses the editorial serif (warmth, gratitude)
    - It is the only text on screen
    - After 2 seconds, the results fade in below it
    - The results never override the acknowledgment

MOMENT 3: SCORE REVEAL
────────────────────────────────────────────────────────────
When: First morning after device connection, and every morning
What happens:
    The score does not appear immediately. It reveals.

    1. The greeting appears (200ms)
    2. A soft ring traces from 3 o'clock (700ms)
    3. The number counts up from 0 to the actual value
       — each digit arriving as if being placed by hand (600ms)
    4. A gentle haptic at completion
    5. The insight text fades in below (300ms)

    The total reveal takes ~1.5 seconds. It is the slowest
    animation in the product — and it should be.

Why this matters:
    The score is the single most emotionally loaded number
    in the user's relationship with SleepWise. Revealing it
    slowly builds anticipation. The delay makes the arrival
    meaningful. A number that appears instantly would feel
    like a transaction. A number that reveals itself feels
    like a gift.

Design rules:
    - The reveal is never shorter than 1.2 seconds
    - The ring traces clockwise (forward motion, positive)
    - The number uses the editorial serif (monumental)
    - The haptic is a single tap (not a vibration)
    - The insight follows the number — data first, meaning second

MOMENT 4: EVIDENCE REVEAL
────────────────────────────────────────────────────────────
When: The first time a user taps an evidence badge
What happens:
    The user taps "● High" next to a claim. Instead of a
    tooltip popup, the entire card expands to reveal the
    citation — title, journal, year, authors, PMID.

    The expansion is slow (400ms). It feels like opening
    a drawer to find a letter.

    At the bottom: "View full study" — a link to PubMed.

Why this matters:
    The first time a user discovers that every claim in
    SleepWise is traceable to a peer-reviewed source, their
    relationship with the product changes. They move from
    "this seems right" to "this is verified." That transition
    is the most important trust-building moment in the product.

Design rules:
    - The expansion reveals the citation, not a summary
    - The citation is typeset like a bibliography (academic
      formatting, small size, precise)
    - The PMID is included (it is the identifier clinicians trust)
    - The "View full study" link opens in-app browser, not Safari
    - After viewing one citation, the evidence dot is subtly
      enhanced — a mark of trust earned

MOMENT 5: WEEKLY REPORT ARRIVAL
────────────────────────────────────────────────────────────
When: Each Sunday/Monday morning
What happens:
    The weekly report does not appear as a notification.
    It arrives as a **contained experience** within the
    morning brief.

    The first indication is a subtle badge on the Insights
    tab: "New report" in text, not a red dot.

    When opened:
    1. "Your week in sleep" — serif, warm
    2. A full-screen trend chart, spanning 7 days
    3. The pattern of the week (one insight)
    4. The habit consistency score
    5. Next week's focus (one recommendation)

    It takes 20 seconds to read. It never takes more.

Why this matters:
    Weekly reports are retention engines in most products —
    designed to show progress and encourage continued use.
    SleepWise's weekly report is different. It is designed
    to show the user something they might have missed in
    their daily attention: a pattern, a trend, a change.

    The report is not about "engagement." It is about
    **discovery**. The user learns something about themselves
    that the daily view cannot show.

Design rules:
    - The report is always available (never a notification-only
      experience — the user can revisit past reports)
    - The pattern insight is the hero — not the average score
    - The habit consistency score is visualized, not calculated
      (show the dots, not the percentage)
    - Next week's focus is one thing. Never "this week focus
      on these three things."
    - Export to PDF is available but not prominent

MOMENT 6: MONTHLY STORY
────────────────────────────────────────────────────────────
When: First day of each month
What happens:
    The monthly report is not a bigger version of the weekly
    report. It is a **narrative** — the story of the user's
    sleep over the past month.

    Sections:
    1. "Your sleep, this month" — one sentence summary
    2. Month-over-month comparison — score, TST, HRV
    3. What changed — "You added morning light. Your SOL
       improved by 8 minutes."
    4. What stayed the same — "Your chronotype remained
       stable. Your ideal bedtime is 10:45 PM."
    5. The month ahead — one focus area

    The monthly story uses the editorial serif throughout.
    It feels like reading a letter from someone who knows
    you well.

Why this matters:
    Monthly is the first timescale at which meaningful change
    becomes visible. A single night is noise. A week is a
    pattern. A month is a **trajectory**. The monthly story
    is where the user sees that their actions are producing
    results — or learns that they need to try something new.

Design rules:
    - The serif is used throughout (editorial warmth)
    - Charts are simpler than weekly (one per section, clean)
    - The "what changed" section is algorithmic but written
      in plain language — never "TST increased 8.2%"
    - Always "TST increased from 6h 48m to 7h 12m"
    - The PDF export is more prominent here (share with doctor)

MOMENT 7: RECOVERY MILESTONE
────────────────────────────────────────────────────────────
When: After 7, 30, 60, 90, 180, and 365 consecutive nights
What happens:
    The user opens the app to a quiet acknowledgment.
    Not a popup. Not a celebration. A shift in the morning
    greeting.

    At 7 nights: "Good morning, Alex. One week of SleepWise.
    You're building your foundation."

    At 30 nights: "Good morning, Alex. One month of sleep
    stories. You've learned more about your rest this month
    than most people learn in a year."

    At 90 nights: "Good morning, Alex. Three months. Your
    data has revealed patterns that most people never see."

    At 365 nights: "Good morning, Alex. One year. You have
    the most valuable sleep dataset on the planet — your own."

Why this matters:
    Most products celebrate milestones with gamification —
    badges, confetti, social sharing. SleepWise celebrates
    with **recognition**. The milestone is acknowledged not
    as an achievement to be displayed, but as evidence of
    commitment — the user has shown up for themselves for
    X nights. That deserves recognition, not a leaderboard.

Design rules:
    - The milestone is integrated into the existing greeting
      (no separate screen, no popup)
    - The language is about what the user has gained, not how
      long they have been using the product
    - No badges, no confetti, no share prompts
    - The 365-day milestone includes a full year-in-review
      (automatically generated, PDF-exportable)
```

---

## 7. Brand Rituals

### What Makes a Ritual

A ritual is a repeated experience that becomes part of the user's day or week. Unlike notifications — which are interruptions — rituals are **anticipated moments**. The user knows they are coming and looks forward to them.

Rituals are the heartbeat of SleepWise. They create rhythm in a product that exists to improve the most rhythm-dependent biological process.

```
RITUAL 1: THE MORNING BRIEF
────────────────────────────────────────────────────────────
Frequency: Daily, upon waking
Duration: 10–15 seconds to read, 30 seconds for full engagement
Format: In-app + optional push notification

The morning brief is the anchor ritual of SleepWise. It
is the user's first digital interaction of the day — and
it must set the tone.

The brief follows a fixed structure:
1. Greeting (the user's name)
2. Sleep Score (the number, revealed slowly)
3. One insight (what happened last night)
4. One recommendation (what to try tonight)

The user can engage deeply or glance and go. The brief
works at both depths.

What makes it a ritual:
    - Fixed structure — the user knows what to expect
    - Fixed timing — it arrives at their wake-up time
    - Personal — it speaks to their specific night
    - Finite — it ends after the recommendation

Design rule: The morning brief is always the first thing
the user sees when opening the app before noon. After noon,
the app opens to the dashboard.

RITUAL 2: THE EVENING REFLECTION
────────────────────────────────────────────────────────────
Frequency: Daily, 30 minutes before optimal bedtime
Duration: 30 seconds for check-in, 10–20 minutes for wind-down
Format: In-app (dark mode, warm) + optional push reminder

The evening reflection transitions the user from the day's
activity to the night's rest. It is not a "log your habits"
screen — it is an invitation to arrive in the present.

Structure:
1. "Your wind-down begins in 15 minutes" — soft, warm
2. Evening check-in — stress, caffeine, alcohol, meals —
   each one a single tap, not a form
3. Readiness score — "Your body is at 78. Moderate recovery
   need. An early night would help."
4. Wind-down audio — one recommendation, one tap to play

What makes it a ritual:
    - It arrives at the same time each night
    - It asks the same questions in the same order
    - It ends with the same action (audio, breathing)
    - The user associates the warm dark screen with "time
      to slow down"

Design rule: The evening reflection is the only screen in
SleepWise that uses a dark background with warm amber
accents. This visual shift is a circadian cue.

RITUAL 3: THE WEEKLY STORY
────────────────────────────────────────────────────────────
Frequency: Weekly (Sunday or Monday)
Duration: 20–30 seconds to read, 2 minutes for full report
Format: In-app + optional email

The weekly story transforms seven nights of data into one
narrative arc. It answers the question the user has been
asking all week: "Is this working?"

Structure:
1. The average score and trend direction
2. The pattern of the week — one thing the user's data reveals
3. Habit consistency — visual dots, not percentages
4. Next week's focus — one recommendation

What makes it a ritual:
    - It arrives on the same day each week
    - It has a fixed structure the user learns to anticipate
    - It looks backward (patterns) and forward (focus)
    - It creates a weekly "checkpoint" that breaks the daily
      rhythm and provides perspective

Design rule: The weekly story is always available — never
notification-only. The user can return to past weeks.
The story is exportable as a single-page PDF.

RITUAL 4: THE MONTHLY JOURNEY
────────────────────────────────────────────────────────────
Frequency: Monthly (1st of each month)
Duration: 1–2 minutes to read
Format: In-app + email premium summary

The monthly journey is the deepest ritual. It does not just
show what happened — it interprets what the data means for
the user's health trajectory.

Structure:
1. One-sentence summary of the month
2. Month-over-month comparison
3. What changed (specific habits, correlated scores)
4. What stayed the same (stable patterns, chronotype)
5. The month ahead (one focus area)
6. Clinical check-in reminder (ISI, ESS if quarterly)

What makes it a ritual:
    - Monthly cadence creates a natural reflection rhythm
    - It connects actions to outcomes over a meaningful timescale
    - It integrates clinical screening as a normal, non-
      alarming part of health maintenance
    - It is the primary shareable artifact (for physicians)

Design rule: The monthly journey uses the editorial serif
throughout. It is the most "written" experience in the
product — the opposite of a dashboard.

RITUAL 5: THE KNOWLEDGE DROP
────────────────────────────────────────────────────────────
Frequency: 2–3 times per week
Duration: 2–3 minutes to read
Format: In-app (within Hub) + optional push notification

The knowledge drop is a small dose of sleep science,
personalized to the user's current patterns. It arrives
not as a generic article but as a targeted response to
something the user's data has revealed.

Example: If the user's WASO has been elevated for three
nights, the knowledge drop is: "Understanding night
waking — and what to do about it."

What makes it a ritual:
    - It feels responsive, not broadcast
    - It is short enough to read in a single sitting
    - It always includes an evidence badge
    - It always ends with a one-tap action

Design rule: The knowledge drop is never longer than a
3-minute read. It includes exactly one inline data card
showing the user's own data. It ends with one recommended
action.

RITUAL 6: THE RECOVERY CELEBRATION
────────────────────────────────────────────────────────────
Frequency: On milestone (7, 30, 60, 90, 180, 365 days)
Duration: 5 seconds acknowledgment
Format: Integrated into morning brief

This is the quietest ritual. It is not a separate screen,
not a notification, not a badge. It is a single sentence
added to the morning greeting — and the user must be
paying attention to notice it.

At 30 days: The greeting says "One month, Alex." instead
of "Good morning, Alex."

That is all. The score then appears as usual. But the
user knows — and the product knows they know.

What makes it a ritual:
    - It is subtle enough to be missed (which makes finding
      it feel special)
    - It is cumulative — each milestone builds on the last
    - It is not shareable, not displayed, not gamified
    - It is a private acknowledgment between the user and
      the product
```

---

## 8. Design Language

### The Vocabulary of SleepWise

Words are design elements. Every word the user sees shapes their relationship with the product. The SleepWise vocabulary has been curated — some words are welcomed, some are banned, and many common health-app words have been reimagined.

### Words We Use

```
USED                              INSTEAD OF

Sleep Story                       Sleep Data / Sleep Log
Morning Brief                     Dashboard / Home
Evening Reflection                Wind-Down / Sleep Prep
Weekly Story                      Weekly Report / Stats
Monthly Journey                   Monthly Report / Analytics
Sleep Score                       Score (alone — without "sleep" is ambiguous)
Recovery Journey                  Recovery Plan / Protocol
Evidence                          Science / Research
Insight                           Data Point / Metric
Pattern                           Trend / Analysis
Your Body's Response              Biofeedback / Biometrics
Tonight's Focus                   Recommendation / Tip
Today's Readiness                 Readiness Score / Recovery Score
Sleep Health                      Sleep Hygiene / Sleep Quality
Your Baseline                     Average / Mean
Your Rhythm                       Schedule / Routine
Night-Time Story                  Hypnogram / Sleep Stages
Knowledge Drop                    Article / Post
Body Insight                      Health Metric / Vitals
Your Sleep Health                 Sleep Performance / Sleep Optimization
Quiet Time                        Wind-down / Relaxation
Connected                         Synced / Paired
Let's Explore                     Start / Begin / Launch
```

### Words We Never Use

```
BANNED                              BECAUSE

Dashboard                           Overused, generic, implies a control panel
Submit                              Transactional, bureaucratic
Complete                            Implies a task was finished, not a moment experienced
AI Analysis                         Creates skepticism, sounds gimmicky
Algorithm                           Sounds opaque, untrustworthy
Biohack                             Pseudoscientific, alienating
Optimize                            Suggests the user is a machine to be tuned
Hack (as in "sleep hack")           Cheapens the science
Leverage                            Corporate jargon
Synergize                           Corporate jargon
Journey (alone — overused)          Only used in "Sleep Journey" or "Recovery Journey"
Revolutionary                       Claims we cannot defend
Game-changer                        Claims we cannot defend
Disruptive                          Claims we cannot defend
Bad (as in "bad sleep")             Moral judgment
Good (as in "good sleep")           Moral judgment
Poor (as in "poor sleep quality")   Clinical judgment without clinical context
Normal                              Implies deviation from a standard that may not exist
Should (as in "you should")         Prescriptive, authoritarian
Must (as in "you must")             Prescriptive, authoritarian
Always (as in "always avoid")       Absolutes that ignore individual variation
Never (as in "never eat before bed") Absolutes that ignore individual variation
Fix (as in "fix your sleep")        Pathologizes a normal biological variation
Problem (as in "your sleep problem") Pathologizes
Error                               Use "Interruption" or "Pause" instead
Failed (as in "sync failed")        Blame language
Alert                               Alarmist — use "Notice" or "Signal" instead
Warning                             Alarmist — use "Signal" or "Pattern" instead
Upgrade                             Transactional — use "Explore Premium" instead
Pro (as in "go Pro")                Generic, overused in SaaS
```

### Language Principles

```
PRINCIPLE 1: SPEAK IN SENTENCES, NOT LABELS

    A dashboard says: "HRV: 32ms"
    SleepWise says: "Your heart rate variability was
    32 milliseconds last night — 8% below your average."

    A label reports. A sentence explains.

PRINCIPLE 2: USE THE USER'S DATA TO NAME THE STORY

    Not: "Your sleep quality was moderate"
    But: "Your sleep was interrupted by two waking periods
    last night, totaling 38 minutes."

    The first is a judgment. The second is an observation.
    Let the user decide if 38 minutes of waking is "moderate"
    for them.

PRINCIPLE 3: ONE CLAIM PER SENTENCE

    Not: "Your HRV was lower and your heart rate was higher,
    which suggests recovery was impaired."
    But: "Your HRV was 12% below your baseline."
    Then: "Your heart rate was 5 beats above your average."
    Then: "Together, this suggests your body is still
    recovering from yesterday."

    Three sentences. Three thoughts. The user can process
    each one before moving to the next.

PRINCIPLE 4: EVIDENCE IS PART OF THE VOCABULARY

    Every claim about sleep science is paired with its
    evidence strength. This is so consistent that it
    becomes part of the language:

    "Your deep sleep was 18% below average last night.
    [Evidence: High]"

    The evidence badge is not a separate element — it is
    a natural part of the sentence.

PRINCIPLE 5: THE USER'S NAME IS THE MOST IMPORTANT WORD

    Use the user's name at the start of every major
    interaction. It centers the experience.

    "Good morning, Alex."
    "Your sleep, Alex."
    "For you, Alex: your deep sleep..."

    A name is a gift. Use it generously.
```

---

## 9. Motion DNA

### The Physics of SleepWise

Motion in SleepWise is not "animation." It is **physical behavior** — the way objects in the interface would move if they existed in a warm, calm room with natural light and the gravity of Earth.

### Speed

```
SPEED REFERENCE
────────────────────────────────────────────────────────────

    Micro-interaction (tap feedback)         80ms
    State change (toggle, switch)           150ms
    Element appearance (fade in)            200ms
    Screen element transition              300ms
    Card expansion                          400ms
    Content reveal (insight, text)          400ms
    Score ring trace                        700ms
    Score number count-up                   600ms
    Morning Brief full reveal               1,500ms
    Screen-to-screen transition             No animation

    RULE: No animation faster than 80ms (it becomes invisible).
    No animation slower than 1,500ms (it feels sluggish).
    The majority of animations live between 200ms and 400ms —
    fast enough to feel responsive, slow enough to feel calm.
```

### Weight

```
WEIGHT REFERENCE
────────────────────────────────────────────────────────────

    Objects in SleepWise have weight. They do not float.
    They do not bounce. They move like ceramic on linen.

    HEAVY ELEMENTS (Score, Primary Cards)
        - Longer duration (400–700ms)
        - Ease-out only (they decelerate to a stop)
        - No bounce, no overshoot
        - They feel like they are settling into place

    MEDIUM ELEMENTS (Buttons, Badges, Labels)
        - Medium duration (200–300ms)
        - Ease-out
        - No overshoot
        - They feel like they are arriving

    LIGHT ELEMENTS (Tooltips, Hover states, Dividers)
        - Short duration (80–200ms)
        - Ease-out or instant
        - They appear and disappear without ceremony
```

### Rhythm

```
RHYTHM REFERENCE
────────────────────────────────────────────────────────────

    Elements on a screen do not all appear at once.
    They arrive in sequence — one at a time — so the user
    can process each one before the next appears.

    SEQUENCE RULES:
    1. The primary element arrives first (alone)
    2. Pause (150ms minimum)
    3. Secondary elements arrive (simultaneously, grouped)
    4. Pause (150ms minimum)
    5. Tertiary elements arrive (simultaneously, grouped)

    STAGGER RULES:
    - When multiple elements of the same type appear (e.g.,
      four pillars in the Morning Brief), they appear at
      60ms intervals — fast enough to feel simultaneous,
      slow enough to feel sequenced
    - Never stagger more than 6 elements (after 6, the
      delay between first and last becomes frustrating)

    SCROLL RHYTHM:
    - Content enters from the bottom of the viewport as
      the user scrolls, not from the top
    - Elements become visible 60px before they reach the
      center of the screen
    - No parallax, no sticky elements
```

### Physics

```
PHYSICS REFERENCE
────────────────────────────────────────────────────────────

    Gravity constant: 9.8 m/s² (applies to all elements)

    EASING CURVES:
    - Default: cubic-bezier(0.4, 0, 0.2, 1)
      — "Standard ease-out" — for almost everything
    - Enter: cubic-bezier(0, 0, 0.2, 1)
      — "Ease-out only" — for elements appearing
    - Exit: cubic-bezier(0.4, 0, 1, 1)
      — "Ease-in only" — for elements disappearing
        (rare — most elements fade, they do not exit)
    - Spring: cubic-bezier(0.34, 1.56, 0.64, 1)
      — Used only for toggles and the score haptic
      — Never for visual elements

    WHAT PHYSICS MEANS IN PRACTICE:
    - Objects accelerate when they start moving (ease-out)
    - Objects decelerate when they stop (ease-out)
    - Objects never bounce (no spring for UI elements)
    - Objects never move at constant speed (no linear motion)
    - Objects never hover mid-air (no floating)
```

### Breathing

```
BREATHING REFERENCE
────────────────────────────────────────────────────────────

    The screen itself breathes.

    Loading state: 6 breaths per minute (inhale 3s, exhale 3s)
        The ring pulses at this rate. The user's nervous
        system synchronizes.

    Ambient state: The screen's luminosity shifts by 2%
        over a 30-second cycle — imperceptible to conscious
        attention, perceptible to the autonomic nervous system.

    Morning state: Slight positive shift in color temperature
        as the user engages — the screen "brightens" subtly.

    Evening state: Gradual warm shift in color temperature —
        the screen "warms" as the user approaches bedtime.

    These shifts are not features. They are **atmospheric
    design** — the interface as environment, not tool.
```

### Transitions

```
TRANSITION RULES
────────────────────────────────────────────────────────────

    SCREEN-TO-SCREEN:
    No animation. The new screen appears instantly.
    The user decided where to go — the interface follows.

    STATE-TO-STATE (same screen):
    Content cross-fades (150ms) or transforms (300ms).
    The context remains stable — only the content changes.

    MODAL-TO-CONTENT:
    The modal slides up from the bottom (300ms, ease-out).
    The background darkens to 40% opacity (200ms).
    The modal never slides in from the side or scales in.

    CARD-TO-DETAIL:
    The card expands (400ms, ease-out) to reveal detail.
    The expansion starts from the center of the card — not
    from an edge.

    NOTIFICATION-TO-APP:
    Tapping a notification opens directly to the relevant
    content. No loading screen. No intermediate state.
    The transition is instant.
```

---

## 10. Illustration DNA

### The Philosophy of Representation

SleepWise illustrates concepts that are invisible — sleep stages, circadian rhythms, autonomic nervous system activity — and makes them visible. This is a responsibility. The way we draw these things shapes how users think about them.

### How We Draw

```
LINE
────────────────────────────────────────────────────────────
    Every illustration in SleepWise is drawn with a single
    line weight: 1.5px.

    This consistency means illustrations read as a family.
    No illustration is thicker or thinner than another.
    They are all made of the same material.

    The line has:
    - Rounded caps (2px radius)
    - Rounded joins (2px radius)
    - Slight organic variation (0.1px) — hand-drawn feel
    - No taper at endpoints (consistent width throughout)

    The line is not perfectly straight. It has micro-
    curvature — the quality of a skilled hand drawing
    slowly on good paper.

COLOR
────────────────────────────────────────────────────────────
    Illustrations use at most two colors:
    1. The primary color (accent-default, bronze-default,
       or text-secondary — chosen per context)
    2. The background color (bg-base or bg-surface)

    No fills. No gradients. No three-color illustrations.
    An illustration that requires three colors to communicate
    needs to be simplified.

SHAPE
────────────────────────────────────────────────────────────
    Organic over geometric. Circles are slightly imperfect.
    Lines curve with intention but not precision.

    Asymmetry is welcome. Perfect symmetry feels machine-made.
    SleepWise is about human biology — and human biology is
    never perfectly symmetrical.

    The human form, when represented:
    - Profile only (never facing forward)
    - Shoulder and neck (the body at rest)
    - No facial features (anonymous, universal)
    - No hands (too specific, too emotional)
```

### What We Draw

```
SLEEP STAGES
────────────────────────────────────────────────────────────
    Represented as **waveforms** — horizontal undulating
    lines that vary in frequency and amplitude.

    N3 (deep sleep): Low frequency, high amplitude — wide,
    slow waves.

    REM: High frequency, low amplitude — rapid, small waves.

    N2: Sleep spindles — brief bursts of higher frequency
    against a steady background.

    N1: Transitional — irregular, fading from wake to sleep.

    These waveforms are abstract but recognizable. The user
    learns to read them without a legend.

CIRCADIAN RHYTHM
────────────────────────────────────────────────────────────
    Represented as a **circle interrupted by a gap** —
    like a clock face with one hour removed.

    The arc of the circle represents the 24-hour cycle.
    The gap represents the sleep window. The position of
    the gap shifts to indicate chronotype — early gap for
    morning types, late gap for evening types.

    This symbol is used across the product: in the chronotype
    analysis, in social jetlag visualization, in bedtime
    regularity tracking.

BODY SYSTEMS
────────────────────────────────────────────────────────────
    Represented as **schematic diagrams** — not anatomical
    illustrations.

    The body is a single line drawing (profile, shoulder
    and neck). Organs are represented as abstract shapes
    within the body outline:

    - Heart: a simple curved shape, not an anatomical heart
    - Lungs: two soft ovals
    - Brain: a curved upper contour with wave patterns inside
    - Nervous system: a branching line from spine outward

    These are not medical illustrations. They are conceptual
    maps. The user should feel the body as a system, not as
    a collection of organs.

SLEEP WITHOUT CLICHÉS
────────────────────────────────────────────────────────────
    SleepWise never draws:
    - A crescent moon with a face
    - Stars
    - A person sleeping (eyes closed, blanket, pillow)
    - ZZZ
    - A bed
    - A night sky
    - A clock showing late time

    Instead, SleepWise draws:
    - A single horizontal line at rest (sleep as stillness)
    - A waveform fading to silence (sleep as transition)
    - A circle with one segment highlighted (sleep as part
      of a cycle)
    - A horizon line with light on one side, dark on the
      other (sleep as boundary)

    The goal is to represent sleep not as an object or an
    activity, but as a state — a condition of being that
    can be felt but not pictured. The illustrations point
    toward the feeling without trying to capture it literally.
```

### How We Do Not Draw

```
BANNED ILLUSTRATION PATTERNS
────────────────────────────────────────────────────────────

    ❌ Cartoon characters or mascots
        SleepWise is not friendly in a childish way.
        It is warm in an adult way.

    ❌ Anatomically detailed organs
        We are not a medical textbook. Schematic is better.

    ❌ Sleeping figures (any posture, any context)
        Too literal. Reduces sleep to a body in a bed.

    ❌ Celestial imagery (moons, stars, night skies)
        Belongs to astrology, not sleep science.

    ❌ Dreamy or surreal illustrations
        Undermines evidence-based positioning.

    ❌ Decorative illustrations (flowers, clouds, leaves
        without functional relevance)
        Every illustration has a purpose. If it is not
        communicating a concept, it is not needed.

    ❌ AI-generated or procedurally generated illustrations
        Every illustration is drawn by a human. The hand
        of the artist is part of the premium experience.
```

---

## 11. Premium Checklist

### The Gate

Every screen — before it ships — must pass through this checklist. A screen that fails any item does not ship until it is resolved. No exceptions. No "ship now, fix later."

```
────────────────────────────────────────────────────────────
SECTION 1: CALM
────────────────────────────────────────────────────────────

☐ The screen could be shown to someone 5 minutes before
    bedtime without creating anxiety.

☐ No element pulses, flashes, or animates continuously.

☐ There is no red dot, badge count, or alert indicator
    anywhere on the screen.

☐ The primary content is immediately identifiable within
    1 second.

☐ The screen does not ask the user to make a decision
    before they have understood the information.

────────────────────────────────────────────────────────────
SECTION 2: TRUST
────────────────────────────────────────────────────────────

☐ Every claim about sleep science on this screen has a
    visible evidence badge within 1 tap.

☐ The user can trace any number on this screen back to
    its source within 2 taps.

☐ The screen does not use superlatives ("revolutionary,"
    "game-changing," "breakthrough").

☐ The screen does not use shame language ("bad," "poor,"
    "failed," "should have").

☐ If the screen displays a clinical screening result, it
    includes an appropriate disclaimer.

────────────────────────────────────────────────────────────
SECTION 3: HIERARCHY
────────────────────────────────────────────────────────────

☐ The most important information is the largest element
    on the screen.

☐ There is exactly one primary visual anchor — one thing
    the eye lands on first.

☐ Secondary information is visually grouped, not scattered.

☐ Tertiary information is available on tap, not visible
    by default.

☐ The action (button, link, recommendation) appears after
    the information, never before it.

────────────────────────────────────────────────────────────
SECTION 4: TYPOGRAPHY
────────────────────────────────────────────────────────────

☐ Body text is 15px minimum on mobile (16px preferred).

☐ Caption text is 13px minimum.

☐ Line height is 1.5 minimum for body text.

☐ Maximum line length is 72 characters.

☐ No text is set in all-caps (except optional overlines
    at 11–12px).

☐ The typeface choice matches the content type:
    editorial serif for narrative, sans for data and UI.

────────────────────────────────────────────────────────────
SECTION 5: COLOR
────────────────────────────────────────────────────────────

☐ No pure white (#FFFFFF) is used as a background.

☐ No pure black (#000000) is used as text.

☐ No blue is used as a primary or accent color.

☐ All text meets WCAG AA contrast (4.5:1 minimum).

☐ Color is never the only differentiator — all information
    is also conveyed through position, size, or text.

☐ The semantic color is appropriate: sage for evidence
    strength, muted amber for attention, muted terracotta
    for risk — never traffic-light red/yellow/green.

────────────────────────────────────────────────────────────
SECTION 6: MOTION
────────────────────────────────────────────────────────────

☐ Every animation serves comprehension. There is no
    decorative motion.

☐ No animation takes longer than 1,500ms.

☐ No animation is faster than 80ms (micro-interactions
    excluded).

☐ Elements arrive sequentially, not simultaneously.

☐ The screen works correctly with prefers-reduced-motion:
    all animations are instant or cross-fade.

────────────────────────────────────────────────────────────
SECTION 7: TOUCH & INTERACTION
────────────────────────────────────────────────────────────

☐ All touch targets are minimum 44×44pt (48pt preferred).

☐ There is at most one primary button on the screen.

☐ Secondary actions are text-only (no secondary button style).

☐ The screen does not use horizontal scrolling.

☐ Back navigation is available and predictable.

☐ Pull-to-refresh is not present (it is not needed —
    the app refreshes on open).

────────────────────────────────────────────────────────────
SECTION 8: CONTENT
────────────────────────────────────────────────────────────

☐ Every piece of copy on the screen has been reviewed
    against the Design Language vocabulary (no banned words).

☐ The copy speaks in sentences, not labels.

☐ There are no placeholder or "lorem ipsum" texts.

☐ Error messages (if present) include an action — never
    a dead end.

☐ Empty states (if present) normalize the absence and
    describe what happens next.

☐ The screen does not contain clichés ("sleep like a baby,"
    "early bird," "night owl" in UI copy).

────────────────────────────────────────────────────────────
SECTION 9: CONSISTENCY
────────────────────────────────────────────────────────────

☐ All buttons on this screen use the same corner radius
    as buttons on every other screen (8px).

☐ All cards use the same padding as cards everywhere else
    (20px minimum).

☐ The spacing between elements follows the 8px grid.

☐ The type scale matches the global type specification.

☐ The color values match the design token specification.

────────────────────────────────────────────────────────────
SECTION 10: PREMIUM FEEL
────────────────────────────────────────────────────────────

☐ The screen has been reviewed for visual density —
    whitespace is generous, not sparse.

☐ The screen would look appropriate in a high-end wellness
    clinic brochure.

☐ The screen would not look out of place next to an Apple
    Health interface.

☐ The screen does not look like any other sleep app on the
    market (verified by competitive audit of current top 10).

☐ The screen uses no design trends that will date it within
    2 years.

☐ The screen has been seen by at least one person who was
    not involved in its creation, and that person understood
    it within 3 seconds.

────────────────────────────────────────────────────────────
FINAL GATE
────────────────────────────────────────────────────────────

☐ If this screen were the only thing a user ever saw of
    SleepWise, would they trust us?

    If the answer is not a confident "yes," the screen
    needs to go back to design.
```

---

### The Postscript

This document defines what SleepWise is and what it will always be. As the product evolves — as new features are added, new platforms are launched, new designers join the team — this document is the constant.

Every design decision traces back to a principle in this document.
Every principle in this document traces back to a single belief:

> **Sleep is not a metric. It is a relationship.**

Design accordingly.

---

*This document is the immutable design constitution of SleepWise. It is not a living document. It changes only when the founding team agrees, unanimously, that a principle no longer serves the product. This should happen no more than once per year.*

*Every designer, engineer, content writer, and product manager must read this document before contributing to SleepWise. Not once. Every time they start a new project.*
