import { ProgressReport, DateRange } from "../../domain";
import { TaskRepository } from "../../infrastructure/repositories/TaskRepository";
export declare class GetProgressReportUseCase {
    private readonly taskRepo;
    constructor(taskRepo: TaskRepository);
    execute(range: DateRange): ProgressReport;
}
