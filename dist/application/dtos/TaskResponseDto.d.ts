import { TaskStatus } from '../../domain/value-objects/TaskStatus';
/**
 * API representation of a task returned to clients.
 */
export interface TaskResponseDto {
    id: number;
    title: string;
    description: string | null;
    status: TaskStatus;
    createdAt: string;
}
//# sourceMappingURL=TaskResponseDto.d.ts.map