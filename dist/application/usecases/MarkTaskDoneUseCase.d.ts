import { Task } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
export declare class MarkTaskDoneUseCase {
    private readonly taskRepo;
    constructor(taskRepo: TaskRepository);
    execute(taskId: string): Task;
}
