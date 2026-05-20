"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListTasksUseCase = void 0;
class ListTasksUseCase {
    constructor(taskRepo) {
        this.taskRepo = taskRepo;
    }
    execute(filter = {}) {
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
    getUpcomingDeadlines(hoursThreshold = 24) {
        const taskList = this.taskRepo.getTaskList();
        return taskList.getUpcomingDeadlineTasks(hoursThreshold);
    }
}
exports.ListTasksUseCase = ListTasksUseCase;
//# sourceMappingURL=ListTasksUseCase.js.map