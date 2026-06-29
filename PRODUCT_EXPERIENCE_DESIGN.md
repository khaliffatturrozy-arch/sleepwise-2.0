# SleepWise — Product Experience Design

**Status:** Pre-Build / UX Architecture Phase  
**Document Type:** Experience Design Specification  
**Last Updated:** June 2026  

---

## Table of Contents

1. [Complete Information Architecture](#1-complete-information-architecture)
2. [Screen Inventory](#2-screen-inventory)
3. [User Journey](#3-user-journey)
4. [UX Writing Guidelines](#4-ux-writing-guidelines)
5. [Interaction Design Principles](#5-interaction-design-principles)
6. [Dashboard Architecture](#6-dashboard-architecture)
7. [Assessment Experience](#7-assessment-experience)
8. [Result Experience — The Premium Sleep Report](#8-result-experience)
9. [Knowledge Hub Experience](#9-knowledge-hub-experience)
10. [Notification Strategy](#10-notification-strategy)
11. [Retention Strategy](#11-retention-strategy)
12. [Premium Experience Checklist](#12-premium-experience-checklist)
13. [Accessibility Strategy](#13-accessibility-strategy)
14. [Mobile-First Experience](#14-mobile-first-experience)
15. [Future Product Expansion](#15-future-product-expansion)

---

## 1. Complete Information Architecture

### 1.1 Navigation Hierarchy

The app uses a **5-tab bottom navigation** as the persistent structural backbone. Each tab represents a distinct cognitive mode.

```
┌────────────────────────────────────────────────────┐
│                     BOTTOM NAV                       │
├──────────┬──────────┬──────────┬──────────┬─────────┤
│   Today   │   Sleep  │ Insights │   Hub    │  You    │
│  (Home)   │  (Night) │ (Trends) │(Library) │ (Profile)│
├──────────┴──────────┴──────────┴──────────┴─────────┤
│  Mode:     │  Mode:    │  Mode:    │  Mode:   │  Mode:  │
│  Morning   │  Sleep   │  Analyze  │  Learn   │  Manage │
│  Check-in  │  Detail   │           │          │         │
└────────────────────────────────────────────────────┘
```

### 1.2 Navigation Structure (Tree)

```
📱 SleepWise App
│
├── 🏠 TODAY (Tab 1 — Primary Landing)
│   ├── Morning Summary (default, first visit of day)
│   │   ├── Sleep Score (hero)
│   │   ├── Score Breakdown (4-pillar ring or bar)
│   │   ├── Key Insight of the Morning
│   │   ├── Recommendation of the Morning
│   │   └── Today's Readiness / Recovery Score
│   ├── Evening Wind-Down (automatic switch after 8 PM)
│   │   ├── Tonight's Recommendation
│   │   ├── Evening Check-In Log (stress, caffeine, alcohol, meal)
│   │   ├── Wind-Down Audio Player
│   │   ├── Smart Alarm Setting
│   │   └── Bedtime Reminder
│   └── Home Feed (scrollable)
│       ├── Daily Tip Card
│       ├── Habit Streak Card
│       ├── Knowledge Hub Suggestion Card
│       └── Community / Social Proof Card (future)
│
├── 🌙 SLEEP (Tab 2 — Sleep Detail & History)
│   ├── Last Night (default)
│   │   ├── Hypnogram (sleep stages timeline)
│   │   ├── Vital Signs (HRV, HR, Resp Rate, Temp)
│   │   ├── Sleep Metrics (TST, SOL, WASO, SE, N3%, REM%)
│   │   ├── Context Tags (what affected sleep)
│   │   └── Comparison (vs. 7-day average)
│   ├── 7-Day View
│   │   ├── Sleep Score Trend (line chart)
│   │   ├── Consistency View (SRI grid — calendar heatmap style)
│   │   └── Weekly Pattern Insights
│   ├── 30-Day View
│   │   ├── Deep Trends (HRV, TST, N3% over time)
│   │   ├── Circadian Stability Analysis
│   │   └── Sleep Debt Accumulation Chart
│   ├── 90-Day View (Premium)
│   │   ├── Longitudinal Report
│   │   ├── Habit Correlation Analysis
│   │   └── Clinical Summary (PDF export)
│   └── Sleep Score History (scrollable timeline)
│
├── 📊 INSIGHTS (Tab 3 — Patterns & Analysis)
│   ├── Overview
│   │   ├── Top Pattern Discovered This Month
│   │   ├── Habit Correlation Matrix
│   │   └── Improvement Over Time (trend line)
│   ├── Correlations
│   │   ├── Caffeine → Sleep Quality Impact
│   │   ├── Alcohol → Sleep Quality Impact
│   │   ├── Exercise → Sleep Quality Impact
│   │   ├── Meal Timing → Sleep Quality Impact
│   │   ├── Stress → Sleep Quality Impact
│   │   └── Screen Time → Sleep Quality Impact
│   ├── Chronotype Analysis
│   │   ├── Estimated Chronotype
│   │   ├── Social Jetlag Assessment
│   │   └── Schedule Alignment Score
│   ├── Monthly Report (Premium)
│   │   ├── Executive Summary
│   │   ├── Month-over-Month Comparison
│   │   ├── Most Impactful Changes
│   │   └── PDF Export for Physician
│   └── Clinical Screening
│       ├── Sleep Apnea Risk Indicator
│       ├── Insomnia Severity (ISI)
│       ├── Daytime Sleepiness (ESS)
│       └── Referral Recommendations
│
├── 📚 HUB (Tab 4 — Knowledge Library)
│   ├── For You (personalized feed)
│   │   ├── Based on your recent patterns...
│   │   └── Suggested articles, guides, exercises
│   ├── Library (browse all)
│   │   ├── Articles (short-form, 2–3 min read)
│   │   ├── Guides (structured multi-step, 5–10 min)
│   │   ├── Exercises (audio + timed, 5–20 min)
│   │   └── Science Briefs (1-min evidence summaries)
│   ├── Topics (filterable)
│   │   ├── Sleep Science
│   │   ├── Circadian Rhythm
│   │   ├── Stress & Relaxation
│   │   ├── Nutrition & Sleep
│   │   ├── Exercise & Recovery
│   │   ├── Sleep Disorders
│   │   └── Mental Health
│   ├── Saved (bookmarked content)
│   └── Recommended Programs
│       ├── 7-Day Sleep Reset (guided program)
│       ├── 14-Day Circadian Alignment
│       └── Stress-to-Sleep Bridge
│
└── 👤 YOU (Tab 5 — Profile & Settings)
    ├── Profile
    │   ├── Name, Age, Timezone
    │   ├── Chronotype (confirmed/adjusted)
    │   ├── Sleep Goal (duration target, bedtime target)
    │   └── Health Context (optional: conditions, medications)
    ├── Device Connections
    │   ├── Apple Health (connected/disconnected)
    │   ├── Oura Ring
    │   ├── Whoop Band
    │   ├── Garmin
    │   ├── Fitbit / Google Fit
    │   └── Manual Entry (fallback)
    ├── Preferences
    │   ├── Notification Settings
    │   ├── Bedtime Window
    │   ├── Smart Alarm Settings
    │   ├── Morning Summary Preferences
    │   └── Data Sharing Preferences
    ├── Data & Privacy
    │   ├── Data Export (PDF, CSV, JSON)
    │   ├── Delete My Data
    │   ├── Privacy Policy
    │   ├── Encryption Status (badge: "Active")
    │   └── Connected Apps (OAuth management)
    ├── Subscription
    │   ├── Current Plan
    │   ├── Features by Tier
    │   ├── Upgrade / Downgrade
    │   └── Billing History
    ├── Clinical
    │   ├── My Reports (saved PDF reports)
    │   ├── Share with Provider
    │   └── Clinical Screening History
    └── Help & Support
        ├── FAQ
        ├── Contact Support
        ├── Onboarding Reset
        └── About SleepWise
```

### 1.3 Feature Hierarchy (by User Need)

```
ESSENTIAL (MVP — Core Loop)
├── Sleep Score (daily)
├── Morning Summary
├── Sleep Detail (hypnogram + vitals)
├── 7-day trends
├── Evening Check-In (caffeine, alcohol, stress, meals)
├── Basic Recommendations (3–5 daily)
├── Device Connection (Apple Health, Oura, Whoop, Garmin)
├── Onboarding (device link + baseline)
├── Profile & Settings
└── Authentication (email + social)

EXPECTED (Phase 1 — Competitive Parity)
├── Smart Alarm (optimal wake window)
├── Wind-Down Mode (audio + breathing)
├── Weekly Report (email + in-app)
├── Insights — Correlation Analysis
├── Knowledge Hub (library)
├── Chronotype Analysis
├── Social Jetlag Tracking
├── Sleep Regularity Index
├── Habit Streak Tracking
├── Notification Preferences
└── Dark Mode

DELIGHTFUL (Phase 2 — Differentiation)
├── ML-Adaptive Recommendations (learns user)
├── Personalized Wind-Down Audio (generative)
├── Circadian Rhythm Analysis
├── Meal-Timing Impact Assessment
├── Sleep Debt Tracking
├── 30-Day Deep Trends
├── Clinical Screening (OSA, Insomnia, Hypersomnia)
├── Physician Report Export
├── Family Sharing (opt-in)
├── In-App Sleep Coach (chat, AI + human hybrid)
└── Partner API (read-only)

PREMIUM (Phase 3 — Moat)
├── Pro Tier: Clinical Sleep Coach Chat
├── Pro Tier: Advanced Exports (PDF for physician)
├── Pro Tier: Family Sharing (5 members)
├── Pro Tier: CBT-I Guided Program
├── Pro Tier: Early Feature Access
├── Corporate Wellness Dashboard
├── Insurance Integration
├── SDK for Wearable Partners
└── Platform API (read-write, licensed)
```

### 1.4 Content Hierarchy (Information Architecture Principles)

**Progressive Disclosure Rule:** Every screen follows a 3-layer depth:

```
Layer 1: THE HEADLINE
    What the user needs to know in 3 seconds.
    Example: "Your Sleep Score: 84" + Trend arrow

Layer 2: THE EXPLANATION
    What it means in their context.
    Example: "Your HRV recovered well. Deep sleep was slightly below target."

Layer 3: THE ACTION
    What to do about it.
    Example: "Try our 10-minute wind-down breathing exercise tonight."
```

**Card Architecture (Home Feed & Insights):**
Each card follows a fixed internal hierarchy:

```
┌─────────────────────────────────────────────────────┐
│  [Icon] Metric Name                    Trend ▲ ▼   │
│  84                                    +5 vs. avg  │
│  One-line insight in plain language                │
│  [Why this matters] [What to do]                   │
└─────────────────────────────────────────────────────┘
```

---

## 2. Screen Inventory

### 2.1 Onboarding & Authentication

| # | Screen | Priority | Description |
|---|--------|----------|-------------|
| ON-01 | Welcome / Value Proposition | MVP | 2–3 screen carousel: "Your sleep, understood." "Data with purpose." "Privacy first." |
| ON-02 | Sign Up / Log In | MVP | Email + magic link (passwordless), Apple Sign-In, Google Sign-In |
| ON-03 | Device Connection Prompt | MVP | "Connect your wearable" — Apple Health, Oura, Whoop, Garmin selection |
| ON-04 | Device Permissions | MVP | Granular permission UI (sleep data, HR, HRV, activity — user chooses) |
| ON-05 | Basic Profile | MVP | Name, age, timezone, general sleep goal (optional: wake time preference) |
| ON-06 | Chronotype Assessment | MVP | 5-question initial chronotype estimator (simplified MEQ) |
| ON-07 | First Night Instructions | MVP | "Sleep as usual tonight. We'll learn from your data and have your first report ready in the morning." |
| ON-08 | Notification Permission Prompt | MVP | "We'll only notify you when it matters. Morning summary + bedtime reminder." |
| ON-09 | Premium Introduction | Phase 1 | Upgrade prompt positioned as value proposition, not paywall |
| ON-10 | Data Import (Health History) | Phase 1 | Import up to 6 months of historical sleep data from connected devices |

### 2.2 Core Screens (MVP)

| # | Screen | Tab | Description |
|---|--------|-----|-------------|
| SC-01 | Today — Morning Summary | Today | Hero sleep score, 4-pillar breakdown, key insight, top recommendation, readiness |
| SC-02 | Today — Feed | Today | Scrollable card feed with tips, streaks, hub suggestions |
| SC-03 | Today — Evening Mode | Today | Evening check-in, wind-down audio, bedtime reminder, alarm setting |
| SC-04 | Sleep — Last Night Detail | Sleep | Hypnogram, vital signs, all sleep metrics, context tags, comparison |
| SC-05 | Sleep — 7-Day View | Sleep | Trend chart, consistency grid, pattern insight |
| SC-06 | Sleep — 30-Day View | Sleep | Deep trends, circadian analysis, sleep debt chart |
| SC-07 | Insights — Overview | Insights | Top pattern, correlation matrix placeholder, improvement trend |
| SC-08 | Insights — Single Correlation | Insights | Detailed view of one factor → sleep quality impact |
| SC-09 | Hub — For You | Hub | Personalized content feed |
| SC-10 | Hub — Browse / Topics | Hub | Library browser with topic filters |
| SC-11 | Hub — Article / Content Reader | Hub | Rich reading view with inline citations |
| SC-12 | Hub — Exercise Player | Hub | Audio + timed exercise (breathing, wind-down, body scan) |
| SC-13 | You — Profile | You | Profile data, health context |
| SC-14 | You — Device Connections | You | Device link management |
| SC-15 | You — Preferences | You | All notification and app settings |
| SC-16 | You — Subscription | You | Plan details, upgrade path |
| SC-17 | You — Data & Privacy | You | Export, delete, privacy info, encryption badge |
| SC-18 | You — Clinical | You | Health reports, sharing, screening history |

### 2.3 Phase 1 Screens

| # | Screen | Tab | Description |
|---|--------|-----|-------------|
| PH-01 | Smart Alarm Setup | Today | Configure optimal wake window, alarm sound |
| PH-02 | Smart Alarm Ringing | System | Gentle wake within optimal sleep phase |
| PH-03 | Wind-Down Audio Player | Today | Full-screen ambient audio + guided breathing |
| PH-04 | Weekly Report (In-App) | Insights | Full weekly breakdown with recommendations |
| PH-05 | Chronotype Analysis | Insights | Complete chronotype profile, alignment score |
| PH-06 | Social Jetlag Assessment | Insights | Detailed SJL with calendar view |
| PH-07 | Hub — Saved Collection | Hub | User's saved/bookmarked content |
| PH-08 | Hub — Guided Programs | Hub | 7-Day Sleep Reset, 14-Day Circadian Alignment |
| PH-09 | You — Help & Support | You | FAQ, contact, onboarding reset |
| PH-10 | You — Notification Log | You | History of all notifications sent |

### 2.4 Phase 2 Screens

| # | Screen | Tab | Description |
|---|--------|-----|-------------|
| PH2-01 | ML Insights — Personal Pattern Discovery | Insights | "SleepWise noticed: Your sleep improves 12% on days you exercise before 2 PM" |
| PH2-02 | Correlation Detail — Full Matrix | Insights | Interactive heatmap of all habit→sleep correlations |
| PH2-03 | Sleep Debt Dashboard | Insights | Running debt calculation with recovery projection |
| PH2-04 | 90-Day Longitudinal Report | Insights | Full trend analysis with clinical-grade summary |
| PH2-05 | Physician Report (PDF Preview) | You | Clinical sleep summary ready for export |
| PH2-06 | Clinical Screening — Apnea Risk | Insights | AHI estimation, risk factors, referral recommendation |
| PH2-07 | Clinical Screening — Insomnia (ISI) | Insights | Full ISI assessment with scoring and guidance |
| PH2-08 | Clinical Screening — Hypersomnia (ESS) | Insights | Full ESS assessment with scoring and guidance |
| PH2-09 | Family Sharing Setup | You | Invite members, consent management |
| PH2-10 | SleepWise Pro — Coaching Chat | You | AI + human hybrid sleep coaching interface |

### 2.5 System / Utility Screens

| # | Screen | Priority | Description |
|---|--------|----------|-------------|
| UT-01 | Loading / Sync Screen | MVP | Elegant loading state during data sync ("Analyzing your sleep...") |
| UT-02 | Error — Device Disconnected | MVP | "We haven't received data from your device. Tap to troubleshoot." |
| UT-03 | Error — No Data | MVP | Calm empty state: "No data from last night. No problem — we'll try again tonight." |
| UT-04 | Error — Data Sync Failed | MVP | "Sync encountered an issue. Your data is safe on your device." |
| UT-05 | Data Permission Revoked | Phase 1 | "Access to [data type] was turned off. SleepWise needs this to provide insights." |
| UT-06 | Offline Mode | Phase 1 | "You're offline. Your last data will update once connected." |
| UT-07 | First Day — No Baseline | MVP | "We need 3 nights to establish your baseline. Your score will appear after night 1." |
| UT-08 | Maintenance / Downtime | Phase 1 | "SleepWise is getting even better. We'll be back shortly." |

### 2.6 Full Screen Count: 55 (MVP: 28, Phase 1: 10, Phase 2: 10, System: 7)

---

## 3. User Journey

### 3.1 First Visit — The First 60 Seconds

```
TIME: 0s
    User downloads and opens SleepWise.
    Screen: ON-01 (Welcome)
    Copy: "Your sleep, finally understood."
    CTA: "Begin" (single button, no sign-up yet)

TIME: 5s
    Screen: 3-screen carousel (swipeable, progress dots)
    1. "Your Sleep Score — one number that means something."
    2. "Personalized guidance — not generic tips."
    3. "Privacy by design — your data stays yours."
    CTA: "Create Your Account" (bottom persistent)

TIME: 20s
    Screen: ON-02 (Sign Up)
    Options: Apple Sign-In (first position), Google, Email + Magic Link
    Rationale: No passwords to remember. Magic link sent to email.
    CTA: "Send Magic Link" or Apple/Google OAuth

TIME: 35s
    Screen: ON-03 (Device Connection)
    Design: Large device icons in a horizontal scroll.
    "Connect your wearable to get your first Sleep Score tomorrow morning."
    User selects their device(s).
    Deep link to device app's permissions screen.
    
    For users without wearables:
    "No wearable? No problem. You can log manually and still get insights."
    Shows manual logging option (bedtime, waketime, subjective quality).

TIME: 55s
    Screen: ON-05 (Basic Profile)
    Fields: First name, age range, timezone (auto-detected).
    Optional: "What time do you usually wake up?" (sets initial smart alarm context)
    CTA: "Continue"

TIME: 70s
    Screen: ON-06 (Chronotype — Quick Assessment)
    5 questions (simplified MEQ-SA):
    1. "If you were completely free to plan your day, what time would you wake up?"
    2. "How easy is it for you to wake up in the morning?"
    3. "If you had to go to bed at 10 PM, how would you feel?"
    4. "When do you feel most alert and productive?"
    5. "You have a free weekend. When do you naturally wake up?"
    Result: Estimated chronotype with note: "We'll refine this as we learn your actual patterns."

TIME: 90s
    Screen: ON-07 (First Night)
    Copy: "That's all for now. Sleep as you normally would tonight.
           We'll analyze your first night and have your first Sleep Score
           waiting when you wake up."
    
    Ambient animation: calm gradient, gentle light.
    CTA: "I'm Ready" → navigates to Today tab (evening state)

TIME: 95s
    Screen: ON-08 (Notification Permission)
    Contextual permission prompt (not cold — user has context now):
    "We'll send you your morning Sleep Score and a gentle bedtime reminder.
     No spam. No nonsense."
    Options: "Allow" / "Maybe Later"

    User is now in the app. Total onboarding: ~2 minutes.
```

### 3.2 First Night → First Morning

```
NIGHT 1
    User sleeps with device connected.
    SleepWise tracks: HRV, HR, movement, estimated sleep stages, TST, WASO.
    No action required from user.

MORNING 1 (6:00–9:00 AM)
    Notification arrives: "Your first Sleep Score is ready."
    
    User opens app → SC-01 (Morning Summary)
    
    WHAT THEY SEE:
    ┌─────────────────────────────────────────────────────┐
    │  Good morning, Alex.                                │
    │                                                     │
    │         84                                          │
    │     Sleep Score                                     │
    │                                                     │
    │  "A solid first night. Your HRV was in a good       │
    │   range. Let's see what we find with more data."    │
    │                                                     │
    │  ┌─────────────────────────────────────────┐        │
    │  │ Duration │ Quality │ Recovery │ Routine │        │
    │  │  7h 12m  │   82%   │   76%    │   Baseline│      │
    │  │  Good ██ │  Good ██│ Fair  ██ │ Learning │      │
    │  └─────────────────────────────────────────┘        │
    │                                                     │
    │  ┌─────────────────────────────────────────┐        │
    │  │ Your first insight:                       │        │
    │  │ "We need 3 nights to establish your       │        │
    │  │  baseline. Check back tomorrow for your   │        │
    │  │  first recommendation."                   │        │
    │  └─────────────────────────────────────────┘        │
    │                                                     │
    │  [View Last Night]        [Log Evening Factors]    │
    └─────────────────────────────────────────────────────┘
    
    Key design decisions:
    - Sleep Score is still shown (don't gate behind baseline)
    - Score is labeled with appropriate confidence ("Solid first night")
    - Baseline explanation sets expectations
    - CTA for evening logging primes the behavior
```

### 3.3 Day 3+ — Returning User (Morning)

```
TRIGGER: Smart alarm rings (gentle, phase-appropriate) OR user wakes naturally.
MOMENT: User opens phone within 15 minutes of waking.

SCREEN: SC-01 (Morning Summary)

WHAT THEY SEE (Day 7, with baseline established):
┌─────────────────────────────────────────────────────┐
│  Good morning, Alex.            ☀️ Likely clear     │
│                                                     │
│         76                                          │
│     Sleep Score                   ▼ -8 vs. avg      │
│                                                     │
│  "Your HRV was lower than usual. You logged          │
│   alcohol last night — that may have affected        │
│   your recovery. Your deep sleep was on track."      │
│                                                     │
│  ┌─────────────────────────────────────────┐        │
│  │ Duration │ Quality │ Recovery │ Routine │        │
│  │  6h 48m  │   71%   │   62%    │   74%   │        │
│  │   ████░░  │  ████░░ │  ███░░░ │  ████░░ │        │
│  └─────────────────────────────────────────┘        │
│                                                     │
│  ┌─────────────────────────────────────────┐        │
│  │ 💡 Tonight's recommendation              │        │
│  │ "Try moving your last drink 2 hours      │        │
│  │  earlier tonight. Your data shows        │        │
│  │  alcohol within 3h of bed drops          │        │
│  │  your recovery score by 14 points."       │        │
│  │  [Log my alcohol free tonight]           │        │
│  └─────────────────────────────────────────┘        │
│                                                     │
│  [View Last Night]  [See Pattern]                   │
└─────────────────────────────────────────────────────┘

EMOTIONAL TONE:
- Score is lower, but language is neutral, factual, supportive
- Attribution is clear: "You logged alcohol" — not "You drank too much"
- Recommendation is specific, actionable, and has a one-tap commitment
- Context tag ("Likely clear") gives morning context
```

### 3.4 Evening Wind-Down (Daily Engagement Point #2)

```
TRIGGER: Time-based (30 min before user's optimal bedtime) OR user opens app.

SCREEN: SC-03 (Evening Mode) — Full-screen, dark theme, warm amber tones.

WHAT THEY SEE:
┌─────────────────────────────────────────────────────┐
│  🌙 Your wind-down starts in 15 minutes              │
│                                                     │
│  ┌─────────────────────────────────────────┐        │
│  │  EVENING CHECK-IN (30 seconds)           │        │
│  │                                         │        │
│  │  Stress today:    [Low] [Med] [High]    │        │
│  │  Caffeine today:  [0] [1] [2] [3+] cups │        │
│  │  Last meal:       [>4h] [3-4h] [2-3h]  │        │
│  │  [<2h]                                │        │
│  │  Alcohol tonight: [0] [1] [2] [3+]     │        │
│  │  Exercise today:   [None] [Light]       │        │
│  │  [Moderate] [Vigorous]                 │        │
│  └─────────────────────────────────────────┘        │
│                                                     │
│  Your readiness score tonight: 78                    │
│  "Moderate recovery need. An early night would       │
│   help. Your sleep debt is 3.2 hours."               │
│                                                     │
│  ┌─────────────────────────────────────────┐        │
│  │  🎧 WIND-DOWN AUDIO                     │        │
│  │                                         │        │
│  │  Tonight's Selection                     │        │
│  │  "Body Scan for Sleep" · 15 min         │        │
│  │  [               ▶ Play               ] │        │
│  │                                         │        │
│  │  Also available:                        │        │
│  │  • 4-7-8 Breathing · 5 min              │        │
│  │  • Evening Gratitude · 10 min           │        │
│  │  • Progressive Relaxation · 20 min      │        │
│  └─────────────────────────────────────────┘        │
│                                                     │
│  [Set Smart Alarm]  [Bedtime: 10:30 PM]             │
└─────────────────────────────────────────────────────┘

DESIGN NOTES:
- Dark mode with warm amber accent (circadian-friendly)
- Check-in is condensed (30 seconds max) — reduces friction
- Wind-down audio is the hero action — positioned as reward, not chore
- Readiness score set expectations for the night
- Alarm setting is secondary — but present
```

### 3.5 Weekly Engagement

```
TRIGGER: End of week (Sunday or Monday morning) + notification.

EMAIL / PUSH:
"Your SleepWise Weekly Report is ready. This week: 82 avg sleep score.
 Your best day was Thursday (score: 88). Your biggest opportunity: earlier meals."

IN-APP: PH-04 (Weekly Report)

┌─────────────────────────────────────────────────────┐
│  Your Week in Sleep                                 │
│  Jun 22 – Jun 28                                    │
│                                                     │
│  Average Sleep Score    82  ▲ +4 vs. last week      │
│                                                     │
│  ┌─────────────────────────────────────────┐        │
│  │  Score Trend (line chart, 7 data points) │        │
│  │                                         │        │
│  │  Mon ██ Tue ███ Wed ██ Thu ████ Fri ██  │        │
│  │  Sat ██ Sun ██                           │        │
│  └─────────────────────────────────────────┘        │
│                                                     │
│  THIS WEEK'S PATTERN                                 │
│  "Your sleep was 15% better on days with             │
│   morning light exposure. You logged 4 of 7          │
│   mornings with outdoor light."                      │
│                                                     │
│  HABIT SCORE: 68% (consistency across all targets)  │
│                                                     │
│  TOP WIN                                            │
│  🏆 "You maintained a consistent bedtime (±22 min)  │
│     5 of 7 nights. This is improving."               │
│                                                     │
│  TOP OPPORTUNITY                                     │
│  🎯 "Screen time before bed: 4 of 7 nights           │
│      exceeded 30 min. Try a book instead."          │
│                                                     │
│  NEXT WEEK'S FOCUS                                    │
│  "This week, focus on one thing: evening screen      │
│   curfew. Users who reduce screen time by 50%        │
│   see a +7 point Sleep Score improvement in 2 weeks."│
│                                                     │
│  [Download Full Report (PDF)]                        │
│  [Start Next Week's Focus]                           │
└─────────────────────────────────────────────────────┘
```

### 3.6 Monthly Engagement

```
TRIGGER: End of month + email notification.

EMAIL:
"Your September SleepWise Report: You averaged 79 (+3 vs. August).
 Your biggest improvement: regularity (+12%). Let's keep going."

IN-APP: Full Monthly Report (Premium feature)

SECTIONS:
1. Executive Summary — 3-line overview
2. Month-over-Month Comparison — score, TST, HRV, SE
3. Habit Impact Analysis — "Caffeine after 4 PM dropped 40%. Your SOL improved 8 minutes."
4. Chronotype & Circadian Stability — social jetlag trend
5. Clinical Screening Reminder — "Time for your quarterly ISI/ESS check-in"
6. Next 30 Days — personalized focus area
7. Export / Share with Physician — one-tap PDF generation
```

---

## 4. UX Writing Guidelines

### 4.1 Voice Principles

| Principle | Description | Example |
|-----------|-------------|---------|
| **Authoritative, not arrogant** | We speak from evidence, not ego | "Research shows..." not "We know that..." |
| **Warm, not saccharine** | Genuine care, not forced positivity | "Tough night? It happens." not "You've got this! 🌟" |
| **Clear, not simplistic** | Accessible without dumbing down | "Your HRV dropped 12%. This means..." not "Your sleep magic is low" |
| **Calm, not urgent** | No alarmist language | "A pattern worth watching" not "You need to fix this NOW" |
| **Personal, not presumptuous** | "You" language without assuming | "You logged alcohol" not "You drank too much" |
| **Brief, not terse** | Short but complete | Every word earns its place |

### 4.2 Voice by Context

#### Morning Summary

| Quality | Tone | Example |
|---------|------|---------|
| Good score (80+) | Warm, bright, concise | "Great morning. Your sleep was solid across all metrics." |
| Moderate score (60–79) | Neutral, factual, optimistic | "A fair night. Your duration was good; your recovery has room." |
| Low score (<60) | Gentle, normalizing, supportive | "A rough night. That happens. Your body knows how to recover." |
| First morning | Encouraging, anticipatory | "Welcome to your first Sleep Score. A strong start." |
| Streak milestone | Celebratory, understated | "Day 14. Your consistency is building real momentum." |

**Anti-patterns:**
- ❌ "You FAILED to get enough sleep"
- ❌ "Your sleep was TERRIBLE last night"
- ❌ "Only 6 hours? You should be ashamed"
- ❌ "AMAZING! Perfect sleep score!"

#### Empty States

| Context | Tone | Example |
|---------|------|---------|
| No data yet (first day) | Warm, expectation-setting | "We're getting to know your sleep. Your first score will appear after tonight." |
| No data (device issue) | Calm, troubleshooting | "We didn't receive data from your device. Tap to check the connection." |
| No insights yet | Patient, anticipatory | "Insights need patterns. Check back after a few nights." |
| No correlations yet | Informative | "Correlations appear once you've logged at least 5 nights with a habit." |
| No saved content | Inviting | "Your saved articles will live here. Browse the Hub to get started." |
| No notifications | Quiet | "Nothing to report right now. We'll only notify you when it matters." |

**Anti-patterns:**
- ❌ "No data found." (sterile, cold)
- ❌ "Error. Sync failed." (blaming the user)
- ❌ "You haven't saved anything yet!" (presumptuous)

#### Error States

| Error | Tone | Example |
|-------|------|---------|
| Sync error | Calm, reassuring | "Sync paused. Your data is safe on your device. It will update once connected." |
| Device disconnected | Helpful, actionable | "We haven't heard from your device in 2 days. Tap to reconnect." |
| Authentication error | Apologetic, clear | "Something went wrong with your login. Try again or use the magic link option." |
| Server error | Transparent, brief | "SleepWise had a hiccup. We're working on it. Your data is safe." |
| Permission revoked | Neutral, educational | "SleepWise needs health data access to provide insights. You can update this in Settings." |

**Anti-patterns:**
- ❌ "Error 500: Internal Server Error" (technical jargon)
- ❌ "Something broke" (vague, alarming)
- ❌ "You need to enable permissions" (demanding)

#### Recommendations

| Context | Tone | Example |
|---------|------|---------|
| Evidence-based suggestion | Confident, specific | "Your data shows alcohol within 3h of bed drops your recovery by 14 points. Try moving it earlier." |
| Habit prompt | Gentle, actionable | "You've logged 4 of 7 mornings with outdoor light. Can you make it 5 this week?" |
| Medical referral | Serious, caring, clear | "Your screening results suggest it may be time for a conversation with a sleep specialist. We can help you prepare." |
| New feature suggestion | Curious, low-pressure | "Want to try your first wind-down exercise? It takes 10 minutes." |

**Anti-patterns:**
- ❌ "You MUST stop drinking coffee" (prescriptive, moralizing)
- ❌ "Studies show..." (no attribution)
- ❌ "This is what you should do" (authoritarian)

#### Scientific Explanations

| Depth | Tone | Example |
|-------|------|---------|
| Surface (Layer 1) | Plain language | "Deep sleep is when your brain clears out waste products." |
| Moderate (Layer 2) | Engaging, contextual | "Your deep sleep was lower than usual. Deep sleep helps your brain process the day and prepare for tomorrow." |
| Deep (Layer 3) | Precise, referenced | "N3 slow-wave sleep facilitates glymphatic clearance of metabolic byproducts including β-amyloid. [Source: Xie et al., 2013]" |

**Always include when citing science:**
- Evidence strength badge (High/Moderate/Emerging)
- "Tap to view source" pattern
- No overclaiming — "associated with" not "causes" unless causal evidence exists

### 4.3 Microcopy Standards

| Element | Standard | Example |
|---------|----------|---------|
| Buttons | Verb-first, 2–3 words max | "View Tonight", "Log Check-In", "Start Wind-Down" |
| Links | Descriptive, not "click here" | "View the evidence" not "Click here" |
| Confirmation | Brief acknowledgment | "Logged ✓" |
| Loading | Contextual, calming | "Analyzing your sleep patterns..." |
| Tooltips | One sentence only | "Your Sleep Score is a 0–100 measure based on duration, quality, recovery, and routine." |
| Error messages | No technical jargon | "Connection interrupted" not "API request failed (code 403)" |
| Success messages | Refined celebration | "Streak: 7 nights ✓" not "🎉🎉🎉 7 NIGHTS IN A ROW!!! 🎉🎉🎉" |

### 4.4 Tone Spectrum Reference

```
Technical ──────────────────────────────── Warm
    Medical journal         SleepWise          Lifestyle blog
    "Nocturnal RMSSD        "Your HRV           "Omg your sleep
     declined 8.2%"          dropped 8% last     score is so bad
                             night. Your body   but you're still
                             is working hard    beautiful!! 💕"
                             to recover."
```

SleepWise lives in the **center-left** of this spectrum — exact placement varies by context:
- Clinical screening: left (precise, careful)
- Morning summary: center (warm, clear)
- Wind-down audio: right (warm, ambient)
- Error states: center (calm, helpful)

---

## 5. Interaction Design Principles

### 5.1 Motion Principles

| Principle | Description | Implementation |
|-----------|-------------|----------------|
| **Slow in, slow out** | No abrupt starts or stops. Every animation eases in and out naturally. | Cubic-bezier (0.4, 0, 0.2, 1) — standard easing |
| **Default calm** | No unnecessary motion. Movement only when it serves comprehension or delight. | Duration: 250–400ms (standard), 600–800ms (ambient transitions) |
| **Physics-based** | Elements feel like they have mass. No floaty, weightless animation. | Spring-based for UI elements; critical damping |
| **Purposeful only** | If motion doesn't explain, confirm, or delight, it doesn't happen. | Screen transitions, score changes, card reveals, state changes |
| **Reduce on interaction** | Motion does not compete with user input. | Touch interactions override animation priority |

**Specific motion specifications:**

| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| Sleep Score number | On appear / update | Count-up (or count-down) with scale pulse | 600ms | Ease-out |
| Card reveal | On scroll | Fade-in + subtle vertical lift (8px) | 350ms, staggered 80ms | Ease-out |
| Tab switch | Tap | Content cross-fade, icon subtle scale | 250ms | Ease-in-out |
| Hypnogram render | Screen open | Scrub from left to right (trace) | 800ms | Linear |
| Score breakdown ring | On appear | Ring fill animation (0 to value) | 700ms | Ease-out |
| Recommendations | On appear | Sequential fade (each card) | 300ms, staggered 100ms | Ease-out |
| Modal open | Trigger | Sheet slides up from bottom | 350ms | Spring (damping: 0.8) |
| Notification dismissal | Swipe | Parallax fade-out | 200ms | Ease-in |
| Morning/Evening switch | Time-based | Gradual screen tint shift (warm→cool) | 120s (very gradual) | Linear |

### 5.2 Micro-Interactions

| Interaction | What Happens | Why |
|-------------|--------------|-----|
| **Sleep Score appears** | Number counts up from 0 to actual value. Small haptic on arrival. Brief glow pulse around score. | Transforms a static number into an emotional reveal. The haptic grounds the moment. |
| **Logging a habit** | Tap icon → subtle scale bounce → checkmark appears → haptic. "Logged" appears for 1.5s. | Immediate feedback reinforces the action. Makes logging satisfying, not tedious. |
| **Smart Alarm dismiss** | Swipe right to dismiss. Gentle fade, alarm fades out over 2 seconds. | No jarring alarm stop. Gradual return to awareness. |
| **Wind-Down starts** | Screen gradually dims (0.5s), warm amber overlay appears, first audio note fades in. | Sensory transition signals "shift mode." Prepares the nervous system. |
| **Score change (day-to-day)** | Previous score fades, new score counts from previous value. Arrow indicator animates. | Contextualizes change. Shows direction without words. |
| **Streak milestone** | Small badge appears with gentle scale animation. No fanfare. Just a quiet acknowledgment. | Celebrates consistency without gamification overload. |
| **Recommendation completion** | Card transforms: gradient shifts, checkmark fills, subtle particles (optional, premium). | Closure. The recommendation was served and acknowledged. |
| **Data sync** | Pulsing connection icon during sync. Gentle haptic on "Synced ✓". | Reassures the user their data is flowing. Reduces anxiety about lost data. |

### 5.3 Progressive Disclosure — The 3-Tap Rule

No insight requires more than 3 taps to reach full depth.

```
TAP 0: SCREEN
    Sleep Score: 76
    [Tap for details]

TAP 1: CARD EXPAND
    Score Breakdown:
    Duration: 7h 12m (Good)
    Quality: 71% (Fair)
    Recovery: 62% (Fair)
    Routine: 74% (Fair)
    [Tap metric for detail]

TAP 2: METRIC DETAIL
    Recovery (62%)
    - HRV: 32ms (Below your avg of 38ms)
    - Resting HR: 62 bpm (Above your avg of 57 bpm)
    - Meaning: Your autonomic nervous system had
      a busier night. Common contributors:
      • Alcohol (you logged 1 drink)
      • Stress (you logged "High")
    [Tap "View Evidence"]

TAP 3: EVIDENCE (optional)
    "Reduced HRV and elevated nocturnal HR are
     consistent with alcohol consumption before bed."
    
    Evidence Strength: High
    Source: Roehrs & Roth, 2001, Alcohol Research
    [View Full Citation]
```

### 5.4 Feedback Systems

| Action | Immediate Feedback | Outcome Feedback | Delay |
|--------|-------------------|------------------|-------|
| Log evening check-in | Haptic + checkmark + "Logged ✓" | Next morning: personalized insight | ~8 hours |
| Complete wind-down | Audio fades out, "Well done" text | Next morning: improved recovery score noted | ~8 hours |
| View Sleep Score | Count-up animation | Score context appears inline | 0ms |
| Connect device | Spinner → checkmark → "Connected" | Next morning: first data arrives | ~8 hours |
| Save article | Bookmark fills + haptic | Accessible in Saved tab | 0ms |
| Set sleep goal | "Goal updated" confirmation | Weekly report: progress toward goal | Variable |
| Upgrade subscription | Payment success → feature unlock | Feature screens become accessible | 0ms |
| Share report (PDF) | "Generating..." → "Ready" | Share sheet opens | 2–5s |

**Feedback Design Principles:**
- **Immediate** for actions (tap feedback in <100ms)
- **Contextual** — feedback appears at the point of action, not in a toast at the top
- **Haptic as primary** — subtle, informative taps rather than obtrusive sounds
- **Sound optional** — all interactions work silently; sound is reserved for wind-down and alarms
- **No loading spinners** — use skeleton screens or progressive rendering instead

---

## 6. Dashboard Architecture

### 6.1 The Morning Dashboard (SC-01)

This is the most important screen in the app. It is designed for the **first 5 seconds after waking**.

```
LAYOUT HIERARCHY:

┌─────────────────────────────────────────────────────┐
│ Status Bar (time, battery — standard)                │
├─────────────────────────────────────────────────────┤
│                                                       │
│ Greeting line (personalized, time-aware)              │
│ "Good morning, Alex."                                 │
│                                                       │
│  ┌─────────────────────────────────────────────┐     │
│  │             84                                │     │
│  │        SLEEP SCORE            ▲ +5 vs avg    │     │
│  │                                               │     │
│  │  "A strong night. Your recovery               │     │
│  │   is trending up. Your deep                   │     │
│  │   sleep was 1h 48m — above                   │     │
│  │   your 7-day average."                        │     │
│  │                                               │     │
│  │  [View Details →]                             │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  [4-PILLAR BREAKDOWN — compact]                       │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐               │
│  │ 7h 12m│ │  82% │ │  76% │ │  83% │               │
│  │DURATN │ │QUALITY│ │RECOVRY│ │ROUTINE│              │
│  │ Good  │ │ Good  │ │ Fair  │ │ Good │               │
│  └──────┘ └──────┘ └──────┘ └──────┘               │
│                                                       │
│  ┌─────────────────────────────────────────────┐     │
│  │ 💡 KEY INSIGHT                                │     │
│  │  "Your HRV recovered well last night.        │     │
│  │   It's 8% above your 30-day average."        │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  ┌─────────────────────────────────────────────┐     │
│  │ 🎯 TONIGHT'S RECOMMENDATION                  │     │
│  │  "Earlier meals → better sleep. You logged  │     │
│  │   a meal within 2h of bed 3 nights this     │     │
│  │   week. Try a 7 PM cutoff tonight."         │     │
│  │  [I'll try it]                              │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  ┌─────────────────────────────────────────────┐     │
│  │ 📊 TODAY'S READINESS                         │     │
│  │  78/100 — Moderate recovery                  │     │
│  │  "Your body is ready for a normal day.      │     │
│  │   Consider going easy on high-intensity     │     │
│  │   exercise today."                           │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  [Feed follows — scrollable]                          │
│  ┌─ Daily Tip ─────────────────────────────────┐     │
│  │  "Morning light tip: 15 min outdoors"        │     │
│  └─────────────────────────────────────────────┘     │
│  ┌─ Habit Streak ──────────────────────────────┐     │
│  │  🔥 7-day consistency streak                │     │
│  └─────────────────────────────────────────────┘     │
│  ┌─ Hub Suggestion ───────────────────────────┐     │
│  │  "Read: Why Your HRV Matters"               │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
└─────────────────────────────────────────────────────┘
```

### 6.2 The Evening Dashboard (SC-03)

```
LAYOUT — Full screen dark mode with warm amber accent:

┌─────────────────────────────────────────────────────┐
│                      🌙                               │
│                                                       │
│ Your Wind-Down                      10:15 PM          │
│                                                       │
│  ┌ CHECK-IN ────────────────────────────────┐        │
│  │  Stress: ○ Low  ○ Med  ● High            │        │
│  │  Caffeine:  ● 0  ○ 1  ○ 2  ○ 3+         │        │
│  │  Last meal: ○ >4h  ● 3-4h  ○ 2-3h ○<2h │        │
│  │  Alcohol:   ● 0  ○ 1  ○ 2  ○ 3+         │        │
│  │  Exercise:  ○ none ● light ○ mod ○ vig   │        │
│  │                              [Log ✓]    │        │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  Tonight's Readiness: 78                               │
│  "Moderate recovery need. Your sleep debt             │
│   is 3.2 hours. An early night would help."          │
│                                                       │
│  ┌── WIND-DOWN ───────────────────────────────┐      │
│  │  🎧 Tonight's Pick                          │      │
│  │  "Body Scan for Sleep" · 15 min             │      │
│  │  ┌─────────────────────────────────────┐    │      │
│  │  │              ▶ PLAY                  │    │      │
│  │  └─────────────────────────────────────┘    │      │
│  │                                             │      │
│  │  [Browse: 4-7-8 Breathing · 5 min]         │      │
│  │  [Browse: Progressive Relaxation · 20 min] │      │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  Smart Alarm: 6:30 AM (±15 min window)               │
│  [Set Alarm]                                          │
│                                                       │
└─────────────────────────────────────────────────────┘
```

### 6.3 Dashboard Design Principles

1. **Morning-first** — The dashboard is designed for the morning context. It's the first thing users see when they wake up.
2. **Score is king** — The Sleep Score is the largest visual element. It's the anchor of the entire experience.
3. **Three-second test** — A user should understand their sleep status within 3 seconds of opening the app.
4. **No dashboard clutter** — No graphs on the main dashboard. Graphs belong on the Sleep tab.
5. **Dynamic content** — The dashboard changes based on time of day (morning vs. evening) and user state (new vs. established).
6. **One recommendation** — Only one recommendation per day. One actionable thing. Focus over choice.
7. **Streak, don't streak** — Consistency tracking exists but does not dominate. It's a quiet signal, not a loud gamification.
8. **No ads, ever** — The dashboard is premium. No upsell banners, no "upgrade now" prompts on the main canvas.

---

## 7. Assessment Experience

### 7.1 Design Philosophy

Assessments are **conversations**, not forms.

Every question appears one at a time. No page with 20 checkboxes. Each question is a single screen with a large, tappable response area. Progress is shown as a subtle indicator.

### 7.2 Assessment Types

| Assessment | When | Questions | Duration |
|------------|------|-----------|----------|
| Chronotype Estimator | Onboarding | 5 | 60s |
| Full Chronotype (MEQ-SA) | Onboarding (optional) | 19 | 3 min |
| Insomnia Severity Index (ISI) | Monthly (quarterly for low-risk) | 7 | 2 min |
| Epworth Sleepiness Scale (ESS) | Monthly (quarterly for low-risk) | 8 | 2 min |
| Sleep Quality (PSQI) | Onboarding + quarterly | 19 | 4 min |
| Morning Check-In | Daily | 1–3 | 15s |
| Evening Check-In | Daily | 5 | 30s |
| Health Context | Annual (as needed) | 8 | 2 min |

### 7.3 Question Design Standards

```
STANDARD QUESTION LAYOUT:

┌─────────────────────────────────────────────────────┐
│  Assessment name                   3 of 7  ○○○●○○○  │
│                                                       │
│  During the past 2 weeks, how often have you had      │
│  trouble falling asleep within 30 minutes?            │
│                                                       │
│  ┌─────────────────────────────────────────────┐     │
│  │               Not during the past 2 weeks    │     │
│  ├─────────────────────────────────────────────┤     │
│  │               Less than once a week          │     │
│  ├─────────────────────────────────────────────┤     │
│  │               Once or twice a week           │     │
│  ├─────────────────────────────────────────────┤     │
│  │               Three or more times a week    │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  Why this matters:                                    │
│  "This is one of the key indicators sleep doctors     │
│   use to assess insomnia."                            │
│                                                       │
│  [Skip] (minimal text, secondary style)               │
└─────────────────────────────────────────────────────┘
```

**Design rules:**
- Large tap targets (min 48pt height, ideally 56pt)
- Single column — never side-by-side options
- Response options are cards with clear boundaries
- Progress indicator is always visible but never prioritized over the question
- Each question includes an optional "Why this matters" line (normalizes, educates)
- "Skip" is available but visually secondary
- Back navigation is available (left swipe or back arrow)
- No right/wrong framing — "There are no right or wrong answers. Just your experience."

### 7.4 Adaptive Question Logic

Assessments adapt based on previous answers:

- **ISI:** If answer to question 1 is "Not during the past 2 weeks," subsequent questions about sleep maintenance and early waking still appear (sleep onset is not the only domain).
- **ESS:** If total score exceeds 16 at any point, add a gentle note: "Your responses suggest significant daytime sleepiness. We'll discuss this in your results."
- **Chronotype:** 5-question estimator routes to either morning-type or evening-type follow-ups for confirmation.

### 7.5 Post-Assessment Design

After completing a clinical assessment:

```
┌─────────────────────────────────────────────────────┐
│  ✅ Assessment complete                               │
│                                                       │
│  Your Insomnia Severity Index: 12                      │
│  (Subthreshold — mild symptoms)                       │
│                                                       │
│  "This isn't a diagnosis, but it gives us a           │
│   useful picture of where you are.                    │
│                                                       │
│   Your responses suggest some difficulty with          │
│   sleep onset. Your SleepWise plan already             │
│   includes recommendations that target this."          │
│                                                       │
│  ┌─────────────────────────────────────────────┐     │
│  │  [View Related Recommendations]              │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  Score history:                                        │
│  May: 14 │ Jun: 12 │ Jul: — │ Aug: —                 │
│  (improving)                                          │
│                                                       │
│  Next assessment: September 2026                       │
│  "We'll remind you when it's time to check in again."  │
└─────────────────────────────────────────────────────┘
```

---

## 8. Result Experience — The Premium Sleep Report

### 8.1 The Daily Sleep Score Reveal

The Sleep Score is not just a number — it's a **moment**.

```
SCREEN: Morning Summary
ANIMATION SEQUENCE:

1. App opens (or notification tapped)
2. 200ms pause (intentional loading — builds anticipation)
3. Greeting fades in over 300ms: "Good morning, Alex."
4. Score circle appears: ring traces from 0 to value (700ms), number counts up
5. Haptic feedback at completion (gentle tap)
6. Insight text fades in beneath score (300ms)
7. 4-pillar icons slide up from below (staggered, 80ms each)

The entire reveal takes ~1.5 seconds. It feels intentional, not slow.
```

### 8.2 The Weekly Sleep Report (Premium Touchpoint)

```
FORMAT: Dedicated full-screen scrollable report + email version

STRUCTURE:
┌─────────────────────────────────────────────────────┐
│  Your Week in Sleep                                 │
│  Jun 22 – Jun 28                                    │
│                                                       │
│  ┌─────────────────────────────────────────────┐     │
│  │           AVERAGE SLEEP SCORE                 │     │
│  │               82                              │     │
│  │           ▲ +4 vs last week                   │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  ┌─ TRENDS ──────────────────────────────────┐      │
│  │  [Line chart: Daily Sleep Score, 7 days]  │      │
│  │  [Bar: TST, N3%, REM%, HRV trend]        │      │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  ┌─ PATTERN OF THE WEEK ─────────────────────┐      │
│  │  "Your data shows a clear pattern:         │      │
│  │   nights after exercise → +9 point score.  │      │
│   │  You exercised 3 of 7 days."              │      │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  ┌─ HABIT CONSISTENCY ───────────────────────┐      │
│  │  Caffeine curfew:  ██████░░ 6/7  ██████████│     │
│  │  Wind-down:        ████░░░░ 4/7  ██████████│     │
│  │  Morning light:    █████░░░ 5/7           │      │
│  │  Meal timing:      ████░░░░ 4/7           │      │
│  │  Screen curfew:    ██░░░░░░ 2/7  ← Focus  │      │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  ┌─ NEXT WEEK'S FOCUS ───────────────────────┐      │
│  │  🎯 "Screen curfew: 30 minutes before bed  │      │
│  │   Users who do this see +7 points in       │      │
│  │   2 weeks. Can you try it 4 nights?"      │      │
│  │                              [Accept Focus]│      │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  [Download Full Report (PDF)]  [Share with Physician]│
└─────────────────────────────────────────────────────┘
```

### 8.3 Premium Report Features (Pro Tier)

| Feature | Description | Impact |
|---------|-------------|--------|
| **Physician-Ready PDF** | Clean, clinical-grade summary with all metrics, trends, and screening scores | Enables clinical conversations |
| **Executive Summary** | One-page overview for quick review | Saves time |
| **Month-over-Month** | Direct comparison to previous period | Shows progress |
| **Habit Impact Analysis** | Statistical correlation of each habit → sleep quality | Reveals what works |
| **Clinical Screening History** | ISI, ESS, PHQ-9 trend over time | Early warning system |
| **Custom PDF Branding** | User's name, report period, personalized recommendations | Professional sharing |

---

## 9. Knowledge Hub Experience

### 9.1 Hub Philosophy

The Hub is not a blog. It is a **personalized learning system** that adapts content based on the user's sleep data, assessment results, and engagement history.

### 9.2 Content Types

| Type | Length | Format | Creation |
|------|--------|--------|----------|
| **Article** | 2–3 min read | Illustrated text | Original + licensed |
| **Science Brief** | 1 min read | Condensed evidence summary | Original (from knowledge base) |
| **Guide** | 5–10 min | Multi-step structured format | Original |
| **Exercise** | 5–20 min | Audio + timed interaction | Original (produced) |
| **Program** | 7–14 days | Sequential daily content | Original (curriculum-designed) |

### 9.3 Hub Interface Design

```
TAB 4 — HUB

┌─────────────────────────────────────────────────────┐
│  [Search Hub]                    [Saved] [Browse]    │
│                                                       │
│  FOR YOU                                               │
│  (Personalized based on your data)                     │
│                                                       │
│  ┌─ Based on your elevated WASO ───────────────┐     │
│  │  📖 Guide: "5 Science-Backed Ways to         │     │
│  │           Reduce Night Wakings"              │     │
│  └─────────────────────────────────────────────┘     │
│  ┌─ Based on your alcohol log ────────────────┐      │
│  │  📖 Article: "Alcohol and Your Sleep        │      │
│  │           Architecture: What Happens"       │      │
│  └─────────────────────────────────────────────┘     │
│  ┌─ Suggested for tonight ────────────────────┐      │
│  │  🎧 Exercise: "4-7-8 Breathing (5 min)"   │      │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  ─── POPULAR IN SLEEPWISE ───                         │
│  [Card: Circadian Guide] [Card: HRV Science Brief]   │
│                                                       │
│  Top Topics:                                          │
│  Sleep Science  ·  Circadian  ·  Stress  ·  Nutrition│
└─────────────────────────────────────────────────────┘
```

### 9.4 Content Reading Experience

```
ARTICLE LAYOUT:

┌─────────────────────────────────────────────────────┐
│  ← Back to Hub                    [Save] [Share]    │
│                                                       │
│  Alcohol and Your Sleep Architecture                 │
│                                                       │
│  📖 Article · 3 min read · Evidence: High            │
│                                                       │
│  ───                                                 │
│  Many people use alcohol to help them fall asleep.    │
│  And it works — at first. But the science tells a     │
│  different story about what happens after you         │
│  drift off.                                           │
│                                                       │
│  [inline illustration: hypnogram comparison —        │
│   sober night vs. night with alcohol]                 │
│                                                       │
│  The First Half of the Night                          │
│  Alcohol is a sedative. It reduces sleep onset        │
│  latency — you fall asleep faster. But it suppresses  │
│  REM sleep and deep sleep. [1]                        │
│                                                       │
│  The Second Half of the Night                         │
│  As your body metabolizes the alcohol, you            │
│  experience "rebound." More awakenings, more          │
│  light sleep, more time spent awake. [2]              │
│                                                       │
│  [inline insight card]                                │
│  ┌─────────────────────────────────────────────┐     │
│  │  YOUR DATA                                    │     │
│  │  On nights you logged alcohol:                 │     │
│  │  • REM sleep: -18%                             │     │
│  │  • WASO: +24 min                               │     │
│  │  • Recovery score: -14 pts                     │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  What You Can Do                                      │
│  If you choose to drink, try moving your last         │
│  drink at least 3 hours before bed. Even one          │
│  hour makes a difference.                             │
│                                                       │
│  [One-tap action: "I'll try an earlier cutoff"]      │
│                                                       │
│  ───                                                   │
│  References:                                           │
│  [1] Ebrahim et al., 2013. Alcohol and sleep I:       │
│      effects on normal sleep. Alcoholism: Clinical    │
│      and Experimental Research. [View]                │
│  [2] Roehrs & Roth, 2001. Sleep, sleepiness, and      │
│      alcohol use. Alcohol Research & Health. [View]   │
│                                                       │
│  Evidence Strength: High                              │
└─────────────────────────────────────────────────────┘
```

---

## 10. Notification Strategy

### 10.1 Notification Philosophy

**Notifications are a service, not a tactic.**

Every notification must pass the "Would the user be glad they received this?" test. If the answer is not a clear "yes," the notification does not send.

### 10.2 Notification Types

| Type | Trigger | Frequency | Content | Disable Option |
|------|---------|-----------|---------|----------------|
| **Morning Score** | Data analyzed + score ready | 1× daily | "Your Sleep Score: 84 — above your average" | Off by default |
| **Evening Wind-Down** | 30 min before optimal bedtime | 1× daily | Time to wind down. Your readiness tonight: 78 | Toggle |
| **Smart Alarm** | Within optimal wake window | 1× daily | Gentle alarm, ambient fade-in | Toggle |
| **Weekly Report** | Sunday/Monday morning | 1× weekly | "Your weekly SleepWise report is ready" | Toggle |
| **Insight Discovery** | Pattern detected (≥5 data points) | 2–4× month | "SleepWise found: Your sleep is 10% better on exercise days" | Toggle |
| **Recommendation Prompt** | High-impact, low-effort action | 2–3× week | "Try a 10 min wind-down tonight" | Toggle |
| **Streak Milestone** | 7, 14, 30, 60, 90 days | Milestone-based | "90 days of SleepWise. Here's your journey so far." | Toggle |
| **Assessment Reminder** | Quarterly / monthly due | 1× per assessment period | "Time for your sleep health check-in (5 min)" | Toggle |
| **Device Disconnected** | No data for 48h | Once | "We haven't heard from your device in 2 days" | None |
| **Clinical Alert** | Screening score crosses threshold | As needed | "Your screening suggests it's worth talking to a doctor" | None |

### 10.3 Notification Design Standards

```
STANDARD PUSH NOTIFICATION:

┌─────────────────────────────────────────────┐
│ SleepWise                                    │
│                                             │
│ Your Sleep Score: 84                         │
│ Above your average. Key factor: your         │
│ HRV recovered well.                          │
│                                             │
│ ──                                          │
│ [Open SleepWise]  [Dismiss]                 │
└─────────────────────────────────────────────┘

DESIGN RULES:
- Title line: Value first ("Sleep Score: 84" not "Your daily update")
- Body line: Specific insight, not generic ("HRV recovered" not "Check your sleep")
- No emojis in notifications
- No urgency markers
- No promises the app can't keep ("You'll sleep better tonight")
```

### 10.4 Notification Anti-Patterns

- ❌ "You haven't logged in for 3 days!" (shaming)
- ❌ "Your sleep score was TERRIBLE last night" (alarming)
- ❌ "🚀 Your sleep is on FIRE!" (inappropriate tone)
- ❌ Multiple notifications in one day (noise)
- ❌ "We miss you!" (emotional manipulation)
- ❌ Notifications without value (just to re-engage)

### 10.5 Intelligent Throttling

| Condition | Behavior |
|-----------|----------|
| User opened app this morning | Suppress morning push (already seen) |
| User logged afternoon check-in | Suppress evening push (already engaged) |
| User ignored 3 consecutive recommendations | Reduce frequency to 1×/week |
| User consistently scores 80+ | Lower recommendation urgency |
| User scores <60 for 3 consecutive nights | Increase support touchpoints |
| User has clinical alert active | Prioritize engagement, maintain dignity |
| User enabled focus mode / DND | Respect system silence |
| User in different timezone (travel) | Adjust timing to local circadian cues |

---

## 11. Retention Strategy

### 11.1 Retention Loops

```
DAILY LOOP (Core)
    Morning: Receive Score + Insight (value delivered)
    ↓
    Evening: Log Check-In + Wind-Down (behavior reinforced)
    ↓
    Next Morning: Score reflects actions (feedback loop closed)

WEEKLY LOOP (Deepening)
    Report: Pattern discovered (new value unlocked)
    ↓
    Focus: One specific action offered (behavioral commitment)
    ↓
    Next Week: Report shows progress (motivation renewed)

MONTHLY LOOP (Expansion)
    Assessment: Health check-in (self-monitoring)
    ↓
    New Insight: Cross-domain correlation (deeper understanding)
    ↓
    Clinical Context: Trend analysis (long-term value)

QUARTERLY LOOP (Commitment)
    Longitudinal Report: 90-day trends (progress visualization)
    ↓
    Chronotype Refinement: Algorithm update (personalization deepens)
    ↓
    Goal Review: Adjust sleep targets (user investment)
```

### 11.2 Day-Specific Retention Tactics

| Day | Risk | Intervention | Channel |
|-----|------|-------------|---------|
| 1–3 | Onboarding drop-off | First morning notification — strongest hook | Push |
| 4–7 | Baseline established, novelty fading | "Your first weekly insight is ready" | Push + In-app |
| 8–14 | Habit not yet formed | 14-day streak milestone | Push (gentle) |
| 15–21 | Mid-term plateau | "New correlation found: your caffeine timing" | Push + In-app |
| 22–30 | First month — churn risk | Monthly report + 30-day progress summary | Email + In-app |
| 31–60 | Usage becoming routine | "Your sleep has changed since week 1: +12 points" | In-app |
| 61–90 | Long-term engagement | 90-day clinical summary + "Share with your doctor" | Email + In-app |
| 90+ | Power user / at-risk | New feature preview + community (future) | In-app |

### 11.3 Churn Prevention Signals

| Signal | Action |
|--------|--------|
| No evening check-in for 5 days | Reduce recommendation frequency. Send "It's okay to skip. We're here when you're ready." |
| Sleep score declining for 10 days | Increase support: offer wind-down audio, breathing exercise, review stress correlation |
| Not opening notifications | Switch to email only for 2 weeks. Test weekly report engagement. |
| Subscription cancellation flow | Present personalized retention offer: "Before you go, here's what you achieved with us." |
| No device data for 7 days | Check device connection. Offer manual logging as alternative. |

### 11.4 Habit Formation Architecture

Based on Fogg Behavior Model: **Behavior = Motivation × Ability × Prompt**

| Habit Target | Motivation | Ability (Friction Reduction) | Prompt |
|-------------|------------|------------------------------|--------|
| Morning score check | Score anticipation, curiosity | Open app → score is first thing | Push notification |
| Evening check-in | Tomorrow's insight quality | 5 taps, 30 seconds | Evening push (contextual) |
| Wind-down routine | Better sleep tonight | Audio player is one tap | Evening push + time-based |
| Consistent bedtime | Trend improvement | Smart alarm + bedtime reminder | Notification + in-app |
| Weekly report review | Pattern discovery | 30-second scroll, email option | Push + email |
| Habit logging | Correlation discovery | Minimalist UI, single tap per habit | In-app during check-in |
| Assessment completion | Health self-monitoring | 5 minutes, on user's schedule | Quarterly reminder |

---

## 12. Premium Experience Checklist

Every element of the SleepWise experience is audited against this checklist.

### 12.1 Visual & Brand

- [ ] No stock photography — all imagery is original, commissioned, or abstract art
- [ ] Consistent color palette (deep navy, warm amber, lunar white, muted slate)
- [ ] Typography: one typeface family, max 2 weights in any view
- [ ] White space is generous — never feel cramped
- [ ] Every screen has a clear visual hierarchy (headline → body → action)
- [ ] No generic loading spinners — skeleton screens or brand-appropriate animations
- [ ] No default system icons — custom icon set
- [ ] Dark mode and light mode both fully designed
- [ ] Adaptive color temperature (warm in evening, cool in morning)
- [ ] No "Coming Soon" badges or empty feature placeholders

### 12.2 UX & Interaction

- [ ] No scrollable tabs (horizontal scroll for navigation is not used)
- [ ] Back navigation is always available and predictable
- [ ] Touch targets are minimum 48pt (ideally 56pt+)
- [ ] No multi-step process longer than 5 steps without progress indication
- [ ] All loading states are under 1 second or have skeleton content
- [ ] Pull-to-refresh has custom animation (not default system)
- [ ] Every error state has an action button, not just a message
- [ ] Swipe gestures are consistent across the app
- [ ] Screen transitions are smooth, not instantaneous

### 12.3 Content & Writing

- [ ] Every headline passes the "So what?" test
- [ ] No corporate jargon ("leverage," "synergize," "user journey")
- [ ] Every scientific claim has an evidence badge
- [ ] No shame language anywhere in the app
- [ ] Empty states are warm, not cold
- [ ] Error messages are helpful, not technical
- [ ] All copy passes the "Would I say this to a friend?" test

### 12.4 Trust & Privacy

- [ ] Privacy is visible (encryption badge, data usage labels)
- [ ] Data export is one-tap (no support ticket required)
- [ ] Account deletion is self-service (no email required)
- [ ] Subscription cancellation is in-app (no hidden flow)
- [ ] Permission requests are contextual, not on first launch
- [ ] No data sharing without explicit opt-in
- [ ] Clinical disclaimers are present and appropriately placed

### 12.5 Premium Feel (The "Apple Test")

- [ ] Open app → full content in <1 second (offline-first architecture)
- [ ] No ads — ever
- [ ] No "Upgrade to Premium" banners on core screens
- [ ] Subscription is a value proposition, not a threat
- [ ] First experience is magical (score reveal)
- [ ] Ongoing experience is quiet (not noisy, not demanding)
- [ ] Tenth experience is as polished as the first
- [ ] Every micro-interaction adds meaning, not just motion
- [ ] The app works offline (graceful degradation)
- [ ] Nothing in the app makes the user feel stupid

---

## 13. Accessibility Strategy

### 13.1 Standards Compliance

- **WCAG 2.1 Level AA** minimum (AAA target for color contrast)
- Apple Accessibility guidelines (iOS)
- Google Material Design Accessibility (Android)
- Screen reader support (VoiceOver, TalkBack) from day one

### 13.2 Specific Requirements

| Requirement | Standard | Implementation |
|-------------|----------|----------------|
| Color contrast | Minimum 4.5:1 for normal text, 3:1 for large text | Audit all text/background combos |
| Touch targets | Minimum 48×48pt (ideally 56×56pt) | All interactive elements |
| Font scaling | Dynamic Type (iOS) up to XXXL | Test at maximum text size |
| Reduce motion | Respect `prefers-reduced-motion` | Replace animations with cross-fade |
| Screen readers | All content is navigable by VoiceOver/TalkBack | Proper labels, hints, traits |
| Focus indicators | Visible focus ring on all interactive elements | Custom focus styling |
| Haptic feedback | Optional — can be disabled | All haptics use system haptic engine |
| Captioning | All audio content captioned | Wind-down exercises, guided content |
| Color | Never use color alone to convey information | Patterns + labels + color |
| Form fields | Labeled, with error suggestions | Validation with guidance |

### 13.3 Accessibility-First Features

- **Morning Summary in Notification** — Users can get their score without opening the app
- **Voice-controlled wind-down** — "Hey Siri, start my wind-down"
- **Simplified mode** — Reduces to core metrics only (TST, score, recommendation)
- **High-contrast mode** — Maximum contrast for low-vision users
- **Large type mode** — Reflowable layout for accessibility font sizes
- **No essential content in images** — All data is text-based and rendered natively

---

## 14. Mobile-First Experience

### 14.1 Core Mobile Design Principles

1. **One hand, one thumb** — All core interactions are reachable within the thumb zone (bottom half of screen)
2. **Portrait primary** — Landscape is never required, never breaks
3. **Offline capable** — Last 7 days of data available without connectivity
4. **Battery conscious** — No background constant polling; sync on open
5. **Data conscious** — Images are compressed; content is text-first; video is never autoplayed
6. **Notification as entry point** — Tapping a notification lands on the exact relevant screen (deep linking)

### 14.2 Platform-Specific Considerations

| Element | iOS | Android |
|---------|-----|---------|
| Navigation | Bottom tab bar (native) | Bottom navigation (Material) |
| Typography | SF Pro | Inter / Roboto |
| Haptics | Core Haptics UIKit | Vibrator / HapticFeedback |
| Gestures | Swipe-back, edge gestures | Consistent with Material |
| Authentication | Apple Sign-In + Magic Link | Google Sign-In + Magic Link |
| Watch / Wear | Apple Watch companion (v2) | Wear OS (v2) |
| Widgets | iOS Home Screen widget | Android widget |
| Siri / Assistant | Siri Shortcuts | Google Assistant actions |

### 14.3 Responsive Layout Rules

- **Phone (MVP):** Single column, bottom nav, full-width cards
- **Large phone / phablet:** Slightly wider margins, 2-column in Hub (grid view)
- **Tablet (Phase 3):** Sidebar navigation (left), content (center), detail (right)
- **Landscape:** Full-width content, no horizontal scroll areas

### 14.4 Watch / Wearable Companion

| Feature | Apple Watch (v2) | Wear OS (v2) |
|---------|-----------------|--------------|
| Last night's score | Complication + glance | Tile |
| Wind-down trigger | Start from watch | Start from watch |
| Sleep tracking (native) | If no third-party device | If no third-party device |
| Smart Alarm | Haptic alarm on wrist | Haptic alarm on wrist |
| Quick log | "How was your night?" (3 options) | "How was your night?" (3 options) |

---

## 15. Future Product Expansion

### 15.1 Platform Expansion Roadmap

| Phase | Expansion | Description | Timeline |
|-------|-----------|-------------|----------|
| **1.5** | Apple Watch native | SleepWise watch app with score glance, wind-down trigger, haptic alarm | Month 6 |
| **2.0** | Android + Wear OS | Full parity with iOS | Month 9 |
| **2.5** | iPad + Tablet | Adaptive layout with dashboard glance | Month 12 |
| **3.0** | Desktop (Web) | Data dashboard, report export, physician sharing | Month 15 |
| **3.5** | Smart Home | Bedtime routine automation (Philips Hue, Nest, Alexa) | Month 18 |
| **4.0** | API Platform | Third-party developer API (read-only) | Month 24 |

### 15.2 Feature Expansion by Tier

| Feature | Free | Premium ($14.99) | Pro ($29.99) |
|---------|------|-------------------|---------------|
| Daily Sleep Score | ✓ | ✓ | ✓ |
| 48h Score History | ✓ | ✓ | ✓ |
| Basic Recommendations | 3/week | Unlimited | Unlimited |
| Full Score History | — | ✓ | ✓ |
| Personalized Plans | — | ✓ | ✓ |
| Wind-Down Library | — | ✓ | ✓ |
| Smart Alarm | — | ✓ | ✓ |
| Weekly Report | — | ✓ | ✓ |
| Correlation Analysis | — | ✓ | ✓ |
| 90-Day Trends | — | — | ✓ |
| Clinical Screening | — | — | ✓ |
| PDF Export (Physician) | — | — | ✓ |
| Sleep Coach Chat (AI) | — | — | ✓ |
| Family Sharing | — | — | ✓ (5 members) |
| Early Features | — | — | ✓ |

### 15.3 Product Line Extensions (Year 2–3)

| Extension | Description | Rationale |
|-----------|-------------|-----------|
| **SleepWise for Teams** | Corporate wellness platform with aggregated anonymized insights, employer dashboard, and team challenges | B2B revenue; proven employer demand for sleep health |
| **SleepWise Clinic** | White-label platform for sleep physicians — patient monitoring, data export for clinical decision-making | Clinical credibility; physician referral pipeline |
| **SleepWise Kids** | Age-appropriate sleep tracking and guidance for children (5–17) with parental controls | Family extension of core product |
| **SleepWise Pregnancy** | Specialized sleep guidance for each trimester; postpartum sleep support | High-need niche with willing-to-pay audience |
| **SleepWise Travel** | Jet lag prevention and recovery module with flight-aware scheduling | Travel vertical; one-time purchase or add-on |
| **SleepWise Assessment API** | Licensing the clinical screening engine (ISI, ESS, chronotype) to telemedicine platforms | B2B licensing; low-touch revenue |

### 15.4 Long-Term Platform Vision (Year 3+)

```
SleepWise is not a sleep tracker. SleepWise is the operating system 
for human restoration.

The platform evolves from:
    "What happened to my sleep last night?"
→   "What should I do today to sleep better tonight?"
→   "How is my sleep health changing over months and years?"
→   "How can I share this with my doctor to improve my care?"
→   "How does my sleep connect to my energy, focus, mood, and longevity?"

Future capabilities:
    - Circadian GPS: real-time prediction of optimal timing for all daily activities
    - Polysomnographic-grade screening from wearables (with clinical validation)
    - Integration with continuous glucose monitors, blood pressure cuffs, and future biomarkers
    - Sleep health passport: portable, encrypted sleep health record for life
    - Personalized chronotherapy: timed light, exercise, and meal prescriptions
    - Community sleep health: opt-in, anonymized population insights (public health)
```

---

## Appendix — Experience Design Glossary

| Term | Definition |
|------|-----------|
| **Layer 1/2/3** | Progressive disclosure depth levels (headline → explanation → evidence) |
| **Micro-interaction** | Small, purposeful animation or feedback that acknowledges user action |
| **Contextual permission** | Permission request shown at the moment of need, not on launch |
| **Score reveal** | The emotional moment when the Sleep Score animates into view |
| **Cognitive mode** | The user's mental state when using a specific tab (checking vs. analyzing vs. learning) |
| **Three-tap rule** | Any insight is reachable within 3 taps (max 2 for high-frequency items) |
| **Morning-first** | Design philosophy that prioritizes the wake-up moment as the primary user state |
| **Anti-pattern** | A common design pattern that SleepWise explicitly avoids |
| **Zeitgeber** | External cue that synchronizes circadian rhythm (borrowed from scientific glossary) |
| **Habit scaffolding** | Designing the experience to support one new habit at a time |

---

*This document defines the complete product experience before a single pixel is designed. Every interaction pattern, writing standard, notification policy, and retention loop documented here is a design decision that will guide visual design, frontend architecture, and content creation.*

*Next step: Visual design system — color palette refinement, typography specification, component library, and high-fidelity mockups.*
