import { Task, TaskStatus } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
export type SortBy = "dueDate" | "priority";
export interface ListTasksFilter {
    status?: TaskStatus;
    sortBy?: SortBy;
}
export declare class ListTasksUseCase {
    private readonly taskRepo;
    constructor(taskRepo: TaskRepository);
    execute(filter?: ListTasksFilter): Task[];
    getUpcomingDeadlines(hoursThreshold?: number): Task[];
}
