"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteTaskUseCase = void 0;
class DeleteTaskUseCase {
    constructor(taskRepo) {
        this.taskRepo = taskRepo;
    }
    execute(taskId) {
        const taskList = this.taskRepo.getTaskList();
        taskList.removeTask(taskId);
        this.taskRepo.save(taskList);
    }
}
exports.DeleteTaskUseCase = DeleteTaskUseCase;
//# sourceMappingURL=DeleteTaskUseCase.js.map