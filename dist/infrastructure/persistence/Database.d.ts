/**
 * 数据库抽象基类 —— 预留给未来关系型数据库或 IndexedDB 实现。
 * 当前阶段使用 JSON 文件 / 内存存储。
 */
export declare abstract class Database {
    abstract connect(): Promise<void>;
    abstract disconnect(): Promise<void>;
    abstract isConnected(): boolean;
}
