import * as crypto from "crypto";
import { TaskList, User } from "../../domain";
import { TaskRepository } from "./TaskRepository";

export class InMemoryTaskRepository implements TaskRepository {
  private taskList: TaskList;

  constructor(user: User) {
    this.taskList = new TaskList(crypto.randomUUID(), user.id);
  }

  getTaskList(): TaskList {
    return this.taskList;
  }

  save(taskList: TaskList): void {
    this.taskList = taskList;
  }

  nextId(): string {
    return crypto.randomUUID();
  }
}
