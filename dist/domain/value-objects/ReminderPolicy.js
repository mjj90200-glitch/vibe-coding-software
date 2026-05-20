"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReminderPolicy = void 0;
class ReminderPolicy {
    constructor(enabled = true, advanceMinutes = 1440 // 默认24小时
    ) {
        this.enabled = enabled;
        this.advanceMinutes = advanceMinutes;
        if (advanceMinutes <= 0 || advanceMinutes > 43200) {
            throw new Error("提醒提前量必须在 1 分钟到 30 天之间");
        }
    }
    equals(other) {
        return this.enabled === other.enabled && this.advanceMinutes === other.advanceMinutes;
    }
}
exports.ReminderPolicy = ReminderPolicy;
//# sourceMappingURL=ReminderPolicy.js.map