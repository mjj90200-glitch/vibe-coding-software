"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const usecases_1 = require("../usecases");
const domain_1 = require("../../domain");
/**
 * 应用服务门面，封装所有用例，对外提供统一入口。
 */
class TaskService {
    constructor(taskRepo) {
        this.createTaskUC = new usecases_1.CreateTaskUseCase(taskRepo);
        this.markDoneUC = new usecases_1.MarkTaskDoneUseCase(taskRepo);
        this.editTaskUC = new usecases_1.EditTaskUseCase(taskRepo);
        this.deleteTaskUC = new usecases_1.DeleteTaskUseCase(taskRepo);
        this.listTasksUC = new usecases_1.ListTasksUseCase(taskRepo);
        this.getProgressUC = new usecases_1.GetProgressReportUseCase(taskRepo);
    }
    createTask(input) {
        return this.createTaskUC.execute(input);
    }
    markTaskDone(taskId) {
        return this.markDoneUC.execute(taskId);
    }
    editTask(taskId, input) {
        return this.editTaskUC.execute(taskId, input);
    }
    deleteTask(taskId) {
        this.deleteTaskUC.execute(taskId);
    }
    listTasks(filter) {
        return this.listTasksUC.execute(filter);
    }
    getProgressReport(startDate, endDate) {
        return this.getProgressUC.execute(new domain_1.DateRange(startDate, endDate));
    }
}
exports.TaskService = TaskService;
//# sourceMappingURL=TaskService.js.map