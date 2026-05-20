export interface AppConfig {
  /** 数据存储目录（JSON 文件模式） */
  dataDir: string;
  /** 默认提醒提前量（分钟） */
  defaultReminderAdvanceMinutes: number;
  /** 即将到期提醒阈值（小时） */
  upcomingDeadlineThresholdHours: number;
}

export const defaultConfig: AppConfig = {
  dataDir: "./data",
  defaultReminderAdvanceMinutes: 1440, // 24 小时
  upcomingDeadlineThresholdHours: 24,
};
