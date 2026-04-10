import { TaskStatus } from '../value-objects/TaskStatus';

export interface TaskPrimitives {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  createdAt: Date;
}

/**
 * Task aggregate root — constructed via {@link Task.fromPrimitives}.
 */
export class Task {
  private constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly description: string | null,
    public readonly status: TaskStatus,
    public readonly createdAt: Date,
  ) {}

  /**
   * Rehydrates a task from persistence or transport primitives.
   */
  static fromPrimitives(props: TaskPrimitives): Task {
    return new Task(
      props.id,
      props.title,
      props.description,
      props.status,
      props.createdAt,
    );
  }
}
