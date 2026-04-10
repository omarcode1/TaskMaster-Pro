import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { ListTasksQueryDto } from '../dtos/ListTasksQueryDto';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
import { taskToResponseDto } from '../mappers/taskToResponseDto';

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  /**
   * Lists tasks, optionally filtered by {@link ListTasksQueryDto.status} at the database layer.
   */
  async execute(query?: ListTasksQueryDto): Promise<TaskResponseDto[]> {
    const tasks = await this.taskRepository.findMany({
      status: query?.status,
    });
    return tasks.map(taskToResponseDto);
  }
}
