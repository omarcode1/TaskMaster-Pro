"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaTaskRepository = void 0;
const client_1 = require("@prisma/client");
const Task_1 = require("../../domain/entities/Task");
const TaskStatus_1 = require("../../domain/value-objects/TaskStatus");
function toDomainStatus(status) {
    return status === client_1.TaskStatus.COMPLETED
        ? TaskStatus_1.TaskStatus.COMPLETED
        : TaskStatus_1.TaskStatus.PENDING;
}
function toPrismaStatus(status) {
    return status === TaskStatus_1.TaskStatus.COMPLETED
        ? client_1.TaskStatus.COMPLETED
        : client_1.TaskStatus.PENDING;
}
/**
 * Prisma-backed implementation of {@link TaskRepository}.
 */
class PrismaTaskRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    toDomain(row) {
        return Task_1.Task.fromPrimitives({
            id: row.id,
            title: row.title,
            description: row.description,
            status: toDomainStatus(row.status),
            createdAt: row.createdAt,
        });
    }
    async findMany(filter) {
        const where = filter?.status !== undefined
            ? { status: toPrismaStatus(filter.status) }
            : {};
        const rows = await this.prisma.task.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });
        return rows.map((r) => this.toDomain(r));
    }
    async findById(id) {
        const row = await this.prisma.task.findUnique({ where: { id } });
        return row ? this.toDomain(row) : null;
    }
    async create(input) {
        const row = await this.prisma.task.create({
            data: {
                title: input.title,
                description: input.description,
                status: toPrismaStatus(input.status),
            },
        });
        return this.toDomain(row);
    }
    async update(id, input) {
        const data = {};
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
    async delete(id) {
        await this.prisma.task.delete({ where: { id } });
    }
}
exports.PrismaTaskRepository = PrismaTaskRepository;
//# sourceMappingURL=PrismaTaskRepository.js.map