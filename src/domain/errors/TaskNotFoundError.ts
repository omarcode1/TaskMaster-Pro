import { DomainError } from './DomainError';

/**
 * Thrown when a task cannot be found by id.
 */
export class TaskNotFoundError extends DomainError {
  constructor(public readonly taskId: number) {
    super(`Task with id ${taskId} not found`);
  }
}
