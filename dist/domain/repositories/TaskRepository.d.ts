import { Task } from '../entities/Task';
import { TaskStatus } from '../value-objects/TaskStatus';
/**
 * Optional filters when listing tasks (e.g. by status).
 */
export interface TaskListFilter {
    status?: TaskStatus;
}
/**
 * Persistence port for tasks.
 */
export interface TaskRepository {
    findMany(filter?: TaskListFilter): Promise<Task[]>;
    findById(id: number): Promise<Task | null>;
    create(input: {
        title: string;
        description: string | null;
        status: TaskStatus;
    }): Promise<Task>;
    update(id: number, input: {
        title?: string;
        description?: string | null;
        status?: TaskStatus;
    }): Promise<Task>;
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=TaskRepository.d.ts.map