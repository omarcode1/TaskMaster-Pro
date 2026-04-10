import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { ListTasksQueryDto } from '../dtos/ListTasksQueryDto';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
export declare class ListTasksUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    /**
     * Lists tasks, optionally filtered by {@link ListTasksQueryDto.status} at the database layer.
     */
    execute(query?: ListTasksQueryDto): Promise<TaskResponseDto[]>;
}
//# sourceMappingURL=ListTasksUseCase.d.ts.map