import { TaskStatus } from '../../domain/value-objects/TaskStatus';
/**
 * Partial update for a task (all fields optional).
 */
export declare class UpdateTaskDto {
    title?: string;
    description?: string | null;
    status?: TaskStatus;
}
//# sourceMappingURL=UpdateTaskDto.d.ts.map