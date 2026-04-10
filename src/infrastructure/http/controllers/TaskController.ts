import { Request, Response } from 'express';
import { CreateTaskDto } from '../../../application/dtos/CreateTaskDto';
import { ListTasksQueryDto } from '../../../application/dtos/ListTasksQueryDto';
import { TaskIdParamDto } from '../../../application/dtos/TaskIdParamDto';
import { UpdateTaskDto } from '../../../application/dtos/UpdateTaskDto';
import { CreateTaskUseCase } from '../../../application/use-cases/CreateTaskUseCase';
import { DeleteTaskUseCase } from '../../../application/use-cases/DeleteTaskUseCase';
import { GetTaskByIdUseCase } from '../../../application/use-cases/GetTaskByIdUseCase';
import { ListTasksUseCase } from '../../../application/use-cases/ListTasksUseCase';
import { UpdateTaskUseCase } from '../../../application/use-cases/UpdateTaskUseCase';
import { asyncHandler } from '../middleware/asyncHandler';

/**
 * HTTP adapter for task operations — delegates to use cases only.
 */
export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase,
    private readonly getTaskByIdUseCase: GetTaskByIdUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  list = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
    const query = res.locals.validatedQuery as ListTasksQueryDto;
    const tasks = await this.listTasksUseCase.execute(query);
    res.status(200).json(tasks);
  });

  create = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
    const body = res.locals.validatedBody as CreateTaskDto;
    const task = await this.createTaskUseCase.execute(body);
    res.status(201).json(task);
  });

  getById = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
    const params = res.locals.validatedParams as TaskIdParamDto;
    const task = await this.getTaskByIdUseCase.execute(params.id);
    res.status(200).json(task);
  });

  update = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
    const params = res.locals.validatedParams as TaskIdParamDto;
    const body = res.locals.validatedBody as UpdateTaskDto;
    const task = await this.updateTaskUseCase.execute(params.id, body);
    res.status(200).json(task);
  });

  remove = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
    const params = res.locals.validatedParams as TaskIdParamDto;
    await this.deleteTaskUseCase.execute(params.id);
    res.status(204).send();
  });
}
