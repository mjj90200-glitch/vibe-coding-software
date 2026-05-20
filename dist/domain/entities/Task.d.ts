import { Priority } from "../value-objects/Priority";
import { TaskStatus } from "../value-objects/TaskStatus";
import { ReminderPolicy } from "../value-objects/ReminderPolicy";
export declare class Task {
    readonly id: string;
    title: string;
    description: string;
    priority: Priority;
    status: TaskStatus;
    dueDate: Date;
    reminder: ReminderPolicy;
    readonly createdAt: Date;
    completedAt: Date | null;
    constructor(id: string, title: string, description: string, priority: Priority, status: TaskStatus, dueDate: Date, reminder?: ReminderPolicy, createdAt?: Date);
    markInProgress(): void;
    markDone(): void;
    reopen(): void;
    edit(title: string, description: string, priority: Priority, dueDate: Date): void;
}
