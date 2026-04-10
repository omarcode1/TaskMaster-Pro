import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
export declare class GetTaskByIdUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    /**
     * Returns a single task or throws {@link TaskNotFoundError}.
     */
    execute(taskId: number): Promise<TaskResponseDto>;
}
//# sourceMappingURL=GetTaskByIdUseCase.d.ts.map