# SleepWise — Scientific Knowledge Architecture

**Status:** Pre-Build / Knowledge Engineering Phase  
**Document Type:** Internal Knowledge Base — Source for JSON/DB Schema  
**Last Updated:** June 2026  
**Classification:** Confidential — IP Foundation

---

## Table of Contents

1. [Variable Library](#1-variable-library)
2. [Domain Mapping](#2-domain-mapping)
3. [Body Impact Engine](#3-body-impact-engine)
4. [Evidence Engine](#4-evidence-engine)
5. [Recommendation Library](#5-recommendation-library)
6. [Knowledge Graph](#6-knowledge-graph)
7. [Glossary](#7-glossary)
8. [Citation Strategy](#8-citation-strategy)

---

## 1. Variable Library

### Schema Definition

Every variable in the SleepWise system follows this schema:

```json
{
  "variable_id": "SW-XXX-000",
  "name": "Full Variable Name",
  "abbreviation": "ACRONYM",
  "domain": "Domain Name",
  "source": "wearable|subjective|clinical|derived",
  "unit": "unit of measurement",
  "description": "1–2 sentence clinical definition",
  "clinical_meaning": "What this variable indicates physiologically or behaviorally",
  "healthy_range": { "min": null, "max": null, "unit": "same as unit", "notes": "context" },
  "associated_symptoms": ["symptom 1", "symptom 2"],
  "associated_diseases": ["disease 1", "disease 2"],
  "related_variables": ["SW-XXX-001", "SW-XXX-002"],
  "direction_of_effect": "higher_is_better|lower_is_better|optimal_range|contextual",
  "circadian_pattern": true|false,
  "evidence_strength": "High|Moderate|Emerging"
}
```

---

### 1.1 Core Sleep Architecture Variables

---

#### SW-SLP-001 — Total Sleep Time (TST)

| Field | Value |
|-------|-------|
| **Description** | Total duration of actual sleep during a sleep episode, excluding wake periods |
| **Clinical Meaning** | Primary measure of sleep quantity. Chronic short sleep (<6h) associated with all-cause mortality, cardiovascular disease, metabolic dysfunction, and cognitive impairment. |
| **Healthy Range** | 7–9 hours for adults (18–64); 7–8 hours for older adults (65+). Range may vary by individual chronotype and genetic profile. |
| **Unit** | Hours (decimal, e.g. 7.5) |
| **Source** | Derived (from wearable accelerometry + HR/PPG) |
| **Direction** | Optimal range (U-shaped risk curve) |
| **Associated Symptoms** | Daytime fatigue, cognitive fog, irritability, microsleeps, reduced performance |
| **Associated Diseases** | Hypertension (SW-015), Type 2 diabetes, obesity, coronary artery disease, major depressive disorder, Alzheimer's disease (long-term), all-cause mortality |
| **Related Variables** | WASO (SW-SLP-003), Sleep Efficiency (SW-SLP-004), Sleep Onset Latency (SW-SLP-002), Bedtime (SW-CIR-001), Waketime (SW-CIR-002) |
| **Circadian Pattern** | True |
| **Evidence** | [C001], [C007], [C012], [C028] |

---

#### SW-SLP-002 — Sleep Onset Latency (SOL)

| Field | Value |
|-------|-------|
| **Description** | Time from intending to fall asleep to the onset of sleep |
| **Clinical Meaning** | Indicator of sleep pressure, circadian timing, and hyperarousal. Prolonged SOL (>30 min) is a diagnostic criterion for insomnia disorder. Abnormally short SOL (<5 min) may indicate severe sleep deprivation or hypersomnia. |
| **Healthy Range** | 10–20 minutes |
| **Unit** | Minutes |
| **Source** | Derived (actigraphy + HR/PPG; best measured by self-report) |
| **Direction** | Optimal range (too short and too long both pathological) |
| **Associated Symptoms** | Difficulty falling asleep, racing thoughts at bedtime, bedtime anxiety, clock-watching |
| **Associated Diseases** | Insomnia disorder (SW-022), delayed sleep-wake phase disorder, generalized anxiety disorder, restless legs syndrome |
| **Related Variables** | Bedtime (SW-CIR-001), Pre-bed Stress (SW-PSY-002), Room Temperature (SW-LIF-010), Light Exposure Before Bed (SW-LIF-003), Caffeine Timing (SW-LIF-006) |
| **Circadian Pattern** | True |
| **Evidence** | [C002], [C018], [C034] |

---

#### SW-SLP-003 — Wake After Sleep Onset (WASO)

| Field | Value |
|-------|-------|
| **Description** | Total time spent awake after initially falling asleep and before the final awakening |
| **Clinical Meaning** | Key measure of sleep maintenance. Fragmented sleep impairs sleep quality independent of total duration. Elevated WASO (>30 min in young adults, >60 min in older adults) indicates sleep maintenance insomnia. |
| **Healthy Range** | <20 minutes (optimal); 20–30 min (acceptable); >30 min (elevated) |
| **Unit** | Minutes |
| **Source** | Derived (actigraphy + HR/PPG) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Feeling unrested despite adequate TST, nighttime awakenings, difficulty returning to sleep, frequent bathroom trips, fragmented dreaming |
| **Associated Diseases** | Sleep maintenance insomnia, nocturia, sleep apnea (SW-020), periodic limb movement disorder (SW-023), chronic pain conditions, depression, perimenopause/menopause |
| **Related Variables** | TST (SW-SLP-001), Sleep Efficiency (SW-SLP-004), Arousal Index (SW-SLP-013), Apnea-Hypopnea Index (SW-RES-001), PLMI (SW-MOV-003), Room Temperature (SW-LIF-010), Alcohol Intake (SW-LIF-007) |
| **Circadian Pattern** | True (more awakenings in late sleep) |
| **Evidence** | [C003], [C014], [C022] |

---

#### SW-SLP-004 — Sleep Efficiency (SE)

| Field | Value |
|-------|-------|
| **Description** | Percentage of time in bed spent actually asleep. Calculated as (TST / Time in Bed) × 100 |
| **Clinical Meaning** | Global measure of sleep quality. Low SE (<85%) suggests poor sleep consolidation. SE is the single most reliable actigraphy-derived metric for distinguishing clinical insomnia from healthy sleep. |
| **Healthy Range** | ≥85% (optimal: ≥90%) |
| **Unit** | Percentage (%) |
| **Source** | Derived (calculated from TST and time in bed) |
| **Direction** | Higher is better |
| **Associated Symptoms** | Feeling like you spent the whole night in bed without rest, excessive time spent trying to sleep, daytime fatigue |
| **Associated Diseases** | Insomnia disorder (primary diagnostic marker), depression, chronic pain |
| **Related Variables** | TST (SW-SLP-001), SOL (SW-SLP-002), WASO (SW-SLP-003), Time in Bed (SW-LIF-012) |
| **Circadian Pattern** | False |
| **Evidence** | [C004], [C018] |

---

#### SW-SLP-005 — N3 Sleep (Deep Sleep / Slow Wave Sleep)

| Field | Value |
|-------|-------|
| **Description** | Stage N3 of NREM sleep, characterized by high-amplitude, low-frequency delta waves (0.5–4 Hz). The deepest, most restorative sleep stage. |
| **Clinical Meaning** | N3 is the primary stage for glymphatic clearance (brain waste removal), growth hormone secretion, immune function (cytokine regulation), and synaptic homeostasis. Reduced N3 is linked to aging, cognitive decline, and metabolic syndrome. |
| **Healthy Range** | 15–25% of total sleep time (decreases with age; ~20% in young adults, ~10–15% in older adults) |
| **Unit** | Percentage of TST (%), and absolute minutes |
| **Source** | Derived (wearable HR/PPG + accelerometry + proprietary algorithm) |
| **Direction** | Higher is better (within normal limits) |
| **Associated Symptoms** | Unrefreshing sleep, memory difficulties, brain fog, reduced physical recovery |
| **Associated Diseases** | Alzheimer's disease (glymphatic dysfunction), growth hormone deficiency, glucose intolerance, hypertension, depression, chronic pain, fibromyalgia |
| **Related Variables** | REM Sleep (SW-SLP-006), N2 Sleep (SW-SLP-012), N1 Sleep (SW-SLP-011), HRV (SW-PHY-001), Nocturnal Heart Rate (SW-PHY-002), Growth Hormone (SW-HOR-001) |
| **Circadian Pattern** | True (N3 predominates in first half of sleep) |
| **Evidence** | [C005], [C009], [C016], [C025] |

---

#### SW-SLP-006 — REM Sleep (Rapid Eye Movement Sleep)

| Field | Value |
|-------|-------|
| **Description** | Sleep stage characterized by rapid eye movements, mixed-frequency EEG with low amplitude, and skeletal muscle atonia. The primary stage for dreaming. |
| **Clinical Meaning** | REM is critical for emotional regulation (fear memory extinction), synaptic pruning, creative problem-solving, and procedural memory consolidation. REM suppression (e.g., by alcohol or antidepressants) impairs emotional resilience. REM sleep increases across the night. |
| **Healthy Range** | 20–25% of TST (absolute: ~90–120 min/night in adults). Below 20% warrants investigation. Above 30% may indicate REM rebound (e.g., after sleep deprivation or SSRI withdrawal). |
| **Unit** | Percentage of TST (%), and absolute minutes |
| **Source** | Derived (wearable HR/PPG + accelerometry + proprietary algorithm) |
| **Direction** | Optimal range (too little and potentially too much both concerning) |
| **Associated Symptoms** | Emotional volatility, reduced creativity, poor memory consolidation, increased anxiety, nightmares (if REM is disrupted rather than reduced) |
| **Associated Diseases** | Major depressive disorder (REM density increase, shortened REM latency), PTSD (REM fragmentation, nightmare disorder), narcolepsy (SOREM — sleep onset REM periods), REM sleep behavior disorder (neurodegenerative prodrome), Alzheimer's disease |
| **Related Variables** | N3 Sleep (SW-SLP-005), REM Latency (SW-SLP-007), REM Fragmentation (SW-SLP-014), Alcohol Intake (SW-LIF-007), Antidepressant Use (SW-PSY-005), Emotional State (SW-PSY-001) |
| **Circadian Pattern** | True (REM predominates in second half of sleep; longest REM periods in final 2–3 hours) |
| **Evidence** | [C006], [C008], [C017], [C029] |

---

#### SW-SLP-007 — REM Latency

| Field | Value |
|-------|-------|
| **Description** | Time from sleep onset to the first REM period |
| **Clinical Meaning** | A key marker in mood disorders. Shortened REM latency (<60 min) is one of the most replicated biological markers of major depressive disorder. Prolonged REM latency (>120 min) may occur with high sleep pressure or certain medications. Normal: 70–110 min. |
| **Healthy Range** | 70–110 minutes |
| **Unit** | Minutes |
| **Source** | Derived |
| **Direction** | Optimal range (shortened and prolonged both clinically significant) |
| **Associated Symptoms** | Depressed mood, anhedonia, early morning awakening |
| **Associated Diseases** | Major depressive disorder (shortened), narcolepsy (very short, often <15 min), REM sleep behavior disorder, alcohol dependency |
| **Related Variables** | REM Sleep (SW-SLP-006), SOL (SW-SLP-002), Sleep Pressure (derived), Depression Risk (SW-PSY-004), Alcohol Intake (SW-LIF-007), SSRI Use (SW-PSY-005) |
| **Circadian Pattern** | False |
| **Evidence** | [C008], [C017], [C029] |

---

#### SW-SLP-008 — Sleep Regularity Index (SRI)

| Field | Value |
|-------|-------|
| **Description** | A measure of day-to-day consistency in bedtime and waketime. Calculated as the probability of being in the same state (asleep vs. awake) at any given time across consecutive days. |
| **Clinical Meaning** | Irregular sleep schedules cause circadian disruption independent of average sleep duration. High SRI variability is associated with worse metabolic health, higher inflammation, and impaired cognitive performance. Regularity may be as important as duration. |
| **Healthy Range** | >87 (scale of 0–100; higher = more regular). Above 87 indicates highly regular sleep. |
| **Unit** | Index score (0–100) |
| **Source** | Derived (from bedtime + waketime data) |
| **Direction** | Higher is better |
| **Associated Symptoms** | Social jetlag, difficulty waking up, grogginess on non-work days, feeling "off" after weekends |
| **Associated Diseases** | Circadian rhythm disorders, metabolic syndrome, obesity, depression, cardiovascular disease (long-term) |
| **Related Variables** | Bedtime (SW-CIR-001), Waketime (SW-CIR-002), Social Jetlag (SW-CIR-003), Chronotype (SW-CIR-004), TST (SW-SLP-001) |
| **Circadian Pattern** | True |
| **Evidence** | [C010], [C024], [C030] |

---

#### SW-SLP-009 — Subjective Sleep Quality (Global)

| Field | Value |
|-------|-------|
| **Description** | Self-reported overall sleep quality, typically rated on a Likert scale (1–5 or 1–10). Distinct from objective metrics — captures the user's lived experience of sleep. |
| **Clinical Meaning** | Subjective quality often dissociates from objective metrics in clinical populations. Insomnia patients may underestimate TST (sleep state misperception). Subjective quality is a stronger predictor of quality of life than objective TST. |
| **Healthy Range** | ≥4/5 or ≥7/10 on standardized scales |
| **Unit** | Ordinal (1–5 or 1–10 scale) |
| **Source** | Subjective (user input) |
| **Direction** | Higher is better |
| **Associated Symptoms** | All sleep complaints, fatigue, mood disturbance, reduced life satisfaction |
| **Associated Diseases** | Insomnia disorder, depression, anxiety disorders, fibromyalgia, chronic fatigue syndrome |
| **Related Variables** | All sleep variables, Pre-bed Stress (SW-PSY-002), Morning Mood (SW-PSY-001), Sleep Efficiency (SW-SLP-004), TST (SW-SLP-001) |
| **Circadian Pattern** | False |
| **Evidence** | [C011], [C018] |

---

#### SW-SLP-010 — Morning Refreshment (Upon Waking)

| Field | Value |
|-------|-------|
| **Description** | Self-reported feeling of restfulness upon waking. A core component of "sleep quality" per the NIH and PSQI. |
| **Clinical Meaning** | Morning refreshment is the user-facing outcome of all sleep processes. It integrates sleep quantity, continuity, architecture, and psychological factors. Sustained lack of refreshment is a diagnostic criterion for insomnia and sleep apnea. |
| **Healthy Range** | ≥3/5 on consensus scale |
| **Unit** | Ordinal (1–5) |
| **Source** | Subjective (user input — morning check-in) |
| **Direction** | Higher is better |
| **Associated Symptoms** | Sleep inertia, difficulty getting out of bed, morning grogginess, needing caffeine to "wake up" |
| **Associated Diseases** | Sleep apnea (SW-020), insomnia (SW-022), depression, chronic fatigue, hypothyroidism |
| **Related Variables** | Subjective Sleep Quality (SW-SLP-009), WASO (SW-SLP-003), N3% (SW-SLP-005), AHI (SW-RES-001), HRV (SW-PHY-001) |
| **Circadian Pattern** | False |
| **Evidence** | [C011], [C014] |

---

#### SW-SLP-011 — N1 Sleep (Light Sleep — Transition)

| Field | Value |
|-------|-------|
| **Description** | Stage N1 of NREM sleep — the lightest sleep stage, serving as the transition from wakefulness to sleep. Characterized by theta waves (4–7 Hz). |
| **Clinical Meaning** | Normally constitutes 2–5% of TST. Elevated N1% (>10%) indicates fragmented, poor-quality sleep — the brain cannot progress to deeper stages. A marker of sleep instability. |
| **Healthy Range** | 2–5% of TST |
| **Unit** | Percentage of TST (%) |
| **Source** | Derived |
| **Direction** | Lower is better (excessive N1 is pathological) |
| **Associated Symptoms** | Feeling like you "never really fell asleep," light sleeping, waking at the slightest noise |
| **Associated Diseases** | Obstructive sleep apnea (arousal-driven N1 fragmentation), insomnia, periodic limb movement disorder |
| **Related Variables** | N2 Sleep (SW-SLP-012), N3 Sleep (SW-SLP-005), WASO (SW-SLP-003), Arousal Index (SW-SLP-013), AHI (SW-RES-001) |
| **Circadian Pattern** | True (more N1 in late sleep) |
| **Evidence** | [C003], [C022] |

---

#### SW-SLP-012 — N2 Sleep (Light Sleep — Core)

| Field | Value |
|-------|-------|
| **Description** | Stage N2 of NREM sleep, characterized by sleep spindles and K-complexes on EEG. Constitutes the largest portion of human sleep. |
| **Clinical Meaning** | N2 is not "light sleep" in the negligible sense — sleep spindles are critical for memory consolidation (thalamocortical processing) and synaptic plasticity. Reduced spindle density is linked to cognitive impairment and schizophrenia. |
| **Healthy Range** | 45–55% of TST |
| **Unit** | Percentage of TST (%) |
| **Source** | Derived |
| **Direction** | Optimal range (within normal limits) |
| **Associated Symptoms** | Learning difficulties, poor memory consolidation |
| **Associated Diseases** | Schizophrenia (reduced spindle density), Alzheimer's disease (spindle loss), aging-related cognitive decline |
| **Related Variables** | N1 Sleep (SW-SLP-011), N3 Sleep (SW-SLP-005), REM Sleep (SW-SLP-006), Memory Performance (derived) |
| **Circadian Pattern** | True |
| **Evidence** | [C025] |

---

#### SW-SLP-013 — Arousal Index (AI)

| Field | Value |
|-------|-------|
| **Description** | Number of arousals (abrupt shifts to lighter sleep or wake) per hour of sleep |
| **Clinical Meaning** | An elevated arousal index (>15/h) indicates fragmented sleep architecture. Arousals may be respiratory (apnea/hypopnea), limb-movement related, or spontaneous. Key diagnostic indicator for sleep-disordered breathing. |
| **Healthy Range** | <10 arousals/hour (optimal: <5/h) |
| **Unit** | Events per hour |
| **Source** | Derived (may require clinical PSG for definitive measurement; wearables estimate via HR + movement) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Unrefreshing sleep, daytime sleepiness, witnessed gasping/choking |
| **Associated Diseases** | Obstructive sleep apnea (SW-020), PLMD (SW-023), upper airway resistance syndrome, GERD |
| **Related Variables** | AHI (SW-RES-001), PLMI (SW-MOV-003), WASO (SW-SLP-003), N1% (SW-SLP-011), Snoring (SW-LIF-013) |
| **Circadian Pattern** | True (more arousals in REM) |
| **Evidence** | [C013], [C022] |

---

#### SW-SLP-014 — REM Fragmentation

| Field | Value |
|-------|-------|
| **Description** | Frequency of disruptions or arousals during REM sleep specifically |
| **Clinical Meaning** | REM-specific disruption impairs emotional processing. Associated with PTSD, nightmare disorder, and REM sleep behavior disorder. In REM, skeletal muscles are normally paralyzed — any movement during REM is abnormal. |
| **Healthy Range** | <2 REM-specific arousals per hour |
| **Unit** | Events per hour of REM sleep |
| **Source** | Derived |
| **Direction** | Lower is better |
| **Associated Symptoms** | Vivid/nightmarish dreams, acting out dreams, shouting during sleep, emotional volatility |
| **Associated Diseases** | PTSD (SW-PSY-003), REM sleep behavior disorder (prodromal synucleinopathy — Parkinson's, dementia with Lewy bodies), nightmare disorder |
| **Related Variables** | REM% (SW-SLP-006), REM Latency (SW-SLP-007), Alcohol (SW-LIF-007), PTSD diagnosis (SW-PSY-003), SSRI use (SW-PSY-005) |
| **Circadian Pattern** | True |
| **Evidence** | [C006], [C008] |

---

### 1.2 Physiological Variables

---

#### SW-PHY-001 — Heart Rate Variability (HRV) — Nocturnal RMSSD

| Field | Value |
|-------|-------|
| **Description** | Root mean square of successive differences between normal heartbeats during sleep. Measures parasympathetic (vagal) activity. The most clinically validated HRV metric. |
| **Clinical Meaning** | Nocturnal HRV reflects the capacity of the autonomic nervous system to shift into parasympathetic dominance during sleep. Higher HRV = better recovery, cardiovascular fitness, and emotional resilience. Low or declining HRV signals accumulated stress, overtraining, insufficient recovery, or autonomic dysfunction. |
| **Healthy Range** | 20–80 ms (highly individual; trend is more important than absolute value). Age-dependent: younger adults generally 40–80 ms; older adults 20–50 ms. |
| **Unit** | Milliseconds (ms) |
| **Source** | Derived (wearable PPG or ECG) |
| **Direction** | Higher is better (within individual baseline) |
| **Associated Symptoms** | Feeling under-recovered, elevated resting heart rate, anxiety, poor stress tolerance, reduced exercise performance |
| **Associated Diseases** | Cardiovascular disease (reduced HRV is a predictor of post-MI mortality), heart failure, diabetic neuropathy, depression, PTSD, chronic stress, overtraining syndrome, fibromyalgia |
| **Related Variables** | Nocturnal HR (SW-PHY-002), Stress Score (SW-PSY-002), N3% (SW-SLP-005), Exercise Load (SW-LIF-008), Alcohol (SW-LIF-007), Caffeine (SW-LIF-006), Sleep Regularity (SW-SLP-008), Body Temperature (SW-PHY-004) |
| **Circadian Pattern** | True (HRV naturally rises during sleep, peaks around 3–5 AM) |
| **Evidence** | [C001], [C015], [C019], [C026] |

---

#### SW-PHY-002 — Nocturnal Heart Rate (HR)

| Field | Value |
|-------|-------|
| **Description** | Average heart rate during the sleep period. Reflects the metabolic and autonomic demands on the cardiovascular system during rest. |
| **Clinical Meaning** | Nocturnal HR is a measure of recovery. A lower nocturnal HR indicates efficient cardiac function and parasympathetic activation. Elevated nocturnal HR (>65 bpm in adults) is a predictor of cardiovascular mortality independent of daytime HR. Night-to-night increases may signal illness, inflammation, alcohol use, or insufficient recovery. |
| **Healthy Range** | 40–60 bpm in well-conditioned individuals; 50–65 bpm general adult population (highly individual; trends matter more) |
| **Unit** | Beats per minute (bpm) |
| **Source** | Derived (wearable PPG) |
| **Direction** | Lower is better (within normal physiologic range; bradycardia <40 bpm may be abnormal) |
| **Associated Symptoms** | Palpitations, feeling that heart is racing at night, poor recovery, morning fatigue |
| **Associated Diseases** | Cardiovascular disease (elevated nocturnal HR = increased risk), atrial fibrillation, heart failure, hyperthyroidism, anemia, sleep apnea (cyclic HR fluctuation), overtraining, infection (elevated HR as early sign) |
| **Related Variables** | HRV (SW-PHY-001), AHI (SW-RES-001), Body Temperature (SW-PHY-004), Alcohol (SW-LIF-007), Exercise Timing (SW-LIF-008), Caffeine Timing (SW-LIF-006) |
| **Circadian Pattern** | True (HR drops during N3, rises during REM) |
| **Evidence** | [C015], [C019], [C026], [C031] |

---

#### SW-PHY-003 — Respiratory Rate (RR)

| Field | Value |
|-------|-------|
| **Description** | Number of breaths per minute during sleep |
| **Clinical Meaning** | Normal respiratory rate during sleep is lower than waking. Elevated RR (>20 breaths/min during sleep) or unstable breathing patterns may indicate respiratory dysfunction, sleep-disordered breathing, or metabolic compensation. |
| **Healthy Range** | 12–18 breaths/min during sleep (typically 14–16 in healthy adults) |
| **Unit** | Breaths per minute |
| **Source** | Derived (wearable — thoracic impedance or PPG-derived) |
| **Direction** | Optimal range (tachypnea >20 and bradypnea <10 both abnormal) |
| **Associated Symptoms** | Shortness of breath, witnessed apneas, gasping, restless sleep |
| **Associated Diseases** | Obstructive sleep apnea (SW-020), central sleep apnea, Cheyne-Stokes respiration (heart failure), COPD, asthma, anxiety/panic disorder, pneumonia (acute elevation) |
| **Related Variables** | AHI (SW-RES-001), SpO2 (SW-RES-002), HRV (SW-PHY-001), Body Temperature (SW-PHY-004), Room Temperature (SW-LIF-010) |
| **Circadian Pattern** | True (RR slightly higher in REM) |
| **Evidence** | [C013], [C022] |

---

#### SW-PHY-004 — Body Temperature (Nocturnal)

| Field | Value |
|-------|-------|
| **Description** | Core or peripheral body temperature during sleep, typically measured via skin temperature sensors on wearables |
| **Clinical Meaning** | Circadian temperature rhythm is tightly coupled to sleep-wake regulation. Core temperature drops ~0.5–1°C before and during sleep onset, reaching a nadir ~2–3 hours before habitual waketime. Peripheral (distal) skin temperature rises before sleep onset — a key signal for thermoregulatory sleep initiation. Sustained elevated nocturnal temperature may indicate illness, inflammation, or circadian disruption. |
| **Healthy Range** | Skin: 34–36°C (varies by site). Distal-proximal gradient: positive gradient (distal warmer) before sleep onset |
| **Unit** | Degrees Celsius (°C) |
| **Source** | Derived (wearable skin temperature sensor) |
| **Direction** | Optimal range (physiologic pattern matters more than absolute value) |
| **Associated Symptoms** | Night sweats, feeling hot during sleep, difficulty cooling down at bedtime, cold extremities |
| **Associated Diseases** | Circadian rhythm disorders, menopause (hot flashes), hyperthyroidism, infection/fever, chronic fatigue syndrome, fibromyalgia |
| **Related Variables** | Room Temperature (SW-LIF-010), Bedtime (SW-CIR-001), Melatonin (SW-HOR-002), Bedding Thermal Properties (SW-LIF-011), N3% (SW-SLP-005) |
| **Circadian Pattern** | True (core temperature nadir ~2–3 hours before waketime) |
| **Evidence** | [C020], [C027] |

---

#### SW-PHY-005 — Movement / Actigraphy (During Sleep)

| Field | Value |
|-------|-------|
| **Description** | Frequency and amplitude of body movements during sleep, measured by accelerometry |
| **Clinical Meaning** | Occasional position shifts are normal and necessary for pressure relief. Excessive movement (>3 major movements/hour or continuous thrashing) indicates restless sleep, often due to environmental factors, pain, or sleep-disordered breathing. Absence of movement with irregular breathing suggests apnea. |
| **Healthy Range** | 1–3 major position changes per hour; minimal fine-motor movement |
| **Unit** | Events per hour (or arbitrary actigraphy units) |
| **Source** | Derived (wearable accelerometer) |
| **Direction** | Lower amounts of movement are better (except periodic limb movements — see PLMI) |
| **Associated Symptoms** | Tangled sheets, waking in a different position, partner reporting thrashing |
| **Associated Diseases** | PLMD (SW-023), RLS (SW-024), sleep apnea, REM sleep behavior disorder, chronic pain, fibromyalgia, Parkinson's disease |
| **Related Variables** | PLMI (SW-MOV-003), WASO (SW-SLP-003), Sleep Efficiency (SW-SLP-004), Arousal Index (SW-SLP-013) |
| **Circadian Pattern** | True (fewer movements in N3, more in REM and light sleep) |
| **Evidence** | [C022] |

---

### 1.3 Circadian Rhythm Variables

---

#### SW-CIR-001 — Bedtime (Phase Marker)

| Field | Value |
|-------|-------|
| **Description** | The time at which the user intends to and initiates sleep |
| **Clinical Meaning** | Bedtime is a behavioral marker of circadian phase and sleep opportunity timing. Consistent bedtime (±30 min) is a cornerstone of circadian health. Bedtime after midnight is associated with increased cardiovascular risk independent of sleep duration. |
| **Healthy Range** | 9:00 PM – 11:30 PM (population-dependent; chronotype-adjusted: within 1–2 hours of dim-light melatonin onset) |
| **Unit** | Clock time (24h: HH:MM) |
| **Source** | Derived (actigraphy + user confirmation) |
| **Direction** | Consistency is more important than absolute timing |
| **Associated Symptoms** | Difficulty falling asleep, late-night eating, evening fatigue, needing alarm to wake |
| **Associated Diseases** | Circadian rhythm disorders, depression (phase advance or delay), metabolic syndrome (late bedtime), cardiovascular disease |
| **Related Variables** | Waketime (SW-CIR-002), Chronotype (SW-CIR-004), Social Jetlag (SW-CIR-003), Sleep Regularity (SW-SLP-008), Light Exposure (SW-LIF-003), Evening Screen Time (SW-LIF-004) |
| **Circadian Pattern** | True |
| **Evidence** | [C024], [C030] |

---

#### SW-CIR-002 — Waketime (Phase Marker)

| Field | Value |
|-------|-------|
| **Description** | The time of final awakening and sleep termination |
| **Clinical Meaning** | Consistent waketime is the most powerful behavioral zeitgeber for the circadian system. Morning light exposure at waketime sets the circadian clock for the entire day. Variable waketimes (especially weekend oversleep) drive social jetlag. |
| **Healthy Range** | Within 1 hour of habitual waketime. Weekend waketime should be within 1 hour of weekday waketime. |
| **Unit** | Clock time (24h: HH:MM) |
| **Source** | Derived (actigraphy + user confirmation) |
| **Direction** | Consistency is key; should align with chronotype |
| **Associated Symptoms** | Difficulty waking, sleep inertia, needing multiple alarms, morning grogginess |
| **Associated Diseases** | Circadian rhythm disorders, delayed sleep phase (extreme late waketime), advanced sleep phase (extreme early waketime), depression (early morning awakening), SAD |
| **Related Variables** | Bedtime (SW-CIR-001), Chronotype (SW-CIR-004), Social Jetlag (SW-CIR-003), Morning Light Exposure (SW-LIF-003), Morning Sleep Inertia (SW-PSY-006) |
| **Circadian Pattern** | True |
| **Evidence** | [C010], [C024] |

---

#### SW-CIR-003 — Social Jetlag (SJL)

| Field | Value |
|-------|-------|
| **Description** | The misalignment between biological (circadian) time and social time. Quantified as the absolute difference between mid-sleep on free days vs. work days, corrected for sleep debt. |
| **Clinical Meaning** | SJL is a measure of circadian disruption caused by social schedules. >1 hour SJL is clinically significant. Chronic SJL is associated with metabolic syndrome, obesity, depression, and academic/occupational underperformance. SJL is particularly severe in evening chronotypes forced into early schedules. |
| **Healthy Range** | <60 minutes (optimal); 60–120 min (moderate); >120 min (severe) |
| **Unit** | Minutes |
| **Source** | Derived (from bedtime/waketime weekday vs. weekend) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Monday morning blues, needing to sleep in on weekends, weekend headaches, chronic fatigue |
| **Associated Diseases** | Metabolic syndrome, obesity, type 2 diabetes, depression, cardiovascular disease, academic underperformance |
| **Related Variables** | Chronotype (SW-CIR-004), Bedtime (SW-CIR-001), Waketime (SW-CIR-002), Sleep Regularity (SW-SLP-008), TST (SW-SLP-001) |
| **Circadian Pattern** | True |
| **Evidence** | [C024], [C030] |

---

#### SW-CIR-004 — Chronotype

| Field | Value |
|-------|-------|
| **Description** | An individual's natural preference for timing of sleep and activity. Ranges on a continuum from extreme morning type ("lark") to extreme evening type ("owl"). Partially genetically determined (CLOCK, PER3 genes). |
| **Clinical Meaning** | Chronotype is not a disorder but a biological trait. The key clinical issue arises from **chronotype mismatch** — when social/occupational schedules require an evening type to wake early or a morning type to stay awake late. This mismatch drives social jetlag and chronic sleep deprivation. |
| **Healthy Range** | N/A (trait, not a range). Mid-sleep on free days (MSF) corrected for sleep debt is used for classification. |
| **Type** | Categorical / Continuous |
| **Source** | Derived (from sleep data + validated questionnaire — MEQ-SA or Munich ChronoType) |
| **Direction** | N/A (no inherently better chronotype; alignment with schedule is what matters) |
| **Categories** | Definite Evening (MSFsc > 5:30), Moderate Evening (4:30–5:30), Intermediate (3:30–4:30), Moderate Morning (2:30–3:30), Definite Morning (<2:30) |
| **Associated Symptoms** | Only when misaligned: chronic fatigue, social jetlag, difficulty waking/falling asleep at socially required times |
| **Associated Diseases** | Evening chronotype is associated with higher risk of depression, metabolic syndrome, SAD, substance use, and ADHD. Morning chronotype associated with lower cardiovascular risk. |
| **Related Variables** | Social Jetlag (SW-CIR-003), Bedtime (SW-CIR-001), Waketime (SW-CIR-002), Melatonin Timing (SW-HOR-002), Core Body Temperature Rhythm (SW-PHY-004) |
| **Circadian Pattern** | True (this is the trait that defines circadian patterning) |
| **Evidence** | [C010], [C024], [C030] |

---

#### SW-CIR-005 — Circadian Phase Angle

| Field | Value |
|-------|-------|
| **Description** | The timing relationship between behavioral rhythms (sleep-wake) and biological rhythms (melatonin, core temperature, cortisol). |
| **Clinical Meaning** | A "normal" phase angle means sleep occurs when melatonin is elevated, core temperature is declining, and cortisol is low. An abnormal phase angle (e.g., attempting sleep when melatonin is absent) causes difficulty initiating or maintaining sleep. Phase angle can be estimated without biomarkers by comparing sleep onset and wake times to population chronotype norms. |
| **Healthy Range** | Sleep onset should occur ~2–3 hours after dim-light melatonin onset (DLMO). Sleep offset should occur near the cortisol awakening response. |
| **Unit** | Hours (relative to biological markers, or estimated from chronotype-adjusted schedule) |
| **Source** | Derived (from chronotype + bedtime/waketime + potentially temperature rhythm) |
| **Direction** | Within normal alignment with biological rhythms |
| **Associated Symptoms** | Difficulty falling asleep at desired time, waking in the middle of the night feeling alert, "tired but wired" |
| **Associated Diseases** | Circadian rhythm sleep-wake disorders (delayed/advanced/free-running), depression, bipolar disorder (phase instability) |
| **Related Variables** | Chronotype (SW-CIR-004), Bedtime (SW-CIR-001), Melatonin (SW-HOR-002), Body Temperature Rhythm (SW-PHY-004), Light Exposure (SW-LIF-003) |
| **Circadian Pattern** | True |
| **Evidence** | [C020], [C027] |

---

### 1.4 Lifestyle Variables

---

#### SW-LIF-001 — Caffeine Intake (Timing & Amount)

| Field | Value |
|-------|-------|
| **Description** | Daily caffeine consumption: amount (mg) and timing relative to bedtime |
| **Clinical Meaning** | Caffeine is a competitive adenosine receptor antagonist. Its half-life is 3–7 hours (up to 9–12 hours in slow metabolizers, genetically determined by CYP1A2). Caffeine consumption even 6 hours before bed reduces TST by ~1 hour and increases SOL. Evening chronotypes and slow metabolizers are disproportionately affected. |
| **Healthy Range** | <400 mg/day (general guideline). Caffeine cessation ≥8 hours before bedtime. Later chronotypes and slow metabolizers (CYP1A2) may need ≥10–12 hours. |
| **Unit** | Milligrams (mg); timing in hours before bedtime |
| **Source** | Subjective (user input) |
| **Direction** | Lower amount + earlier timing is better |
| **Associated Symptoms** | Difficulty falling asleep, light sleep, heart racing at night, nighttime anxiety, morning headache (withdrawal) |
| **Associated Diseases** | Insomnia, generalized anxiety disorder (exacerbation), GERD, hypertension (acute effect) |
| **Related Variables** | SOL (SW-SLP-002), TST (SW-SLP-001), WASO (SW-SLP-003), HRV (SW-PHY-001), Nocturnal HR (SW-PHY-002), Chronotype (SW-CIR-004) |
| **Circadian Pattern** | False |
| **Evidence** | [C032], [C037] |

---

#### SW-LIF-002 — Meal Timing (Last Meal Before Bed)

| Field | Value |
|-------|-------|
| **Description** | Time of last caloric intake relative to bedtime, and meal composition (macronutrients, size) |
| **Clinical Meaning** | Late eating disrupts sleep through multiple mechanisms: thermogenesis (elevated core temperature delays sleep onset), glycemic dysregulation (nocturnal glucose spikes suppress N3), GERD (recumbent position + full stomach), and circadian misalignment (insulin signals a "wrong" time-of-day cue). Eating within 2 hours of bed reduces N3 by ~15% on average. |
| **Healthy Range** | Last meal ≥3 hours before bedtime. Ideally ≥4 hours. Light snack (if needed) ≥1.5 hours before bed. |
| **Unit** | Hours before bedtime; meal composition (descriptive) |
| **Source** | Subjective (user input) |
| **Direction** | Greater time gap is better; lighter meals closer to bed are better |
| **Associated Symptoms** | Heartburn/reflux at night, feeling too full to sleep, nighttime waking, vivid dreams (spicy/late meals), restless sleep |
| **Associated Diseases** | GERD, obesity, type 2 diabetes (late eating worsens glycemic control), insomnia |
| **Related Variables** | SOL (SW-SLP-002), WASO (SW-SLP-003), N3% (SW-SLP-005), Body Temperature (SW-PHY-004), Blood Glucose (SW-MET-001), Chronotype (SW-CIR-004) |
| **Circadian Pattern** | True (amplifies circadian effect — late eating is a circadian disruptor) |
| **Evidence** | [C033], [C036] |

---

#### SW-LIF-003 — Light Exposure (Timing & Spectrum)

| Field | Value |
|-------|-------|
| **Description** | Duration and intensity of light exposure, categorized by time of day (morning, daytime, evening, nighttime) and spectrum (blue-rich vs. warm) |
| **Clinical Meaning** | Light is the primary zeitgeber for the circadian system. Morning bright light (especially blue wavelengths, 460–480nm) phase-advances the clock and suppresses melatonin. Evening blue light phase-delays the clock and delays sleep onset. Insufficient daytime light exposure (<30 min outdoor light) weakens circadian amplitude and impairs nighttime sleep quality. |
| **Healthy Range** | Morning: ≥30 min of outdoor/1000+ lux exposure within 1 hour of waking. Evening: dim warm light (<50 lux, <2700K) 1–2 hours before bed. Night: complete darkness during sleep. |
| **Unit** | Lux (illuminance) + hours of exposure + spectrum (correlated color temperature in Kelvin) |
| **Source** | Subjective + derived (phone screen time sensor, wearable ambient light sensor if available) |
| **Direction** | Morning exposure: more is better. Evening exposure: less is better. Night exposure: zero is optimal. |
| **Associated Symptoms** | Poor nighttime sleep, low energy during the day, seasonal mood changes, difficulty waking in the morning |
| **Associated Diseases** | Circadian rhythm disorders, SAD (seasonal affective disorder), depression, myopia (in children — insufficient outdoor time), vitamin D insufficiency (collateral) |
| **Related Variables** | Melatonin (SW-HOR-002), Chronotype (SW-CIR-004), Bedtime (SW-CIR-001), Waketime (SW-CIR-002), Mood (SW-PSY-001), Screen Time Before Bed (SW-LIF-004) |
| **Circadian Pattern** | True (this is the primary circadian input) |
| **Evidence** | [C027], [C035] |

---

#### SW-LIF-004 — Evening Screen Time

| Field | Value |
|-------|-------|
| **Description** | Duration and type of screen use (phone, tablet, laptop, TV) in the 2 hours before bedtime |
| **Clinical Meaning** | Screen use before bed causes sleep disruption through multiple pathways: (1) blue light suppresses melatonin, (2) engaging content increases cognitive arousal, (3) social media/email activates stress pathways, (4) passive scrolling delays bedtime decision. Effects are strongest with handheld devices at close viewing distance. |
| **Healthy Range** | <30 minutes of screen time in the last hour before bed. Ideally zero screens in the last 30 minutes. |
| **Unit** | Minutes; device type (phone/tablet/laptop/TV) |
| **Source** | Subjective (user input; optional: screen time API) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Difficulty winding down, racing thoughts in bed, delayed sleep onset, feeling "tired but wired," poor sleep quality |
| **Associated Diseases** | Insomnia (SW-022), delayed sleep phase, digital eye strain, depression (social media before bed) |
| **Related Variables** | SOL (SW-SLP-002), Light Exposure Evening (SW-LIF-003), Cognitive Arousal (SW-PSY-002), Bedtime (SW-CIR-001), Melatonin Suppression (SW-HOR-002) |
| **Circadian Pattern** | True |
| **Evidence** | [C035], [C038] |

---

#### SW-LIF-005 — Alcohol Intake (Evening / Before Bed)

| Field | Value |
|-------|-------|
| **Description** | Alcohol consumption in the evening, including type, amount (standard drinks), and timing relative to bedtime |
| **Clinical Meaning** | Alcohol is a sedative that masks as a sleep aid but is profoundly disruptive to sleep architecture. It reduces SOL initially, but increases WASO in the second half of the night, suppresses REM sleep, increases nocturnal HR, reduces HRV, and exacerbates sleep-disordered breathing. Even moderate alcohol (1–2 drinks) 2 hours before bed measurably degrades sleep quality. |
| **Healthy Range** | Zero alcohol within 3 hours of bedtime for optimal sleep. Any amount >0 before bed degrades sleep quality measurably. |
| **Unit** | Standard drinks (~14g ethanol each); timing hours before bedtime |
| **Source** | Subjective (user input) |
| **Direction** | Lower is better (zero within 3h of bed is optimal) |
| **Associated Symptoms** | Waking up in the middle of the night, vivid/nightmarish dreams, night sweats, racing heart (tachycardia), morning headache, feeling unrested despite adequate sleep time |
| **Associated Diseases** | Alcohol use disorder, sleep apnea (exacerbation), GERD, nocturnal tachycardia, depression (bidirectional), REM sleep suppression, nocturia |
| **Related Variables** | REM% (SW-SLP-006), REM Fragmentation (SW-SLP-014), HRV (SW-PHY-001), Nocturnal HR (SW-PHY-002), WASO (SW-SLP-003), AHI (SW-RES-001), Snoring (SW-LIF-013) |
| **Circadian Pattern** | False |
| **Evidence** | [C039], [C040] |

---

#### SW-LIF-006 — Exercise (Timing, Intensity, Duration)

| Field | Value |
|-------|-------|
| **Description** | Physical activity: type (aerobic, resistance, mixed), timing relative to bedtime, intensity (low/moderate/vigorous), and duration |
| **Clinical Meaning** | Regular exercise improves sleep quality, increases N3 sleep, and reduces SOL. The timing effect is nuanced: vigorous exercise <1 hour before bed may increase core temperature and delay sleep in some individuals (especially evening-anxious types), while for others it has no negative effect. Morning exercise is a strong zeitgeber (advances clock). The sleep benefit of exercise is partly mediated through thermoregulation, endocannabinoid release, and anxiety reduction. |
| **Healthy Range** | ≥150 min moderate + 75 min vigorous per week (WHO guidelines). Avoid vigorous exercise <60 min before bed for sensitive individuals. Any exercise is better than none. |
| **Unit** | Sessions per week; MET-minutes; timing in hours before bedtime |
| **Source** | Subjective (user input; optional: wearable workout detection) |
| **Direction** | More is better (within reason); timing is individual |
| **Associated Symptoms** | Poor sleep on sedentary days, difficulty sleeping after late-night intense exercise (in some), better sleep quality overall with regular exercise |
| **Associated Diseases** | Insomnia (exercise reduces risk), obesity, depression, anxiety, cardiovascular disease, type 2 diabetes, restless legs (exercise reduces RLS symptoms) |
| **Related Variables** | N3% (SW-SLP-005), SOL (SW-SLP-002), HRV (SW-PHY-001), Body Temperature (SW-PHY-004), Stress (SW-PSY-002), Chronotype (SW-CIR-004) |
| **Circadian Pattern** | True (morning exercise is circadian-aligning) |
| **Evidence** | [C041], [C042] |

---

#### SW-LIF-007 — Stress (Perceived Cognitive Stress)

| Field | Value |
|-------|-------|
| **Description** | Self-reported level of cognitive/emotional stress experienced during the day and at bedtime |
| **Clinical Meaning** | Perceived stress is the strongest predictor of subjective sleep quality. Stress activates the HPA axis, elevates cortisol, delays sleep onset, reduces N3 sleep, and fragments REM. The effect is mediated by hyperarousal (cognitive and physiological). Evening stress is particularly impactful. |
| **Healthy Range** | ≤3/10 on validated stress scale (subjective) |
| **Unit** | Ordinal (1–10) or validated scale (e.g., Perceived Stress Scale-4) |
| **Source** | Subjective (user input — evening check-in) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Racing thoughts at bedtime, muscle tension, jaw clenching, worry about sleep itself, rumination, nighttime teeth grinding |
| **Associated Diseases** | Insomnia (primary causal factor), anxiety disorders, depression, bruxism, PTSD, hypertension, cardiovascular disease (chronic stress), IBS |
| **Related Variables** | SOL (SW-SLP-002), WASO (SW-SLP-003), N3% (SW-SLP-005), HRV (SW-PHY-001), Cortisol (SW-HOR-003), Sleep Quality (SW-SLP-009), REM Fragmentation (SW-SLP-014) |
| **Circadian Pattern** | True (evening stress is more sleep-disruptive than morning stress) |
| **Evidence** | [C002], [C018], [C034] |

---

### 1.5 Clinical / Screening Variables

---

#### SW-RES-001 — Apnea-Hypopnea Index (AHI)

| Field | Value |
|-------|-------|
| **Description** | Number of apnea (complete cessation) and hypopnea (partial obstruction / 30%+ airflow reduction with desaturation ≥3–4%) events per hour of sleep |
| **Clinical Meaning** | AHI is the gold-standard diagnostic metric for obstructive sleep apnea (OSA). Severity classification: Normal (<5), Mild (5–15), Moderate (15–30), Severe (>30). Wearable-based AHI estimation has variable accuracy; SleepWise provides screening, not diagnosis. Elevated AHI requires referral for in-laboratory polysomnography. |
| **Healthy Range** | <5 events/hour |
| **Unit** | Events per hour |
| **Source** | Derived (wearable oximetry + respiratory + HR patterns — screening estimate; clinical PSG required for definitive diagnosis) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Loud snoring, witnessed apneas, gasping/choking during sleep, excessive daytime sleepiness (ESS >10), morning headache, nocturia, dry mouth on waking, restless sleep |
| **Associated Diseases** | Obstructive sleep apnea (SW-020), hypertension (treatment-resistant), atrial fibrillation, heart failure, stroke, type 2 diabetes, GERD, cognitive impairment, depression, glaucoma |
| **Related Variables** | SpO2 (SW-RES-002), Nighttime Oxygen Desaturation (SW-RES-003), Snoring (SW-LIF-013), WASO (SW-SLP-003), N1% (SW-SLP-011), Arousal Index (SW-SLP-013), Nocturnal HR (SW-PHY-002), BMI (SW-MET-003), Neck Circumference | 
| **Circadian Pattern** | True (typically worse in REM and supine position) |
| **Evidence** | [C013], [C022] |

---

#### SW-RES-002 — Nocturnal SpO2 (Oxygen Saturation)

| Field | Value |
|-------|-------|
| **Description** | Average and minimum blood oxygen saturation during sleep |
| **Clinical Meaning** | Nocturnal desaturation (SpO2 <90% for >5% of sleep time or recurrent drops >3%) indicates respiratory impairment during sleep. The primary cause is OSA, but central sleep apnea, COPD, and hypoventilation also contribute. |
| **Healthy Range** | Mean SpO2 ≥95%; minimal SpO2 ≥90%; <5% of sleep time below 90% |
| **Unit** | Percentage (%) |
| **Source** | Derived (wearable pulse oximetry) |
| **Direction** | Higher is better |
| **Associated Symptoms** | Morning headache, cognitive fog, daytime sleepiness, cyanosis (severe), polycythemia (chronic) |
| **Associated Diseases** | OSA (SW-020), central sleep apnea, COPD, heart failure (Cheyne-Stokes), pulmonary hypertension, high-altitude adaptation |
| **Related Variables** | AHI (SW-RES-001), Arousal Index (SW-SLP-013), Nocturnal HR (SW-PHY-002), Snoring (SW-LIF-013) |
| **Circadian Pattern** | True (SpO2 typically lowest in REM sleep) |
| **Evidence** | [C013] |

---

#### SW-RES-003 — Snoring

| Field | Value |
|-------|-------|
| **Description** | Audible upper airway vibration during sleep. Intensity, frequency, and regularity of snoring. |
| **Clinical Meaning** | Snoring is caused by partial upper airway obstruction. While habitual snoring can be benign (primary snoring), it is the most common symptom of OSA. Positional snoring (supine-only), progressively louder snoring, and snoring punctuated by silence (apnea) are red flags. |
| **Healthy Range** | None/minimal (episodic, not habitual) |
| **Unit** | Categorical (None / Mild / Moderate / Loud) and percentage of sleep time |
| **Source** | Derived (wearable — microphone or accelerometer-based tracheal vibration) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Witnessed by partner, dry mouth on waking, throat soreness, daytime fatigue |
| **Associated Diseases** | OSA (SW-020), upper airway resistance syndrome, hypertension, stroke risk (independent of AHI in some studies) |
| **Related Variables** | AHI (SW-RES-001), BMI (SW-MET-003), Sleep Position (SW-LIF-015), Alcohol (SW-LIF-007), Neck Circumference, Room Humidity (SW-LIF-010) |
| **Circadian Pattern** | True (worse in REM and supine) |
| **Evidence** | [C013], [C022] |

---

#### SW-MOV-003 — Periodic Limb Movement Index (PLMI)

| Field | Value |
|-------|-------|
| **Description** | Number of periodic leg movements (repetitive, stereotypical dorsiflexion of big toe and foot) per hour of sleep, occurring in series of ≥4 movements |
| **Clinical Meaning** | PLMI ≥15/hour is clinically significant and may disrupt sleep through associated micro-arousals. PLMD is distinct from RLS (which is a waking sensory-motor phenomenon). PLMD is common in older adults, and often associated with iron deficiency, renal failure, and certain medications. |
| **Healthy Range** | <15 events/hour (some guidelines use <5/hour as optimal; <15/hour for diagnosis) |
| **Unit** | Events per hour |
| **Source** | Derived (wearable — leg movement detection via accelerometry; limited accuracy vs. PSG with tibial EMG) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Kicking during sleep, partner reporting leg jerks, restless legs during the day, unrefreshing sleep, daytime fatigue |
| **Associated Diseases** | PLMD (SW-023), RLS (SW-024 — 80% of RLS patients have PLMD), iron deficiency anemia, chronic kidney disease, Parkinson's disease, narcolepsy |
| **Related Variables** | WASO (SW-SLP-003), Arousal Index (SW-SLP-013), Iron Status (SW-MET-004), Movement (SW-PHY-005), RLS Symptoms (SW-MOV-004) |
| **Circadian Pattern** | True (more frequent in NREM, especially N2) |
| **Evidence** | [C043] |

---

#### SW-INS-001 — Insomnia Severity Index (ISI) Score

| Field | Value |
|-------|-------|
| **Description** | Validated 7-item questionnaire (0–28) assessing severity of insomnia symptoms over the past 2 weeks: SOL, WASO, early morning awakening, sleep satisfaction, daytime interference, noticeability, and distress |
| **Clinical Meaning** | The ISI is the most widely used clinical insomnia tool. Scores: 0–7 (no insomnia), 8–14 (subthreshold), 15–21 (moderate), 22–28 (severe). ≥15 is the optimal cutoff for detecting clinical insomnia. |
| **Healthy Range** | 0–7 (no clinically significant insomnia) |
| **Unit** | Score (0–28) |
| **Source** | Subjective (validated questionnaire — recommended quarterly) |
| **Direction** | Lower is better |
| **Associated Symptoms** | All insomnia symptoms (difficulty falling/staying asleep, early waking, daytime impairment) |
| **Associated Diseases** | Insomnia disorder, depression, anxiety, chronic pain, substance use disorder |
| **Related Variables** | SOL (SW-SLP-002), WASO (SW-SLP-003), Sleep Efficiency (SW-SLP-004), Sleep Quality (SW-SLP-009), Stress (SW-PSY-002), Depression Risk (SW-PSY-004), Anxiety (SW-PSY-005) |
| **Circadian Pattern** | False |
| **Evidence** | [C018], [C034] |

---

#### SW-ESS-001 — Epworth Sleepiness Scale (ESS) Score

| Field | Value |
|-------|-------|
| **Description** | Validated 8-item questionnaire (0–24) measuring likelihood of dozing in 8 sedentary situations. Measures physiological sleep propensity, which is distinct from fatigue or tiredness. |
| **Clinical Meaning** | ESS >10 indicates excessive daytime sleepiness requiring clinical evaluation. ESS >16 indicates severe sleepiness. ESS is the primary screening tool for OSA and hypersomnias. ESS is distinct from fatigue (e.g., in chronic fatigue syndrome or depression, sleep propensity may be normal despite high fatigue). |
| **Healthy Range** | 0–10 (normal daytime wakefulness) |
| **Unit** | Score (0–24) |
| **Source** | Subjective (validated questionnaire — recommended quarterly; monthly for clinical users) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Falling asleep in meetings, while driving, watching TV, reading; involuntary naps; feeling sleepy during the day despite adequate sleep opportunity |
| **Associated Diseases** | OSA (SW-020), narcolepsy, idiopathic hypersomnia, circadian rhythm disorders, insufficient sleep syndrome, depression, medication side effects |
| **Related Variables** | AHI (SW-RES-001), TST (SW-SLP-001), Sleep Efficiency (SW-SLP-004), Morning Refreshment (SW-SLP-010), Sleep Regularity (SW-SLP-008), Nighttime Urination Frequency (SW-LIF-014) |
| **Circadian Pattern** | True (circadian dip in alertness ~2–4 PM) |
| **Evidence** | [C044] |

---

### 1.6 Derived / Composite Variables

---

#### SW-DRV-001 — SleepWise Recovery Score

| Field | Value |
|-------|-------|
| **Description** | Composite score (0–100) integrating nocturnal HRV, resting HR, sleep duration, sleep efficiency, and subjective refreshment. Weighted proprietary algorithm. |
| **Clinical Meaning** | A holistic readiness metric indicating autonomic nervous system recovery, cardiovascular recovery, and sleep sufficiency. Analogous to Whoop Recovery but sleep-specific and with subjective integration. |
| **Healthy Range** | >80 (well-recovered), 60–80 (moderate recovery), <60 (elevated recovery need) |
| **Unit** | Score (0–100) |
| **Source** | Derived (composite of SW-PHY-001, SW-PHY-002, SW-SLP-001, SW-SLP-004, SW-SLP-010) |
| **Direction** | Higher is better |
| **Associated Symptoms** | Reflects the integrated output of all sleep and recovery variables |
| **Associated Diseases** | All sleep-related conditions |
| **Related Variables** | All input variables |
| **Circadian Pattern** | True |
| **Evidence** | [C001], [C015], [C019] (composite; individual components have evidence above) |

---

#### SW-DRV-002 — SleepWise Sleep Quality Index (SQI)

| Field | Value |
|-------|-------|
| **Description** | Composite score (0–100) integrating TST, sleep efficiency, N3% (estimated), REM%, WASO, SOL, and subjective quality. Proprietary weighting reflecting clinical significance. |
| **Clinical Meaning** | A single, meaningful sleep quality metric that balances quantity, continuity, architecture, and subjective experience. Designed to be more clinically meaningful than any single variable alone. |
| **Healthy Range** | >80 (good), 60–80 (fair), <60 (poor) |
| **Unit** | Score (0–100) |
| **Source** | Derived (composite of multiple sleep variables) |
| **Direction** | Higher is better |
| **Associated Symptoms** | The integrated measure of sleep health |
| **Associated Diseases** | All sleep disorders |
| **Related Variables** | TST (SW-SLP-001), SE (SW-SLP-004), N3% (SW-SLP-005), REM% (SW-SLP-006), WASO (SW-SLP-003), SOL (SW-SLP-002), Subjective Quality (SW-SLP-009) |
| **Circadian Pattern** | False |
| **Evidence** | Composite of all sleep architecture variables above |

---

#### SW-DRV-003 — Sleep Debt

| Field | Value |
|-------|-------|
| **Description** | Cumulative sleep deficit calculated as the running difference between actual TST and individual sleep need (determined via algorithm over baseline period) |
| **Clinical Meaning** | Sleep debt accumulates when TST consistently falls below individual biological sleep need. Cognitive impairment accumulates linearly with debt. Recovery requires multiple nights of extended sleep (not a single "catch-up" night). A debt of ≥10 hours produces performance impairment equivalent to 24h wakefulness. |
| **Healthy Range** | <2 hours accumulated debt |
| **Unit** | Hours |
| **Source** | Derived (from rolling TST vs. estimated individual sleep need) |
| **Direction** | Lower is better |
| **Associated Symptoms** | Cognitive impairment, slowed reaction time, microsleeps, emotional dysregulation, increased hunger, reduced immune function |
| **Associated Diseases** | Insufficient sleep syndrome, obesity, impaired glucose tolerance, depression, workplace accidents, motor vehicle accidents |
| **Related Variables** | TST (SW-SLP-001), Sleep Regularity (SW-SLP-008), Recovery Score (SW-DRV-001), ESS (SW-ESS-001), Cognitive Alertness (derived) |
| **Circadian Pattern** | False |
| **Evidence** | [C007], [C012] |

---

## 2. Domain Mapping

Each variable is mapped to its primary and secondary domains. The Domain Map organizes all variables into clinically meaningful categories for path analysis and recommendation routing.

### 2.1 Domain Hierarchy

```
SLEEP_HEALTH (Root Domain)
├── SLEEP_BEHAVIOR        # What the user does around sleep
│   ├── Timing & Schedule
│   ├── Sleep Architecture
│   └── Sleep Quality (Subjective)
├── CIRCADIAN_RHYTHM      # Biological timing systems
│   ├── Phase Markers
│   ├── Chronotype
│   └── Light & Zeitgebers
├── PHYSIOLOGICAL         # Body's physical state during sleep
│   ├── Autonomic (HRV, HR)
│   ├── Respiratory (Rate, SpO2, AHI)
│   ├── Thermal (Body Temp)
│   └── Movement (Actigraphy, PLMI)
├── PSYCHOLOGICAL         # Mental & emotional state
│   ├── Stress & Arousal
│   ├── Mood & Affect
│   └── Clinical Screening (Insomnia, Depression)
├── LIFESTYLE             # Daily behaviors affecting sleep
│   ├── Nutrition (Caffeine, Alcohol, Meal Timing)
│   ├── Activity (Exercise)
│   ├── Environment (Light, Temp, Noise, Bedding)
│   └── Routines (Screen time, Wind-down)
├── RECOVERY              # Integrated recovery state
│   ├── Autonomic Recovery
│   ├── Sleep Debt
│   └── Readiness
└── CLINICAL_SCREENING    # Alert thresholds requiring referral
    ├── Sleep Apnea
    ├── PLMD / RLS
    ├── Insomnia Disorder
    └── Hypersomnia
```

### 2.2 Variable-to-Domain Mapping

| Variable ID | Primary Domain | Secondary Domain(s) |
|-------------|---------------|---------------------|
| SW-SLP-001 (TST) | SLEEP_BEHAVIOR | RECOVERY |
| SW-SLP-002 (SOL) | SLEEP_BEHAVIOR | PSYCHOLOGICAL, CIRCADIAN |
| SW-SLP-003 (WASO) | SLEEP_BEHAVIOR | PHYSIOLOGICAL |
| SW-SLP-004 (SE) | SLEEP_BEHAVIOR | RECOVERY |
| SW-SLP-005 (N3%) | SLEEP_BEHAVIOR | PHYSIOLOGICAL, RECOVERY |
| SW-SLP-006 (REM%) | SLEEP_BEHAVIOR | PSYCHOLOGICAL |
| SW-SLP-007 (REM Latency) | SLEEP_BEHAVIOR | PSYCHOLOGICAL, CIRCADIAN |
| SW-SLP-008 (SRI) | CIRCADIAN_RHYTHM | SLEEP_BEHAVIOR |
| SW-SLP-009 (Subj. Quality) | SLEEP_BEHAVIOR | PSYCHOLOGICAL |
| SW-SLP-010 (Morning Refresh) | SLEEP_BEHAVIOR | PSYCHOLOGICAL, RECOVERY |
| SW-SLP-011 (N1%) | SLEEP_BEHAVIOR | PHYSIOLOGICAL |
| SW-SLP-012 (N2%) | SLEEP_BEHAVIOR | NEUROLOGICAL (Memory) |
| SW-SLP-013 (Arousal Index) | PHYSIOLOGICAL | SLEEP_BEHAVIOR |
| SW-SLP-014 (REM Frag) | SLEEP_BEHAVIOR | PSYCHOLOGICAL |
| SW-PHY-001 (HRV) | PHYSIOLOGICAL | RECOVERY, PSYCHOLOGICAL |
| SW-PHY-002 (Nocturnal HR) | PHYSIOLOGICAL | RECOVERY, CARDIOVASCULAR |
| SW-PHY-003 (Resp Rate) | PHYSIOLOGICAL | RESPIRATORY |
| SW-PHY-004 (Body Temp) | CIRCADIAN_RHYTHM | PHYSIOLOGICAL |
| SW-PHY-005 (Movement) | PHYSIOLOGICAL | SLEEP_BEHAVIOR |
| SW-CIR-001 (Bedtime) | CIRCADIAN_RHYTHM | SLEEP_BEHAVIOR |
| SW-CIR-002 (Waketime) | CIRCADIAN_RHYTHM | SLEEP_BEHAVIOR |
| SW-CIR-003 (Social Jetlag) | CIRCADIAN_RHYTHM | SLEEP_BEHAVIOR, PSYCHOLOGICAL |
| SW-CIR-004 (Chronotype) | CIRCADIAN_RHYTHM | SLEEP_BEHAVIOR |
| SW-CIR-005 (Phase Angle) | CIRCADIAN_RHYTHM | SLEEP_BEHAVIOR |
| SW-LIF-001 (Caffeine) | LIFESTYLE | SLEEP_BEHAVIOR |
| SW-LIF-002 (Meal Timing) | LIFESTYLE | SLEEP_BEHAVIOR, CIRCADIAN |
| SW-LIF-003 (Light Exposure) | CIRCADIAN_RHYTHM | LIFESTYLE |
| SW-LIF-004 (Screen Time) | LIFESTYLE | CIRCADIAN_RHYTHM |
| SW-LIF-005 (Alcohol) | LIFESTYLE | SLEEP_BEHAVIOR, PHYSIOLOGICAL |
| SW-LIF-006 (Exercise) | LIFESTYLE | PHYSIOLOGICAL, SLEEP_BEHAVIOR |
| SW-LIF-007 (Stress) | PSYCHOLOGICAL | SLEEP_BEHAVIOR, PHYSIOLOGICAL |
| SW-RES-001 (AHI) | CLINICAL_SCREENING | PHYSIOLOGICAL |
| SW-RES-002 (SpO2) | PHYSIOLOGICAL | CLINICAL_SCREENING |
| SW-RES-003 (Snoring) | CLINICAL_SCREENING | PHYSIOLOGICAL |
| SW-MOV-003 (PLMI) | CLINICAL_SCREENING | PHYSIOLOGICAL |
| SW-INS-001 (ISI) | PSYCHOLOGICAL | CLINICAL_SCREENING |
| SW-ESS-001 (ESS) | CLINICAL_SCREENING | SLEEP_BEHAVIOR |
| SW-DRV-001 (Recovery) | RECOVERY | PHYSIOLOGICAL, PSYCHOLOGICAL |
| SW-DRV-002 (SQI) | SLEEP_BEHAVIOR | RECOVERY |
| SW-DRV-003 (Sleep Debt) | RECOVERY | SLEEP_BEHAVIOR |

---

## 3. Body Impact Engine

Maps every variable to its effects on body systems. Each entry specifies the mechanism, direction of effect, and evidence level.

### Body System Key

| System ID | System Name | Includes |
|-----------|-------------|---------|
| BRN | Brain / Neurological | Glymphatic, Memory, Neuroplasticity, Neurotransmitters |
| CVS | Cardiovascular | Heart, Blood Vessels, Blood Pressure |
| IMM | Immune | Cytokines, Lymphocytes, Inflammation |
| HOR | Hormonal / Endocrine | HPA Axis, Growth Hormone, Melatonin, Cortisol, Sex Hormones |
| MET | Metabolic | Glucose, Insulin, Lipids, Energy Expenditure |
| RES | Respiratory | Airway Patency, Ventilation, Oxygenation |
| MNH | Mental Health | Mood, Anxiety, Emotional Regulation, Cognition |

### 3.1 Impact Matrix

| Variable | BRN | CVS | IMM | HOR | MET | RES | MNH | Evidence |
|----------|-----|-----|-----|-----|-----|-----|-----|----------|
| TST (deficiency) | ⚠↑ Glymphatic failure | ⚠↑ HTN risk | ⚠↑ Inflammation | ⚠↓ GH, ↑ Cortisol | ⚠↑ Insulin resistance | — | ⚠↑ Depression risk | High |
| SOL (prolonged) | ⚠↑ Hyperarousal | ⚠↑ HR (pre-sleep) | — | ⚠↑ Evening cortisol | — | — | ⚠↑ Anxiety | High |
| WASO (elevated) | ⚠↑ Fragmented cognition | ⚠↑ HR variability | ⚠↑ IL-6 | ⚠↑ Cortisol | — | — | ⚠↓ Mood stability | Moderate |
| SE (low) | ⚠↓ Cognitive performance | ⚠↑ CVD risk | ⚠↑ CRP | ⚠↓ GH secretion | — | — | ⚠↑ Depression | High |
| N3% (low) | ⚠↓ Glymphatic clearance | ⚠↓ Nocturnal BP dip | ⚠↓ Immune restoration | ⚠↓ GH, ↑ Cortisol | ⚠↓ Glucose regulation | — | ⚠↓ Emotional resilience | High |
| REM% (low) | ⚠↓ Memory consolidation | — | — | — | — | — | ⚠↑ Emotional dysregulation | High |
| REM% (fragmented) | ⚠↓ Fear extinction | — | — | — | — | — | ⚠↑ PTSD symptoms | High |
| REM Latency (short) | — | — | — | — | — | — | ⚠↑ Depression risk | High |
| SRI (low) | ⚠↓ Circadian stability | ⚠↑ CVD risk | ⚠↑ Inflammation | ⚠↑ Cortisol dysregulation | ⚠↑ Metabolic syndrome | — | ⚠↑ Mood disorders | High |
| HRV (low) | ⚠↓ ANS flexibility | ⚠↑ CVD mortality | ⚠↑ Inflammation | ⚠↑ Cortisol | ⚠↓ Recovery | — | ⚠↑ Anxiety, depression | High |
| Nocturnal HR (high) | — | ⚠↑ CVD mortality | ⚠↑ Infection risk | ⚠↑ Sympathetic tone | ⚠↑ Metabolic rate | — | ⚠↑ Anxiety | High |
| Resp Rate (high) | — | ⚠↑ Heart failure risk | — | — | — | ⚠↑ Respiratory disease | ⚠↑ Panic (bidirectional) | Moderate |
| Body Temp (elevated) | — | — | ⚠↑ Infection response | ⚠↓ Melatonin | ⚠↑ Metabolic rate | — | — | Moderate |
| Bedtime (late) | ⚠↓ Circadian alignment | ⚠↑ CVD risk | ⚠↑ Inflammatory markers | ⚠↑ Cortisol dysregulation | ⚠↑ Obesity risk | — | ⚠↑ Depression | Moderate |
| Social Jetlag (high) | ⚠↓ Circadian stability | ⚠↑ CVD risk | ⚠↑ CRP | ⚠↓ Melatonin amplitude | ⚠↑ Metabolic syndrome | — | ⚠↑ Depression risk | High |
| Caffeine (late) | ⚠↓ Sleep pressure | ⚠↑ HR, ↓ HRV | — | ⚠↑ Cortisol | — | — | ⚠↑ Anxiety | High |
| Alcohol (pre-bed) | ⚠↓ REM, ↑ WASO | ⚠↑ HR at night | ⚠↓ Immune function | ⚠↓ GH, ↑ Cortisol | ⚠↓ Glucose regulation | ⚠↑ Apnea risk | ⚠↓ Mood (next day) | High |
| Meal Timing (late) | — | — | — | ⚠↑ Nocturnal insulin | ⚠↑ Glucose, ↓ Fat oxidation | ⚠↑ GERD | — | Moderate |
| Light (evening blue) | ⚠↓ Melatonin signal | — | — | ⚠↓ Melatonin | — | — | ⚠↑ Mood disruption | High |
| Exercise (regular) | ⚠↑ Neuroplasticity ✅ | ⚠↑ CV fitness ✅ | ⚠↑ Immune function ✅ | ⚠↓ Cortisol ✅ | ⚠↑ Insulin sensitivity ✅ | — | ⚠↑ Mood, ↓ Anxiety ✅ | High |
| Stress (high) | ⚠↑ HPA activation | ⚠↑ HTN risk | ⚠↑ Inflammation | ⚠↑ Cortisol, ↓ GH | ⚠↑ Visceral fat | — | ⚠↑ Anxiety, depression | High |
| AHI (elevated) | ⚠↑ Hypoxic brain injury | ⚠↑ HTN, AF, HF | ⚠↑ Oxidative stress | ⚠↓ GH, ↑ Cortisol | ⚠↑ Insulin resistance | ⚠↑ Airway obstruction | ⚠↑ Depression, cognitive decline | High |
| SpO2 (low) | ⚠↑ Hypoxic injury | ⚠↑ Pulmonary HTN | — | — | — | ⚠↑ Hypoventilation | ⚠↑ Cognitive impairment | High |
| PLMI (elevated) | ⚠↑ Arousals, fragmentation | ⚠↑ HR instability | — | — | — | — | — | Moderate |

**Legend:** ⚠ = negative effect direction (risk/deficit); ✅ = positive effect direction (benefit); — = no established direct effect

### 3.2 System-Level Consequences

#### Brain (BRN)
- **Sleep deprivation** → impaired glymphatic clearance → β-amyloid accumulation → Alzheimer's risk
- **N3 deficit** → reduced synaptic downscaling → cognitive saturation, reduced learning capacity
- **REM deficit** → impaired fear extinction → anxiety amplification loop
- **Sleep fragmentation** → reduced neuroplasticity, impaired memory consolidation
- **Chronic short sleep** → reduced hippocampal volume (reversible with recovery? — emerging evidence)

#### Cardiovascular (CVS)
- **Nocturnal HTN** (non-dipping) → 2× increased cardiovascular mortality
- **Reduced HRV** → 30–50% increased post-MI mortality risk
- **OSA** → 2–3× increased risk of hypertension, AF, stroke
- **Sleep restriction** → increased arterial stiffness, endothelial dysfunction
- **Social jetlag** → 11% increased CVD risk per hour of SJL

#### Immune (IMM)
- **Sleep deprivation** → reduced T-cell proliferation, increased IL-6, CRP
- **N3 deficit** → reduced IL-12, impaired vaccination antibody response
- **Chronic short sleep** → 3× increased risk of developing a cold (RCT: Cohen et al., 2009)
- **OSA** → systemic inflammation, oxidative stress

#### Hormonal (HOR)
- **N3 deficit** → reduced growth hormone secretion (anti-aging, muscle repair)
- **Sleep restriction** → elevated evening cortisol (HPA activation) → insulin resistance
- **Circadian disruption** → reduced melatonin amplitude → potential cancer risk (shift work classified as probable carcinogen by IARC)
- **Sleep deprivation** → reduced testosterone (men), menstrual cycle disruption (women)

#### Metabolic (MET)
- **Short sleep (<6h)** → 28% increased risk of type 2 diabetes
- **Sleep restriction** → increased ghrelin, decreased leptin → increased hunger + appetite
- **Late bedtime** → increased obesity risk independent of sleep duration
- **Sleep extension** → improved insulin sensitivity (RCT evidence, moderate effect size)

#### Respiratory (RES)
- **OSA** → recurrent hypoxic stress → pulmonary hypertension, right heart strain
- **Sleep fragmentation** → reduced ventilatory stability → perpetuates respiratory instability
- **Positional apnea** → worse in supine, better in lateral sleep position

#### Mental Health (MNH)
- **Insomnia** → 2–5× increased risk of developing depression
- **REM disruption** → impaired emotional regulation, increased amygdala reactivity
- **Sleep deprivation** → 60% increased amygdala response to negative stimuli
- **Circadian disruption** → mood disorder exacerbation, treatment resistance
- **Bidirectional relationship** — sleep disruption causes mental health deterioration, which in turn worsens sleep

---

## 4. Evidence Engine

### 4.1 Evidence Classification System

```
EVIDENCE_STRENGTH
├── HIGH
│   ├── ≥2 consistent meta-analyses OR
│   ├── ≥1 high-quality systematic review with consistent results OR
│   ├── ≥3 large RCTs with consistent findings OR
│   └── Clinical practice guideline (AHA, AASM, WHO, APA, etc.)
├── MODERATE
│   ├── ≥1 well-designed RCT (n>100) OR
│   ├── ≥2 large cohort studies OR
│   ├── 1 meta-analysis with some limitations OR
│   └── Systematic review with inconsistent but trending results
└── EMERGING
    ├── 1–3 cohort or case-control studies OR
    ├── Small RCT (n<100) OR
    ├── Cross-sectional studies OR
    ├── Animal models with plausible human translation OR
    └── Consistent mechanistic evidence without clinical outcomes

CONFIDENCE_LEVEL
├── VERY_HIGH   — Effect is well-established, consistent across populations, guideline-supported
├── HIGH        — Effect is well-supported, minor nuances in specific subpopulations
├── MODERATE    — Evidence suggests effect, plausible mechanism, but more research needed
└── LOW         — Preliminary evidence, directionally plausible, clinical application uncertain
```

### 4.2 Evidence Statement Format

Every scientific claim in SleepWise follows this structure:

```json
{
  "claim_id": "SW-E-000",
  "claim": "Plain-language statement of scientific finding",
  "context": "Clinical or behavioral context for when this claim is relevant",
  "strength": "High|Moderate|Emerging",
  "confidence": "Very_High|High|Moderate|Low",
  "evidence_type": "Meta-analysis|Systematic_Review|RCT|Cohort|Guideline|Consensus|Narrative_Review",
  "source_citations": ["C001", "C007"],
  "effect_size": { "measure": "OR|RR|HR|Cohen_d|mean_diff", "value": null, "ci_95": [null, null] },
  "population": "General adult | Specific (e.g., postmenopausal women, shift workers)",
  "last_updated": "2026-06",
  "requires_review": false
}
```

### 4.3 Key Evidence Statements

#### SW-E-001 — Sleep Duration and All-Cause Mortality

| Field | Value |
|-------|-------|
| **Claim** | Both short (<6h) and long (>9h) habitual sleep are associated with increased all-cause mortality, producing a U-shaped risk curve. |
| **Context** | Applicable when TST consistently falls outside 7–9 hours |
| **Strength** | High |
| **Confidence** | Very High |
| **Evidence Type** | Meta-analysis (multiple: Cappuccio et al., 2010; Gallicchio & Kalesan, 2009; Liu et al., 2017) |
| **Effect Size** | RR 1.12 (short sleep), RR 1.30 (long sleep) |
| **Population** | General adult |
| **Sources** | [C001], [C007] |

#### SW-E-002 — Sleep Restriction and Insulin Resistance

| Field | Value |
|-------|-------|
| **Claim** | Partial sleep restriction (<5.5h for 1–14 nights) reduces insulin sensitivity by 20–30%, mimicking a pre-diabetic state. |
| **Context** | Relevant for users with elevated nocturnal HR, family history of diabetes, or consistently short sleep |
| **Strength** | High |
| **Confidence** | High |
| **Evidence Type** | Multiple RCTs (Spiegel et al., 2005; Buxton et al., 2010; Broussard et al., 2012) |
| **Effect Size** | 20–30% reduction in insulin sensitivity |
| **Population** | General adult |
| **Sources** | [C009] |

#### SW-E-003 — CBT-I for Chronic Insomnia

| Field | Value |
|-------|-------|
| **Claim** | Cognitive Behavioral Therapy for Insomnia (CBT-I) is the first-line treatment for chronic insomnia, with 70–80% response rates and superior long-term outcomes compared to pharmacotherapy. |
| **Context** | When ISI >15 or SOL >30 min with WASO >30 min for >3 months |
| **Strength** | High |
| **Confidence** | Very High |
| **Evidence Type** | Clinical Practice Guideline (AASM, 2021; ACP, 2016; APA, 2020); multiple meta-analyses |
| **Effect Size** | Large (Cohen's d 0.8–1.2 for sleep continuity outcomes) |
| **Population** | Adults with chronic insomnia |
| **Sources** | [C018], [C034] |

#### SW-E-004 — Blue Light and Melatonin Suppression

| Field | Value |
|-------|-------|
| **Claim** | Exposure to blue-enriched light (460–480nm) in the 2 hours before bedtime suppresses melatonin production by 50–85% and delays circadian phase by 30–90 minutes. |
| **Context** | Applicable for evening screen users, especially with delayed sleep phase |
| **Strength** | High |
| **Confidence** | High |
| **Evidence Type** | Multiple RCTs, systematic review (Cajochen et al., 2011; Chang et al., 2015; Gooley et al., 2011) |
| **Effect Size** | Melatonin suppression: 50–85%; phase delay: 30–90 min |
| **Population** | General adult |
| **Sources** | [C027], [C035], [C038] |

#### SW-E-005 — Glymphatic Clearance During N3 Sleep

| Field | Value |
|-------|-------|
| **Claim** | The glymphatic system clears β-amyloid and other metabolic waste products from the brain primarily during N3 (slow-wave) sleep. Chronic N3 suppression may accelerate neurodegenerative protein accumulation. |
| **Context** | Relevant for users with low N3%, aging population, family history of Alzheimer's |
| **Strength** | Moderate (human evidence emerging; strong animal data) |
| **Confidence** | Moderate |
| **Evidence Type** | Animal studies (Xie et al., 2013 — Nature), human PET studies (Shokri-Kojori et al., 2018 — PNAS), human CSF studies (Ju et al., 2017) |
| **Effect Size** | 60% increase in β-amyloid clearance during sleep vs. wake (animal); positive correlation between N3 and CSF β-amyloid clearance (human) |
| **Population** | General adult; aging population |
| **Sources** | [C005], [C016] |

#### SW-E-006 — HRV and Cardiovascular Risk

| Field | Value |
|-------|-------|
| **Claim** | Reduced heart rate variability (SDNN <50ms) is an independent predictor of cardiovascular mortality, post-MI mortality, and heart failure progression. |
| **Context** | When nocturnal HRV is consistently low or declining |
| **Strength** | High |
| **Confidence** | Very High |
| **Evidence Type** | Multiple large cohort studies, meta-analysis (Buccelletti et al., 2009; Thayer et al., 2010) |
| **Effect Size** | HR <50ms SDNN: HR 1.82 for cardiac mortality |
| **Population** | General adult; post-MI patients |
| **Sources** | [C015], [C019] |

#### SW-E-007 — Alcohol and Sleep Architecture

| Field | Value |
|-------|-------|
| **Claim** | Even moderate alcohol consumption (1–2 standard drinks) 2 hours before bed reduces REM sleep by 15–25%, increases nocturnal HR by 5–10 bpm, and increases WASO in the second half of the night. |
| **Context** | Any evening alcohol consumption |
| **Strength** | High |
| **Confidence** | High |
| **Evidence Type** | Multiple RCTs, systematic review (Ebrahim et al., 2013; Roehrs & Roth, 2001) |
| **Effect Size** | REM reduction: 15–25%; WASO increase: 15–30 min; HR increase: 5–10 bpm |
| **Population** | General adult |
| **Sources** | [C039], [C040] |

#### SW-E-008 — Sleep Regularity and Cardiometabolic Health

| Field | Value |
|-------|-------|
| **Claim** | Irregular sleep schedules are associated with increased metabolic syndrome risk, elevated CRP, and higher CVD risk, independent of average sleep duration. |
| **Context** | When SRI is low or social jetlag exceeds 1 hour |
| **Strength** | High |
| **Confidence** | High |
| **Evidence Type** | Large cohort studies (Zuraikat et al., 2020; Huang et al., 2020; Lunsford-Avery et al., 2018) |
| **Effect Size** | Irregular sleep: 23% increased metabolic syndrome risk; 30% increased CVD risk |
| **Population** | General adult |
| **Sources** | [C010], [C024], [C030] |

#### SW-E-009 — Exercise and Sleep Quality

| Field | Value |
|-------|-------|
| **Claim** | Regular aerobic exercise (≥30 min, ≥3×/week) improves sleep quality (PSQI reduction by ≥2.5 points), increases N3 sleep, and reduces SOL. Effects are comparable to or greater than pharmacotherapy for mild insomnia. |
| **Context** | All users; particularly effective for those with mild sleep complaints |
| **Strength** | High |
| **Confidence** | High |
| **Evidence Type** | Meta-analysis (Kredlow et al., 2015; Kelley & Kelley, 2017); multiple RCTs |
| **Effect Size** | PSQI reduction: 2.5–3.0 points; N3 increase: ~5%; SOL reduction: 10–15 min |
| **Population** | General adult; mild insomnia |
| **Sources** | [C041], [C042] |

#### SW-E-010 — Circadian Misalignment and Depression

| Field | Value |
|-------|-------|
| **Claim** | Circadian misalignment (measured as social jetlag >2h or phase angle abnormality) is associated with 2–3× increased risk of developing major depressive disorder. |
| **Context** | When social jetlag is elevated or chronotype-mismatch is severe |
| **Strength** | Moderate |
| **Confidence** | Moderate |
| **Evidence Type** | Large cohort studies (Levandovski et al., 2011; Rutters et al., 2014), systematic review (Kivela et al., 2018) |
| **Effect Size** | OR 2.1–3.0 for depression with severe circadian misalignment |
| **Population** | General adult; evening chronotypes |
| **Sources** | [C024], [C030] |

---

### 4.4 Evidence Library Index

Full evidence library available in companion document `CITATION_LIBRARY.md` (not included here for brevity). Each citation follows a structured schema:

```json
{
  "citation_id": "C001",
  "authors": "Cappuccio FP, D'Elia L, Strazzullo P, Miller MA",
  "year": 2010,
  "title": "Sleep duration and all-cause mortality: a systematic review and meta-analysis",
  "journal": "Sleep",
  "volume": "33",
  "issue": "5",
  "pages": "585–592",
  "pmid": "20469800",
  "doi": "10.1093/sleep/33.5.585",
  "type": "Meta-analysis",
  "domain": ["Sleep Duration", "Mortality", "Cardiovascular"],
  "key_finding": "U-shaped relationship between sleep duration and mortality",
  "effect_size": "RR 1.12 for short sleep, RR 1.30 for long sleep",
  "population_n": "1,382,999 (pooled, 16 studies)"
}
```

---

## 5. Recommendation Library

### 5.1 Recommendation Schema

```json
{
  "rec_id": "SW-R-000",
  "title": "Short recommendation title",
  "category": "Prevention|Lifestyle|Sleep_Hygiene|Exercise|Nutrition|Stress_Management|Medical_Referral",
  "priority": "Core|Advanced|Clinical",
  "target_variables": ["SW-XXX-000"],
  "condition": "Trigger condition for showing this recommendation",
  "description": "1–2 sentence description of the recommendation",
  "action": "Specific, measurable action the user should take",
  "rationale": "Why this works (plain language)",
  "evidence_ids": ["SW-E-000"],
  "dosage": "How much / how often / how long",
  "timing": "When to do this (time of day, relative to bed, etc.)",
  "contraindications": "When NOT to recommend this",
  "expected_impact": "What outcome to expect and in what timeframe",
  "difficulty": "Easy|Moderate|Hard (for habit adoption)",
  "privacy_sensitive": false
}
```

### 5.2 Recommendations by Category

---

#### 5.2.1 Prevention

| ID | Title | Priority | Target Variable | Action | Evidence | Difficulty |
|----|-------|----------|----------------|--------|----------|------------|
| SW-R-001 | Maintain Consistent Sleep Schedule | Core | SRI (SW-SLP-008) | Wake up within ±30 min of same time every day, including weekends | SW-E-008 | Moderate |
| SW-R-002 | Optimize Sleep Duration | Core | TST (SW-SLP-001) | Aim for 7–9 hours in bed per night; track your individual optimal duration over 2 weeks | SW-E-001 | Moderate |
| SW-R-003 | Protect Sleep Priority | Core | Sleep Debt (SW-DRV-003) | Treat sleep as a non-negotiable recovery block — schedule it in your calendar | SW-E-001 | Hard |
| SW-R-004 | Regular Sleep-Wake Rhythm | Core | Bedtime (SW-CIR-001) | Bedtime should not vary by more than 1 hour night-to-night | SW-E-008 | Moderate |
| SW-R-005 | Annual Sleep Health Check | Clinical | ISI (SW-INS-001), ESS (SW-ESS-001) | Complete validated sleep screening questionnaires quarterly | — | Easy |

---

#### 5.2.2 Lifestyle

| ID | Title | Priority | Target Variable | Action | Evidence | Difficulty |
|----|-------|----------|----------------|--------|----------|------------|
| SW-R-010 | Caffeine Curfew | Core | Caffeine Timing (SW-LIF-001) | No caffeine after 2:00 PM (or ≥8h before bedtime). Slow metabolizers: noon cutoff. | SW-E-002 | Moderate |
| SW-R-011 | Meal Timing Window | Core | Meal Timing (SW-LIF-002) | Finish last meal ≥3 hours before bedtime. No heavy meals within 4 hours of bed. | SW-E-009 | Moderate |
| SW-R-012 | Limit Alcohol Before Bed | Core | Alcohol (SW-LIF-005) | Zero alcohol within 3 hours of bedtime. If consuming, limit to 1 drink, with food, ≥4h before bed. | SW-E-007 | Hard |
| SW-R-013 | Hydration Schedule | Advanced | Nocturia (SW-LIF-014) | Stop fluid intake 1.5 hours before bed. Stay hydrated during the day. | — | Easy |
| SW-R-014 | Morning Light Exposure | Core | Light Exposure (SW-LIF-003) | Get ≥15 min of outdoor light (≥1000 lux) within 30 min of waking. Cloudy day counts. | SW-E-004 | Easy |

---

#### 5.2.3 Sleep Hygiene

| ID | Title | Priority | Target Variable | Action | Evidence | Difficulty |
|----|-------|----------|----------------|--------|----------|------------|
| SW-R-020 | Wind-Down Routine | Core | SOL (SW-SLP-002) | Establish a 30–60 minute consistent wind-down ritual before bed. Same sequence, same time. | SW-E-003 | Moderate |
| SW-R-021 | Screen Curfew | Core | Screen Time (SW-LIF-004) | No screens in the last 30 minutes before bed. Use blue-light blocking mode if unavoidable. | SW-E-004 | Hard |
| SW-R-022 | Cool Bedroom Environment | Core | Body Temp (SW-PHY-004) | Maintain bedroom temperature at 65–68°F (18–20°C). Cooler temperatures promote sleep onset. | SW-E-006 | Easy |
| SW-R-023 | Darkness During Sleep | Core | Light Exposure (SW-LIF-003) | Complete darkness during sleep — blackout curtains, no electronics LEDs, eye mask if needed | SW-E-004 | Easy |
| SW-R-024 | Reserve Bed for Sleep Only | Advanced | Sleep Efficiency (SW-SLP-004) | Do not work, eat, or watch TV in bed. Strengthen the mental association between bed and sleep. | SW-E-003 | Hard |
| SW-R-025 | Bedtime Clock Removal | Core | SOL (SW-SLP-002) | Turn clocks away from view. Clock-watching increases anxiety and SOL. | SW-E-003 | Easy |

---

#### 5.2.4 Exercise

| ID | Title | Priority | Target Variable | Action | Evidence | Difficulty |
|----|-------|----------|----------------|--------|----------|------------|
| SW-R-030 | Daily Physical Activity | Core | Exercise (SW-LIF-006) | ≥30 min of moderate aerobic activity daily. Walking counts. Higher intensity = greater sleep benefit. | SW-E-009 | Moderate |
| SW-R-031 | Exercise Timing | Advanced | SOL (SW-SLP-002) | Morning or early afternoon exercise preferred. If exercising in evening, finish ≥2 hours before bed. | SW-E-009 | Moderate |
| SW-R-032 | Resistance Training for Sleep | Advanced | N3% (SW-SLP-005) | Add 2–3 resistance training sessions/week. Resistance exercise increases N3 sleep independently of aerobic. | SW-E-009 | Hard |
| SW-R-033 | Evening Yoga or Stretching | Advanced | SOL (SW-SLP-002) | 15–20 min of gentle evening yoga or stretching — improves SOL and subjective sleep quality | SW-E-009 | Easy |

---

#### 5.2.5 Nutrition

| ID | Title | Priority | Target Variable | Action | Evidence | Difficulty |
|----|-------|----------|----------------|--------|----------|------------|
| SW-R-040 | Sleep-Supportive Evening Snack | Advanced | WASO (SW-SLP-003) | If hungry before bed: small snack combining complex carbs + tryptophan (e.g., banana + yogurt, oat-based). | — | Easy |
| SW-R-041 | Avoid Heavy/Spicy Meals | Core | WASO (SW-SLP-003) | Avoid heavy, fatty, or spicy foods within 4 hours of bed. Increases GERD, body temp, and WASO. | SW-E-009 | Moderate |
| SW-R-042 | Magnesium Supplement (Consideration) | Advanced | SOL (SW-SLP-002) | Consider 200–400mg magnesium glycinate 1h before bed if SOL is regularly >30 min. Consult physician first. | Emerging | Easy |
| SW-R-043 | Consistent Meal Timing | Advanced | Circadian Phase (SW-CIR-005) | Eat meals at consistent times daily. Meal timing is a secondary circadian zeitgeber. | — | Moderate |

---

#### 5.2.6 Stress Management

| ID | Title | Priority | Target Variable | Action | Evidence | Difficulty |
|----|-------|----------|----------------|--------|----------|------------|
| SW-R-050 | Bedtime Breathing Exercise | Core | SOL (SW-SLP-002) | 4-7-8 breathing (4s inhale, 7s hold, 8s exhale) for 4–8 cycles at bedtime | SW-E-003 | Easy |
| SW-R-051 | Cognitive Arousal Reduction | Core | Pre-bed Stress (SW-PSY-002) | Brain dump: write down tomorrow's tasks and today's worries 2 hours before bed to reduce cognitive arousal | SW-E-003 | Easy |
| SW-R-052 | Gratitude Reflection | Advanced | Sleep Quality (SW-SLP-009) | Write 3 things you were grateful for today before bed. Reduces pre-sleep arousal in anxious individuals. | Emerging | Easy |
| SW-R-053 | Worry Time Scheduling | Advanced | SOL (SW-SLP-002), Stress (SW-LIF-007) | Schedule 15 min of "worry time" in the late afternoon. When worries arise at bed, defer them to that time. | SW-E-003 | Moderate |

---

#### 5.2.7 Medical Referral Indicators

| ID | Title | Priority | Trigger Condition | Recommended Action | Evidence |
|----|-------|----------|-------------------|--------------------|----------|
| SW-R-060 | Suspected Sleep Apnea Referral | Clinical | AHI (screening) >15 OR ESS >10 + snoring + witnessed apneas OR nocturnal SpO2 mean <90% | Strongly recommend consultation with sleep medicine physician for diagnostic polysomnography | High |
| SW-R-061 | Insomnia Referral | Clinical | ISI ≥15 for >3 months despite sleep hygiene optimization | Refer for CBT-I (first-line therapy). Provide list of certified CBT-I providers or digital CBT-I options. | High |
| SW-R-062 | Hypersomnia Referral | Clinical | ESS >16 OR persistent sleepiness despite TST >8h per night | Refer for sleep medicine evaluation to rule out narcolepsy, idiopathic hypersomnia, or upper airway resistance syndrome | High |
| SW-R-063 | Depression Screening Referral | Clinical | PHQ-9 ≥10 OR sustained low mood + sleep disturbance + anhedonia for >2 weeks | Refer to primary care or mental health professional. Sleep disturbance is a depression treatment target. | High |
| SW-R-064 | RLS / PLMD Referral | Clinical | PLMI >15 OR consistent RLS symptoms (uncomfortable leg sensations, urge to move, worse at rest, evening/night) | Refer for evaluation of iron status (serum ferritin). RLS with ferritin <75 mcg/L may improve with iron supplementation. | Moderate |
| SW-R-065 | Circadian Rhythm Disorder Referral | Clinical | Social jetlag >2h with functional impairment OR phase angle substantially misaligned | Refer for circadian medicine evaluation. Bright light therapy or low-dose melatonin may be indicated. | Moderate |

---

## 6. Knowledge Graph

### 6.1 Graph Schema

The knowledge graph consists of nodes and edges:

```json
{
  "node_types": ["VARIABLE", "DOMAIN", "BODY_SYSTEM", "SYMPTOM", "DISEASE", "RECOMMENDATION", "EVIDENCE"],
  "edge_types": {
    "maps_to": "VARIABLE → DOMAIN (primary/secondary)",
    "impacts": "VARIABLE → BODY_SYSTEM (positive/negative/neutral)",
    "causes": "VARIABLE → SYMPTOM | DISEASE",
    "treated_by": "DISEASE → RECOMMENDATION",
    "modified_by": "VARIABLE → RECOMMENDATION",
    "correlates_with": "VARIABLE ⟷ VARIABLE (bidirectional)",
    "mediated_by": "VARIABLE → VARIABLE (causal path)",
    "supports": "EVIDENCE → CLAIM",
    "contraindicates": "VARIABLE → RECOMMENDATION (negative modifier)"
  }
}
```

### 6.2 Core Paths (Causal Chains)

#### Path 1: Insomnia Development

```
High Stress (SW-PSY-002) 
    → Elevated Evening Cortisol (SW-HOR-003) 
    → Cognitive Hyperarousal 
    → Prolonged SOL (SW-SLP-002) 
    → Clock-Watching 
    → Performance Anxiety ("I must sleep") 
    → Further Hyperarousal 
    → Chronic Insomnia (SW-INS-001 >15)
    → Reduced Sleep Efficiency (SW-SLP-004 <85%)
    → Daytime Fatigue 
    → Reduced Exercise (SW-LIF-006)
    → Reduced Mood (SW-PSY-001)
    → Further Stress
```

**Intervention nodes:** SW-R-050 (Breathing), SW-R-051 (Brain Dump), SW-R-053 (Worry Time), SW-R-024 (Bed Restriction)

#### Path 2: Circadian Disruption

```
Late Chronotype (SW-CIR-004) + Early Social Schedule
    → Social Jetlag (SW-CIR-003 >2h)
    → Irregular Bedtime/Waketime (SW-SLP-008 low)
    → Evening Blue Light Exposure (SW-LIF-004 high)
    → Melatonin Suppression (SW-HOR-002)
    → Delayed Phase (SW-CIR-005 abnormal)
    → Prolonged SOL (SW-SLP-002)
    → Short TST (SW-SLP-001 <6h on workdays)
    → Sleep Debt Accumulation (SW-DRV-003)
    → Weekend Oversleep (compensatory)
    → Worse Social Jetlag (positive feedback loop)
```

**Intervention nodes:** SW-R-014 (Morning Light), SW-R-021 (Screen Curfew), SW-R-010 (Caffeine Curfew), SW-R-001 (Consistent Schedule)

#### Path 3: OSA Cascade

```
Obesity (SW-MET-003) / Anatomical Risk
    → Upper Airway Collapsibility
    → AHI Elevation (SW-RES-001 >5)
    → Nocturnal Hypoxia (SW-RES-002 <90%)
    → Arousals (SW-SLP-013 elevated)
    → Sleep Fragmentation (N1↑, N3↓, REM↓)
    → WASO Increase (SW-SLP-003)
    → Morning Headache, Cognitive Fog
    → ESS Elevation (SW-ESS-001 >10)
    → Daytime Sleepiness
    → Reduced Activity
    → Weight Gain (worsens OSA)
```

**Intervention nodes:** SW-R-060 (Sleep Apnea Referral), SW-R-030 (Exercise), weight management, positional therapy

#### Path 4: Autonomic Dysregulation / Poor Recovery

```
Chronic Stress / Overtraining / Poor Sleep
    → Reduced HRV (SW-PHY-001)
    → Elevated Nocturnal HR (SW-PHY-002)
    → Sympathetic Overdrive
    → Reduced N3 Percent (SW-SLP-005)
    → Impaired Glymphatic Clearance
    → Impaired GH Secretion (SW-HOR-001)
    → Reduced Tissue Repair
    → Impaired Glucose Regulation (SW-MET-001)
    → Increased Inflammation (IL-6, CRP)
    → Cardiovascular Strain
    → Further HRV Reduction (positive feedback)
```

**Intervention nodes:** SW-R-030 (Exercise), SW-R-050 (Breathing), SW-R-052 (Gratitude), stress management, sleep extension

### 6.3 Key Correlation Pairs

| Variable A | Relationship | Variable B | Direction | Evidence |
|------------|-------------|------------|-----------|----------|
| HRV | inversely correlated | Nocturnal HR | Reciprocal | High |
| HRV | positively correlated | N3% | Low HRV → Low N3 | Moderate |
| SOL | positively correlated | Pre-bed Stress | Causal | High |
| WASO | positively correlated | AHI | Causal | High |
| WASO | positively correlated | Alcohol Intake | Causal | High |
| REM% | inversely correlated | Alcohol Intake | Causal | High |
| Social Jetlag | positively correlated | BMI | Association | High |
| Social Jetlag | positively correlated | Depression Risk | Association | Moderate |
| Sleep Regularity | positively correlated | HRV | Association | Moderate |
| Exercise Volume | positively correlated | N3% | Causal | High |
| Evening Light | positively correlated | Melatonin Suppression | Causal | High |
| Caffeine (late) | positively correlated | SOL | Causal | High |
| Meal Timing (late) | positively correlated | WASO | Association | Moderate |
| TST (short) | positively correlated | CRP | Causal | High |
| N3% | inversely correlated | Age | Natural decline | High |
| REM Latency (short) | associated with | Depression | Association | High |
| ESS | positively correlated | AHI | Association | High |

### 6.4 Disease ↔ Variable Connections

| Disease | Primary Associated Variables | Affected Body Systems |
|---------|---------------------------|-----------------------|
| Insomnia Disorder | SOL↑, WASO↑, SE↓, ISI≥15, Subjective Quality↓ | BRN, MNH, HOR |
| Obstructive Sleep Apnea | AHI↑, SpO2↓, Snoring↑, Arousal Index↑, N1%↑, ESS↑ | CVS, BRN, RES, MET |
| PLMD | PLMI↑, WASO↑, Movement↑ | BRN |
| Restless Legs Syndrome | PLMI↑, SOL↑, Subjective Quality↓ | BRN, MNH |
| Circadian Rhythm Disorder | SRI↓, Social Jetlag↑, Phase Angle abnormal, Chronotype mismatch | HOR, BRN, MET |
| Major Depressive Disorder | REM Latency↓, REM density↑, SE↓, WASO↑, TST↓ or↑ | MNH, BRN, HOR |
| Generalized Anxiety Disorder | SOL↑, Pre-bed Stress↑, HRV↓, Subjective Quality↓ | MNH, CVS, HOR |
| PTSD | REM Fragmentation↑, REM Sleep Disruption, Nightmares, WASO↑ | MNH, BRN, CVS |
| Metabolic Syndrome | TST↓, Social Jetlag↑, SRI↓, HRV↓ | MET, CVS, HOR |
| Type 2 Diabetes | TST↓, HRV↓, N3%↓, Social Jetlag↑ | MET, CVS |
| Cardiovascular Disease | HRV↓, Nocturnal HR↑, AHI↑, SpO2↓, TST↓ | CVS, BRN |
| Alzheimer's Disease | N3%↓, SRI↓, TST↓ (long-term), Sleep Fragmentation↑ | BRN, IMM |

### 6.5 Recommendation ↔ Variable Map

| Recommendation | Primary Target Variable(s) | Also Affects |
|---------------|---------------------------|--------------|
| SW-R-001 (Consistent Schedule) | SRI (SW-SLP-008) | Social Jetlag, TST, SE |
| SW-R-002 (Optimize Duration) | TST (SW-SLP-001) | Sleep Debt, SE, Recovery |
| SW-R-010 (Caffeine Curfew) | Caffeine Timing (SW-LIF-001) | SOL, TST, WASO, HRV |
| SW-R-011 (Meal Timing) | Meal Timing (SW-LIF-002) | WASO, N3%, Body Temp |
| SW-R-012 (Limit Alcohol) | Alcohol (SW-LIF-005) | REM%, HRV, Nocturnal HR, WASO |
| SW-R-014 (Morning Light) | Light Exposure (SW-LIF-003) | Circadian Phase, Melatonin, Mood |
| SW-R-020 (Wind-Down Routine) | SOL (SW-SLP-002) | Subjective Quality, Stress |
| SW-R-021 (Screen Curfew) | Screen Time (SW-LIF-004) | SOL, Melatonin, Circadian Phase |
| SW-R-022 (Cool Bedroom) | Body Temp (SW-PHY-004) | SOL, N3%, WASO |
| SW-R-024 (Bed for Sleep) | Sleep Efficiency (SW-SLP-004) | SOL, WASO |
| SW-R-030 (Daily Exercise) | Exercise (SW-LIF-006) | N3%, SOL, HRV, Mood, Weight |
| SW-R-050 (Breathing Exercise) | SOL (SW-SLP-002) | HRV, Pre-bed Stress |
| SW-R-051 (Brain Dump) | Pre-bed Stress (SW-PSY-002) | SOL, Sleep Quality |

---

## 7. Glossary

### 7.1 Sleep Architecture Terms

| Term | Plain-Language Definition | Technical Equivalent |
|------|--------------------------|---------------------|
| **Actigraphy** | A method of tracking movement using a wearable device to estimate sleep and wake patterns | Wrist-worn accelerometer-based sleep-wake inference |
| **Arousal** | A brief, abrupt shift from a deeper sleep stage to a lighter one, often without full awakening | EEG micro-arousal (≥3s shift in frequency) |
| **Apnea** | A complete pause in breathing during sleep lasting at least 10 seconds | Cessation of airflow ≥90% for ≥10s |
| **Circadian Rhythm** | Your body's internal 24-hour clock that regulates sleep, hormone release, body temperature, and other biological processes | Endogenous near-24-hour biological oscillator |
| **Chronotype** | Your natural preference for when to sleep and be active — whether you're a "morning lark" or "night owl" | Individual circadian phase preference (morningness-eveningness dimension) |
| **Delta Wave** | Slow, high-amplitude brain wave characteristic of deep sleep (N3) | EEG frequency 0.5–4 Hz, amplitude >75 μV |
| **Dim-Light Melatonin Onset (DLMO)** | The time in the evening when your body starts producing melatonin, marking the beginning of your biological night | Gold-standard marker of circadian phase; measured in saliva or plasma under dim light |
| **Glymphatic System** | The brain's waste-clearance system that mainly operates during deep sleep, flushing out metabolic byproducts including amyloid proteins | Perivascular channel-mediated CSF-interstitial fluid exchange |
| **Hypnogram** | A visual chart showing your sleep stages across the night in sequence | Time-series plot of sleep stages (W, N1, N2, N3, REM) |
| **Hypopnea** | A partial reduction in breathing during sleep, with reduced airflow accompanied by oxygen desaturation or arousal | ≥30% airflow reduction for ≥10s with ≥3–4% desaturation or arousal |
| **Microsleep** | Brief, involuntary episodes of sleep lasting seconds, often without awareness | Intrusion of sleep (3–15s) into wakefulness |
| **N1** | The lightest sleep stage — the brief transition between being awake and asleep | NREM Stage 1; theta activity (4–7 Hz) |
| **N2** | A stable, light sleep stage where sleep spindles and K-complexes appear — occupies about half of total sleep time | NREM Stage 2; sleep spindles (12–14 Hz), K-complexes |
| **N3** | Deep sleep — the most restorative stage, dominated by slow delta waves, and the stage when the brain clears waste and releases growth hormone | NREM Stage 3; delta waves (0.5–4 Hz), also called slow-wave sleep or SWS |
| **Nocturia** | Waking up during the night to urinate, a common cause of sleep fragmentation | Nighttime urination; ≥2 episodes/night is clinically significant |
| **Non-24-Hour Sleep-Wake Disorder** | A circadian disorder where the sleep-wake cycle runs longer than 24 hours, common in blind individuals | Circadian rhythm sleep-wake disorder, free-running type |
| **Parasomnia** | Undesirable physical events or experiences during sleep, such as sleepwalking, night terrors, or REM sleep behavior disorder | Abnormal behaviors, movements, emotions, or perceptions during sleep |
| **Periodic Limb Movements (PLMs)** | Repetitive, involuntary kicking or twitching of the legs during sleep, occurring in clusters | Stereotypical dorsiflexion of the ankle/great toe in series of ≥4 |
| **Phase Advance** | A shift of the circadian clock to an earlier time — like going to bed and waking earlier | Circadian phase shift to an earlier clock time |
| **Phase Delay** | A shift of the circadian clock to a later time — like going to bed and waking later | Circadian phase shift to a later clock time |
| **Polysomnography (PSG)** | An overnight sleep study conducted in a sleep lab, measuring brain waves, eye movements, muscle activity, heart rhythm, breathing, and oxygen levels | Gold-standard multi-parametric sleep assessment (EEG, EOG, EMG, ECG, respiratory, oximetry) |
| **REM (Rapid Eye Movement)** | The sleep stage characterized by rapid eye movements, dreaming, and temporary muscle paralysis — critical for emotional regulation and memory | Paradoxical sleep; desynchronized EEG, rapid eye movements, atonia |
| **REM Rebound** | An increase in REM sleep percentage above normal levels following a period of REM sleep deprivation | Compensatory increase in REM after restriction or suppression |
| **Sleep Architecture** | The natural pattern of sleep stages cycling throughout the night — like the structure of a building, but for your sleep | Cyclic organization of NREM-REM stages across a sleep episode |
| **Sleep Debt** | The cumulative effect of not getting enough sleep — like an overdrawn bank account that needs to be repaid over multiple nights | Cumulative sleep deficit relative to individual biological sleep need |
| **Sleep Efficiency** | The percentage of time in bed that you actually spend sleeping — a key measure of sleep quality | (Total Sleep Time / Time in Bed) × 100 |
| **Sleep Inertia** | The groggy, disoriented feeling upon waking that can last 15–60 minutes — your brain is coming back online | Transient post-sleep cognitive and psychomotor impairment |
| **Sleep Spindle** | A brief burst of brain activity during N2 sleep, important for memory consolidation | 12–14 Hz oscillatory activity lasting 0.5–2s on EEG |
| **Social Jetlag** | The mismatch between your body's internal clock and your social schedule — that "Monday morning" feeling of being out of sync | Circadian misalignment between biological time and social time |
| **Somnolence** | The medical term for sleepiness or drowsiness | Pathological sleep propensity |
| **WASO (Wake After Sleep Onset)** | The total time spent awake after initially falling asleep — if you wake up at 2 AM and can't fall back asleep for an hour, that counts as WASO | Cumulative wake time from first sleep onset to final awakening |
| **Zeitgeber** | (German for "time giver") — an environmental cue that synchronizes your internal circadian clock, with light being the strongest | Circadian synchronizing agent (e.g., light, meals, exercise, temperature) |

### 7.2 Physiological Terms

| Term | Plain-Language Definition |
|------|--------------------------|
| **Autonomic Nervous System (ANS)** | The automatic part of your nervous system controlling heart rate, digestion, breathing, and other functions you don't consciously control — has two branches: sympathetic (fight/flight) and parasympathetic (rest/digest) |
| **Bradycardia** | A slower-than-normal heart rate, typically below 60 beats per minute |
| **Cortisol** | Your body's main stress hormone, produced by the adrenal glands — normally highest in the morning to help you wake up and lowest at night |
| **C-Reactive Protein (CRP)** | A blood test marker of inflammation in the body — elevated levels indicate systemic inflammation |
| **Growth Hormone (GH)** | A hormone released mainly during deep sleep that supports tissue repair, muscle growth, and metabolism |
| **Heart Rate Variability (HRV)** | The natural variation in time between consecutive heartbeats — higher variability indicates a healthy, adaptable nervous system; lower variability signals stress or poor recovery |
| **HPA Axis (Hypothalamic-Pituitary-Adrenal)** | The central stress response system in your body — when activated, it triggers cortisol release; chronic activation disrupts sleep |
| **IL-6 (Interleukin-6)** | A signaling molecule (cytokine) released by the immune system that promotes inflammation — elevated in sleep deprivation |
| **Insulin Sensitivity** | How efficiently your body's cells respond to insulin to take up glucose from the blood — higher sensitivity is better; sleep loss reduces it |
| **Melatonin** | The "darkness hormone" produced by the pineal gland — it signals to your body that it's nighttime and time to prepare for sleep |
| **Norepinephrine** | A neurotransmitter and hormone involved in the fight-or-flight response — elevated at night in insomnia |
| **Parasympathetic Nervous System** | The "rest and digest" branch of your autonomic nervous system — dominant during deep sleep and relaxation; drives recovery |
| **RMSSD** | The most common measure of HRV, calculated from the time differences between successive heartbeats — reflects parasympathetic activity |
| **Sympathetic Nervous System** | The "fight or flight" branch of your autonomic nervous system — active during stress, exercise, and REM sleep |
| **Tachycardia** | A faster-than-normal heart rate, typically above 100 beats per minute at rest |
| **Vagal Tone** | The activity level of the vagus nerve, which controls the parasympathetic system — higher vagal tone means better stress recovery and sleep |

### 7.3 Clinical Terms

| Term | Plain-Language Definition |
|------|--------------------------|
| **CBT-I (Cognitive Behavioral Therapy for Insomnia)** | The gold-standard, non-drug treatment for chronic insomnia — combines sleep scheduling, stimulus control, cognitive restructuring, and relaxation techniques |
| **CPAP (Continuous Positive Airway Pressure)** | A machine that delivers a steady stream of air through a mask to keep the airway open during sleep — the first-line treatment for obstructive sleep apnea |
| **ESS (Epworth Sleepiness Scale)** | A simple questionnaire that measures how likely you are to fall asleep in 8 everyday situations — scores above 10 indicate excessive daytime sleepiness |
| **GERD (Gastroesophageal Reflux Disease)** | Chronic acid reflux where stomach acid flows back into the esophagus — often worse when lying down at night |
| **ISI (Insomnia Severity Index)** | A 7-question screening tool that measures the severity of insomnia symptoms — scores of 15 or higher suggest clinical insomnia |
| **IARC** | International Agency for Research on Cancer — classified night shift work as "probably carcinogenic to humans" (Group 2A) based on circadian disruption evidence |
| **Irlen Syndrome** | Visual processing sensitivity to certain light wavelengths — not sleep-specific; included for light sensitivity context |
| **Narcolepsy** | A chronic neurological disorder that disrupts the brain's ability to regulate sleep-wake cycles, causing overwhelming daytime sleepiness and sudden sleep attacks |
| **OSA (Obstructive Sleep Apnea)** | A condition where the throat muscles relax repeatedly during sleep, blocking the airway and causing breathing to stop and start throughout the night |
| **PHQ-9 (Patient Health Questionnaire-9)** | A widely used 9-question depression screening tool — scores of 10 or higher suggest possible major depression |
| **PLMD (Periodic Limb Movement Disorder)** | A condition involving repetitive, involuntary leg movements during sleep that can cause arousals and disrupt sleep quality |
| **PTSD (Post-Traumatic Stress Disorder)** | A mental health condition triggered by experiencing or witnessing a traumatic event — commonly involves nightmares, hypervigilance, and REM sleep disruption |
| **RLS (Restless Legs Syndrome)** | An uncontrollable urge to move the legs, usually accompanied by uncomfortable sensations — typically worse in the evening and at rest |
| **SAD (Seasonal Affective Disorder)** | A type of depression related to changes in seasons, typically starting in fall and improving in spring — linked to reduced light exposure |
| **UARS (Upper Airway Resistance Syndrome)** | A condition on the sleep-disordered breathing spectrum where the airway narrows without fully closing, causing arousals and daytime fatigue without significant oxygen desaturation |

---

## 8. Citation Strategy

### 8.1 Design Goals

Every insight shown in the SleepWise UI must be traceable to its supporting evidence within **two taps/clicks**. Users should never encounter a health claim that says "trust us" without a visible source.

### 8.2 Evidence Traceability Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                                 │
│                                                                       │
│  Sleep Insight:                                                        │
│  "Your HRV was 12% lower than your 30-day average last night.         │
│   This may reflect accumulated recovery need."                        │
│                          ┌─ [Learn why this matters]                  │
│                          │                                            │
│                          ▼                                            │
│  Context Panel:                                                        │
│  "HRV below your baseline is a sign your nervous system is still      │
│   working harder than it should be during sleep. Common causes:       │
│   • Late alcohol (you logged 2 drinks)                                │
│   • Elevated stress (you rated 7/10)                                  │
│   • Accumulated sleep debt                                             │
│                                                                       │
│   Evidence Strength: High                                              │
│   Source: Published in Sleep (2010) — meta-analysis of 1.3M subjects  │
│   ┌─ [View full citation]                                             │
│                                                                       │
│   Expanded:                                                            │
│   ┌───────────────────────────────────────────────────────────────┐   │
│   │ Cappuccio FP, D'Elia L, Strazzullo P, Miller MA. Sleep       │   │
│   │ duration and all-cause mortality. Sleep. 2010. PMID:20469800  │   │
│   │ DOI: 10.1093/sleep/33.5.585                                   │   │
│   │ ┌─ [Open in PubMed]  ┌─ [Copy citation]                      │   │
│   └───────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────┘
```

### 8.3 Citation ID System

Each scientific reference receives a permanent, unique citation ID:

```
C001 through C999 — Scientific citations (peer-reviewed literature)
G001 through G099 — Clinical practice guidelines
D001 through D099 — Internal data / user cohort studies (anonymized)
R001 through R099 — Review articles / consensus statements
```

### 8.4 Layer System (UI Evidence Depth)

| Layer | User Action | Content Displayed | Data Source |
|-------|-------------|-------------------|-------------|
| **Layer 0** | Insight appears in feed | Claim + "Evidence: High/Moderate/Emerging" badge | Evidence Engine |
| **Layer 1** | Tap "Why" or ℹ icon | 2–3 sentence plain-language explanation + context from user's own data | Evidence Engine + User Data |
| **Layer 2** | Tap "View source" | Citation title, journal, year, authors, PMID/DOI | Citation Library |
| **Layer 3** | Tap "Open source" | External link to PubMed / DOI page | External (PubMed API) |

### 8.5 Citation Metadata Schema

```json
{
  "citation_id": "C001",
  "type": "Meta-analysis",
  "domains": ["Sleep Duration", "Mortality"],
  "variables": ["TST"],
  "claims": ["SW-E-001"],
  "recommendations": ["SW-R-002"],
  "year": 2010,
  "is_gold_standard": true,
  "is_recent": false,
  "last_validated": "2024-06"
}
```

### 8.6 Lifecycle Management

| Stage | Action | Frequency |
|-------|--------|-----------|
| **Ingestion** | New citations added with full metadata | Ongoing (curated monthly) |
| **Validation** | Confirm citation still active (PMID resolution, not retracted) | Quarterly |
| **Refresh** | Re-check for newer meta-analyses that supersede existing citations | Annually |
| **Retirement** | If superseded or retracted: mark as `retired` and link to replacement | As needed |
| **Clinical Update** | When major guideline changes (e.g., AASM updates clinical practice guidelines) | Triggered by society publications |

### 8.7 Type Hierarchy in UI

The evidence badge shown in the UI is determined by the highest-level available evidence:

```
Display Priority:
  1. Clinical Practice Guideline (badge: "Guideline-Based")
  2. Meta-analysis (badge: "High Evidence — Multiple Studies")
  3. Systematic Review (badge: "High Evidence — Systematic Review")
  4. Large RCT (badge: "Strong Evidence — Clinical Trial")
  5. Multiple Cohort Studies (badge: "Moderate Evidence")
  6. Single Cohort / Case-Control (badge: "Emerging Evidence")
  7. Mechanistic / Animal (badge: "Emerging Evidence — Early Stage")
```

### 8.8 Citation Count Target

| Phase | Target Citations | Coverage |
|-------|------------------|----------|
| Launch | 40–60 | Core claims, all screening indicators |
| Phase 2 | 100–150 | All recommendations, deeper mechanistic claims |
| Phase 3 | 200–300 | All claims, edge cases, population-specific evidence |

### 8.9 Integration with Product

Each content component in the product codebase will reference:

```json
{
  "component_id": "morning_summary_hrv_card",
  "displayed_claim": "Your HRV was X% below baseline",
  "evidence_layer": {
    "primary_citations": ["C015", "C019"],
    "strength": "High",
    "confidence": "Very_High"
  }
}
```

This ensures that:
- Evidence is **not hardcoded** into UI strings
- Citation updates do not require UI code changes
- Every displayed insight is **auditable** by clinical reviewers
- The system can be **submitted for IRB review** as-is

---

## Appendix — Quick Reference

| Section | Key Count |
|---------|-----------|
| Variables Defined | 36 (26 core + 10 derived/composite) |
| Domains | 7 (with subdomains) |
| Body Systems | 7 |
| Evidence Statements | 10 (representative; library expandable) |
| Recommendations | 36 (6 categories) |
| Knowledge Graph Paths | 4 core causal chains |
| Glossary Terms | 45 |
| Citation Strategy Layers | 4 |

---

*This document is the scientific foundation of SleepWise. Every variable, claim, recommendation, and relationship defined here will map directly into the application's data models, API responses, and user-facing content. All evidence is traceable. All recommendations are actionable. All statements are defensible.*

*Next step: Convert this into structured JSON schemas for database implementation and begin citation library population.*
