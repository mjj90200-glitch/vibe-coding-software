"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
const TaskStatus_1 = require("../value-objects/TaskStatus");
const ReminderPolicy_1 = require("../value-objects/ReminderPolicy");
const invariants_1 = require("../invariants/invariants");
class Task {
    constructor(id, title, description, priority, status, dueDate, reminder = new ReminderPolicy_1.ReminderPolicy(), createdAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.status = status;
        this.dueDate = dueDate;
        this.reminder = reminder;
        this.completedAt = null;
        (0, invariants_1.enforceHighPriorityHasDueDate)(priority, dueDate);
        (0, invariants_1.enforceDueDateAfterNow)(dueDate, createdAt ?? new Date());
        this.createdAt = createdAt ?? new Date();
    }
    markInProgress() {
        if (this.status === TaskStatus_1.TaskStatus.DONE) {
            throw new Error("已完成的任务无法改为进行中，请先重新打开");
        }
        this.status = TaskStatus_1.TaskStatus.IN_PROGRESS;
    }
    markDone() {
        this.status = TaskStatus_1.TaskStatus.DONE;
        this.completedAt = new Date();
    }
    reopen() {
        if (this.status !== TaskStatus_1.TaskStatus.DONE) {
            throw new Error("仅已完成的任务可以重新打开");
        }
        this.status = TaskStatus_1.TaskStatus.IN_PROGRESS;
        this.completedAt = null;
    }
    edit(title, description, priority, dueDate) {
        (0, invariants_1.enforceDoneTaskImmutable)(this.status, "核心属性");
        (0, invariants_1.enforceHighPriorityHasDueDate)(priority, dueDate);
        (0, invariants_1.enforceDueDateAfterNow)(dueDate);
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.dueDate = dueDate;
    }
}
exports.Task = Task;
//# sourceMappingURL=Task.js.map