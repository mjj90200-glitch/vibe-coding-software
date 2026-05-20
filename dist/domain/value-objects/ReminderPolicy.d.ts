export declare class ReminderPolicy {
    readonly enabled: boolean;
    readonly advanceMinutes: number;
    constructor(enabled?: boolean, advanceMinutes?: number);
    equals(other: ReminderPolicy): boolean;
}
