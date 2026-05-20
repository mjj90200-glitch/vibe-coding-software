import { TaskList, User } from "../../domain";
import { TaskRepository } from "./TaskRepository";
/**
 * 基于 JSON 文件持久化的 TaskRepository 实现。
 * 将 TaskList 序列化为 JSON 存储到本地文件。
 */
export declare class JsonFileTaskRepository implements TaskRepository {
    private taskList;
    private readonly filePath;
    constructor(user: User, dataDir?: string);
    getTaskList(): TaskList;
    save(taskList: TaskList): void;
    nextId(): string;
    private load;
}
