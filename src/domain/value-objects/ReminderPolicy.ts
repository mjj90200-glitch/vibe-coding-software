export class ReminderPolicy {
  constructor(
    public readonly enabled: boolean = true,
    public readonly advanceMinutes: number = 1440 // 默认24小时
  ) {
    if (advanceMinutes <= 0 || advanceMinutes > 43200) {
      throw new Error("提醒提前量必须在 1 分钟到 30 天之间");
    }
  }

  equals(other: ReminderPolicy): boolean {
    return this.enabled === other.enabled && this.advanceMinutes === other.advanceMinutes;
  }
}
