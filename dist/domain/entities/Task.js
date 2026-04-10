"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
/**
 * Task aggregate root — constructed via {@link Task.fromPrimitives}.
 */
class Task {
    id;
    title;
    description;
    status;
    createdAt;
    constructor(id, title, description, status, createdAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
        this.createdAt = createdAt;
    }
    /**
     * Rehydrates a task from persistence or transport primitives.
     */
    static fromPrimitives(props) {
        return new Task(props.id, props.title, props.description, props.status, props.createdAt);
    }
}
exports.Task = Task;
//# sourceMappingURL=Task.js.map