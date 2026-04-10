"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const asyncHandler_1 = require("../middleware/asyncHandler");
/**
 * HTTP adapter for task operations — delegates to use cases only.
 */
class TaskController {
    createTaskUseCase;
    listTasksUseCase;
    getTaskByIdUseCase;
    updateTaskUseCase;
    deleteTaskUseCase;
    constructor(createTaskUseCase, listTasksUseCase, getTaskByIdUseCase, updateTaskUseCase, deleteTaskUseCase) {
        this.createTaskUseCase = createTaskUseCase;
        this.listTasksUseCase = listTasksUseCase;
        this.getTaskByIdUseCase = getTaskByIdUseCase;
        this.updateTaskUseCase = updateTaskUseCase;
        this.deleteTaskUseCase = deleteTaskUseCase;
    }
    list = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
        const query = res.locals.validatedQuery;
        const tasks = await this.listTasksUseCase.execute(query);
        res.status(200).json(tasks);
    });
    create = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
        const body = res.locals.validatedBody;
        const task = await this.createTaskUseCase.execute(body);
        res.status(201).json(task);
    });
    getById = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
        const params = res.locals.validatedParams;
        const task = await this.getTaskByIdUseCase.execute(params.id);
        res.status(200).json(task);
    });
    update = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
        const params = res.locals.validatedParams;
        const body = res.locals.validatedBody;
        const task = await this.updateTaskUseCase.execute(params.id, body);
        res.status(200).json(task);
    });
    remove = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
        const params = res.locals.validatedParams;
        await this.deleteTaskUseCase.execute(params.id);
        res.status(204).send();
    });
}
exports.TaskController = TaskController;
//# sourceMappingURL=TaskController.js.map