import { TaskRepository } from '../../domain/repositories/TaskRepository';
export declare class DeleteTaskUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    /**
     * Deletes a task by id or throws {@link TaskNotFoundError}.
     */
    execute(taskId: number): Promise<void>;
}
//# sourceMappingURL=DeleteTaskUseCase.d.ts.map