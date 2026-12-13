---
description: 对 TypeScript 联合类型和枚举使用穷尽式 switch 处理
alwaysApply: true
---

typescript-exhaustive-switch: 在对可辨识联合（discriminated unions）或枚举编写 switch 语句时，应在 default 分支中加入 `never` 类型检查，使新增的变体在得到处理之前触发编译期报错。
