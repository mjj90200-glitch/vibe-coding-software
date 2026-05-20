"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressReport = void 0;
class ProgressReport {
    constructor(totalCompleted, completedInRange, completionRate, recentCompletedTasks) {
        this.totalCompleted = totalCompleted;
        this.completedInRange = completedInRange;
        this.completionRate = completionRate;
        this.recentCompletedTasks = recentCompletedTasks;
    }
    /** 从 TaskList 计算生成 ProgressReport */
    static generate(taskList, startDate, endDate) {
        const allTasks = taskList.getAllTasks();
        const totalCompleted = allTasks.filter(t => t.completedAt !== null).length;
        const recentCompleted = taskList.getCompletedTasksInRange(startDate, endDate);
        const completedInRange = recentCompleted.length;
        const totalActive = allTasks.length;
        const completionRate = totalActive > 0 ? totalCompleted / totalActive : 0;
        return new ProgressReport(totalCompleted, completedInRange, completionRate, recentCompleted);
    }
}
exports.ProgressReport = ProgressReport;
//# sourceMappingURL=ProgressReport.js.map