import {
  PrismaClient,
  Task as PrismaTask,
  TaskStatus as PrismaTaskStatus,
} from '@prisma/client';
import { Task } from '../../domain/entities/Task';
import {
  TaskListFilter,
  TaskRepository,
} from '../../domain/repositories/TaskRepository';
import { TaskStatus } from '../../domain/value-objects/TaskStatus';

function toDomainStatus(status: PrismaTaskStatus): TaskStatus {
  return status === PrismaTaskStatus.COMPLETED
    ? TaskStatus.COMPLETED
    : TaskStatus.PENDING;
}

function toPrismaStatus(status: TaskStatus): PrismaTaskStatus {
  return status === TaskStatus.COMPLETED
    ? PrismaTaskStatus.COMPLETED
    : PrismaTaskStatus.PENDING;
}

/**
 * Prisma-backed implementation of {@link TaskRepository}.
 */
export class PrismaTaskRepository implements TaskRepository {
  constructor(private readonly prisma: PrismaClient) {}

  private toDomain(row: PrismaTask): Task {
    return Task.fromPrimitives({
      id: row.id,
      title: row.title,
      description: row.description,
      status: toDomainStatus(row.status),
      createdAt: row.createdAt,
    });
  }

  async findMany(filter?: TaskListFilter): Promise<Task[]> {
    const where =
      filter?.status !== undefined
        ? { status: toPrismaStatus(filter.status) }
        : {};
    const rows = await this.prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return rows.map((r) => this.toDomain(r));
  }

  async findById(id: number): Promise<Task | null> {
    const row = await this.prisma.task.findUnique({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async create(input: {
    title: string;
    description: string | null;
    status: TaskStatus;
  }): Promise<Task> {
    const row = await this.prisma.task.create({
      data: {
        title: input.title,
        description: input.description,
        status: toPrismaStatus(input.status),
      },
    });
    return this.toDomain(row);
  }

  async update(
    id: number,
    input: {
      title?: string;
      description?: string | null;
      status?: TaskStatus;
    },
  ): Promise<Task> {
    const data: {
      title?: string;
      description?: string | null;
      status?: PrismaTaskStatus;
    } = {};
    if (input.title !== undefined) {
      data.title = input.title;
    }
    if (input.description !== undefined) {
      data.description = input.description;
    }
    if (input.status !== undefined) {
      data.status = toPrismaStatus(input.status);
    }
    const row = await this.prisma.task.update({
      where: { id },
      data,
    });
    return this.toDomain(row);
  }

  async delete(id: number): Promise<void> {
    await this.prisma.task.delete({ where: { id } });
  }
}
