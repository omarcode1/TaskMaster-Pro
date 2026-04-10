import { DomainError } from './DomainError';
/**
 * Thrown when a task cannot be found by id.
 */
export declare class TaskNotFoundError extends DomainError {
    readonly taskId: number;
    constructor(taskId: number);
}
//# sourceMappingURL=TaskNotFoundError.d.ts.map