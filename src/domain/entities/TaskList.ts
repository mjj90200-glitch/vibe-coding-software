import { Task } from "./Task";
import { TaskStatus } from "../value-objects/TaskStatus";
import { Priority } from "../value-objects/Priority";
import { ReminderPolicy } from "../value-objects/ReminderPolicy";
import { enforceNoDuplicateTodoTitle } from "../invariants/invariants";

export class TaskList {
  private tasks: Map<string, Task> = new Map();

  constructor(
    public readonly id: string,
    public readonly ownerId: string,
  ) {}

  addTask(task: Task): void {
    const activeTitles = this.getActiveTaskTitles();
    enforceNoDuplicateTodoTitle(activeTitles, task.title);
    this.tasks.set(task.id, task);
  }

  removeTask(taskId: string): void {
    if (!this.tasks.has(taskId)) {
      throw new Error(`任务 ${taskId} 不存在`);
    }
    this.tasks.delete(taskId);
  }

  getTask(taskId: string): Task | undefined {
    return this.tasks.get(taskId);
  }

  getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.getAllTasks().filter(t => t.status === status);
  }

  getTasksSortedByDueDate(): Task[] {
    return this.getAllTasks()
      .filter(t => t.status !== TaskStatus.DONE)
      .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  }

  getTasksSortedByPriority(): Task[] {
    return this.getAllTasks()
      .filter(t => t.status !== TaskStatus.DONE)
      .sort((a, b) => b.priority - a.priority);
  }

  getCompletedTasksInRange(startDate: Date, endDate: Date): Task[] {
    return this.getAllTasks().filter(
      t =>
        t.status === TaskStatus.DONE &&
        t.completedAt !== null &&
        t.completedAt >= startDate &&
        t.completedAt <= endDate,
    );
  }

  getUpcomingDeadlineTasks(hoursThreshold: number = 24): Task[] {
    const now = new Date();
    const threshold = new Date(now.getTime() + hoursThreshold * 60 * 60 * 1000);
    return this.getAllTasks().filter(
      t =>
        t.status !== TaskStatus.DONE &&
        t.reminder.enabled &&
        t.dueDate <= threshold &&
        t.dueDate > now,
    );
  }

  get totalCount(): number {
    return this.tasks.size;
  }

  private getActiveTaskTitles(): string[] {
    return this.getAllTasks()
      .filter(t => t.status !== TaskStatus.DONE)
      .map(t => t.title);
  }
}
