"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonFileTaskRepository = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const crypto = __importStar(require("crypto"));
const domain_1 = require("../../domain");
/**
 * 基于 JSON 文件持久化的 TaskRepository 实现。
 * 将 TaskList 序列化为 JSON 存储到本地文件。
 */
class JsonFileTaskRepository {
    constructor(user, dataDir = "./data") {
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
        this.filePath = path.join(dataDir, `${user.id}.json`);
        this.taskList = this.load(user);
    }
    getTaskList() {
        return this.taskList;
    }
    save(taskList) {
        this.taskList = taskList;
        const data = {
            id: taskList.id,
            ownerId: taskList.ownerId,
            tasks: taskList.getAllTasks().map(t => ({
                id: t.id,
                title: t.title,
                description: t.description,
                priority: t.priority,
                status: t.status,
                dueDate: t.dueDate.toISOString(),
                createdAt: t.createdAt.toISOString(),
                completedAt: t.completedAt?.toISOString() ?? null,
                reminder: t.reminder,
            })),
        };
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), "utf-8");
    }
    nextId() {
        return crypto.randomUUID();
    }
    load(user) {
        const taskList = new domain_1.TaskList(crypto.randomUUID(), user.id);
        if (!fs.existsSync(this.filePath)) {
            return taskList;
        }
        const raw = JSON.parse(fs.readFileSync(this.filePath, "utf-8"));
        for (const t of raw.tasks) {
            const task = new domain_1.Task(t.id, t.title, t.description, t.priority, t.status, new Date(t.dueDate), t.reminder, new Date(t.createdAt));
            if (t.completedAt) {
                task.completedAt = new Date(t.completedAt);
            }
            taskList.addTask(task);
        }
        return taskList;
    }
}
exports.JsonFileTaskRepository = JsonFileTaskRepository;
//# sourceMappingURL=JsonFileTaskRepository.js.map