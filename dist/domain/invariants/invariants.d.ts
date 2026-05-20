import { Priority } from "../value-objects/Priority";
import { TaskStatus } from "../value-objects/TaskStatus";
/**
 * INV-01: 截止时间不能早于创建时间。
 */
export declare function enforceDueDateAfterNow(dueDate: Date, now?: Date): void;
/**
 * INV-02: 已完成任务不可修改核心属性。
 */
export declare function enforceDoneTaskImmutable(status: TaskStatus, field: string): void;
/**
 * INV-03: 高优先级任务必须具有截止日期。
 */
export declare function enforceHighPriorityHasDueDate(priority: Priority, dueDate: Date | null): void;
/**
 * INV-04: 提醒提前量必须在有效范围内 (已在 ReminderPolicy 构造函数中校验)。
 */
/**
 * INV-05: 同一 TaskList 中不允许存在标题相同的待办任务。
 */
export declare function enforceNoDuplicateTodoTitle(existingTitles: string[], newTitle: string): void;
