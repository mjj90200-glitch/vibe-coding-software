"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
class TaskController {
    constructor(taskService) {
        this.taskService = taskService;
    }
    /** POST /tasks — 创建任务 */
    createTask(body) {
        return this.taskService.createTask({
            title: body.title,
            description: body.description,
            priority: body.priority,
            dueDate: new Date(body.dueDate),
        });
    }
    /** GET /tasks — 获取任务列表 */
    listTasks(query) {
        return this.taskService.listTasks({
            status: query.status,
            sortBy: query.sortBy,
        });
    }
    /** PATCH /tasks/:id/done — 标记完成 */
    markTaskDone(taskId) {
        return this.taskService.markTaskDone(taskId);
    }
    /** PUT /tasks/:id — 编辑任务 */
    editTask(taskId, body) {
        return this.taskService.editTask(taskId, {
            title: body.title,
            description: body.description,
            priority: body.priority,
            dueDate: new Date(body.dueDate),
        });
    }
    /** DELETE /tasks/:id — 删除任务 */
    deleteTask(taskId) {
        return this.taskService.deleteTask(taskId);
    }
    /** GET /tasks/progress — 获取进度报告 */
    getProgress(query) {
        const startDate = new Date(query.startDate);
        const endDate = new Date(query.endDate);
        return this.taskService.getProgressReport(startDate, endDate);
    }
}
exports.TaskController = TaskController;
//# sourceMappingURL=TaskController.js.map