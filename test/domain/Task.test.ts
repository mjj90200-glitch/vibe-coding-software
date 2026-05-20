import { Task, Priority, TaskStatus, ReminderPolicy } from "../../src/domain";

describe("Task 实体", () => {
  const validDueDate = new Date(Date.now() + 86400000); // 明天

  it("应成功创建一个有效任务", () => {
    const task = new Task(
      "t1",
      "完成高数作业",
      "第三章习题",
      Priority.HIGH,
      TaskStatus.TODO,
      validDueDate,
    );
    expect(task.title).toBe("完成高数作业");
    expect(task.priority).toBe(Priority.HIGH);
    expect(task.status).toBe(TaskStatus.TODO);
  });

  it("高优先级任务没有截止日期时应抛出异常", () => {
    expect(
      () => new Task("t1", "紧急任务", "", Priority.HIGH, TaskStatus.TODO, null as any),
    ).toThrow("高优先级任务必须设置截止日期");
  });

  it("截止时间早于创建时间时应抛出异常", () => {
    const pastDate = new Date("2020-01-01");
    expect(
      () => new Task("t1", "过期任务", "", Priority.LOW, TaskStatus.TODO, pastDate),
    ).toThrow("截止时间不能早于当前时间");
  });

  it("标记完成后 completedAt 应有值", () => {
    const task = new Task("t1", "测试", "", Priority.MEDIUM, TaskStatus.TODO, validDueDate);
    task.markDone();
    expect(task.status).toBe(TaskStatus.DONE);
    expect(task.completedAt).not.toBeNull();
  });

  it("已完成任务应可重新打开", () => {
    const task = new Task("t1", "测试", "", Priority.MEDIUM, TaskStatus.TODO, validDueDate);
    task.markDone();
    task.reopen();
    expect(task.status).toBe(TaskStatus.IN_PROGRESS);
    expect(task.completedAt).toBeNull();
  });

  it("已完成任务编辑时应抛出异常", () => {
    const task = new Task("t1", "测试", "", Priority.MEDIUM, TaskStatus.TODO, validDueDate);
    task.markDone();
    expect(() => task.edit("新标题", "", Priority.LOW, validDueDate)).toThrow(
      "已完成的任务不可修改",
    );
  });

  it("应可标记任务为进行中", () => {
    const task = new Task("t1", "测试", "", Priority.LOW, TaskStatus.TODO, validDueDate);
    task.markInProgress();
    expect(task.status).toBe(TaskStatus.IN_PROGRESS);
  });
});
