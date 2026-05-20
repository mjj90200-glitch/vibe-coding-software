# StudyFlow 架构说明

## 分层架构

```
interfaces/     → HTTP Controller, Routes (API 层)
application/    → UseCases, TaskService (用例编排)
domain/         → Entity, Value Object, Invariants (核心业务)
infrastructure/ → Repository, Persistence, Config (技术支撑)
```

## 技术选型

- 运行时: Node.js
- 语言: TypeScript
- 测试: Jest + ts-jest
- 持久化: JSON 文件 / 内存存储
