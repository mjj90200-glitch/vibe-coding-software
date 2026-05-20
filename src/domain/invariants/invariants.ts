import { DomainError } from "./DomainError";
import { Priority } from "../value-objects/Priority";
import { TaskStatus } from "../value-objects/TaskStatus";

/**
 * INV-01: 截止时间不能早于创建时间。
 */
export function enforceDueDateAfterNow(dueDate: Date, now: Date = new Date()): void {
  if (dueDate < now) {
    throw new DomainError("截止时间不能早于当前时间");
  }
}

/**
 * INV-02: 已完成任务不可修改核心属性。
 */
export function enforceDoneTaskImmutable(status: TaskStatus, field: string): void {
  if (status === TaskStatus.DONE) {
    throw new DomainError(`已完成的任务不可修改 ${field}，请先重新打开任务`);
  }
}

/**
 * INV-03: 高优先级任务必须具有截止日期。
 */
export function enforceHighPriorityHasDueDate(priority: Priority, dueDate: Date | null): void {
  if (priority === Priority.HIGH && !dueDate) {
    throw new DomainError("高优先级任务必须设置截止日期");
  }
}

/**
 * INV-04: 提醒提前量必须在有效范围内 (已在 ReminderPolicy 构造函数中校验)。
 */

/**
 * INV-05: 同一 TaskList 中不允许存在标题相同的待办任务。
 */
export function enforceNoDuplicateTodoTitle(existingTitles: string[], newTitle: string): void {
  if (existingTitles.includes(newTitle)) {
    throw new DomainError(`待办任务"${newTitle}"已存在，请勿重复添加`);
  }
}
