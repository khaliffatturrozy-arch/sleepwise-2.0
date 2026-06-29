export class AIError extends Error {
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, code: string = 'AI_ERROR', details?: unknown) {
    super(message);
    this.name = 'AIError';
    this.code = code;
    this.details = details;
  }
}

export class AIProviderError extends AIError {
  constructor(message: string, details?: unknown) {
    super(message, 'AI_PROVIDER_ERROR', details);
    this.name = 'AIProviderError';
  }
}

export class AITimeoutError extends AIError {
  constructor(message: string = 'AI provider request timed out', details?: unknown) {
    super(message, 'AI_TIMEOUT_ERROR', details);
    this.name = 'AITimeoutError';
  }
}

export class AIValidationError extends AIError {
  constructor(message: string, details?: unknown) {
    super(message, 'AI_VALIDATION_ERROR', details);
    this.name = 'AIValidationError';
  }
}

export class AIHallucinationDetectedError extends AIError {
  constructor(message: string, details?: unknown) {
    super(message, 'AI_HALLUCINATION_DETECTED', details);
    this.name = 'AIHallucinationDetectedError';
  }
}

export class AITooManyRequestsError extends AIError {
  constructor(message: string = 'Too many AI requests', details?: unknown) {
    super(message, 'AI_TOO_MANY_REQUESTS', details);
    this.name = 'AITooManyRequestsError';
  }
}
