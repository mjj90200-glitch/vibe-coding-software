import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";

export class DeleteTaskUseCase {
  constructor(private readonly taskRepo: TaskRepository) {}

  execute(taskId: string): void {
    const taskList = this.taskRepo.getTaskList();
    taskList.removeTask(taskId);
    this.taskRepo.save(taskList);
  }
}
