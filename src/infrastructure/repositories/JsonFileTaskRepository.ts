import * as fs from "fs";
import * as path from "path";
import * as crypto from "crypto";
import { TaskList, Task, User } from "../../domain";
import { TaskRepository } from "./TaskRepository";

/**
 * 基于 JSON 文件持久化的 TaskRepository 实现。
 * 将 TaskList 序列化为 JSON 存储到本地文件。
 */
export class JsonFileTaskRepository implements TaskRepository {
  private taskList: TaskList;
  private readonly filePath: string;

  constructor(user: User, dataDir: string = "./data") {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    this.filePath = path.join(dataDir, `${user.id}.json`);
    this.taskList = this.load(user);
  }

  getTaskList(): TaskList {
    return this.taskList;
  }

  save(taskList: TaskList): void {
    this.taskList = taskList;
    const data = {
      id: taskList.id,
      ownerId: taskList.ownerId,
      tasks: taskList.getAllTasks().map(t => ({
        id: t.id,
        title: t.title,
        description: t.description,
        priority: t.priority,
        status: t.status,
        dueDate: t.dueDate.toISOString(),
        createdAt: t.createdAt.toISOString(),
        completedAt: t.completedAt?.toISOString() ?? null,
        reminder: t.reminder,
      })),
    };
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), "utf-8");
  }

  nextId(): string {
    return crypto.randomUUID();
  }

  private load(user: User): TaskList {
    const taskList = new TaskList(crypto.randomUUID(), user.id);
    if (!fs.existsSync(this.filePath)) {
      return taskList;
    }
    const raw = JSON.parse(fs.readFileSync(this.filePath, "utf-8"));
    for (const t of raw.tasks) {
      const task = new Task(
        t.id,
        t.title,
        t.description,
        t.priority,
        t.status,
        new Date(t.dueDate),
        t.reminder,
        new Date(t.createdAt),
      );
      if (t.completedAt) {
        task.completedAt = new Date(t.completedAt);
      }
      taskList.addTask(task);
    }
    return taskList;
  }
}
