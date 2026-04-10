"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskToResponseDto = taskToResponseDto;
/**
 * Maps a domain task to the public API shape (ISO date string).
 */
function taskToResponseDto(task) {
    return {
        id: task.id,
        title: task.title,
        description: task.description,
        status: task.status,
        createdAt: task.createdAt.toISOString(),
    };
}
//# sourceMappingURL=taskToResponseDto.js.map