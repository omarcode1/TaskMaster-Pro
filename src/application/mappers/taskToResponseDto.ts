import { Task } from '../../domain/entities/Task';
import { TaskResponseDto } from '../dtos/TaskResponseDto';

/**
 * Maps a domain task to the public API shape (ISO date string).
 */
export function taskToResponseDto(task: Task): TaskResponseDto {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status,
    createdAt: task.createdAt.toISOString(),
  };
}
