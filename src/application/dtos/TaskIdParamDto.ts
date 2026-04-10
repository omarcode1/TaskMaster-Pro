import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

/**
 * Route parameter validation for `:id`.
 */
export class TaskIdParamDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  id!: number;
}
