"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetProgressReportUseCase = void 0;
const domain_1 = require("../../domain");
class GetProgressReportUseCase {
    constructor(taskRepo) {
        this.taskRepo = taskRepo;
    }
    execute(range) {
        const taskList = this.taskRepo.getTaskList();
        return domain_1.ProgressReport.generate(taskList, range.startDate, range.endDate);
    }
}
exports.GetProgressReportUseCase = GetProgressReportUseCase;
//# sourceMappingURL=GetProgressReportUseCase.js.map