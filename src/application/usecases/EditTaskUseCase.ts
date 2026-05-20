import { Task, Priority } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";

export interface EditTaskInput {
  title: string;
  description: string;
  priority: Priority;
  dueDate: Date;
}

export class EditTaskUseCase {
  constructor(private readonly taskRepo: TaskRepository) {}

  execute(taskId: string, input: EditTaskInput): Task {
    const taskList = this.taskRepo.getTaskList();
    const task = taskList.getTask(taskId);
    if (!task) {
      throw new Error(`任务 ${taskId} 不存在`);
    }
    task.edit(input.title, input.description, input.priority, input.dueDate);
    this.taskRepo.save(taskList);
    return task;
  }
}
