import { TaskList, User } from "../../domain";
import { TaskRepository } from "./TaskRepository";
export declare class InMemoryTaskRepository implements TaskRepository {
    private taskList;
    constructor(user: User);
    getTaskList(): TaskList;
    save(taskList: TaskList): void;
    nextId(): string;
}
