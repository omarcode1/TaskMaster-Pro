"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterTasksByStatus = filterTasksByStatus;
/**
 * Filters an in-memory list of tasks by status (e.g. tests or cached lists).
 * For HTTP listing with persistence, prefer {@link ListTasksUseCase} with {@link ListTasksQueryDto}.
 */
function filterTasksByStatus(tasks, status) {
    return tasks.filter((t) => t.status === status);
}
//# sourceMappingURL=filterTasksByStatus.js.map