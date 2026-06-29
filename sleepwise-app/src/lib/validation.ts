import { z } from 'zod';

export const emailSchema = z
  .string()
  .email('Invalid email address')
  .max(255, 'Email must be fewer than 256 characters');

export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format');

export const metricSchema = z
  .number()
  .min(0, 'Metric must be non-negative')
  .max(1000, 'Metric exceeds maximum allowed value');

/**
 * Validate data against a Zod schema and return the parsed value,
 * throwing the first validation error message on failure.
 */
export function validateOrThrow<T>(schema: z.ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const first = result.error.errors[0];
    throw new Error(first?.message ?? 'Validation failed');
  }
  return result.data;
}
