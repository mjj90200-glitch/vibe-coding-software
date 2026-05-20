import { TaskList, Task, Priority, TaskStatus } from "../../src/domain";

const createTestTask = (id: string, title: string, priority: Priority, dueDate: Date) =>
  new Task(id, title, "", priority, TaskStatus.TODO, dueDate);

describe("TaskList 聚合根", () => {
  let taskList: TaskList;
  const tomorrow = new Date(Date.now() + 86400000);
  const dayAfter = new Date(Date.now() + 172800000);

  beforeEach(() => {
    taskList = new TaskList("list-1", "user-1");
  });

  it("应成功添加任务", () => {
    const task = createTestTask("t1", "高数作业", Priority.HIGH, tomorrow);
    taskList.addTask(task);
    expect(taskList.getTask("t1")).toBe(task);
    expect(taskList.getAllTasks()).toHaveLength(1);
  });

  it("添加重复标题的待办任务时应抛出异常", () => {
    taskList.addTask(createTestTask("t1", "高数作业", Priority.HIGH, tomorrow));
    expect(() =>
      taskList.addTask(createTestTask("t2", "高数作业", Priority.LOW, dayAfter)),
    ).toThrow("已存在");
  });

  it("应按截止日期正确排序", () => {
    taskList.addTask(createTestTask("t1", "任务1", Priority.LOW, dayAfter));
    taskList.addTask(createTestTask("t2", "任务2", Priority.LOW, tomorrow));
    const sorted = taskList.getTasksSortedByDueDate();
    expect(sorted[0].id).toBe("t2");
    expect(sorted[1].id).toBe("t1");
  });

  it("应按优先级正确排序", () => {
    taskList.addTask(createTestTask("t1", "任务1", Priority.LOW, tomorrow));
    taskList.addTask(createTestTask("t2", "任务2", Priority.HIGH, tomorrow));
    const sorted = taskList.getTasksSortedByPriority();
    expect(sorted[0].priority).toBe(Priority.HIGH);
    expect(sorted[1].priority).toBe(Priority.LOW);
  });

  it("应正确统计已完成任务", () => {
    const task = createTestTask("t1", "任务1", Priority.MEDIUM, tomorrow);
    taskList.addTask(task);
    task.markDone();
    const completed = taskList.getCompletedTasksInRange(
      new Date(Date.now() - 86400000),
      new Date(Date.now() + 86400000),
    );
    expect(completed).toHaveLength(1);
  });

  it("删除不存在的任务应抛出异常", () => {
    expect(() => taskList.removeTask("not-exist")).toThrow("不存在");
  });
});
