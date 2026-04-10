"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTaskUseCase = void 0;
const TaskNotFoundError_1 = require("../../domain/errors/TaskNotFoundError");
const taskToResponseDto_1 = require("../mappers/taskToResponseDto");
class UpdateTaskUseCase {
    taskRepository;
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Applies a partial update to an existing task.
     */
    async execute(taskId, dto) {
        const existing = await this.taskRepository.findById(taskId);
        if (!existing) {
            throw new TaskNotFoundError_1.TaskNotFoundError(taskId);
        }
        const task = await this.taskRepository.update(taskId, {
            title: dto.title,
            description: dto.description,
            status: dto.status,
        });
        return (0, taskToResponseDto_1.taskToResponseDto)(task);
    }
}
exports.UpdateTaskUseCase = UpdateTaskUseCase;
//# sourceMappingURL=UpdateTaskUseCase.js.map