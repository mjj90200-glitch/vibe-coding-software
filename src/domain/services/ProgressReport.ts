import { Task } from "../entities/Task";
import { TaskList } from "../entities/TaskList";

export class ProgressReport {
  constructor(
    public readonly totalCompleted: number,
    public readonly completedInRange: number,
    public readonly completionRate: number,
    public readonly recentCompletedTasks: Task[],
  ) {}

  /** 从 TaskList 计算生成 ProgressReport */
  static generate(taskList: TaskList, startDate: Date, endDate: Date): ProgressReport {
    const allTasks = taskList.getAllTasks();
    const totalCompleted = allTasks.filter(t => t.completedAt !== null).length;
    const recentCompleted = taskList.getCompletedTasksInRange(startDate, endDate);

    const completedInRange = recentCompleted.length;
    const totalActive = allTasks.length;
    const completionRate = totalActive > 0 ? totalCompleted / totalActive : 0;

    return new ProgressReport(totalCompleted, completedInRange, completionRate, recentCompleted);
  }
}
