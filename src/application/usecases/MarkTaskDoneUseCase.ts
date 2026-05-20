import { Task } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";

export class MarkTaskDoneUseCase {
  constructor(private readonly taskRepo: TaskRepository) {}

  execute(taskId: string): Task {
    const taskList = this.taskRepo.getTaskList();
    const task = taskList.getTask(taskId);
    if (!task) {
      throw new Error(`任务 ${taskId} 不存在`);
    }
    task.markDone();
    this.taskRepo.save(taskList);
    return task;
  }
}
