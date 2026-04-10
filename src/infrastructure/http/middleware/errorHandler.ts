import { ValidationError } from 'class-validator';
import { NextFunction, Request, Response } from 'express';
import { DomainError } from '../../../domain/errors/DomainError';
import { TaskNotFoundError } from '../../../domain/errors/TaskNotFoundError';
import { ValidationRequestError } from '../errors/ValidationRequestError';

function flattenValidationErrors(errors: ValidationError[]): Array<{
  field: string;
  messages: string[];
}> {
  const out: Array<{ field: string; messages: string[] }> = [];
  const walk = (e: ValidationError, prefix: string): void => {
    const field = prefix ? `${prefix}.${e.property}` : e.property;
    if (e.constraints) {
      out.push({ field, messages: Object.values(e.constraints) });
    }
    if (e.children?.length) {
      for (const child of e.children) {
        walk(child, field);
      }
    }
  };
  for (const e of errors) {
    walk(e, '');
  }
  return out;
}

/**
 * Maps domain and validation errors to JSON responses; unknown errors become 500.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err instanceof ValidationRequestError) {
    res.status(400).json({
      error: 'Validation failed',
      details: flattenValidationErrors(err.errors),
    });
    return;
  }

  if (err instanceof TaskNotFoundError) {
    res.status(404).json({ error: err.message });
    return;
  }

  if (err instanceof DomainError) {
    res.status(400).json({ error: err.message });
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}
