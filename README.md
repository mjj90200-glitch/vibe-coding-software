# StudyFlow — 个人学习任务管理与进度跟踪系统

面向学生的个人学习任务管理工具，支持任务记录、优先级排序、截止日期提醒与完成进度统计。

## 技术栈

| 类别 | 选型 |
|------|------|
| 语言 | TypeScript (strict) |
| 运行时 | Node.js ≥ 19 |
| 测试 | Jest + ts-jest |
| 持久化 | JSON 文件 / 内存存储 |

## 快速开始

```bash
# 安装依赖
npm install

# 类型检查
npm run build

# 运行测试
npm test

# 持续测试
npm run test:watch
```

## 分层架构

```
src/
├── domain/          # 领域层 — 实体、值对象、业务不变量
├── application/     # 应用层 — 用例编排与应用服务
├── infrastructure/  # 基础设施层 — 持久化实现、配置
├── interfaces/      # 接口层 — HTTP 控制器与路由定义
```

依赖方向：`interfaces → application → domain ← infrastructure`

## 核心领域模型

| 对象 | 类型 | 说明 |
|------|------|------|
| User | Entity | 学生用户，单用户系统 |
| Task | Entity | 学习任务，具有标题、优先级、截止日期、状态 |
| TaskList | Aggregate Root | 任务列表聚合根，管理任务集合 |
| Priority | Enum (VO) | HIGH / MEDIUM / LOW |
| TaskStatus | Enum (VO) | TODO → IN_PROGRESS → DONE |
| ReminderPolicy | Value Object | 提醒提前量与开关 |
| ProgressReport | Computed VO | 由 TaskList 实时计算生成 |

## 业务不变量

1. 任务截止时间不能早于创建时间
2. 已完成任务不可修改核心属性
3. 高优先级任务必须具有截止日期
4. 提醒提前量必须在 1 分钟到 30 天之间
5. 同一 TaskList 中不允许存在标题相同的待办任务

## API 路由

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/tasks` | 创建任务 |
| GET | `/tasks` | 查询任务列表（支持 `?status=&sortBy=`） |
| GET | `/tasks/progress` | 获取进度报告（`?startDate=&endDate=`） |
| PATCH | `/tasks/:id/done` | 标记任务完成 |
| PUT | `/tasks/:id` | 编辑任务 |
| DELETE | `/tasks/:id` | 删除任务 |

## 脚本

| 命令 | 说明 |
|------|------|
| `npm run build` | TypeScript 编译 |
| `npm run start` | 启动编译后应用 |
| `npm run dev` | ts-node 直接运行 |
| `npm test` | 运行全部测试并输出覆盖率 |
| `npm run test:watch` | 监视模式运行测试 |
