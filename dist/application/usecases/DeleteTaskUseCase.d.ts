import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
export declare class DeleteTaskUseCase {
    private readonly taskRepo;
    constructor(taskRepo: TaskRepository);
    execute(taskId: string): void;
}
