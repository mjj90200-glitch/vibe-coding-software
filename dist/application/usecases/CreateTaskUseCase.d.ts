import { Task, Priority, ReminderPolicy } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
export interface CreateTaskInput {
    title: string;
    description?: string;
    priority: Priority;
    dueDate: Date;
    reminder?: ReminderPolicy;
}
export declare class CreateTaskUseCase {
    private readonly taskRepo;
    constructor(taskRepo: TaskRepository);
    execute(input: CreateTaskInput): Task;
}
