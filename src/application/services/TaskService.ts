import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
import {
  CreateTaskUseCase,
  CreateTaskInput,
  MarkTaskDoneUseCase,
  EditTaskUseCase,
  EditTaskInput,
  DeleteTaskUseCase,
  ListTasksUseCase,
  ListTasksFilter,
  GetProgressReportUseCase,
} from "../usecases";
import { DateRange, Task } from "../../domain";

/**
 * 应用服务门面，封装所有用例，对外提供统一入口。
 */
export class TaskService {
  private readonly createTaskUC: CreateTaskUseCase;
  private readonly markDoneUC: MarkTaskDoneUseCase;
  private readonly editTaskUC: EditTaskUseCase;
  private readonly deleteTaskUC: DeleteTaskUseCase;
  private readonly listTasksUC: ListTasksUseCase;
  private readonly getProgressUC: GetProgressReportUseCase;

  constructor(taskRepo: TaskRepository) {
    this.createTaskUC = new CreateTaskUseCase(taskRepo);
    this.markDoneUC = new MarkTaskDoneUseCase(taskRepo);
    this.editTaskUC = new EditTaskUseCase(taskRepo);
    this.deleteTaskUC = new DeleteTaskUseCase(taskRepo);
    this.listTasksUC = new ListTasksUseCase(taskRepo);
    this.getProgressUC = new GetProgressReportUseCase(taskRepo);
  }

  createTask(input: CreateTaskInput): Task {
    return this.createTaskUC.execute(input);
  }

  markTaskDone(taskId: string): Task {
    return this.markDoneUC.execute(taskId);
  }

  editTask(taskId: string, input: EditTaskInput): Task {
    return this.editTaskUC.execute(taskId, input);
  }

  deleteTask(taskId: string): void {
    this.deleteTaskUC.execute(taskId);
  }

  listTasks(filter?: ListTasksFilter): Task[] {
    return this.listTasksUC.execute(filter);
  }

  getProgressReport(startDate: Date, endDate: Date) {
    return this.getProgressUC.execute(new DateRange(startDate, endDate));
  }
}
