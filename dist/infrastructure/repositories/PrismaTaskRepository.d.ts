import { PrismaClient } from '@prisma/client';
import { Task } from '../../domain/entities/Task';
import { TaskListFilter, TaskRepository } from '../../domain/repositories/TaskRepository';
import { TaskStatus } from '../../domain/value-objects/TaskStatus';
/**
 * Prisma-backed implementation of {@link TaskRepository}.
 */
export declare class PrismaTaskRepository implements TaskRepository {
    private readonly prisma;
    constructor(prisma: PrismaClient);
    private toDomain;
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
//# sourceMappingURL=PrismaTaskRepository.d.ts.map