"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MarkTaskDoneUseCase = void 0;
class MarkTaskDoneUseCase {
    constructor(taskRepo) {
        this.taskRepo = taskRepo;
    }
    execute(taskId) {
        const taskList = this.taskRepo.getTaskList();
        const task = taskList.getTask(taskId);
        if (!task) {
            throw new Error(`任务 ${taskId} 不存在`);
        }
        task.markDone();
        this.taskRepo.save(taskList);
        return task;
    }
}
exports.MarkTaskDoneUseCase = MarkTaskDoneUseCase;
//# sourceMappingURL=MarkTaskDoneUseCase.js.map