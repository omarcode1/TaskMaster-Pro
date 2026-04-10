"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTaskRouter = createTaskRouter;
const express_1 = require("express");
const CreateTaskDto_1 = require("../../../application/dtos/CreateTaskDto");
const ListTasksQueryDto_1 = require("../../../application/dtos/ListTasksQueryDto");
const TaskIdParamDto_1 = require("../../../application/dtos/TaskIdParamDto");
const UpdateTaskDto_1 = require("../../../application/dtos/UpdateTaskDto");
const validateRequest_1 = require("../middleware/validateRequest");
/**
 * Registers REST routes under `/api/v1/tasks` (mounted by {@link createApp}).
 */
function createTaskRouter(controller) {
    const router = (0, express_1.Router)();
    router.get('/', (0, validateRequest_1.validateQuery)(ListTasksQueryDto_1.ListTasksQueryDto), controller.list);
    router.post('/', (0, validateRequest_1.validateBody)(CreateTaskDto_1.CreateTaskDto), controller.create);
    router.get('/:id', (0, validateRequest_1.validateParams)(TaskIdParamDto_1.TaskIdParamDto), controller.getById);
    router.patch('/:id', (0, validateRequest_1.validateParams)(TaskIdParamDto_1.TaskIdParamDto), (0, validateRequest_1.validateBody)(UpdateTaskDto_1.UpdateTaskDto), controller.update);
    router.delete('/:id', (0, validateRequest_1.validateParams)(TaskIdParamDto_1.TaskIdParamDto), controller.remove);
    return router;
}
//# sourceMappingURL=taskRoutes.js.map