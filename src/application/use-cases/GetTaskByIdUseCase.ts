import { TaskNotFoundError } from '../../domain/errors/TaskNotFoundError';
import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
import { taskToResponseDto } from '../mappers/taskToResponseDto';

export class GetTaskByIdUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  /**
   * Returns a single task or throws {@link TaskNotFoundError}.
   */
  async execute(taskId: number): Promise<TaskResponseDto> {
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      throw new TaskNotFoundError(taskId);
    }
    return taskToResponseDto(task);
  }
}
