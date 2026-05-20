/**
 * 简易路由表定义 —— 不依赖具体 HTTP 框架。
 * 可轻松对接到 Express / Koa / Fastify。
 */
export interface Route {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  handler: string; // 映射到 TaskController 的方法名
}

export const routes: Route[] = [
  { method: "POST",   path: "/tasks",             handler: "createTask" },
  { method: "GET",    path: "/tasks",             handler: "listTasks" },
  { method: "GET",    path: "/tasks/progress",    handler: "getProgress" },
  { method: "PATCH",  path: "/tasks/:id/done",    handler: "markTaskDone" },
  { method: "PUT",    path: "/tasks/:id",         handler: "editTask" },
  { method: "DELETE", path: "/tasks/:id",         handler: "deleteTask" },
];
