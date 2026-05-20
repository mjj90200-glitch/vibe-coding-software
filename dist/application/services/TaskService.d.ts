import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
import { CreateTaskInput, EditTaskInput, ListTasksFilter } from "../usecases";
import { Task } from "../../domain";
/**
 * 应用服务门面，封装所有用例，对外提供统一入口。
 */
export declare class TaskService {
    private readonly createTaskUC;
    private readonly markDoneUC;
    private readonly editTaskUC;
    private readonly deleteTaskUC;
    private readonly listTasksUC;
    private readonly getProgressUC;
    constructor(taskRepo: TaskRepository);
    createTask(input: CreateTaskInput): Task;
    markTaskDone(taskId: string): Task;
    editTask(taskId: string, input: EditTaskInput): Task;
    deleteTask(taskId: string): void;
    listTasks(filter?: ListTasksFilter): Task[];
    getProgressReport(startDate: Date, endDate: Date): import("../../domain").ProgressReport;
}
