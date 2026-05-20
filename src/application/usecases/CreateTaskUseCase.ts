import { Task, TaskList, Priority, TaskStatus, ReminderPolicy } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority: Priority;
  dueDate: Date;
  reminder?: ReminderPolicy;
}

export class CreateTaskUseCase {
  constructor(private readonly taskRepo: TaskRepository) {}

  execute(input: CreateTaskInput): Task {
    const task = new Task(
      this.taskRepo.nextId(),
      input.title,
      input.description ?? "",
      input.priority,
      TaskStatus.TODO,
      input.dueDate,
      input.reminder ?? new ReminderPolicy(),
    );

    const taskList = this.taskRepo.getTaskList();
    taskList.addTask(task);
    this.taskRepo.save(taskList);
    return task;
  }
}
