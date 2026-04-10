import { Router } from 'express';
import { CreateTaskDto } from '../../../application/dtos/CreateTaskDto';
import { ListTasksQueryDto } from '../../../application/dtos/ListTasksQueryDto';
import { TaskIdParamDto } from '../../../application/dtos/TaskIdParamDto';
import { UpdateTaskDto } from '../../../application/dtos/UpdateTaskDto';
import { TaskController } from '../controllers/TaskController';
import { validateBody, validateParams, validateQuery } from '../middleware/validateRequest';

/**
 * Registers REST routes under `/api/v1/tasks` (mounted by {@link createApp}).
 */
export function createTaskRouter(controller: TaskController): Router {
  const router = Router();

  router.get('/', validateQuery(ListTasksQueryDto), controller.list);

  router.post('/', validateBody(CreateTaskDto), controller.create);

  router.get('/:id', validateParams(TaskIdParamDto), controller.getById);

  router.patch(
    '/:id',
    validateParams(TaskIdParamDto),
    validateBody(UpdateTaskDto),
    controller.update,
  );

  router.delete('/:id', validateParams(TaskIdParamDto), controller.remove);

  return router;
}
