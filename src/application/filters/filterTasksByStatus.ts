import { Task } from '../../domain/entities/Task';
import { TaskStatus } from '../../domain/value-objects/TaskStatus';

/**
 * Filters an in-memory list of tasks by status (e.g. tests or cached lists).
 * For HTTP listing with persistence, prefer {@link ListTasksUseCase} with {@link ListTasksQueryDto}.
 */
export function filterTasksByStatus(tasks: readonly Task[], status: TaskStatus): Task[] {
  return tasks.filter((t) => t.status === status);
}
