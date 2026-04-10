"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTaskUseCase = void 0;
const TaskStatus_1 = require("../../domain/value-objects/TaskStatus");
const taskToResponseDto_1 = require("../mappers/taskToResponseDto");
class CreateTaskUseCase {
    taskRepository;
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Persists a new task and returns its API representation.
     */
    async execute(dto) {
        const task = await this.taskRepository.create({
            title: dto.title,
            description: dto.description ?? null,
            status: dto.status ?? TaskStatus_1.TaskStatus.PENDING,
        });
        return (0, taskToResponseDto_1.taskToResponseDto)(task);
    }
}
exports.CreateTaskUseCase = CreateTaskUseCase;
//# sourceMappingURL=CreateTaskUseCase.js.map