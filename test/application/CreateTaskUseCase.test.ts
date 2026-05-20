import { User, Priority } from "../../src/domain";
import { InMemoryTaskRepository } from "../../src/infrastructure/repositories/InMemoryTaskRepository";
import { CreateTaskUseCase } from "../../src/application/usecases/CreateTaskUseCase";

describe("CreateTaskUseCase", () => {
  const user = new User("user-1", "测试学生");
  const repo = new InMemoryTaskRepository(user);
  const useCase = new CreateTaskUseCase(repo);

  it("应成功创建任务并持久化", () => {
    const task = useCase.execute({
      title: "完成高数作业",
      description: "P45 习题",
      priority: Priority.HIGH,
      dueDate: new Date(Date.now() + 86400000),
    });

    expect(task.title).toBe("完成高数作业");
    expect(task.priority).toBe(Priority.HIGH);

    const saved = repo.getTaskList().getTask(task.id);
    expect(saved).toBeDefined();
    expect(saved!.title).toBe("完成高数作业");
  });
});
