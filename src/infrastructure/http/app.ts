import express from 'express';
import { CreateTaskUseCase } from '../../application/use-cases/CreateTaskUseCase';
import { DeleteTaskUseCase } from '../../application/use-cases/DeleteTaskUseCase';
import { GetTaskByIdUseCase } from '../../application/use-cases/GetTaskByIdUseCase';
import { ListTasksUseCase } from '../../application/use-cases/ListTasksUseCase';
import { UpdateTaskUseCase } from '../../application/use-cases/UpdateTaskUseCase';
import { getPrismaClient } from '../prisma/prismaClient';
import { PrismaTaskRepository } from '../repositories/PrismaTaskRepository';
import { TaskController } from './controllers/TaskController';
import { errorHandler } from './middleware/errorHandler';
import { createTaskRouter } from './routes/taskRoutes';

/**
 * Builds the Express application with JSON parsing, task routes, 404 handling, and global errors.
 */
export function createApp(): express.Application {
  const app = express();
  app.use(express.json());

  const prisma = getPrismaClient();
  const taskRepository = new PrismaTaskRepository(prisma);

  const createTaskUseCase = new CreateTaskUseCase(taskRepository);
  const listTasksUseCase = new ListTasksUseCase(taskRepository);
  const getTaskByIdUseCase = new GetTaskByIdUseCase(taskRepository);
  const updateTaskUseCase = new UpdateTaskUseCase(taskRepository);
  const deleteTaskUseCase = new DeleteTaskUseCase(taskRepository);

  const taskController = new TaskController(
    createTaskUseCase,
    listTasksUseCase,
    getTaskByIdUseCase,
    updateTaskUseCase,
    deleteTaskUseCase,
  );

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

  app.use('/api/v1/tasks', createTaskRouter(taskController));

  app.use((req, res) => {
    res.status(404).json({
      error: 'Not found',
      path: req.path,
      method: req.method,
      hint: 'Root API index: GET /. Tasks: /api/v1/tasks',
    });
  });

  app.use(errorHandler);

  return app;
}
