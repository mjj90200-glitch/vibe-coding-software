import { TaskList } from "../../domain";
export interface TaskRepository {
    /** 获取当前用户的 TaskList 聚合根 */
    getTaskList(): TaskList;
    /** 持久化整个 TaskList */
    save(taskList: TaskList): void;
    /** 生成下一个任务 ID */
    nextId(): string;
}
