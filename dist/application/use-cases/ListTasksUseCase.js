"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListTasksUseCase = void 0;
const taskToResponseDto_1 = require("../mappers/taskToResponseDto");
class ListTasksUseCase {
    taskRepository;
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Lists tasks, optionally filtered by {@link ListTasksQueryDto.status} at the database layer.
     */
    async execute(query) {
        const tasks = await this.taskRepository.findMany({
            status: query?.status,
        });
        return tasks.map(taskToResponseDto_1.taskToResponseDto);
    }
}
exports.ListTasksUseCase = ListTasksUseCase;
//# sourceMappingURL=ListTasksUseCase.js.map