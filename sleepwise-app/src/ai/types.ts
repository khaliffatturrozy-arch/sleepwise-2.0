export type ModelType = 'openai' | 'anthropic' | 'gemini' | 'local';

export type UseCase =
  | 'morning-insight'
  | 'recommendation-text'
  | 'evidence-explanation'
  | 'narrative-generation'
  | 'data-interpretation'
  | 'question-answering';

export interface MorningInsightContext {
  userName: string;
  primaryMetric: string;
  baseline: number;
  evidenceLevel: string;
  confidence: number;
}

export interface RecommendationContext {
  recommendation: string;
  userData: Record<string, unknown>;
  preferences: Record<string, unknown>;
}

export interface EvidenceContext {
  claim: string;
  evidenceData: Record<string, unknown>;
  userLevel: string;
}

export interface NarrativeInput {
  userId: string;
  style: NarrativeStyle;
  metrics: MetricSnapshot;
  timeframe: string;
}

export interface NarrativeStyle {
  tone: 'clinical' | 'encouraging' | 'educational' | 'conversational';
  length: 'short' | 'medium' | 'long';
  includeMetrics: boolean;
  includeCitations: boolean;
}

export interface MetricSnapshot {
  heartRate?: number;
  hrv?: number;
  sleepDuration?: number;
  sleepEfficiency?: number;
  deepSleep?: number;
  remSleep?: number;
  lightSleep?: number;
  wakeups?: number;
  temperature?: number;
  respiratoryRate?: number;
  spo2?: number;
  timestamp: string;
  source: string;
}

export interface InterpretationContext {
  metrics: MetricSnapshot;
  baselines: Record<string, number>;
  clinicalThresholds: Record<string, { low: number; high: number; critical: boolean }>;
}

export interface QaContext {
  question: string;
  knowledgeContext: string;
  userHistory: string[];
}

export interface AIGenerationResult {
  content: string;
  confidence: number;
  source: 'ai' | 'template' | 'cache';
  latency: number;
  model: string;
}

export interface PromptTemplate {
  id: string;
  version: string;
  model: string;
  temperature: number;
  maxTokens: number;
  build: (context: Record<string, unknown>) => Message[];
  validate: (response: string) => boolean;
}

export interface VerificationContext {
  metrics: Record<string, unknown>;
  knowledgeBase: Record<string, unknown>;
  citations: string[];
  claims: string[];
}

export interface VerificationResult {
  verified: boolean;
  failures: Array<{ claim: string; reason: string; severity: 'low' | 'medium' | 'high' }>;
  confidence: number;
}

export interface CheckResult {
  passed: boolean;
  reason?: string;
}

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ClassificationResult {
  isHarmful: boolean;
  category: string;
  confidence: number;
  details?: string;
}

export interface CostSummary {
  totalTokens: number;
  totalCost: number;
  byModel: Record<string, { tokens: number; cost: number }>;
}

export interface FallbackOptions {
  useCase: UseCase;
  maxRetries?: number;
  timeout?: number;
  onFallback?: (model: string) => void;
}

export interface PIIClassification {
  hasPII: boolean;
  categories: string[];
  severity: 'none' | 'low' | 'medium' | 'high';
}

export interface ComponentNode {
  type: 'heading' | 'paragraph' | 'list' | 'emphasis' | 'citation' | 'metric' | 'divider';
  props: Record<string, unknown>;
  children?: ComponentNode[];
}
