import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { TaskStatus } from '../../domain/value-objects/TaskStatus';
import { CreateTaskDto } from '../dtos/CreateTaskDto';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
import { taskToResponseDto } from '../mappers/taskToResponseDto';

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  /**
   * Persists a new task and returns its API representation.
   */
  async execute(dto: CreateTaskDto): Promise<TaskResponseDto> {
    const task = await this.taskRepository.create({
      title: dto.title,
      description: dto.description ?? null,
      status: dto.status ?? TaskStatus.PENDING,
    });
    return taskToResponseDto(task);
  }
}
