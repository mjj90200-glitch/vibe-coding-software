"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskList = void 0;
const TaskStatus_1 = require("../value-objects/TaskStatus");
const invariants_1 = require("../invariants/invariants");
class TaskList {
    constructor(id, ownerId) {
        this.id = id;
        this.ownerId = ownerId;
        this.tasks = new Map();
    }
    addTask(task) {
        const activeTitles = this.getActiveTaskTitles();
        (0, invariants_1.enforceNoDuplicateTodoTitle)(activeTitles, task.title);
        this.tasks.set(task.id, task);
    }
    removeTask(taskId) {
        if (!this.tasks.has(taskId)) {
            throw new Error(`任务 ${taskId} 不存在`);
        }
        this.tasks.delete(taskId);
    }
    getTask(taskId) {
        return this.tasks.get(taskId);
    }
    getAllTasks() {
        return Array.from(this.tasks.values());
    }
    getTasksByStatus(status) {
        return this.getAllTasks().filter(t => t.status === status);
    }
    getTasksSortedByDueDate() {
        return this.getAllTasks()
            .filter(t => t.status !== TaskStatus_1.TaskStatus.DONE)
            .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
    }
    getTasksSortedByPriority() {
        return this.getAllTasks()
            .filter(t => t.status !== TaskStatus_1.TaskStatus.DONE)
            .sort((a, b) => b.priority - a.priority);
    }
    getCompletedTasksInRange(startDate, endDate) {
        return this.getAllTasks().filter(t => t.status === TaskStatus_1.TaskStatus.DONE &&
            t.completedAt !== null &&
            t.completedAt >= startDate &&
            t.completedAt <= endDate);
    }
    getUpcomingDeadlineTasks(hoursThreshold = 24) {
        const now = new Date();
        const threshold = new Date(now.getTime() + hoursThreshold * 60 * 60 * 1000);
        return this.getAllTasks().filter(t => t.status !== TaskStatus_1.TaskStatus.DONE &&
            t.reminder.enabled &&
            t.dueDate <= threshold &&
            t.dueDate > now);
    }
    get totalCount() {
        return this.tasks.size;
    }
    getActiveTaskTitles() {
        return this.getAllTasks()
            .filter(t => t.status !== TaskStatus_1.TaskStatus.DONE)
            .map(t => t.title);
    }
}
exports.TaskList = TaskList;
//# sourceMappingURL=TaskList.js.map