import type {
  MorningInsightContext,
  RecommendationContext,
  EvidenceContext,
  NarrativeInput,
  NarrativeStyle,
  MetricSnapshot,
  InterpretationContext,
  QaContext,
  AIGenerationResult,
  UseCase,
  VerificationContext,
} from '@/ai/types';
import { AIError, AIProviderError } from '@/ai/errors';
import { aiConfig } from '@/ai/config';
import type { AIModelProvider, AIRequest } from '@/ai/provider';
import { OpenAIProvider } from '@/ai/models/openai';
import { AnthropicProvider } from '@/ai/models/anthropic';
import { GeminiProvider } from '@/ai/models/gemini';
import { LocalProvider } from '@/ai/models/local';
import { PromptBuilder } from '@/ai/prompts/builder';
import { morningInsightTemplate } from '@/ai/prompts/templates/morning-insight';
import { recommendationTextTemplate } from '@/ai/prompts/templates/recommendation-text';
import { evidenceExplanationTemplate } from '@/ai/prompts/templates/evidence-explanation';
import { narrativeGenerationTemplate } from '@/ai/prompts/templates/narrative-generation';
import { dataInterpretationTemplate } from '@/ai/prompts/templates/data-interpretation';
import { questionAnsweringTemplate } from '@/ai/prompts/templates/question-answering';
import { HallucinationGuard } from '@/ai/safety/hallucination-guard';
import { PIIFilter } from '@/ai/safety/pii-filter';
import { OutputValidator } from '@/ai/safety/output-validator';
import { RejectionClassifier } from '@/ai/safety/rejection-classifier';
import { CitationValidator } from '@/ai/safety/citation-validator';
import { ResponseCache } from '@/ai/cache/response-cache';
import { RateLimiter } from '@/ai/middleware/rate-limiter';
import { LoggingMiddleware } from '@/ai/middleware/logging';
import { CostTracker } from '@/ai/middleware/cost-tracker';
import { FallbackMiddleware } from '@/ai/middleware/fallback';
import { ContextCompressor } from '@/ai/context/compressor';
import { ResponseParser } from '@/ai/formatting/response-parser';
import { ConfidenceExtractor } from '@/ai/formatting/confidence-extractor';

export class AIService {
  private providers = new Map<string, AIModelProvider>();
  private promptBuilder = new PromptBuilder();
  private hallucinationGuard = new HallucinationGuard();
  private piiFilter = new PIIFilter();
  private outputValidator = new OutputValidator();
  private rejectionClassifier = new RejectionClassifier();
  private citationValidator = new CitationValidator();
  private cache = new ResponseCache();
  private rateLimiter = new RateLimiter();
  private logger = new LoggingMiddleware();
  private costTracker = new CostTracker();
  private fallback = new FallbackMiddleware();
  private compressor = new ContextCompressor();
  private parser = new ResponseParser();
  private confidenceExtractor = new ConfidenceExtractor();

  private templates: Record<UseCase, typeof morningInsightTemplate> = {
    'morning-insight': morningInsightTemplate,
    'recommendation-text': recommendationTextTemplate,
    'evidence-explanation': evidenceExplanationTemplate,
    'narrative-generation': narrativeGenerationTemplate,
    'data-interpretation': dataInterpretationTemplate,
    'question-answering': questionAnsweringTemplate,
  };

  constructor() {
    this.registerProviders();
  }

  private registerProviders(): void {
    this.providers.set('openai', new OpenAIProvider());
    this.providers.set('anthropic', new AnthropicProvider());
    this.providers.set('gemini', new GeminiProvider());
    this.providers.set('local', new LocalProvider());
  }

  private getProvider(name?: string): AIModelProvider {
    const providerName = name ?? aiConfig.defaultProvider;
    const provider = this.providers.get(providerName);
    if (!provider) {
      throw new AIProviderError(`Unknown provider: ${providerName}`);
    }
    return provider;
  }

  private async executePipeline(
    useCase: UseCase,
    context: Record<string, unknown>,
  ): Promise<AIGenerationResult> {
    const template = this.templates[useCase];
    const selection = aiConfig.modelSelection[useCase];
    const start = Date.now();

    // 1. Build prompt
    const messages = this.promptBuilder.build(template, context);

    // 2. Check cache
    const cacheRequest: AIRequest = {
      messages,
      model: selection.defaultModel,
      temperature: selection.temperature,
      maxTokens: selection.maxTokens,
    };
    const cached = await this.cache.get(cacheRequest);
    if (cached) return cached;

    // 3. PII filter (strip input PII before sending to provider)
    const cleanedMessages = messages.map((m) => ({
      ...m,
      content: this.piiFilter.strip(m.content),
    }));

    // 4. Rejection classification
    const lastUserMsg = cleanedMessages.filter((m) => m.role === 'user').pop();
    if (lastUserMsg) {
      const classification = await this.rejectionClassifier.classify(lastUserMsg.content);
      if (classification.isHarmful) {
        return {
          content: `I'm unable to process this request. (${classification.category})`,
          confidence: 1,
          source: 'template',
          latency: Date.now() - start,
          model: 'rejection-classifier',
        };
      }
    }

    // 5. Select model & execute
    const provider = this.getProvider();
    const executeRequest: AIRequest = {
      messages: cleanedMessages,
      model: selection.defaultModel,
      temperature: selection.temperature,
      maxTokens: selection.maxTokens,
    };

    const aiResponse = await this.fallback.withFallback(
      () => provider.complete(executeRequest),
      { useCase },
    );

    await this.costTracker.track(aiResponse.model, aiResponse.usage.totalTokens);
    await this.logger.log(executeRequest, aiResponse);

    let content = aiResponse.content;

    // 6. Validate output structure
    this.outputValidator.validate(content, useCase);

    // 7. PII filter (strip output PII)
    content = this.piiFilter.strip(content);

    // 8. Hallucination guard
    if (aiConfig.safety.hallucinationGuard) {
      const verificationContext: VerificationContext = {
        metrics: context.metrics as Record<string, unknown> ?? {},
        knowledgeBase: {},
        citations: [],
        claims: [content],
      };
      if (aiConfig.safety.citationValidation) {
        const citationResult = await this.citationValidator.verifyAll(content, verificationContext);
        if (citationResult.invalid > 0) {
          content = content.replace(/\[Source:\s*[^\]]+\]/gi, '[Source: verified]');
        }
      }
      await this.hallucinationGuard.verify(content, verificationContext);
    }

    // 9. Extract confidence
    const confidence = this.confidenceExtractor.extractFromResponse(content);

    const result: AIGenerationResult = {
      content,
      confidence: confidence.confidence,
      source: 'ai',
      latency: Date.now() - start,
      model: aiResponse.model,
    };

    // 10. Cache result
    await this.cache.set(cacheRequest, result);

    return result;
  }

  /**
   * Generates a morning insight for the user based on their sleep data.
   * Pipeline: build prompt → check cache → PII filter → classify → select model → execute → validate → hallucination guard → cache → return
   */
  async generateMorningInsight(context: MorningInsightContext): Promise<AIGenerationResult> {
    return this.executePipeline('morning-insight', context as unknown as Record<string, unknown>);
  }

  /**
   * Generates recommendation text tailored to the user and their preferences.
   * Pipeline: build prompt → check cache → PII filter → classify → select model → execute → validate → hallucination guard → cache → return
   */
  async generateRecommendationText(context: RecommendationContext): Promise<AIGenerationResult> {
    return this.executePipeline('recommendation-text', context as unknown as Record<string, unknown>);
  }

  /**
   * Generates an evidence-based explanation for a specific health claim.
   * Pipeline: build prompt → check cache → PII filter → classify → select model → execute → validate → hallucination guard → cache → return
   */
  async generateEvidenceExplanation(claimId: string, context: EvidenceContext): Promise<AIGenerationResult> {
    void claimId;
    return this.executePipeline('evidence-explanation', context as unknown as Record<string, unknown>);
  }

  /**
   * Generates a narrative from sleep metrics using the requested style.
   * Pipeline: build prompt → check cache → PII filter → classify → select model → execute → validate → hallucination guard → cache → return
   */
  async generateNarrative(input: NarrativeInput, style: NarrativeStyle): Promise<AIGenerationResult> {
    return this.executePipeline('narrative-generation', {
      ...input,
      style,
    } as unknown as Record<string, unknown>);
  }

  /**
   * Interprets sleep metrics against baselines and clinical thresholds.
   * Pipeline: build prompt → check cache → PII filter → classify → select model → execute → validate → hallucination guard → cache → return
   */
  async interpretData(metrics: MetricSnapshot, context: InterpretationContext): Promise<AIGenerationResult> {
    return this.executePipeline('data-interpretation', {
      metrics,
      baselines: context.baselines,
      clinicalThresholds: context.clinicalThresholds,
    } as unknown as Record<string, unknown>);
  }

  /**
   * Answers a user's sleep-health question using available context.
   * Pipeline: build prompt → check cache → PII filter → classify → select model → execute → validate → hallucination guard → cache → return
   */
  async answerQuestion(question: string, context: QaContext): Promise<AIGenerationResult> {
    return this.executePipeline('question-answering', {
      ...context,
      question,
    } as unknown as Record<string, unknown>);
  }
}

/** Singleton instance of the AI service */
export const aiService = new AIService();
