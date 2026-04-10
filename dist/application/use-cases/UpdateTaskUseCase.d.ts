import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { UpdateTaskDto } from '../dtos/UpdateTaskDto';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
export declare class UpdateTaskUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    /**
     * Applies a partial update to an existing task.
     */
    execute(taskId: number, dto: UpdateTaskDto): Promise<TaskResponseDto>;
}
//# sourceMappingURL=UpdateTaskUseCase.d.ts.map