import { ValidationError } from 'class-validator';

/**
 * Carries class-validator failures to the global error handler (HTTP 400).
 */
export class ValidationRequestError extends Error {
  constructor(public readonly errors: ValidationError[]) {
    super('Validation failed');
    this.name = 'ValidationRequestError';
  }
}
