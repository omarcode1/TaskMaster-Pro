import { TaskNotFoundError } from '../../domain/errors/TaskNotFoundError';
import { TaskRepository } from '../../domain/repositories/TaskRepository';

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  /**
   * Deletes a task by id or throws {@link TaskNotFoundError}.
   */
  async execute(taskId: number): Promise<void> {
    const existing = await this.taskRepository.findById(taskId);
    if (!existing) {
      throw new TaskNotFoundError(taskId);
    }
    await this.taskRepository.delete(taskId);
  }
}
