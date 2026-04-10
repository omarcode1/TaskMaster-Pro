import { TaskNotFoundError } from '../../domain/errors/TaskNotFoundError';
import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { UpdateTaskDto } from '../dtos/UpdateTaskDto';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
import { taskToResponseDto } from '../mappers/taskToResponseDto';

export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  /**
   * Applies a partial update to an existing task.
   */
  async execute(taskId: number, dto: UpdateTaskDto): Promise<TaskResponseDto> {
    const existing = await this.taskRepository.findById(taskId);
    if (!existing) {
      throw new TaskNotFoundError(taskId);
    }
    const task = await this.taskRepository.update(taskId, {
      title: dto.title,
      description: dto.description,
      status: dto.status,
    });
    return taskToResponseDto(task);
  }
}
