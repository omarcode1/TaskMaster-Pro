"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteTaskUseCase = void 0;
const TaskNotFoundError_1 = require("../../domain/errors/TaskNotFoundError");
class DeleteTaskUseCase {
    taskRepository;
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Deletes a task by id or throws {@link TaskNotFoundError}.
     */
    async execute(taskId) {
        const existing = await this.taskRepository.findById(taskId);
        if (!existing) {
            throw new TaskNotFoundError_1.TaskNotFoundError(taskId);
        }
        await this.taskRepository.delete(taskId);
    }
}
exports.DeleteTaskUseCase = DeleteTaskUseCase;
//# sourceMappingURL=DeleteTaskUseCase.js.map