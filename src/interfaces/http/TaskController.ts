import { TaskService } from "../../application";
import { Priority, TaskStatus } from "../../domain";

export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  /** POST /tasks — 创建任务 */
  createTask(body: {
    title: string;
    description?: string;
    priority: Priority;
    dueDate: string;
  }) {
    return this.taskService.createTask({
      title: body.title,
      description: body.description,
      priority: body.priority,
      dueDate: new Date(body.dueDate),
    });
  }

  /** GET /tasks — 获取任务列表 */
  listTasks(query: { status?: string; sortBy?: string }) {
    return this.taskService.listTasks({
      status: query.status as TaskStatus | undefined,
      sortBy: query.sortBy as "dueDate" | "priority" | undefined,
    });
  }

  /** PATCH /tasks/:id/done — 标记完成 */
  markTaskDone(taskId: string) {
    return this.taskService.markTaskDone(taskId);
  }

  /** PUT /tasks/:id — 编辑任务 */
  editTask(
    taskId: string,
    body: { title: string; description: string; priority: Priority; dueDate: string },
  ) {
    return this.taskService.editTask(taskId, {
      title: body.title,
      description: body.description,
      priority: body.priority,
      dueDate: new Date(body.dueDate),
    });
  }

  /** DELETE /tasks/:id — 删除任务 */
  deleteTask(taskId: string) {
    return this.taskService.deleteTask(taskId);
  }

  /** GET /tasks/progress — 获取进度报告 */
  getProgress(query: { startDate: string; endDate: string }) {
    const startDate = new Date(query.startDate);
    const endDate = new Date(query.endDate);
    return this.taskService.getProgressReport(startDate, endDate);
  }
}
