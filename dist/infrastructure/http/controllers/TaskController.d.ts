import { Request, Response } from 'express';
import { CreateTaskUseCase } from '../../../application/use-cases/CreateTaskUseCase';
import { DeleteTaskUseCase } from '../../../application/use-cases/DeleteTaskUseCase';
import { GetTaskByIdUseCase } from '../../../application/use-cases/GetTaskByIdUseCase';
import { ListTasksUseCase } from '../../../application/use-cases/ListTasksUseCase';
import { UpdateTaskUseCase } from '../../../application/use-cases/UpdateTaskUseCase';
/**
 * HTTP adapter for task operations — delegates to use cases only.
 */
export declare class TaskController {
    private readonly createTaskUseCase;
    private readonly listTasksUseCase;
    private readonly getTaskByIdUseCase;
    private readonly updateTaskUseCase;
    private readonly deleteTaskUseCase;
    constructor(createTaskUseCase: CreateTaskUseCase, listTasksUseCase: ListTasksUseCase, getTaskByIdUseCase: GetTaskByIdUseCase, updateTaskUseCase: UpdateTaskUseCase, deleteTaskUseCase: DeleteTaskUseCase);
    list: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void> | void;
    create: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void> | void;
    getById: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void> | void;
    update: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void> | void;
    remove: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void> | void;
}
//# sourceMappingURL=TaskController.d.ts.map