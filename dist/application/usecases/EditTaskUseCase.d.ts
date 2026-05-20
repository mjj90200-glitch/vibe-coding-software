import { Task, Priority } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
export interface EditTaskInput {
    title: string;
    description: string;
    priority: Priority;
    dueDate: Date;
}
export declare class EditTaskUseCase {
    private readonly taskRepo;
    constructor(taskRepo: TaskRepository);
    execute(taskId: string, input: EditTaskInput): Task;
}
