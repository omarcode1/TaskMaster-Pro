import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { CreateTaskDto } from '../dtos/CreateTaskDto';
import { TaskResponseDto } from '../dtos/TaskResponseDto';
export declare class CreateTaskUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    /**
     * Persists a new task and returns its API representation.
     */
    execute(dto: CreateTaskDto): Promise<TaskResponseDto>;
}
//# sourceMappingURL=CreateTaskUseCase.d.ts.map