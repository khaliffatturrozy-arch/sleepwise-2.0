/**
 * Engine error classes for the SleepWise health intelligence platform.
 * All errors extend EngineError and carry a machine-readable code and optional details.
 */

export class EngineError extends Error {
  public readonly name: string;
  public readonly code: string;
  public readonly details?: Record<string, unknown>;

  constructor(message: string, code: string = 'ENGINE_ERROR', details?: Record<string, unknown>) {
    super(message);
    this.name = 'EngineError';
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, EngineError.prototype);
  }
}

export class EngineExecutionError extends EngineError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'ENGINE_EXECUTION_ERROR', details);
    this.name = 'EngineExecutionError';
    Object.setPrototypeOf(this, EngineExecutionError.prototype);
  }
}

export class EngineValidationError extends EngineError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'ENGINE_VALIDATION_ERROR', details);
    this.name = 'EngineValidationError';
    Object.setPrototypeOf(this, EngineValidationError.prototype);
  }
}

export class ConfidenceTooLowError extends EngineError {
  constructor(message: string = 'Confidence level is too low for this operation', details?: Record<string, unknown>) {
    super(message, 'CONFIDENCE_TOO_LOW', details);
    this.name = 'ConfidenceTooLowError';
    Object.setPrototypeOf(this, ConfidenceTooLowError.prototype);
  }
}

export class KnowledgeNotFoundError extends EngineError {
  constructor(message: string = 'Knowledge record not found', details?: Record<string, unknown>) {
    super(message, 'KNOWLEDGE_NOT_FOUND', details);
    this.name = 'KnowledgeNotFoundError';
    Object.setPrototypeOf(this, KnowledgeNotFoundError.prototype);
  }
}

export class EngineTimeoutError extends EngineError {
  constructor(message: string = 'Engine execution timed out', details?: Record<string, unknown>) {
    super(message, 'ENGINE_TIMEOUT', details);
    this.name = 'EngineTimeoutError';
    Object.setPrototypeOf(this, EngineTimeoutError.prototype);
  }
}
