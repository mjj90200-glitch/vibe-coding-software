"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DateRange = void 0;
class DateRange {
    constructor(startDate, endDate) {
        this.startDate = startDate;
        this.endDate = endDate;
        if (endDate <= startDate) {
            throw new Error("结束日期必须晚于开始日期");
        }
    }
    contains(date) {
        return date >= this.startDate && date <= this.endDate;
    }
    equals(other) {
        return (this.startDate.getTime() === other.startDate.getTime() &&
            this.endDate.getTime() === other.endDate.getTime());
    }
}
exports.DateRange = DateRange;
//# sourceMappingURL=DateRange.js.map