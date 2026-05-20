"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
exports.routes = [
    { method: "POST", path: "/tasks", handler: "createTask" },
    { method: "GET", path: "/tasks", handler: "listTasks" },
    { method: "GET", path: "/tasks/progress", handler: "getProgress" },
    { method: "PATCH", path: "/tasks/:id/done", handler: "markTaskDone" },
    { method: "PUT", path: "/tasks/:id", handler: "editTask" },
    { method: "DELETE", path: "/tasks/:id", handler: "deleteTask" },
];
//# sourceMappingURL=routes.js.map