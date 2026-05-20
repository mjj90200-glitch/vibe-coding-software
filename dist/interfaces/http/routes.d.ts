/**
 * 简易路由表定义 —— 不依赖具体 HTTP 框架。
 * 可轻松对接到 Express / Koa / Fastify。
 */
export interface Route {
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    path: string;
    handler: string;
}
export declare const routes: Route[];
