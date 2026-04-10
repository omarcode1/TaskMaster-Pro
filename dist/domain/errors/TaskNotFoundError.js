"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskNotFoundError = void 0;
const DomainError_1 = require("./DomainError");
/**
 * Thrown when a task cannot be found by id.
 */
class TaskNotFoundError extends DomainError_1.DomainError {
    taskId;
    constructor(taskId) {
        super(`Task with id ${taskId} not found`);
        this.taskId = taskId;
    }
}
exports.TaskNotFoundError = TaskNotFoundError;
//# sourceMappingURL=TaskNotFoundError.js.map