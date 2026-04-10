import { IsEnum, IsOptional } from 'class-validator';
import { TaskStatus } from '../../domain/value-objects/TaskStatus';

/**
 * Query string for listing tasks; optional status filters the result set.
 */
export class ListTasksQueryDto {
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}
