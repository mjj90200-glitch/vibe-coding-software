"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTaskUseCase = void 0;
const domain_1 = require("../../domain");
class CreateTaskUseCase {
    constructor(taskRepo) {
        this.taskRepo = taskRepo;
    }
    execute(input) {
        const task = new domain_1.Task(this.taskRepo.nextId(), input.title, input.description ?? "", input.priority, domain_1.TaskStatus.TODO, input.dueDate, input.reminder ?? new domain_1.ReminderPolicy());
        const taskList = this.taskRepo.getTaskList();
        taskList.addTask(task);
        this.taskRepo.save(taskList);
        return task;
    }
}
exports.CreateTaskUseCase = CreateTaskUseCase;
//# sourceMappingURL=CreateTaskUseCase.js.map