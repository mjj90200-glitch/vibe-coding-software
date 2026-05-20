"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditTaskUseCase = void 0;
class EditTaskUseCase {
    constructor(taskRepo) {
        this.taskRepo = taskRepo;
    }
    execute(taskId, input) {
        const taskList = this.taskRepo.getTaskList();
        const task = taskList.getTask(taskId);
        if (!task) {
            throw new Error(`任务 ${taskId} 不存在`);
        }
        task.edit(input.title, input.description, input.priority, input.dueDate);
        this.taskRepo.save(taskList);
        return task;
    }
}
exports.EditTaskUseCase = EditTaskUseCase;
//# sourceMappingURL=EditTaskUseCase.js.map