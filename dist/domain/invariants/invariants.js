"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enforceDueDateAfterNow = enforceDueDateAfterNow;
exports.enforceDoneTaskImmutable = enforceDoneTaskImmutable;
exports.enforceHighPriorityHasDueDate = enforceHighPriorityHasDueDate;
exports.enforceNoDuplicateTodoTitle = enforceNoDuplicateTodoTitle;
const DomainError_1 = require("./DomainError");
const Priority_1 = require("../value-objects/Priority");
const TaskStatus_1 = require("../value-objects/TaskStatus");
/**
 * INV-01: 截止时间不能早于创建时间。
 */
function enforceDueDateAfterNow(dueDate, now = new Date()) {
    if (dueDate < now) {
        throw new DomainError_1.DomainError("截止时间不能早于当前时间");
    }
}
/**
 * INV-02: 已完成任务不可修改核心属性。
 */
function enforceDoneTaskImmutable(status, field) {
    if (status === TaskStatus_1.TaskStatus.DONE) {
        throw new DomainError_1.DomainError(`已完成的任务不可修改 ${field}，请先重新打开任务`);
    }
}
/**
 * INV-03: 高优先级任务必须具有截止日期。
 */
function enforceHighPriorityHasDueDate(priority, dueDate) {
    if (priority === Priority_1.Priority.HIGH && !dueDate) {
        throw new DomainError_1.DomainError("高优先级任务必须设置截止日期");
    }
}
/**
 * INV-04: 提醒提前量必须在有效范围内 (已在 ReminderPolicy 构造函数中校验)。
 */
/**
 * INV-05: 同一 TaskList 中不允许存在标题相同的待办任务。
 */
function enforceNoDuplicateTodoTitle(existingTitles, newTitle) {
    if (existingTitles.includes(newTitle)) {
        throw new DomainError_1.DomainError(`待办任务"${newTitle}"已存在，请勿重复添加`);
    }
}
//# sourceMappingURL=invariants.js.map