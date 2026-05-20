import { Task } from "./Task";
import { TaskStatus } from "../value-objects/TaskStatus";
export declare class TaskList {
    readonly id: string;
    readonly ownerId: string;
    private tasks;
    constructor(id: string, ownerId: string);
    addTask(task: Task): void;
    removeTask(taskId: string): void;
    getTask(taskId: string): Task | undefined;
    getAllTasks(): Task[];
    getTasksByStatus(status: TaskStatus): Task[];
    getTasksSortedByDueDate(): Task[];
    getTasksSortedByPriority(): Task[];
    getCompletedTasksInRange(startDate: Date, endDate: Date): Task[];
    getUpcomingDeadlineTasks(hoursThreshold?: number): Task[];
    get totalCount(): number;
    private getActiveTaskTitles;
}
