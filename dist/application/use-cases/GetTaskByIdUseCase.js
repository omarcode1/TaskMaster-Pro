"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetTaskByIdUseCase = void 0;
const TaskNotFoundError_1 = require("../../domain/errors/TaskNotFoundError");
const taskToResponseDto_1 = require("../mappers/taskToResponseDto");
class GetTaskByIdUseCase {
    taskRepository;
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Returns a single task or throws {@link TaskNotFoundError}.
     */
    async execute(taskId) {
        const task = await this.taskRepository.findById(taskId);
        if (!task) {
            throw new TaskNotFoundError_1.TaskNotFoundError(taskId);
        }
        return (0, taskToResponseDto_1.taskToResponseDto)(task);
    }
}
exports.GetTaskByIdUseCase = GetTaskByIdUseCase;
//# sourceMappingURL=GetTaskByIdUseCase.js.map