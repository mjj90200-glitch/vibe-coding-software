import { Priority } from "../value-objects/Priority";
import { TaskStatus } from "../value-objects/TaskStatus";
import { ReminderPolicy } from "../value-objects/ReminderPolicy";
import {
  enforceDueDateAfterNow,
  enforceDoneTaskImmutable,
  enforceHighPriorityHasDueDate,
} from "../invariants/invariants";

export class Task {
  public readonly createdAt: Date;
  public completedAt: Date | null = null;

  constructor(
    public readonly id: string,
    public title: string,
    public description: string,
    public priority: Priority,
    public status: TaskStatus,
    public dueDate: Date,
    public reminder: ReminderPolicy = new ReminderPolicy(),
    createdAt?: Date,
  ) {
    enforceHighPriorityHasDueDate(priority, dueDate);
    enforceDueDateAfterNow(dueDate, createdAt ?? new Date());
    this.createdAt = createdAt ?? new Date();
  }

  markInProgress(): void {
    if (this.status === TaskStatus.DONE) {
      throw new Error("已完成的任务无法改为进行中，请先重新打开");
    }
    this.status = TaskStatus.IN_PROGRESS;
  }

  markDone(): void {
    this.status = TaskStatus.DONE;
    this.completedAt = new Date();
  }

  reopen(): void {
    if (this.status !== TaskStatus.DONE) {
      throw new Error("仅已完成的任务可以重新打开");
    }
    this.status = TaskStatus.IN_PROGRESS;
    this.completedAt = null;
  }

  edit(
    title: string,
    description: string,
    priority: Priority,
    dueDate: Date,
  ): void {
    enforceDoneTaskImmutable(this.status, "核心属性");
    enforceHighPriorityHasDueDate(priority, dueDate);
    enforceDueDateAfterNow(dueDate);
    this.title = title;
    this.description = description;
    this.priority = priority;
    this.dueDate = dueDate;
  }
}
