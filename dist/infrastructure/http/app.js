"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const CreateTaskUseCase_1 = require("../../application/use-cases/CreateTaskUseCase");
const DeleteTaskUseCase_1 = require("../../application/use-cases/DeleteTaskUseCase");
const GetTaskByIdUseCase_1 = require("../../application/use-cases/GetTaskByIdUseCase");
const ListTasksUseCase_1 = require("../../application/use-cases/ListTasksUseCase");
const UpdateTaskUseCase_1 = require("../../application/use-cases/UpdateTaskUseCase");
const prismaClient_1 = require("../prisma/prismaClient");
const PrismaTaskRepository_1 = require("../repositories/PrismaTaskRepository");
const TaskController_1 = require("./controllers/TaskController");
const errorHandler_1 = require("./middleware/errorHandler");
const taskRoutes_1 = require("./routes/taskRoutes");
/**
 * Builds the Express application with JSON parsing, task routes, 404 handling, and global errors.
 */
function createApp() {
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    const prisma = (0, prismaClient_1.getPrismaClient)();
    const taskRepository = new PrismaTaskRepository_1.PrismaTaskRepository(prisma);
    const createTaskUseCase = new CreateTaskUseCase_1.CreateTaskUseCase(taskRepository);
    const listTasksUseCase = new ListTasksUseCase_1.ListTasksUseCase(taskRepository);
    const getTaskByIdUseCase = new GetTaskByIdUseCase_1.GetTaskByIdUseCase(taskRepository);
    const updateTaskUseCase = new UpdateTaskUseCase_1.UpdateTaskUseCase(taskRepository);
    const deleteTaskUseCase = new DeleteTaskUseCase_1.DeleteTaskUseCase(taskRepository);
    const taskController = new TaskController_1.TaskController(createTaskUseCase, listTasksUseCase, getTaskByIdUseCase, updateTaskUseCase, deleteTaskUseCase);
    app.get('/health', (_req, res) => {
        res.status(200).json({ ok: true });
    });
    app.get('/', (_req, res) => {
        res.status(200).json({
            name: 'taskmaster-pro',
            version: '1.0.0',
            endpoints: {
                health: 'GET /health',
                listOrCreateTasks: 'GET|POST /api/v1/tasks',
                taskById: 'GET|PATCH|DELETE /api/v1/tasks/:id',
                filterByStatus: 'GET /api/v1/tasks?status=PENDING|COMPLETED',
            },
        });
    });
    app.use('/api/v1/tasks', (0, taskRoutes_1.createTaskRouter)(taskController));
    app.use((req, res) => {
        res.status(404).json({
            error: 'Not found',
            path: req.path,
            method: req.method,
            hint: 'Root API index: GET /. Tasks: /api/v1/tasks',
        });
    });
    app.use(errorHandler_1.errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map