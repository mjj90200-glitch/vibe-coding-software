import { TaskService } from "../../application";
import { Priority } from "../../domain";
export declare class TaskController {
    private readonly taskService;
    constructor(taskService: TaskService);
    /** POST /tasks — 创建任务 */
    createTask(body: {
        title: string;
        description?: string;
        priority: Priority;
        dueDate: string;
    }): import("../../domain").Task;
    /** GET /tasks — 获取任务列表 */
    listTasks(query: {
        status?: string;
        sortBy?: string;
    }): import("../../domain").Task[];
    /** PATCH /tasks/:id/done — 标记完成 */
    markTaskDone(taskId: string): import("../../domain").Task;
    /** PUT /tasks/:id — 编辑任务 */
    editTask(taskId: string, body: {
        title: string;
        description: string;
        priority: Priority;
        dueDate: string;
    }): import("../../domain").Task;
    /** DELETE /tasks/:id — 删除任务 */
    deleteTask(taskId: string): void;
    /** GET /tasks/progress — 获取进度报告 */
    getProgress(query: {
        startDate: string;
        endDate: string;
    }): import("../../domain").ProgressReport;
}
