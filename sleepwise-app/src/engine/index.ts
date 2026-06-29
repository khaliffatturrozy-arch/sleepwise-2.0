/**
 * Engine registry for the SleepWise health intelligence platform.
 * Provides registration and lookup of engines, as well as pipeline execution.
 */

import { Engine } from '@/engine/types';
import { EngineError, EngineExecutionError } from '@/engine/errors';

export interface PipelineStep<T> {
  name: string;
  engineName: string;
  input: T;
}

/**
 * Registry that manages engine instances and supports pipeline execution.
 */
export class EngineRegistry {
  private engines: Map<string, Engine<any, any>> = new Map();

  /**
   * Register an engine with the registry.
   * @param engine - The engine instance to register
   */
  register(engine: Engine<any, any>): void {
    if (this.engines.has(engine.name)) {
      throw new EngineError(`Engine "${engine.name}" is already registered`, 'ENGINE_ALREADY_REGISTERED');
    }
    this.engines.set(engine.name, engine);
  }

  /**
   * Retrieve a registered engine by name.
   * @param name - The engine name
   * @returns The engine instance
   */
  get<T>(name: string): Engine<T, any> {
    const engine = this.engines.get(name);
    if (!engine) {
      throw new EngineError(`Engine "${name}" not found`, 'ENGINE_NOT_FOUND');
    }
    return engine as Engine<T, any>;
  }

  /**
   * Get all registered engines.
   * @returns Array of all engine instances
   */
  getAll(): Engine<any, any>[] {
    return Array.from(this.engines.values());
  }

  /**
   * Execute a pipeline of steps sequentially, passing each output as input to the next step.
   * @param pipeline - Array of pipeline steps to execute in order
   * @returns The final output of the pipeline
   */
  async executePipeline<T>(pipeline: PipelineStep<T>[]): Promise<T> {
    if (pipeline.length === 0) {
      throw new EngineError('Pipeline must contain at least one step', 'EMPTY_PIPELINE');
    }

    let result: any = pipeline[0].input;

    for (const step of pipeline) {
      const engine = this.get(step.engineName);

      if (engine.validate) {
        const validation = engine.validate(result);
        if (!validation.valid) {
          throw new EngineExecutionError(
            `Pipeline step "${step.name}" validation failed: ${validation.errors.map(e => e.message).join(', ')}`,
          );
        }
      }

      result = await engine.execute(result);
    }

    return result as T;
  }
}

/** Singleton engine registry instance */
export const engineRegistry = new EngineRegistry();
