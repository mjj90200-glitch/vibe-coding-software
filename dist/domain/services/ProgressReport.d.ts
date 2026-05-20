import { Task } from "../entities/Task";
import { TaskList } from "../entities/TaskList";
export declare class ProgressReport {
    readonly totalCompleted: number;
    readonly completedInRange: number;
    readonly completionRate: number;
    readonly recentCompletedTasks: Task[];
    constructor(totalCompleted: number, completedInRange: number, completionRate: number, recentCompletedTasks: Task[]);
    /** 从 TaskList 计算生成 ProgressReport */
    static generate(taskList: TaskList, startDate: Date, endDate: Date): ProgressReport;
}
