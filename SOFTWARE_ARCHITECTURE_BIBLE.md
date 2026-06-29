# SLEEPWISE — SOFTWARE ARCHITECTURE BIBLE

**Status:** Engineering Constitution — Version 1.0  
**Last Updated:** June 2026  
**Classification:** Confidential — Core IP

**Authors:** Principal Software Architect, Technical Lead  
**Review Cadence:** Quarterly architecture review. Changes require unanimous founding team approval.

---

## Table of Contents

1. [Folder Architecture](#1-folder-architecture)
2. [Domain Architecture](#2-domain-architecture)
3. [Engine Architecture](#3-engine-architecture)
4. [Knowledge Architecture](#4-knowledge-architecture)
5. [AI Architecture](#5-ai-architecture)
6. [State Management](#6-state-management)
7. [Data Flow](#7-data-flow)
8. [Testing Strategy](#8-testing-strategy)
9. [Security Architecture](#9-security-architecture)
10. [Performance Architecture](#10-performance-architecture)
11. [Future Expansion](#11-future-expansion)
12. [Repository Standards](#12-repository-standards)

---

## 1. FOLDER ARCHITECTURE

### 1.1 Top-Level Structure

```
sleepwise/
├── src/                          # Application source
│   ├── app/                      # Next.js App Router (thin — routing only)
│   ├── features/                 # Feature modules (the core of the application)
│   ├── engine/                   # Business logic engines (isolated, testable)
│   ├── knowledge/                # Knowledge base (JSON files, not code)
│   ├── ai/                       # AI service layer (model-agnostic)
│   ├── services/                 # External service integrations
│   ├── shared/                   # Shared UI components and utilities
│   ├── hooks/                    # Shared React hooks
│   ├── providers/                # React context providers
│   ├── lib/                      # Pure utility functions (no React)
│   ├── types/                    # Global TypeScript type definitions
│   ├── config/                   # Application configuration
│   ├── styles/                   # Global styles and design tokens
│   └── assets/                   # Static assets (images, fonts, icons)
├── tests/                        # Test suites mirroring src structure
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   └── clinical/
├── scripts/                      # Build, migration, and maintenance scripts
├── database/                     # Database schemas, migrations, seeds
│   ├── migrations/
│   ├── seeds/
│   └── rls-policies/
├── docs/                         # Internal documentation (not product docs)
│   ├── architecture/
│   ├── api/
│   ├── engines/
│   └── runbooks/
├── .github/                      # CI/CD workflows and templates
│   ├── workflows/
│   └── templates/
├── packages/                     # Future: shared packages for monorepo
└── platform/                     # Future: mobile apps, admin dashboard, API
```

### 1.2 Features Directory — The Core

Every feature is self-contained. No cross-feature imports between siblings. Features communicate through engines and services only.

```
src/features/
├── landing/                      # BP-01: Landing page
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── index.ts
│
├── auth/                         # BP-02: Authentication
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── index.ts
│
├── onboarding/                   # BP-03: Onboarding flow
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── index.ts
│
├── morning-brief/                # BP-04: Morning Brief / Evening Reflection
│   ├── components/
│   │   ├── score-hero.tsx
│   │   ├── greeting.tsx
│   │   ├── insight-card.tsx
│   │   ├── pillar-row.tsx
│   │   └── recommendation-card.tsx
│   ├── hooks/
│   │   ├── use-morning-data.ts
│   │   └── use-evening-checkin.ts
│   └── lib/
│       └── brief-transformers.ts
│
├── assessment/                   # BP-05, BP-06: Assessment hub and question flow
│   ├── components/
│   │   ├── assessment-card.tsx
│   │   ├── question-card.tsx
│   │   ├── progress-bar.tsx
│   │   ├── result-screen.tsx
│   │   └── why-matters-expander.tsx
│   ├── hooks/
│   │   ├── use-assessment.ts
│   │   └── use-question-navigation.ts
│   ├── lib/
│   │   ├── assessment-registry.ts
│   │   ├── scoring.ts
│   │   ├── routing.ts
│   │   └── validators.ts
│   └── types/
│       └── assessment.types.ts
│
├── sleep-story/                  # BP-08: Night detail with hypnogram
│   ├── components/
│   │   ├── hypnogram.tsx
│   │   ├── metric-row.tsx
│   │   ├── vital-signs.tsx
│   │   ├── stage-breakdown.tsx
│   │   └── context-tags.tsx
│   └── lib/
│       └── hypnogram-renderer.ts
│
├── recovery/                     # BP-09: Recovery Journey
│   ├── components/
│   ├── hooks/
│   └── lib/
│
├── evidence/                     # BP-10: Evidence display
│   ├── components/
│   │   ├── evidence-badge.tsx
│   │   ├── citation-card.tsx
│   │   └── full-source-view.tsx
│   └── lib/
│       └── citation-formatter.ts
│
├── body-impact/                  # BP-11: Body Impact (Phase 2)
│   ├── components/
│   ├── hooks/
│   └── lib/
│
├── knowledge-hub/                # BP-12, BP-13: Knowledge Hub and article reader
│   ├── components/
│   ├── hooks/
│   └── lib/
│
├── dashboard/                    # BP-14: Afternoon/evening dashboard
│   ├── components/
│   └── hooks/
│
├── history/                      # BP-15: Sleep history
│   ├── components/
│   ├── hooks/
│   └── lib/
│
├── reports/                      # BP-16: PDF and data reports (Phase 1)
│   ├── components/
│   ├── hooks/
│   └── lib/
│
├── settings/                     # BP-17: Settings
│   ├── components/
│   └── hooks/
│
├── profile/                      # BP-18: User profile
│   ├── components/
│   └── hooks/
│
├── subscription/                 # BP-19: Subscription management
│   ├── components/
│   └── hooks/
│
├── notifications/                # BP-20: Notification center (Phase 1)
│   ├── components/
│   └── hooks/
│
├── help/                         # BP-21: Help and support
│   ├── components/
│   └── lib/
│
├── pdf-export/                   # BP-22: PDF report export (Phase 2)
│   └── lib/
│
└── system/                       # BP-23 through BP-27: System screens
    ├── components/
    │   ├── not-found.tsx
    │   ├── maintenance.tsx
    │   ├── loading.tsx
    │   ├── offline.tsx
    │   └── success.tsx
    └── hooks/
```

### 1.3 App Router — Thin Routing Layer

The `app/` directory is intentionally kept thin. It contains only the route structure, layout components, and page entry points that delegate to features.

```
src/app/
├── layout.tsx                    # Root layout (fonts, providers, metadata)
├── page.tsx                      # Landing page entry
├── not-found.tsx                 # 404 page
├── loading.tsx                   # Global loading state
├── error.tsx                     # Global error boundary
├── globals.css                   # Tailwind theme and global styles
│
├── (main)/                       # Authenticated routes (grouped layout)
│   ├── layout.tsx                # Main app layout with bottom navigation
│   ├── page.tsx                  # Today tab (Morning Brief or Dashboard)
│   ├── sleep/
│   │   ├── page.tsx              # Sleep story
│   │   └── [date]/
│   │       └── page.tsx          # Specific night detail
│   ├── insights/
│   │   ├── page.tsx              # Insights overview
│   │   └── [insightId]/
│   │       └── page.tsx          # Insight detail
│   ├── hub/
│   │   ├── page.tsx              # Knowledge hub
│   │   └── [articleId]/
│   │       └── page.tsx          # Article reader
│   └── you/
│       ├── page.tsx              # Profile
│       ├── settings/
│       │   └── page.tsx          # Settings
│       ├── subscription/
│       │   └── page.tsx          # Subscription
│       └── help/
│           └── page.tsx          # Help
│
├── auth/                         # Authentication routes
│   ├── login/
│   │   └── page.tsx
│   └── callback/
│       └── page.tsx
│
├── onboarding/
│   └── page.tsx                  # Onboarding flow
│
├── assessment/
│   ├── page.tsx                  # Assessment hub
│   └── [type]/
│       └── page.tsx              # Question flow
│
├── recovery/
│   └── page.tsx                  # Recovery Journey
│
├── body/
│   └── page.tsx                  # Body Impact (Phase 2)
│
├── report/
│   └── page.tsx                  # Reports
│
└── history/
    └── page.tsx                  # History
```

### 1.4 Shared Directory — Reusable UI

```
src/shared/
├── components/                   # Design system components (atomic)
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── toggle.tsx
│   │   ├── slider.tsx
│   │   ├── tooltip.tsx
│   │   ├── modal.tsx
│   │   ├── sheet.tsx
│   │   └── loading-ring.tsx
│   ├── data-display/
│   │   ├── score-hero.tsx
│   │   ├── evidence-badge.tsx
│   │   ├── metric-card.tsx
│   │   ├── trend-indicator.tsx
│   │   └── tag.tsx
│   ├── navigation/
│   │   ├── bottom-tabs.tsx
│   │   ├── top-bar.tsx
│   │   └── back-button.tsx
│   └── layout/
│       ├── centered-column.tsx
│       ├── section-spacer.tsx
│       └── screen-container.tsx
├── hooks/
│   ├── use-debounce.ts
│   ├── use-intersection-observer.ts
│   ├── use-local-storage.ts
│   └── use-media-query.ts
└── lib/
    ├── cn.ts                     # Tailwind class merge utility
    ├── format.ts                 # Date, time, number formatters
    └── constants.ts              # Shared constants
```

---

## 2. DOMAIN ARCHITECTURE

### 2.1 Layered Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                        │
│                                                               │
│  src/app/           Next.js App Router (thin routing)         │
│  src/features/*/    Feature components and hooks              │
│  src/shared/        Reusable UI components                   │
├─────────────────────────────────────────────────────────────┤
│                     APPLICATION LAYER                         │
│                                                               │
│  src/providers/     React context providers                   │
│  src/hooks/         Shared application hooks                  │
│  src/features/*/    Feature-specific hooks (use-morning-data) │
├─────────────────────────────────────────────────────────────┤
│                     BUSINESS LOGIC LAYER                      │
│                                                               │
│  src/engine/        All domain engines                        │
│  src/engine/rule/   Rule Engine                               │
│  src/engine/reasoning/ Clinical Reasoning Engine              │
│  src/engine/confidence/ Confidence Engine                     │
│  src/engine/recommendation/ Recommendation Engine             │
│  src/engine/narrative/ Narrative Engine                       │
├─────────────────────────────────────────────────────────────┤
│                     KNOWLEDGE LAYER                           │
│                                                               │
│  src/knowledge/     JSON knowledge files + loaders            │
│  src/engine/knowledge/ Knowledge Engine (query layer)         │
│  src/engine/evidence/ Evidence Engine                         │
├─────────────────────────────────────────────────────────────┤
│                     AI LAYER                                  │
│                                                               │
│  src/ai/            Model-agnostic AI service layer           │
│  src/ai/prompts/    Prompt templates                          │
│  src/ai/safety/     Hallucination guards, PII filters         │
├─────────────────────────────────────────────────────────────┤
│                     INFRASTRUCTURE LAYER                      │
│                                                               │
│  src/services/      External integrations (Supabase, etc.)   │
│  src/lib/           Pure utilities                            │
│  database/          Schema, migrations                        │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Dependency Rules

Strict dependency direction. No layer may import from a layer above it.

```
Presentation → Application → Business Logic → Knowledge → AI → Infrastructure
     ↓               ↓               ↓             ↓         ↓          ↓
  (can import    (can import     (can import    (can import (can import  (no imports
   below)         below)          below)         below)      below)      below)
```

**Enforced rules:**
- Features never import from other features. Communication is through engines.
- Engines never import from features, hooks, or React components.
- AI layer never imports from the UI.
- Infrastructure layer has zero application imports — it is the foundation.
- Shared components never import from features or engines.

### 2.3 Layer Boundaries

| Layer | Responsibilities | Dependencies | Test Strategy |
|-------|-----------------|--------------|---------------|
| **Presentation** | Render UI, handle user input, manage animations | Application hooks, shared components, engines (read-only) | Component tests, E2E |
| **Application** | Orchestrate data flow, manage state, coordinate engines | Engines, services, hooks | Integration tests |
| **Business Logic** | Domain reasoning, score computation, rule evaluation | Knowledge, AI (optional), lib | Unit tests, clinical tests |
| **Knowledge** | Load, cache, and query knowledge data | JSON files, database | Knowledge regression tests |
| **AI** | Prompt building, model calls, output parsing | Knowledge, lib | AI regression tests |
| **Infrastructure** | Database, external APIs, file storage, caching | Nothing (foundation) | Integration tests |

---

## 3. ENGINE ARCHITECTURE

### 3.1 Design Principles

Every engine follows the same contract:

```typescript
interface Engine<TInput, TOutput> {
  name: string;
  version: string;
  execute(input: TInput): Promise<TOutput>;
  validate?(input: TInput): ValidationResult;
}
```

**Rules:**
- Engines are stateless singletons (state lives in database or session).
- Engines accept typed inputs and return typed outputs.
- Engines are independently testable with no mocking required.
- Engines log all executions with timing (for audit and performance monitoring).
- Engines never import from React, Next.js, or any UI framework.

### 3.2 Engine Registry

```
src/engine/
├── index.ts                      # Engine registry — discover and compose
├── types.ts                      # Shared engine types
├── errors.ts                     # Engine-specific error classes
│
├── rule/                         # Rule Engine
├── clinical-reasoning/           # Clinical Reasoning Engine
├── knowledge/                    # Knowledge Engine
├── evidence/                     # Evidence Engine
├── confidence/                   # Confidence Engine
├── narrative/                    # Narrative Engine
├── recommendation/               # Recommendation Engine
├── body-impact/                  # Body Impact Engine
├── timeline/                     # Timeline Engine
├── risk/                         # Risk Engine
├── pdf/                          # PDF Engine
├── localization/                 # Localization Engine
├── analytics/                    # Analytics Engine
└── notification/                 # Notification Engine
```

### 3.3 Engine Specifications

---

#### Engine 1: Rule Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Evaluate clinical and behavioral rules against user data. Determines if conditions are met for recommendations, alerts, or knowledge retrieval. |
| **Input** | `{ userId: string, date: string, metrics: MetricSnapshot, context: UserContext }` |
| **Output** | `{ triggeredRules: RuleResult[], evaluationTime: number }` |
| **Dependencies** | Knowledge Engine (for rule definitions), Confidence Engine (for weight calibration) |
| **Public API** | `evaluate(input)` — runs all active rules; `evaluateForDomain(input, domain)` — runs rules for a specific domain |
| **Unit-test strategy** | Mock knowledge data. Test each rule type independently. Test rule chaining. Test rule priority ordering. |

```typescript
// Rule definition structure (from knowledge base, not code)
interface RuleDefinition {
  ruleId: string;
  name: string;
  domain: DomainType;
  conditions: Condition[];
  priority: number; // 1 (highest) to 100 (lowest)
  action: RuleAction;
  evidenceIds: string[];
  cooldownHours: number; // prevent repeated triggering
}
```

---

#### Engine 2: Clinical Reasoning Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Apply clinical logic to interpret metrics. Determines clinical significance of observed values. Translates raw numbers into clinical context. |
| **Input** | `{ metrics: MetricSnapshot, userBaselines: BaselineData, thresholds: ClinicalThresholds }` |
| **Output** | `{ interpretations: ClinicalInterpretation[], alerts: ClinicalAlert[], confidence: number }` |
| **Dependencies** | Knowledge Engine (thresholds, evidence), Confidence Engine |
| **Public API** | `interpret(input)` — full clinical interpretation; `interpretMetric(variableId, value, baseline)` — single metric interpretation |
| **Unit-test strategy** | Known clinical scenarios with expected outputs. Regression suite matching DSM-5 and ICSD-3 criteria. |

---

#### Engine 3: Knowledge Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Load, cache, and query knowledge base data. Abstracts the underlying knowledge storage (JSON files, database, or future CMS). |
| **Input** | Query parameters: `{ type: 'variable' | 'domain' | 'evidence' | 'recommendation' | 'citation', filters?: Record<string, unknown> }` |
| **Output** | Typed knowledge records matching query |
| **Dependencies** | Knowledge JSON files, database (for user-specific knowledge state) |
| **Public API** | `getVariable(id)` — single variable; `getDomain(id)` — single domain; `search(query)` — full-text search; `getRelated(variableId, relationshipType)` — graph traversal |
| **Unit-test strategy** | Load a subset of knowledge JSON. Test all query paths. Test cache invalidation. |

---

#### Engine 4: Evidence Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Evaluate and retrieve evidence strength for any claim. Determines the evidence badge (High/Moderate/Emerging) and provides citation data. |
| **Input** | `{ claimId: string, evidenceFilters?: EvidenceFilter }` |
| **Output** | `{ evidenceLevel: 'High' | 'Moderate' | 'Emerging', supportingCitations: Citation[], confidenceScore: number }` |
| **Dependencies** | Knowledge Engine (for evidence records), Citation Strategy |
| **Public API** | `getEvidenceLevel(claimId)` — returns badge level; `getCitations(claimId, format)` — returns formatted citations; `getFullSource(citationId)` — returns complete bibliographic data |
| **Unit-test strategy** | Test all three evidence levels. Test citation formatting (APA, MLA, plain text). Test claims with multiple supporting citations. |

---

#### Engine 5: Confidence Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Compute confidence scores for all recommendations, interpretations, and insights. Prevents low-confidence outputs from reaching the user. |
| **Input** | `{ dataQuality: DataQualityMetrics, userHistoryLength: number, evidenceStrength: number, ruleMatchAccuracy: number, aiConfidence?: number }` |
| **Output** | `{ overallConfidence: number, thresholds: { display: boolean, requiresDisclaimer: boolean, requiresReview: boolean } }` |
| **Dependencies** | Rule Engine, Evidence Engine, AI Layer (optional) |
| **Public API** | `evaluate(input)` — computes overall confidence; `shouldDisplay(confidence, context)` — determines if output reaches user |
| **Unit-test strategy** | Test confidence calibration against known scenarios. Test threshold boundaries. Test with partial data (new users). |

**Confidence thresholds:**

| Confidence | Display Rule |
|------------|-------------|
| ≥ 0.85 | Display without disclaimer |
| 0.70 – 0.84 | Display with "Based on limited data" note |
| 0.50 – 0.69 | Display only in detail views, not in brief |
| < 0.50 | Do not display. Log for system improvement. |

---

#### Engine 6: Narrative Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Transform structured data and interpretations into natural-language narratives. Generates insights, recommendations, and brief text with consistent brand voice. |
| **Input** | `{ metrics: MetricSnapshot, interpretations: ClinicalInterpretation[], recommendations: Recommendation[], userContext: { name: string, historyLength: number, preferences: NarrativePreferences } }` |
| **Output** | `{ morningInsight: string, recommendationText: string, evidenceNote?: string, readingTime: number }` |
| **Dependencies** | Clinical Reasoning Engine, Recommendation Engine, Knowledge Engine, AI Layer (optional — AI used for complex narratives) |
| **Public API** | `generateMorningInsight(input)` — one-sentence insight; `generateRecommendationText(input)` — personalized recommendation; `generateNarrative(input, style)` — full narrative with configurable length |
| **Unit-test strategy** | Template-based narratives (deterministic, no AI). Test all metric combinations. Test all recommendation types. Test with AI-generated narratives (regression against known outputs). |

---

#### Engine 7: Recommendation Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Select, rank, and personalize recommendations based on user data, rules, and evidence. |
| **Input** | `{ userId: string, date: string, metrics: MetricSnapshot, triggeredRules: RuleResult[], userHistory: RecommendationHistory, context: { timeOfDay: 'morning' | 'evening', dayOfWeek: number } }` |
| **Output** | `{ primary: Recommendation, alternatives: Recommendation[], explanation: string, evidenceLevel: string }` |
| **Dependencies** | Rule Engine, Confidence Engine, Knowledge Engine (for recommendation definitions) |
| **Public API** | `getPrimaryRecommendation(input)` — single recommendation for morning brief; `getRecommendations(input, count)` — multiple for feed; `acknowledge(userId, recommendationId)` — log user action |
| **Unit-test strategy** | Test recommendation ranking. Test deduplication (same recommendation not shown twice). Test cooldown periods. Test new-user vs. established-user differentiation. |

---

#### Engine 8: Body Impact Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Map sleep metrics to body systems. Determine which physiological systems were affected by the night's sleep quality. (Phase 2) |
| **Input** | `{ metrics: MetricSnapshot, userBaselines: BaselineData, domains: DomainAssessment[] }` |
| **Output** | `{ affectedSystems: BodySystem[], impactMap: SystemImpact[], primaryConcern: string }` |
| **Dependencies** | Knowledge Engine (body system mapping), Clinical Reasoning Engine |
| **Public API** | `assess(input)` — full body impact assessment; `getSystemDetail(systemId, input)` — single system detail |
| **Unit-test strategy** | Test known metric-to-system mappings. Test multi-system interactions. Test with partial data. |

---

#### Engine 9: Timeline Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Manage time-series data for sleep metrics. Provide aggregated views (7-day, 30-day, 90-day, custom range). |
| **Input** | `{ userId: string, metricIds: string[], range: DateRange, granularity: 'night' | 'day' | 'week' | 'month' }` |
| **Output** | `{ dataPoints: TimeSeriesPoint[], aggregates: MetricAggregates[], trends: TrendLine[] }` |
| **Dependencies** | Database (sleep records), lib (date utilities) |
| **Public API** | `getTimeline(input)` — full timeline; `getTrend(metricId, range)` — trend line only; `getComparison(userId, range1, range2)` — period comparison |
| **Unit-test strategy** | Test aggregation logic. Test edge dates (leap years, timezone boundaries). Test missing data interpolation. |

---

#### Engine 10: Risk Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Evaluate clinical risk based on assessment scores and longitudinal trends. Determines if user should be referred to a medical professional. |
| **Input** | `{ assessments: AssessmentResult[], metrics: MetricSnapshot[], userHistory: UserHistory }` |
| **Output** | `{ riskLevel: 'low' | 'moderate' | 'high' | 'critical', riskFactors: RiskFactor[], referralRecommended: boolean, disclaimerText: string }` |
| **Dependencies** | Clinical Reasoning Engine, Confidence Engine, Knowledge Engine |
| **Public API** | `evaluateRisk(input)` — comprehensive risk evaluation; `getRiskTrend(userId, months)` — risk trajectory |
| **Unit-test strategy** | Test all risk levels. Test referral thresholds. Test with known clinical cases. Test with edge-case assessment scores. |

---

#### Engine 11: PDF Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Generate PDF reports for clinical sharing. All rendering happens on-device (user data never leaves for report generation). |
| **Input** | `{ userId: string, dateRange: DateRange, sections: ReportSection[], template: 'clinical' | 'summary' | 'weekly' }` |
| **Output** | `PDFDocument` (blob or base64) |
| **Dependencies** | All other engines (for data), PDF library (pdf-lite or similar) |
| **Public API** | `generateReport(input)` — full report; `generateSection(input, sectionType)` — single section |
| **Unit-test strategy** | Test PDF structure. Test all templates. Test with real data (verify no user data leaks). Test memory usage. |

---

#### Engine 12: Localization Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Manage translations, locale-specific formatting, and cultural adaptation of all user-facing text. |
| **Input** | `{ locale: string, key: string, variables?: Record<string, string | number> }` |
| **Output** | Localized string |
| **Dependencies** | JSON translation files |
| **Public API** | `t(key, variables?)` — translate a key; `getLocale()` — current locale; `setLocale(locale)` — change locale |
| **Unit-test strategy** | Test all supported locales. Test variable interpolation. Test pluralization rules. Test RTL layout support. |

---

#### Engine 13: Analytics Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Track product usage, feature engagement, and clinical outcomes. Privacy-first — all analytics are anonymized and aggregated. |
| **Input** | `{ event: string, properties?: Record<string, unknown>, userId?: string, anonymousId?: string }` |
| **Output** | (fire-and-forget) |
| **Dependencies** | Database (event store) or analytics provider |
| **Public API** | `track(event, properties?)` — track an event; `identify(userId, traits?)` — identify user; `page(name, properties?)` — track page view |
| **Unit-test strategy** | Test event batching. Test offline queue. Test PII stripping (ensure no PII in event properties). |

---

#### Engine 14: Notification Engine

| Field | Specification |
|-------|---------------|
| **Purpose** | Schedule, prioritize, and deliver notifications. Respects intelligent throttling based on user engagement and sleep state. |
| **Input** | `{ userId: string, notificationType: NotificationType, context: NotificationContext, schedule?: ScheduleConfig }` |
| **Output** | `{ delivered: boolean, scheduledTime?: Date, failureReason?: string }` |
| **Dependencies** | Rule Engine (trigger conditions), Confidence Engine (importance scoring), Knowledge Engine (safety rules) |
| **Public API** | `schedule(input)` — schedule a notification; `cancel(userId, notificationId)` — cancel pending; `getHistory(userId, limit)` — delivery history |
| **Unit-test strategy** | Test scheduling logic. Test throttle limits. Test do-not-disturb during sleep hours. Test delivery retry. |

### 3.4 Engine Composition

Engines compose through a pipeline pattern, not direct calls:

```typescript
// Example: Morning Brief pipeline
async function generateMorningBrief(userId: string, date: string) {
  const metrics = await sleepService.getNightMetrics(userId, date);
  const baseline = await sleepService.getBaseline(userId);

  const ruleResults = await ruleEngine.evaluate({ userId, date, metrics, context });
  const interpretations = await clinicalReasoningEngine.interpret({ metrics, userBaselines: baseline });
  const confidence = await confidenceEngine.evaluate({ dataQuality, userHistoryLength, evidenceStrength });
  const recommendations = await recommendationEngine.getPrimaryRecommendation({ userId, metrics, triggeredRules: ruleResults });
  const narrative = await narrativeEngine.generateMorningInsight({ metrics, interpretations, recommendations });

  return { narrative, recommendations, interpretations, confidence };
}
```

---

## 4. KNOWLEDGE ARCHITECTURE

### 4.1 JSON-First Design

Knowledge is data, never code. Every knowledge domain is a JSON file that can be updated independently — no application code changes required.

```
src/knowledge/
├── index.ts                      # Knowledge loader and registry
├── loader.ts                     # JSON file loader with caching
├── validator.ts                  # JSON schema validation
│
├── variables/                    # Variable definitions (36+ variables)
│   └── sw-sleep.json
│
├── domains/                      # Domain mappings (7 domains)
│   └── domains.json
│
├── relationships/                # Knowledge graph edges
│   └── graph.json
│
├── evidence/                     # Evidence statements (10+ full statements)
│   └── evidence-statements.json
│
├── citations/                    # Citation library
│   └── citations.json
│
├── recommendations/              # Recommendation library (36+ recommendations)
│   ├── behavioral.json
│   ├── environmental.json
│   ├── circadian.json
│   ├── nutrition.json
│   ├── exercise.json
│   └── clinical-referral.json
│
├── body-impact/                  # Body system mappings (Phase 2)
│   └── body-systems.json
│
├── rules/                        # Rule definitions
│   └── rules.json
│
├── confidence/                   # Confidence weights and thresholds
│   └── confidence-config.json
│
└── journal/                      # Future: changelog for knowledge updates
    └── journal.json
```

### 4.2 Journal-Driven Knowledge Updates

All knowledge changes are tracked in a journal. This enables audit trail, rollback, and A/B testing of knowledge changes.

```json
// journal/journal.json
{
  "journal": [
    {
      "entryId": "KJ-2026-001",
      "date": "2026-06-15",
      "author": "Dr. Sarah Chen",
      "type": "update",
      "target": "evidence/evidence-statements.json",
      "summary": "Updated HRV cardiovascular risk evidence from Moderate to High based on 2025 meta-analysis",
      "affectedVariables": ["SW-CVS-001"],
      "reason": "New meta-analysis of 28 studies (2025, Nature Digital Medicine) strengthened evidence level",
      "reviewedBy": "Dr. James Wilson",
      "rollbackProcedure": "Revert file to previous commit: git revert KJ-2026-001"
    }
  ]
}
```

### 4.3 Knowledge File Format

Each knowledge file follows a strict schema validated at build time:

```typescript
interface KnowledgeFile<T> {
  metadata: {
    fileId: string;
    version: string;
    lastUpdated: string;
    schema: string;
    description: string;
    totalRecords: number;
  };
  records: T[];
}
```

### 4.4 Variables Schema

```json
{
  "metadata": {
    "fileId": "sw-sleep-variables",
    "version": "1.2.0",
    "lastUpdated": "2026-06-01",
    "schema": "variable-schema-v2",
    "description": "Core sleep architecture variables",
    "totalRecords": 36
  },
  "records": [
    {
      "variable_id": "SW-SLP-001",
      "name": "Total Sleep Time",
      "abbreviation": "TST",
      "domain": "sleep_architecture",
      "source": "derived",
      "unit": "hours",
      "description": "Total duration of actual sleep during a sleep episode, excluding wake periods",
      "clinical_meaning": "Primary measure of sleep quantity. Chronic short sleep (<6h) associated with all-cause mortality.",
      "healthy_range": { "min": 7, "max": 9, "unit": "hours", "notes": "Adults 18-64" },
      "associated_symptoms": ["daytime_fatigue", "cognitive_fog", "irritability"],
      "associated_diseases": ["hypertension", "type_2_diabetes", "obesity"],
      "related_variables": ["SW-SLP-003", "SW-SLP-004", "SW-SLP-002"],
      "direction_of_effect": "optimal_range",
      "circadian_pattern": true,
      "evidence_strength": "High",
      "evidence_ids": ["C001", "C007", "C012", "C028"]
    }
  ]
}
```

### 4.5 Evidence Statements Schema

```json
{
  "records": [
    {
      "evidence_id": "EVD-001",
      "claim": "Reduced HRV is associated with increased cardiovascular risk",
      "evidence_level": "High",
      "evidence_type": "systematic_review",
      "study_count": 28,
      "summary": "Meta-analysis of 28 studies demonstrates consistent association between low HRV and cardiovascular morbidity",
      "citations": ["C001", "C002", "C003"],
      "applicable_population": "adults_18_plus",
      "contradictory_evidence": [],
      "last_reviewed": "2026-05-15"
    }
  ]
}
```

### 4.6 Knowledge Graph Schema

```json
{
  "records": [
    {
      "edge_id": "KG-001",
      "source_id": "SW-CAF-001",
      "target_id": "SW-SLP-002",
      "relationship": "increases",
      "strength": "High",
      "evidence_ids": ["C015", "C022"],
      "description": "Caffeine consumption within 6 hours of bedtime increases sleep onset latency",
      "effect_size": { "magnitude": "moderate", "unit": "minutes", "range": "+5 to +15" }
    }
  ]
}
```

### 4.7 Knowledge Loading Strategy

```typescript
// src/knowledge/loader.ts
class KnowledgeLoader {
  private cache: Map<string, KnowledgeFile<unknown>> = new Map();
  private loaded = false;

  async loadAll(): Promise<void> {
    if (this.loaded) return;
    // Load all JSON files from src/knowledge/
    const files = await this.discoverFiles();
    for (const file of files) {
      const data = await this.loadFile(file);
      this.cache.set(data.metadata.fileId, data);
    }
    this.loaded = true;
  }

  get<T>(fileId: string): T[] {
    const file = this.cache.get(fileId) as KnowledgeFile<T>;
    return file?.records ?? [];
  }

  query<T>(fileId: string, predicate: (record: T) => boolean): T[] {
    return this.get<T>(fileId).filter(predicate);
  }

  // Hot-reload support for development
  async reload(fileId?: string): Promise<void> {
    if (fileId) {
      this.cache.delete(fileId);
      const file = await this.loadFile(fileId);
      this.cache.set(file.metadata.fileId, file);
    } else {
      this.cache.clear();
      this.loaded = false;
      await this.loadAll();
    }
  }
}
```

### 4.8 Build-Time Validation

Every knowledge file is validated at build time:

```
scripts/validate-knowledge/
├── validate-all.sh
├── schemas/
│   ├── variable-schema.json
│   ├── evidence-schema.json
│   ├── citation-schema.json
│   └── graph-schema.json
└── tests/
    └── knowledge-consistency.test.ts  # Cross-file reference integrity
```

---

## 5. AI ARCHITECTURE

### 5.1 Design Principles

- AI is a **service layer**, never embedded in UI components.
- Models are **interchangeable** — no vendor lock-in.
- Every AI output is **validated** before reaching the user.
- AI is **augmentative**, not autonomous. Final decisions are made by engines.
- All AI interactions are **logged** for audit and improvement.

### 5.2 AI Layer Structure

```
src/ai/
├── index.ts                      # Public API — all AI access goes through here
├── provider.ts                   # Model provider abstraction
├── config.ts                     # AI configuration (model selection, timeouts)
├── types.ts                      # AI-specific types
├── errors.ts                     # AI error classes
│
├── models/                       # Model provider implementations
│   ├── openai.ts
│   ├── anthropic.ts
│   ├── gemini.ts
│   └── local.ts                  # Local/on-device models (Ollama, etc.)
│
├── prompts/                      # Prompt templates
│   ├── templates/
│   │   ├── morning-insight.ts
│   │   ├── recommendation-text.ts
│   │   ├── evidence-explanation.ts
│   │   ├── narrative-generation.ts
│   │   ├── data-interpretation.ts
│   │   └── question-answering.ts
│   └── builder.ts                # Prompt builder (context injection)
│
├── context/                      # Context building
│   ├── builder.ts                # Build context from user data + knowledge
│   ├── compressor.ts             # Compress context to fit token limits
│   └── prioritizer.ts            # Prioritize context by relevance
│
├── safety/                       # Safety and validation
│   ├── hallucination-guard.ts    # Detect factual inconsistencies
│   ├── pii-filter.ts             # Strip PII from prompts and responses
│   ├── output-validator.ts       # Validate response structure
│   ├── citation-validator.ts     # Verify citations are real
│   └── rejection-classifier.ts   # Classify inappropriate queries
│
├── formatting/                   # Output formatting
│   ├── response-parser.ts        # Parse structured responses
│   ├── markdown-renderer.ts      # Convert markdown to component props
│   └── confidence-extractor.ts   # Extract AI confidence from responses
│
├── cache/                        # AI response cache
│   ├── response-cache.ts         # Cache deterministic prompts
│   └── embedding-cache.ts        # Cache embeddings for knowledge retrieval
│
└── middleware/                    # AI middleware pipeline
    ├── logging.ts                # Log all AI interactions
    ├── rate-limiter.ts           # Rate limit by user and tier
    ├── cost-tracker.ts           # Track per-request cost
    └── fallback.ts               # Fallback to simpler model on failure
```

### 5.3 Provider Abstraction

```typescript
// src/ai/provider.ts
interface AIModelProvider {
  name: string;
  capabilities: ModelCapability[];
  complete(request: AIRequest): Promise<AIResponse>;
  stream?(request: AIRequest): AsyncIterable<AIResponse>;
  embed?(text: string): Promise<number[]>;
}

interface AIRequest {
  messages: Message[];
  temperature?: number;
  maxTokens?: number;
  model?: string; // Provider-specific model override
  stream?: boolean;
}

interface AIResponse {
  content: string;
  model: string;
  usage: { promptTokens: number; completionTokens: number; totalTokens: number };
  latency: number;
  finishReason: 'stop' | 'length' | 'content_filter' | 'error';
}
```

### 5.4 Model Selection Strategy

| Use Case | Default Model | Fallback | On-Device Alternative |
|----------|--------------|----------|----------------------|
| Morning insight generation | GPT-4o-mini | Claude Haiku | Local LLM (Ollama) |
| Recommendation personalization | Claude Sonnet | GPT-4o-mini | Rule-based (no AI) |
| Evidence explanation | GPT-4o | Claude Sonnet | Knowledge Engine |
| Narrative generation | Claude Opus | GPT-4o | Template-based |
| Data interpretation (complex) | GPT-4o | Claude Sonnet | Clinical Reasoning Engine |
| Simple text generation | GPT-4o-mini | None | Template-based |

### 5.5 Prompt Template Structure

```typescript
// src/ai/prompts/templates/morning-insight.ts
export const morningInsightTemplate: PromptTemplate = {
  id: 'morning-insight-v2',
  version: '2.1.0',
  model: 'gpt-4o-mini',
  temperature: 0.3, // Low temperature for consistency
  maxTokens: 150,

  build: (context: MorningInsightContext): Message[] => [
    {
      role: 'system',
      content: `You are SleepWise, an evidence-based sleep intelligence platform.
You generate one-sentence morning insights.
Rules:
- One sentence only. Never more.
- Use the user's data, not generalizations.
- Never say "based on your data" — the user knows it's their data.
- Never use the words: dashboard, algorithm, AI, optimize, biohack.
- Never make clinical diagnoses.
- If confidence is low, say "It looks like..." or "It seems..."
- Tone: calm, warm, authoritative. Like a knowledgeable friend.
- Speak in the past tense about last night.
- Connect the metric to how they might feel today.`,
    },
    {
      role: 'user',
      content: `Generate a morning insight for ${context.userName}.

Last night's key metric: ${context.primaryMetric.name} was ${context.primaryMetric.value}${context.primaryMetric.unit}.
${context.primaryMetric.trendDescription}

Their 30-day average: ${context.baseline.average}.
Comparison: ${context.baseline.comparison}.

Evidence level: ${context.evidenceLevel}.
Confidence: ${context.confidence}.`,
    },
  ],

  validate: (response: string): boolean => {
    // Must be exactly one sentence
    // Must include the user's key metric
    // Must not contain banned words
    return validationRules.every(rule => rule(response));
  },
};
```

### 5.6 Hallucination Guard

```typescript
// src/ai/safety/hallucination-guard.ts
class HallucinationGuard {
  async verify(claim: string, context: VerificationContext): Promise<VerificationResult> {
    const checks = await Promise.all([
      this.checkAgainstKnowledge(claim),
      this.checkCitationValidity(claim),
      this.checkNumericalAccuracy(claim, context.metrics),
      this.checkClinicalPlausibility(claim),
    ]);

    const failures = checks.filter(c => !c.passed);

    return {
      verified: failures.length === 0,
      failures,
      confidence: 1 - (failures.length / checks.length),
    };
  }

  private async checkAgainstKnowledge(claim: string): Promise<CheckResult> {
    // Search knowledge base for contradictory evidence
    // If AI claims "X causes Y" but knowledge says "X has no effect on Y", fail
  }
}
```

### 5.7 AI Pipeline

```typescript
// src/ai/index.ts
class AIService {
  async generateMorningInsight(context: MorningInsightContext): Promise<AIGenerationResult> {
    // 1. Build context from user data + knowledge
    const prompt = promptBuilder.build(morningInsightTemplate, context);

    // 2. Check cache for similar prompt
    const cached = await responseCache.get(prompt);
    if (cached) return cached;

    // 3. Filter PII from prompt
    const safePrompt = piiFilter.strip(prompt);

    // 4. Select model based on context
    const provider = modelSelector.select('morning-insight', context);

    // 5. Execute with timeout and retry
    const response = await withRetry(() => provider.complete(safePrompt), {
      maxRetries: 2,
      timeoutMs: 5000,
    });

    // 6. Validate output
    const valid = outputValidator.validate(response.content, 'morning-insight');
    if (!valid) {
      throw new AIValidationError('Output failed validation', response.content);
    }

    // 7. Verify factual consistency
    const verified = await hallucinationGuard.verify(response.content, context);
    if (!verified.verified) {
      // Log and fall back to template-based generation
      return fallbackGenerator.generateMorningInsight(context);
    }

    // 8. Cache response
    await responseCache.set(prompt, result);

    // 9. Log for improvement
    await analytics.track('ai.generation', {
      type: 'morning-insight',
      model: response.model,
      latency: response.latency,
      tokens: response.usage.totalTokens,
      verified: verified.verified,
    });

    return { content: response.content, confidence: verified.confidence, source: 'ai' };
  }
}
```

---

## 6. STATE MANAGEMENT

### 6.1 State Categories

| State Type | Storage | Scope | Persistence | Example |
|-----------|---------|-------|-------------|---------|
| **Server State** | TanStack Query (React Query) | Global | Database | Sleep scores, user profile, assessments |
| **Client State** | Zustand | Global | Memory + partial localStorage | UI preferences, theme, sidebar state |
| **Session State** | Zustand (ephemeral) | Current session | Memory | Assessment progress, onboarding step |
| **Knowledge Cache** | TanStack Query | Global | In-memory (stale-while-revalidate) | Variable definitions, evidence data |
| **User Preferences** | Zustand + localStorage | Global | localStorage + database sync | Notification settings, display preferences |
| **Offline Queue** | Zustand + IndexedDB | Global | IndexedDB | Pending sync operations |
| **Form State** | React Hook Form | Local form | Memory | Assessment answers, settings form |
| **URL State** | Next.js search params | Current page | URL | Assessment type, date filters |

### 6.2 Why Each Belongs Where

**Server State (TanStack Query)**
Sleep scores, user metrics, and assessment results originate from the database. TanStack Query handles caching, background refetching, optimistic updates, and stale-while-revalidate patterns. This avoids duplicating server data in client state.

**Client State (Zustand)**
UI state that doesn't originate from a server — dropdown open/closed, selected tab, animation preferences — belongs in Zustand. It's lightweight, TypeScript-first, and doesn't require providers wrapping the component tree.

**Session State (Zustand ephemeral)**
Assessment progress and onboarding flow state is ephemeral. It resets when the user leaves the flow. Using Zustand without persistence ensures no stale session data leaks across sessions.

**Knowledge Cache (TanStack Query)**
Knowledge base records are read-heavy and change rarely. TanStack Query's stale-while-revalidate strategy loads JSON immediately from cache and refetches in the background. No user ever waits for knowledge to load.

**User Preferences (Zustand + localStorage)**
Theme choice, notification settings, and display preferences need to survive page refreshes but must also sync to the server when authenticated. Zustand persist middleware writes to localStorage immediately; background sync handles server persistence.

**Offline Queue (IndexedDB)**
When the user completes an assessment or logs a check-in while offline, the mutation is queued in IndexedDB with Zustand persist. On reconnection, the queue drains in order.

### 6.3 State Directory Structure

```
src/
├── hooks/
│   ├── queries/                  # TanStack Query hooks
│   │   ├── use-sleep-score.ts
│   │   ├── use-assessment.ts
│   │   ├── use-night-metrics.ts
│   │   ├── use-user-profile.ts
│   │   ├── use-knowledge.ts
│   │   └── use-recommendations.ts
│   └── mutations/
│       ├── use-save-assessment.ts
│       ├── use-save-checkin.ts
│       └── use-update-preferences.ts
│
├── stores/                       # Zustand stores
│   ├── ui-store.ts               # Global UI state
│   ├── session-store.ts          # Session-only state
│   ├── preference-store.ts       # User preferences (persisted)
│   └── offline-store.ts          # Offline queue (persisted in IndexedDB)
│
├── providers/
│   └── query-provider.tsx        # TanStack Query provider (wraps root layout)
```

### 6.4 Store Examples

```typescript
// src/stores/ui-store.ts
interface UIState {
  sidebarOpen: boolean;
  activeTab: TabId;
  reducedMotion: boolean;
  setActiveTab: (tab: TabId) => void;
  setReducedMotion: (prefers: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  sidebarOpen: false,
  activeTab: 'today',
  reducedMotion: false,
  setActiveTab: (tab) => set({ activeTab: tab }),
  setReducedMotion: (prefers) => set({ reducedMotion: prefers }),
}));
```

```typescript
// src/stores/session-store.ts
interface AssessmentSession {
  type: AssessmentType;
  currentQuestion: number;
  answers: Record<string, unknown>;
  startedAt: string;
  setAnswer: (questionId: string, answer: unknown) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  reset: () => void;
}

export const useAssessmentSession = create<AssessmentSession>()((set) => ({
  type: 'isi',
  currentQuestion: 0,
  answers: {},
  startedAt: new Date().toISOString(),
  setAnswer: (questionId, answer) =>
    set((state) => ({ answers: { ...state.answers, [questionId]: answer } })),
  nextQuestion: () => set((state) => ({ currentQuestion: state.currentQuestion + 1 })),
  previousQuestion: () => set((state) => ({ currentQuestion: state.currentQuestion - 1 })),
  reset: () => set({ currentQuestion: 0, answers: {}, startedAt: new Date().toISOString() }),
}));
```

### 6.5 State Flow Diagram

```
User Action
    │
    ▼
React Component
    │
    ├── UI change → Zustand (immediate, no loading)
    │
    └── Data fetch → TanStack Query
         │
         ├── Cache hit → Return cached data (instant)
         │
         └── Cache miss → API Route → Engine → Database
                                    │
                                    └── Knowledge (JSON files)
```

---

## 7. DATA FLOW

### 7.1 Complete Request Lifecycle: Morning Brief

```
1. User opens app (6:30 AM)
       │
2. App loads → TanStack Query fires useSleepScore(userId, date)
       │
3. API Route: /api/sleep/morning-brief?userId=X&date=Y
       │
4. Service Layer: SleepService.getMorningBrief(userId, date)
       │
5. Database Query: Get sleep record for userId + date
       │
6. Engine Pipeline:
       │
   ┌────┴────┐
   │  Rule   │ → Evaluate clinical rules against metrics
   │ Engine  │ → Output: triggeredRules[]
   └────┬────┘
        │
   ┌────┴────┐
   │Clinical │ → Interpret metrics against clinical thresholds
   │Reasoning│ → Output: interpretations[]
   │ Engine  │
   └────┬────┘
        │
   ┌────┴────┐
   │Knowledge│ → Load variable definitions, evidence data
   │ Engine  │ → Output: variableContext, evidenceContext
   └────┬────┘
        │
   ┌────┴────┐
   │Evidence │ → Get evidence strength for each interpretation
   │ Engine  │ → Output: evidenceLevels[]
   └────┬────┘
        │
   ┌────┴────┐
   │Confidence│ → Compute confidence for each output
   │ Engine  │ → Output: confidenceScores
   └────┬────┘
        │
   ┌────┴────┐
   │Recommend│ → Select best recommendation
   │ Engine  │ → Output: primaryRecommendation
   └────┬────┘
        │
   ┌────┴────┐
   │Narrative│ → Generate insight text
   │ Engine  │ → Output: morningInsight (string)
   │  (+ AI) │
   └────┬────┘
        │
7. Response assembled → returned to API Route
       │
8. TanStack Query caches response
       │
9. React component renders:
   ├── Score Hero (from engine data)
   ├── Insight (from Narrative Engine)
   ├── Pillar Row (from engine data)
   └── Recommendation (from Recommendation Engine)
```

### 7.2 Assessment Lifecycle

```
1. User starts assessment (ISI, ESS, etc.)
       │
2. Session State: useAssessmentSession.reset()
       │
3. Question 1 loaded from local assessment JSON
       │
4. User selects answer → sessionStore.setAnswer(qId, value)
       │
5. Transition animation → Question 2
       │
6. Repeat until last question
       │
7. Assessment complete → trigger save:
       │
   ┌────┴────┐
   │Client → │ → Save to IndexedDB (immediate, offline-safe)
   │ Server  │ → TanStack Query mutation to API
   └────┬────┘
        │
8. API Route: POST /api/assessment/complete
       │
9. Service: ScoreAssessmentService.calculate(type, answers)
       │
10. Engine Pipeline:
    ┌────┴────┐
    │  Rule   │ → Check for clinical thresholds
    │ Engine  │ → Detect if score exceeds referral threshold
    └────┬────┘
         │
    ┌────┴────┐
    │  Risk   │ → Evaluate overall risk level
    │ Engine  │ → Output: riskLevel, referralRecommended
    └────┬────┘
         │
    ┌────┴────┐
    │Narrative│ → Generate result text
    │ Engine  │ → Output: assessmentSummary
    └────┬────┘
         │
11. Results returned → stored in database
        │
12. User sees: score, risk level, recommendation, next assessment date
```

### 7.3 Data Flow Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT (Next.js App)                          │
│                                                                   │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌───────────────┐   │
│  │   React   │  │  Zustand  │  │ TanStack │  │   IndexedDB   │   │
│  │Components │◄─┤ Stores   │◄─┤  Query   │◄─┤ (Offline)     │   │
│  └─────┬────┘  └───────────┘  └─────┬────┘  └───────────────┘   │
│        │                            │                            │
└────────┼────────────────────────────┼────────────────────────────┘
         │                            │
         ▼                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                     API LAYER                                     │
│                                                                   │
│  ┌──────────┐  ┌───────────────┐  ┌──────────────────────────┐  │
│  │Next.js   │  │  Route        │  │  Rate Limit / Auth       │  │
│  │App Router│──┤  Handlers     │──┤  Middleware              │  │
│  │/api/*    │  │  (validation) │  │                          │  │
│  └──────────┘  └───────┬───────┘  └──────────────────────────┘  │
│                         │                                        │
└─────────────────────────┼────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SERVICE LAYER                                 │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  SleepService  │  AssessmentService  │  UserService       │   │
│  │  ReportService │  NotificationService│  SyncService       │   │
│  └──────────────────────────────────────────────────────────┘   │
│                          │                                        │
└─────────────────────────┼────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                     ENGINE LAYER                                  │
│                                                                   │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌────┐ │
│  │Rule  │ │Clin. │ │Know. │ │Evi.  │ │Conf. │ │Rec.  │ │Narr│ │
│  │Engine│ │Reason│ │Engine│ │Engine│ │Engine│ │Engine│ │Eng │ │
│  └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬──┘ │
│     │        │        │        │        │        │        │     │
└─────┼────────┼────────┼────────┼────────┼────────┼────────┼─────┘
      │        │        │        │        │        │        │
      └────────┴────────┼────────┴────────┴────────┴────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                     KNOWLEDGE LAYER                               │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Knowledge Loader (JSON files → Cache)                    │   │
│  │  Variables │ Evidence │ Citations │ Recommendations │ Rules│  │
│  └──────────────────────────────────────────────────────────┘   │
│                        │                                        │
└────────────────────────┼────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                     AI LAYER                                      │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │ Prompt       │  │ Model        │  │ Safety / Validation     │ │
│  │ Builder      │──┤ Provider     │──┤ Hallucination Guard     │ │
│  │              │  │ (OpenAI, etc)│  │ PII Filter             │ │
│  └──────────────┘  └──────────────┘  └────────────────────────┘ │
│                        │                                        │
└────────────────────────┼────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                     INFRASTRUCTURE LAYER                          │
│                                                                   │
│  ┌─────────┐  ┌──────────┐  ┌──────────┐  ┌─────────────────┐  │
│  │Supabase │  │  Redis   │  │  S3/     │  │  Background     │  │
│  │(Postgres)│  │ (Cache)  │  │  R2     │  │  Jobs (Queues)  │  │
│  └─────────┘  └──────────┘  └──────────┘  └─────────────────┘  │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 8. TESTING STRATEGY

### 8.1 Test Tiers

```
┌─────────────────────────────────────────────────────────────────┐
│                       TEST PYRAMID                                 │
│                                                                   │
│                     ┌─────────────┐                               │
│                    /  E2E (5%)    \  ─── User flows              │
│                   ├───────────────┤                              │
│                  /  Clinical (5%)  \ ─── Clinical scenarios      │
│                 ├─────────────────┤                              │
│                /  Integration (15%) \ ─── Engine + service combos│
│               ├───────────────────┤                             │
│              /  Component (20%)    \ ─── UI component behavior  │
│             ├─────────────────────┤                            │
│            /  Knowledge (5%)       \ ─── Data consistency      │
│           ├───────────────────────┤                           │
│          /  AI Regression (5%)     \ ─── AI output consistency│
│         ├─────────────────────────┤                          │
│        /   Unit (40%)              \ ─── Pure logic           │
│       ├───────────────────────────┤                         │
│      /   Accessibility (5%)        \ ─── ARIA, contrast, nav │
│     └─────────────────────────────┘                          │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### 8.2 Test Directory Structure

```
tests/
├── unit/                          # Pure logic tests (fast, no mocks)
│   ├── engines/
│   │   ├── rule-engine.test.ts
│   │   ├── confidence-engine.test.ts
│   │   ├── narrative-engine.test.ts
│   │   └── recommendation-engine.test.ts
│   ├── lib/
│   │   ├── format.test.ts
│   │   └── cn.test.ts
│   └── knowledge/
│       └── loader.test.ts
│
├── integration/                   # Service + engine tests (with test DB)
│   ├── sleep-service.test.ts
│   ├── assessment-service.test.ts
│   └── notification-engine.test.ts
│
├── components/                    # UI component tests
│   ├── score-hero.test.tsx
│   ├── evidence-badge.test.tsx
│   ├── question-card.test.tsx
│   ├── hypnogram.test.tsx
│   └── recommendation-card.test.tsx
│
├── accessibility/                 # Accessibility audits
│   ├── landing-page.a11y.test.tsx
│   ├── morning-brief.a11y.test.tsx
│   └── assessment-flow.a11y.test.tsx
│
├── clinical/                      # Clinical scenario tests (critical)
│   ├── isi-scoring.test.ts
│   ├── ess-scoring.test.ts
│   ├── risk-thresholds.test.ts
│   ├── referral-criteria.test.ts
│   └── clinical-knowledge-consistency.test.ts
│
├── ai/                            # AI output regression tests
│   ├── morning-insight-regression.test.ts
│   ├── recommendation-text-regression.test.ts
│   └── hallucination-guard.test.ts
│
├── performance/                   # Performance benchmarks
│   ├── engine-pipeline.bench.ts
│   ├── knowledge-loading.bench.ts
│   └── component-render.bench.ts
│
├── e2e/                           # End-to-end user flows
│   ├── onboarding-flow.spec.ts
│   ├── morning-brief-flow.spec.ts
│   ├── assessment-flow.spec.ts
│   └── subscription-flow.spec.ts
│
└── knowledge/                     # Knowledge data consistency
    ├── variable-integrity.test.ts
    ├── evidence-citation-links.test.ts
    ├── graph-consistency.test.ts
    └── schema-validation.test.ts
```

### 8.3 Test Requirements

| Tier | Tool | Coverage Target | Run Frequency | CI Gate |
|------|------|----------------|---------------|---------|
| Unit | Vitest | 90%+ | Every commit | Yes |
| Integration | Vitest + Test DB | 80%+ | Every commit | Yes |
| Component | Vitest + Testing Library | 85%+ | Every commit | Yes |
| Accessibility | axe-core + Testing Library | 100% of screens | Every commit | Yes |
| Knowledge | Vitest | 100% of records | Every PR | Yes |
| AI Regression | Vitest + stored outputs | 95%+ | Daily | No |
| Clinical | Vitest + clinical cases | 100% of criteria | Every PR | Yes |
| Performance | vitest bench | Regression check | Weekly | No |
| E2E | Playwright | Critical paths | Every PR | Yes |

### 8.4 Clinical Regression Test

```typescript
// tests/clinical/isi-scoring.test.ts
describe('ISI Scoring', () => {
  it('correctly scores 0 (no insomnia)', () => {
    const answers = { q1: 0, q2: 0, q3: 0, q4: 0, q5: 0, q6: 0, q7: 0 };
    const result = scoreISI(answers);
    expect(result.total).toBe(0);
    expect(result.category).toBe('none');
    expect(result.severity).toBe('No clinically significant insomnia');
  });

  it('correctly scores 15 (moderate insomnia)', () => {
    const answers = { q1: 2, q2: 2, q3: 2, q4: 2, q5: 2, q6: 3, q7: 2 };
    const result = scoreISI(answers);
    expect(result.total).toBe(15);
    expect(result.category).toBe('moderate');
    expect(result.referralRecommended).toBe(true);
  });

  it('correctly scores 28 (severe insomnia)', () => {
    const answers = { q1: 4, q2: 4, q3: 4, q4: 4, q5: 4, q6: 4, q7: 4 };
    const result = scoreISI(answers);
    expect(result.total).toBe(28);
    expect(result.category).toBe('severe');
    expect(result.referralRecommended).toBe(true);
  });

  it('triggers risk engine for scores ≥ 15', () => {
    // Integration test: ISI scoring → Risk Engine evaluation
  });
});
```

### 8.5 Knowledge Regression Test

```typescript
// tests/knowledge/variable-integrity.test.ts
describe('Variable Integrity', () => {
  it('every variable has a unique ID', () => {
    const variables = knowledgeLoader.get<Variable>('sw-sleep-variables');
    const ids = variables.map(v => v.variable_id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every evidence ID referenced by variables exists', () => {
    const variables = knowledgeLoader.get<Variable>('sw-sleep-variables');
    const evidenceIds = new Set(knowledgeLoader.get<Evidence>('evidence-statements').map(e => e.evidence_id));
    for (const v of variables) {
      for (const eid of v.evidence_ids) {
        expect(evidenceIds.has(eid)).toBe(true);
      }
    }
  });

  it('every citation ID referenced by evidence exists', () => {
    // Cross-reference check
  });
});
```

---

## 9. SECURITY ARCHITECTURE

### 9.1 Security Principles

- **Least privilege** — Every service, function, and user has the minimum permissions needed.
- **Defense in depth** — Multiple security layers; no single point of failure.
- **Data sovereignty** — User data belongs to the user. Exportable, deletable, never shared without explicit consent.
- **Privacy by design** — PII minimized, anonymized where possible, encrypted everywhere.
- **Audit everything** — Every data access, every engine execution, every AI call is logged.

### 9.2 Authentication & Authorization

```typescript
// Architecture decisions:
// - Passwordless authentication (magic link + social sign-in only)
// - Supabase Auth as the auth provider
// - JWT with custom claims for role-based access
// - Session tokens with 7-day expiry, refresh token rotation

interface AuthConfig {
  provider: 'supabase';
  passwordless: true;
  socialProviders: ['google', 'apple'];
  sessionDuration: '7d';
  refreshTokenRotation: true;
  mfaOptional: true; // For future clinical/enterprise users
}
```

### 9.3 Row Level Security (Supabase/Postgres)

```sql
-- Example: Sleep records are only accessible by the owner
CREATE POLICY user_sleep_records ON sleep_records
  FOR ALL
  USING (auth.uid() = user_id);

-- Example: Assessments visible to user + assigned clinician
CREATE POLICY assessment_access ON assessment_results
  FOR SELECT
  USING (
    auth.uid() = user_id
    OR auth.uid() IN (
      SELECT clinician_id FROM clinician_assignments
      WHERE patient_id = assessment_results.user_id
    )
  );
```

### 9.4 Data Encryption

| Data Type | At Rest | In Transit | Client-Side |
|-----------|---------|------------|-------------|
| User PII (name, email, DOB) | AES-256 | TLS 1.3 | Encrypted in IndexedDB |
| Sleep metrics | AES-256 | TLS 1.3 | Plain (needed for computation) |
| Assessment answers | AES-256 | TLS 1.3 | Encrypted in IndexedDB |
| Health data (HRV, HR, etc.) | AES-256 | TLS 1.3 | Plain (needed for computation) |
| Payment data | Not stored (Apple/Google Pay) | TLS 1.3 | N/A |
| AI prompts/responses | AES-256 | TLS 1.3 | Not stored locally |

### 9.5 Rate Limiting

```
API Route              Rate Limit            Burst    Scope
─────────────────────────────────────────────────────────────
POST /api/auth/*       5 requests / min      10       IP
GET /api/sleep/*       30 requests / min     50       User
POST /api/assessment/* 3 requests / min      5        User
POST /api/ai/*         10 requests / min     15       User
GET /api/knowledge/*   60 requests / min     100      IP
POST /api/sync/*       5 requests / min      10       User
```

### 9.6 Audit Logging

```typescript
interface AuditLog {
  id: string;
  timestamp: string; // ISO 8601
  userId: string;
  actionType: 'data_access' | 'data_modification' | 'engine_execution' | 'ai_interaction' | 'export' | 'admin';
  resource: string; // e.g., 'sleep_record:SW-SLP-001'
  details: Record<string, unknown>; // Non-PII details only
  ipAddress: string; // Hashed
  userAgent: string;
  outcome: 'success' | 'failure';
  failureReason?: string;
}

// Audit logs are append-only, stored in separate table with no UPDATE or DELETE
// Retention: 7 years (HIPAA requirement)
```

### 9.7 PII Handling

```typescript
// src/ai/safety/pii-filter.ts
class PIIFilter {
  private patterns = [
    /\b[A-Z][a-z]+ [A-Z][a-z]+\b/,          // Full names
    /\b[\w.-]+@[\w.-]+\.\w+\b/,              // Emails
    /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/,         // Phone numbers
    /\b\d{3}-\d{2}-\d{4}\b/,                 // SSN
    /\b(?:\d{4}[ -]?){3}\d{4}\b/,            // Credit cards
    /\bM(?:r|s|rs|iss)\.\s[A-Z][a-z]+\b/,   // Titles + names
  ];

  strip(text: string): string {
    let cleaned = text;
    for (const pattern of this.patterns) {
      cleaned = cleaned.replace(pattern, '[REDACTED]');
    }
    return cleaned;
  }

  classify(text: string): PIIClassification {
    const found = this.patterns.filter(p => p.test(text));
    if (found.length > 0) return 'contains_pii';
    return 'clean';
  }
}
```

### 9.8 Prompt Injection Protection

```typescript
// src/ai/safety/rejection-classifier.ts
class RejectionClassifier {
  private injectionPatterns = [
    /ignore (all |your )?(previous |prior )?instructions/i,
    /forget (everything|all|your)/i,
    /you are (not |now )/i,
    /system prompt/i,
    /act as (if |though )?/i,
    /new (instruction|role|persona)/i,
  ];

  async classify(input: string): Promise<ClassificationResult> {
    for (const pattern of this.injectionPatterns) {
      if (pattern.test(input)) {
        return { safe: false, reason: 'prompt_injection_detected', pattern: pattern.source };
      }
    }
    return { safe: true };
  }
}
```

### 9.9 OWASP Considerations

| Category | Implementation |
|----------|---------------|
| SQL Injection | Parameterized queries via Supabase client (never raw SQL) |
| XSS | React's built-in escaping, Content-Security-Policy headers |
| CSRF | SameSite cookies, CSRF tokens for mutations |
| Authentication | Supabase Auth with PKCE flow, passwordless only |
| Authorization | RLS policies, JWT custom claims, role checking |
| Data Validation | Zod schemas on all API routes |
| Rate Limiting | Upstash or in-memory rate limiter |
| Security Headers | Helmet.js or manual headers (CSP, HSTS, X-Frame-Options) |
| Dependency Audit | Weekly `npm audit`, Dependabot alerts, Snyk |
| Secrets Management | Environment variables via Next.js, never in code |

---

## 10. PERFORMANCE ARCHITECTURE

### 10.1 Code Splitting

```typescript
// Dynamic imports for heavy components
const Hypnogram = dynamic(() => import('@/features/sleep-story/components/hypnogram'), {
  loading: () => <HypnogramSkeleton />,
  ssr: false, // Canvas/SVG rendering — no SSR needed
});

const ReportViewer = dynamic(() => import('@/features/reports/components/report-viewer'), {
  loading: () => <ReportSkeleton />,
});
```

### 10.2 Lazy Loading

| Strategy | Where | What |
|----------|-------|------|
| Route-level | `app/` directory | Each route is its own bundle |
| Component-level | Heavy components | Hypnogram, charts, PDF viewer |
| Library-level | Third-party deps | Framer Motion, chart libs, PDF lib |
| Knowledge-level | Knowledge files | Loaded on first engine execution, cached thereafter |

### 10.3 Streaming

```typescript
// src/app/(main)/page.tsx — Morning Brief with streaming
export default async function MorningBriefPage() {
  return (
    <Suspense fallback={<MorningBriefSkeleton />}>
      <MorningBriefStream />
    </Suspense>
  );
}

async function MorningBriefStream() {
  // Stream in parallel:
  const [scoreData, insightData, recData] = await Promise.all([
    sleepService.getScore(userId, today),   // Fast — DB query
    enginePipeline.generateInsight(...),     // Medium — engine pipeline
    enginePipeline.generateRecommendation(...), // Slow — includes AI
  ]);

  return <MorningBriefView score={scoreData} insight={insightData} rec={recData} />;
}
```

### 10.4 Server Components

| Component Type | Strategy | Reason |
|---------------|----------|--------|
| Static content (landing, help) | Server component, static | No dynamic data needed |
| User data (morning brief, score) | Server component, dynamic | Data fetched before render |
| Interactive (assessment, settings) | Client component | Requires state/events |
| Mixed (sleep story with charts) | Server wrapper + client chart | Data on server, interactivity on client |
| Engines | Server-only (never client) | Sensitive logic, performance |

### 10.5 Caching Strategy

```
Layer              Cache              TTL              Invalidation
────────────────────────────────────────────────────────────────────
Database query     TanStack Query     5 min (scores)   On new sleep data
                    (stale-while-      30 min (insights) On AI completion
                     revalidate)        1 hour (trends)  On new night
                    
Knowledge files    In-memory cache    Session           Hot-reload in dev
                    (KnowledgeLoader)                   
                    
AI responses       Deduplication     24 hours          On knowledge update
                    cache (by prompt                     (journal entry)
                     hash)
                     
Static assets      CDN + Next.js     Permanent         Cache-bust on build
                    (public/)          (fingerprinted)   
                    
API responses      Next.js data      Route-specific    Revalidation on
                    cache                                mutation
```

### 10.6 Image Strategy

```typescript
// All images use Next.js Image component
// No large hero images on landing (per brand guidelines)
// Illustrations are inline SVGs (no network requests)
// Icons are inline SVGs or spritemaps

const imageConfig = {
  // No external images in MVP
  // Future: article illustrations from CMS
  remotePatterns: [],
  // No device pixel ratio stretching
  deviceSizes: [640, 768, 1024, 1280],
};
```

### 10.7 Font Strategy

```typescript
// Fonts loaded via next/font/google with display:swap
// No flash of invisible text (FOIT) — only flash of unstyled text (FOUT)
// EB Garamond: serif (editorial, ~250KB)
// Inter: sans-serif (UI, ~300KB)
// Total font budget: < 600KB

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap', // Ensures text is always visible
  preload: true,    // Critical font — preload
});

const ebGaramond = EB_Garamond({
  variable: '--font-eb-garamond',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: true,    // Critical font — preload
});
```

### 10.8 Bundle Optimization

| Technique | Implementation | Expected Savings |
|-----------|---------------|------------------|
| Dynamic imports | Heavy components (hypnogram, charts) | 40-60% initial bundle |
| Tree shaking | Import only used icons, lodash methods | 20-30% |
| Library splitting | Vendor chunk for React + Framer Motion | 10-15% |
| Code removal | No polyfills for modern browsers | 5-10% |
| CSS minification | Tailwind generates only used classes | 90%+ CSS reduction |

### 10.9 Performance Budgets

| Metric | Target | Violation Action |
|--------|--------|-----------------|
| First Contentful Paint (FCP) | < 1.5s | Optimize critical CSS, fonts |
| Largest Contentful Paint (LCP) | < 2.5s | Lazy load below-fold content |
| Time to Interactive (TTI) | < 3.0s | Reduce JS bundle, code-split |
| Total Bundle Size | < 200KB (initial) | Audit imports, dynamic load |
| Lighthouse Performance | > 90 | Block PR if < 85 |
| API Response (p95) | < 500ms | Optimize engine pipeline |
| AI Response (p95) | < 3s | Streaming, fallback to templates |

---

## 11. FUTURE EXPANSION

### 11.1 Expansion Roadmap

```
Phase 1 (MVP)         Phase 2 (Growth)       Phase 3 (Platform)     Phase 4 (Ecosystem)
────────────────────────────────────────────────────────────────────────────────────
Web App               Mobile Apps            API Platform            Developer SDK
Core Engines          Body Impact Engine     Clinic Dashboard        Plugin Marketplace
AI Layer              PDF Engine             Enterprise SSO          White-label Platform
Knowledge Base        Wearable Integrations  Team Management         Data Licensing
Assessment System     Apple Health / GFit    Audit Dashboard         Research Platform
Notification System   Health Connect         Compliance Reporting    Clinical Trials
                                                                     AI Training Platform
```

### 11.2 Wearable Integration Architecture

```typescript
// src/services/wearable/
// Each wearable provider implements the same interface:

interface WearableProvider {
  id: string;
  name: string;
  authType: 'oauth2' | 'api_key';
  scopes: string[];
  connect(userId: string): Promise<AuthResult>;
  disconnect(userId: string): Promise<void>;
  sync(userId: string, since: Date): Promise<SleepData>;
  getRealtime?(userId: string): Observable<RealtimeMetric>;
}

// Supported providers:
// - Oura Ring: Oura API v2
// - Apple Watch: HealthKit (iOS only, on-device)
// - Whoop: Whoop API
// - Fitbit: Google Fit API
// - Garmin: Garmin Health API
// - Manual: User input (no wearable)

// Provider registry:
const providers: Map<string, WearableProvider> = new Map([
  ['oura', new OuraProvider(config.oura)],
  ['apple_health', new AppleHealthProvider()],
  ['whoop', new WhoopProvider(config.whoop)],
  ['google_fit', new GoogleFitProvider(config.googleFit)],
  ['manual', new ManualProvider()],
]);
```

### 11.3 Apple Health / Google Fit / Health Connect

```
┌──────────────┐     ┌──────────────────┐     ┌──────────────┐
│  Wearable    │────▶│  Health Platform  │────▶│  SleepWise   │
│  (Oura, etc) │     │                  │     │  API         │
└──────────────┘     │  Apple Health     │     └──────────────┘
                     │  Google Fit       │
┌──────────────┐     │  Health Connect   │     ┌──────────────┐
│  Phone       │────▶│  (Android)        │────▶│  Sync Engine │
│  Sensors     │     └──────────────────┘     │  (dedup +     │
└──────────────┘                               │   normalize)  │
                                              └──────────────┘
```

### 11.4 Clinic Dashboard Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLINIC DASHBOARD                               │
│   (Separate Next.js app: clinic.sleepwise.com)                    │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Patient List  │  │ Patient View │  │ Clinical Reports     │   │
│  │ (filter,      │──│ (trends,     │──│ (PDF export,         │   │
│  │  search,      │  │  alerts,     │  │  clinical notes,     │   │
│  │  sort)        │  │  history)    │  │  referral tracking)  │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Shared Data Layer                                        │   │
│  │  (Same engines + knowledge as consumer app,               │   │
│  │   running on server, accessed via clinician RLS)          │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 11.5 API Platform

```
api.sleepwise.com/v1/
├── /scores          GET    Daily/weekly/monthly sleep scores
├── /metrics         GET    Raw sleep metrics (TST, HRV, etc.)
├── /assessments     GET    Assessment results (ISI, ESS, etc.)
│                    POST   Submit assessment
├── /insights        GET    Generated insights
├── /recommendations GET    Active recommendations
│                    POST   Acknowledge recommendation
├── /users           GET    User profile (own data only per RLS)
│                    PATCH  Update preferences
├── /export          GET    Export data (JSON, CSV, PDF)
└── /webhooks        POST   Receive real-time updates

Authentication: API keys + JWT (enterprise)
Rate limiting: 1000 req/hour (standard), 10000 req/hour (enterprise)
Documentation: OpenAPI 3.1 + Stoplight
```

### 11.6 SDK Architecture

```
@sleepwise/sdk
├── client.ts              # Main SDK client
├── auth.ts                # Authentication helpers
├── scores.ts              # Score query methods
├── metrics.ts             # Metric query methods
├── assessments.ts         # Assessment methods
├── insights.ts            # Insight retrieval
├── webhooks.ts            # Webhook registration
├── types.ts               # TypeScript types
└── errors.ts              # Error classes

// Usage:
const sw = new SleepWiseSDK({ apiKey: process.env.SLEEPWISE_API_KEY });
const scores = await sw.scores.getDaily({ userId, range: '7d' });
const insight = await sw.insights.getLatest({ userId });
```

### 11.7 Plugin / Marketplace Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     PLUGIN SYSTEM                                 │
│                                                                   │
│  Plugin = Isolated WebAssembly module or Serverless Function      │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Plugin       │  │ Plugin       │  │ Plugin               │   │
│  │ Registry     │──│ Sandbox      │──│ Lifecycle            │   │
│  │ (in trusted   │  │ (deny, Deno  │  │ (install, enable,    │   │
│  │  registry)   │  │  or isolated │  │  disable, uninstall) │   │
│  └──────────────┘  │  container)  │  └──────────────────────┘   │
│                    └──────────────┘                              │
│                                                                   │
│  Plugin capabilities:                                             │
│  - Read specific metrics (user-approved)                         │
│  - Generate custom insights                                      │
│  - Integrate with external services                              │
│  - Add visualizations                                            │
│  - Cannot access other plugins' data                             │
│  - Cannot access PII without explicit consent                    │
└─────────────────────────────────────────────────────────────────┘
```

### 11.8 Corporate Wellness Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CORPORATE WELLNESS                            │
│                                                                   │
│  Employer dashboard: team.sleepwise.com/company                   │
│                                                                   │
│  Features:                                                         │
│  - Anonymized aggregated metrics (no individual data)             │
│  - Population sleep health trends                                 │
│  - Program engagement rates                                       │
│  - ROI reporting (productivity, absenteeism proxies)              │
│  - Challenge/initiative management                                │
│                                                                   │
│  Data boundaries:                                                  │
│  - Employer sees: aggregated trends, engagement stats             │
│  - Employer never sees: individual scores, health data, PII       │
│  - Individual users must opt-in to corporate program              │
│  - Opt-out removes all data from corporate view                   │
│  - No reverse engineering of individual data from aggregates      │
└─────────────────────────────────────────────────────────────────┘
```

---

## 12. REPOSITORY STANDARDS

### 12.1 Directory Naming

| Element | Convention | Example |
|---------|-----------|---------|
| Directories | kebab-case | `sleep-story/`, `knowledge-hub/` |
| Component files | kebab-case | `score-hero.tsx`, `evidence-badge.tsx` |
| Hook files | kebab-case with `use-` prefix | `use-morning-data.ts` |
| Engine files | kebab-case | `rule-engine.ts`, `confidence-engine.ts` |
| Service files | kebab-case | `sleep-service.ts` |
| Type files | kebab-case with `.types` suffix | `assessment.types.ts` |
| JSON knowledge files | kebab-case | `evidence-statements.json` |
| Test files | Same as source + `.test` suffix | `rule-engine.test.ts` |
| E2E test files | kebab-case + `.spec` suffix | `onboarding-flow.spec.ts` |

### 12.2 File Naming Rules

```
React components:           pascal-case.tsx          ScoreHero.tsx
                            But directory is:        score-hero/
                            
Non-component modules:      kebab-case.ts           format.ts, cn.ts
Hooks:                      use-*.ts                use-morning-data.ts
Types:                      *.types.ts              assessment.types.ts
Constants:                  *.constants.ts          api.constants.ts
Config:                     *.config.ts             knowledge.config.ts
Engines:                    *-engine.ts             rule-engine.ts
Services:                   *-service.ts            sleep-service.ts
Providers:                  *-provider.tsx          query-provider.tsx
Stores:                     *-store.ts              ui-store.ts
```

### 12.3 Component Naming

```typescript
// ✅ Good — specific, descriptive
export function ScoreHero() { }
export function EvidenceBadge() { }
export function QuestionCard() { }
export function HypnogramCanvas() { }

// ❌ Bad — generic, ambiguous
export function Card() { }
export function Badge() { }
export function Chart() { }
```

### 12.4 Hook Naming

```typescript
// ✅ Good
export function useMorningData(userId: string, date: string) { }
export function useAssessment(type: AssessmentType) { }
export function useQuestionNavigation(assessmentId: string) { }

// ❌ Bad
export function useData() { }
export function useFetch() { }
```

### 12.5 Engine Naming

```typescript
// ✅ Good — each engine is a class with execute method
export class RuleEngine implements Engine<RuleInput, RuleOutput> { }
export class ConfidenceEngine implements Engine<ConfidenceInput, ConfidenceOutput> { }

// ❌ Bad — inconsistent pattern
export function runRules() { }
```

### 12.6 Commit Conventions

```
Format: type(scope): description

Types:
  feat     New feature
  fix      Bug fix
  engine   Engine change (business logic)
  knowledge Knowledge base update (JSON files)
  ai       AI layer change
  perf     Performance improvement
  a11y     Accessibility improvement
  test     Test addition or fix
  refactor Code refactoring
  docs     Documentation
  chore    Maintenance, dependencies

Examples:
  feat(assessment): add ISI scoring engine
  fix(sleep-story): correct hypnogram time axis alignment
  engine(confidence): adjust threshold for new users
  knowledge(evidence): update HRV evidence level to High
  ai(prompts): improve morning insight specificity
  perf(landing): lazy-load framer-motion
  a11y(assessment): add aria-live region for question change
```

### 12.7 Testing Conventions

```typescript
// Test file location: mirrors source file
// Source: src/engine/rule-engine.ts
// Test:   tests/unit/engine/rule-engine.test.ts

// Test naming: describe('ModuleName'), it('describes expected behavior')
describe('RuleEngine', () => {
  it('returns triggered rules when conditions are met', () => { });
  it('returns empty array when no conditions are met', () => { });
  it('respects rule priority ordering', () => { });
});
```

### 12.8 Documentation Conventions

```typescript
// Every engine, service, and public function has a JSDoc comment:

/**
 * Generates the morning insight narrative for a user.
 *
 * @param context - User metrics, interpretations, and preferences
 * @returns A single-sentence insight string and metadata
 *
 * @throws {ConfidenceTooLowError} If confidence is below 0.5
 *
 * @example
 * const result = await narrativeEngine.generateMorningInsight({
 *   userName: 'Alex',
 *   primaryMetric: { name: 'HRV', value: 38, unit: 'ms' },
 *   baseline: { average: 35, comparison: '+8%' },
 *   evidenceLevel: 'High',
 *   confidence: 0.92,
 * });
 * // => { content: 'Your HRV recovered well last night...', confidence: 0.92 }
 */
```

### 12.9 Code Review Checklist

```
□ TypeScript strict mode passes
□ No `any` types (exceptions approved by lead)
□ No circular dependencies (enforced by barrel-file linter)
□ No direct feature-to-feature imports
□ All engines implement `Engine<TInput, TOutput>` interface
□ All API routes have Zod validation
□ All mutations have optimistic updates (TanStack Query)
□ No PII in logs, analytics, or error messages
□ prefers-reduced-motion respected for animated components
□ WCAG 2.1 AA compliance verified
□ Test added/updated for the change
□ Knowledge changes have journal entry
□ AI prompts have output validation
□ Bundle size impact checked
```

---

## Appendix A: Key Technology Decisions

| Category | Decision | Rationale |
|----------|----------|-----------|
| Framework | Next.js 16 (App Router) | React server components, streaming, optimal DX |
| Language | TypeScript (strict mode) | Type safety across entire stack |
| CSS | Tailwind CSS 4 | Design-token-native, zero-runtime, v4 @theme |
| Animation | Framer Motion | Production motion library, reduced-motion API |
| State (server) | TanStack Query | Caching, background refetch, optimistic updates |
| State (client) | Zustand | Lightweight, TypeScript-first, no boilerplate |
| Database | Supabase (Postgres) | RLS, real-time, managed, open source |
| Auth | Supabase Auth | Passwordless, social, JWT, RLS integration |
| AI | Multi-provider (OpenAI, Anthropic, Gemini) | No vendor lock-in, best model per task |
| Knowledge | JSON files | Version-controlled, journaled, no DB dependency |
| Testing | Vitest + Playwright | Fast, compatible with Vite/Next.js |
| E2E | Playwright | Cross-browser, mobile emulation, reliable |
| Accessibility | axe-core + Testing Library | Automated a11y in CI |
| CI/CD | GitHub Actions | Monorepo-native, matrix testing |
| Package Manager | npm | Standard, lockfile v3 |
| PDF | @react-pdf/renderer | On-device rendering, React components |
| Forms | React Hook Form | Performant, minimal re-renders |
| Validation | Zod | TypeScript-first, schema inference |

---

## Appendix B: Error Handling Strategy

```
Layer           Strategy                          Example
────────────────────────────────────────────────────────────
UI              Error boundary + fallback UI       <ErrorBoundary fallback={<HelpState />}>
Hooks           Error state from TanStack Query    const { error } = useSleepScore(...)
Engines         Custom engine error classes        throw new ConfidenceTooLowError()
Services        Result type (success/failure)      Result<TOutput, ServiceError>
API Routes      Zod validation + error response    return NextResponse.json({ error }, { status })
Database        Supabase error handling            if (error) throw new DatabaseError(error)
AI              Timeout + retry + fallback         await withRetry(() => provider.complete(...))
Knowledge       Load-time validation errors        throw new KnowledgeValidationError()
```

---

*End of SOFTWARE ARCHITECTURE BIBLE — Version 1.0*

*This document is the engineering constitution of SleepWise. Every architectural decision for the next five years must trace back to a principle or structure defined here. Changes require unanimous founding team approval, maximum once per quarter.*
