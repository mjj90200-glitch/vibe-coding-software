import { Task, TaskStatus } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";

export type SortBy = "dueDate" | "priority";

export interface ListTasksFilter {
  status?: TaskStatus;
  sortBy?: SortBy;
}

export class ListTasksUseCase {
  constructor(private readonly taskRepo: TaskRepository) {}

  execute(filter: ListTasksFilter = {}): Task[] {
    const taskList = this.taskRepo.getTaskList();

    if (filter.status) {
      return taskList.getTasksByStatus(filter.status);
    }

    if (filter.sortBy === "dueDate") {
      return taskList.getTasksSortedByDueDate();
    }
    if (filter.sortBy === "priority") {
      return taskList.getTasksSortedByPriority();
    }

    return taskList.getAllTasks();
  }

  getUpcomingDeadlines(hoursThreshold: number = 24): Task[] {
    const taskList = this.taskRepo.getTaskList();
    return taskList.getUpcomingDeadlineTasks(hoursThreshold);
  }
}
