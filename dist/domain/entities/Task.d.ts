import { TaskStatus } from '../value-objects/TaskStatus';
export interface TaskPrimitives {
    id: number;
    title: string;
    description: string | null;
    status: TaskStatus;
    createdAt: Date;
}
/**
 * Task aggregate root — constructed via {@link Task.fromPrimitives}.
 */
export declare class Task {
    readonly id: number;
    readonly title: string;
    readonly description: string | null;
    readonly status: TaskStatus;
    readonly createdAt: Date;
    private constructor();
    /**
     * Rehydrates a task from persistence or transport primitives.
     */
    static fromPrimitives(props: TaskPrimitives): Task;
}
//# sourceMappingURL=Task.d.ts.map