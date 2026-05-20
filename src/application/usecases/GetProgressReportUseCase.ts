import { ProgressReport, DateRange } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";

export class GetProgressReportUseCase {
  constructor(private readonly taskRepo: TaskRepository) {}

  execute(range: DateRange): ProgressReport {
    const taskList = this.taskRepo.getTaskList();
    return ProgressReport.generate(taskList, range.startDate, range.endDate);
  }
}
