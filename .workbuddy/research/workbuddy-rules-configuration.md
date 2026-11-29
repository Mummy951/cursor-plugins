# WorkBuddy 如何配置 Rules（规则）

调研日期：2026-11-29。只依据一手资料：WorkBuddy 官方文档、其官方链接指向的 CodeBuddy 文档、以及本机只读检查。文中「【文档】」「【本机】」「【推断】」「【未证实】」标注证据等级。

## 1. 直接回答

WorkBuddy 桌面端**没有一个独立的、全局的「Rules」设置页**（官方「系统设置」页的设置项列表里没有规则项）。要分两种场景：

1. **日常办公 / 通用任务**：用「记忆与进化」（设置 → 记忆，自动从会话抽取偏好并注入系统提示词）与技能 / 专家承载持久化行为，没有 Cursor 式的规则文件。【文档】
2. **代码开发**：WorkBuddy 官方明确说明会自动识别并加载**用户级 `.codebuddy` 配置，包括规则**；规则目录与格式沿用 CodeBuddy Code 的 `~/.codebuddy/rules/*.md`（用户级）和项目根 `.codebuddy/rules/*.md`（项目级），frontmatter 用 `enabled` / `alwaysApply` / `paths`。项目级 > 用户级 > 插件级。【文档】

所以正确写法是 `~/.codebuddy/rules/preferences.md` 或 `<项目>/.codebuddy/rules/api.md`，**不是** `~/.workbuddy/rules/`。旧迁移笔记里写的 `~/.workbuddy/rules/pstack-models.mdc` 没有官方文档支持，本机也不存在该目录，应视为待修正。【文档 + 本机 + 推断】

## 2. 证据分级表

| # | 结论 | 等级 | 来源 |
|---|---|---|---|
| 1 | WorkBuddy 系统设置无规则项；有「记忆与进化」「智能体」「模型配置」等 | 文档 | [系统设置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting) |
| 2 | 「进行代码开发时，WorkBuddy 会自动识别并加载你在个人环境中定义的用户级 `.codebuddy` 配置，包括规则、技能（Skills）、命令（Commands）、MCP 等」，且「用户级配置与项目级配置按明确的优先级合并生效，互不冲突」 | 文档（原文） | 同上，「代码开发的用户级配置兼容说明」 |
| 3 | 全局规则目录 `~/.codebuddy/rules/`、项目规则目录 `.codebuddy/rules/`；所有 `.md` 文件自动加载，支持子目录 | 文档（WorkBuddy 官方链接指向） | [.codebuddy 目录结构说明](https://www.workbuddy.cn/docs/cli/codebuddy-dir) |
| 4 | 规则字段 `enabled`(默认 true)、`alwaysApply`(默认 true)、`paths`；`alwaysApply:true` 恒注入，`false`+`paths` 仅操作匹配文件时触发，`false` 且无 `paths` 不加载 | 文档 | [记忆管理 · 规则系统](https://www.workbuddy.cn/docs/cli/memory#%E4%BD%BF%E7%94%A8-codebuddy-rules-%E5%AE%9E%E7%8E%B0%E6%A8%A1%E5%9D%97%E5%8C%96%E8%A7%84%E5%88%99) |
| 5 | 优先级：项目级 > 用户级 > 插件级；配置优先级：命令行 > `.codebuddy/settings.local.json` > `.codebuddy/settings.json` > `~/.codebuddy/settings.json` > 默认 | 文档 | [.codebuddy 目录结构说明](https://www.workbuddy.cn/docs/cli/codebuddy-dir#%E9%85%8D%E7%BD%AE%E4%BC%98%E5%85%88%E7%BA%A7) |
| 6 | 加载顺序：用户级 CODEBUDDY.md → 用户级 rules → 项目级 CODEBUDDY.md（向上递归）→ 项目级 rules（仅 cwd，不向上）→ 本地记忆 → 子目录记忆 | 文档 | [记忆管理](https://www.workbuddy.cn/docs/cli/memory) |
| 7 | 手动新增/修改规则文件需重启进程才生效；`/memory` 可查看已加载规则 | 文档 | 同上「缓存与重载」「常见问题」 |
| 8 | CLI 条件规则由 glob 匹配文件操作触发，不支持模型智能选择；IDE 支持 `@RuleName` 手动引用与模型智能判断 | 文档 | 同上「与 CodeBuddy IDE 的兼容性」 |
| 9 | CodeBuddy IDE 的规则是 `.codebuddy/rules/<规则名>/RULE.mdc`，三种类型「总是 / 智能体请求 / 手动」，字段 `description`/`alwaysApply`/`enabled`/`updatedAt`/`provider`，改后需新会话 | 文档（非 WorkBuddy 桌面） | [CodeBuddy IDE 规则](https://www.codebuddy.cn/docs/ide/User-guide/Rules) |
| 10 | 本机 `C:\Users\zheng\.workbuddy\` 无 `rules/` 子目录；`settings.json` 里的 `rules` 字段属于沙箱 `orderedRules` 文件/命令/网络权限，不是 AI 规则 | 本机 | `C:/Users/zheng/.workbuddy/settings.json:19-23, 1250-1259` |
| 11 | 本机 `C:\Users\zheng\.codebuddy\` 只有 `diagnostics/`、`logs/`，无 `rules/`；项目 `.workbuddy/` 有 `memory/`、`research/`、`skills/`，无 `rules/` | 本机 | 目录只读检查 |
| 12 | 旧迁移笔记称路径改为 `~/.workbuddy/rules/pstack-models.mdc` | 未证实（与 #3 冲突） | `.workbuddy/将cursor的pstack适配到workbuddy.md:61` |
| 13 | WorkBuddy 桌面代码开发实际采用 CLI 式 `.md` 规则，还是 IDE 式 `RULE.mdc`，官方未逐字写明 | 未证实 | 由 #2 与 #3/#9 的差异推断 |

## 3. 配置实操

### 3.1 代码开发场景（有官方链路支持）

**用户级规则（所有项目生效，仅本机）：**

```text
~/.codebuddy/rules/
├── preferences.md
└── workflows/
    └── review.md
```

```markdown
---
enabled: true
alwaysApply: false
paths: src/api/**/*.ts
---

# API 开发规则
- 所有端点必须做输入校验
- 使用统一错误响应格式
```

**项目级规则（随 git 共享给团队）：**

```text
<项目根>/
├── CODEBUDDY.md          # 项目主记忆（也可放 .codebuddy/CODEBUDDY.md）
└── .codebuddy/
    └── rules/
        ├── code-style.md
        ├── testing.md
        └── frontend/
            └── react.md
```

**字段速查：**

| 字段 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `enabled` | boolean | `true` | `false` 时完全不加载 |
| `alwaysApply` | boolean | `true` | `true` 恒注入；`false` 时需配合 `paths` |
| `paths` | string / string[] | 无 | 文件 glob；启用 `matchBase`，支持 `{}` 展开与逗号组合，如 `src/**/*.{ts,tsx}` |

**注意：**
- `alwaysApply: false` 且没有 `paths` → 规则不会加载（不是「手动按需」）。
- 条件规则在 `@文件` 引用或 Read/Glob/Grep/Edit/Write 操作匹配文件时触发，作为系统提醒注入，不重复注入。
- 项目级规则只从当前工作目录加载，不向上递归；主记忆 `CODEBUDDY.md` 才向上递归。
- 支持符号链接共享规则目录；循环链接会被检测。
- 手动改文件后需重启进程；`/memory` 面板可查看已加载规则。
- 可通过 `settings.json` 的 `"memory": { "parentDiscovery": false }` 或环境变量 `CODEBUDDY_DISABLE_PARENT_MEMORY=1` 关闭向上递归。

### 3.2 通用办公场景（没有 Rules 文件）

- **设置 → 记忆与进化**：查看 / 编辑 / 删除自动抽取的记忆，或一键关闭；记忆会注入系统提示词。也支持从其他 AI 产品导入习惯。
- **技能（Skill）与专家**：把可复用的工作方法打包成技能；本机用户级技能目录为 `~/.workbuddy/skills/<name>/SKILL.md`，项目级为 `<项目>/.workbuddy/skills/<name>/SKILL.md`（本机实测存在）。
- **工作区记忆**：`<项目>/.workbuddy/memory/YYYY-MM-DD.md`（日志，追加）与 `MEMORY.md`（长期项目约定）。这是当前会话系统提示中登记的本地约定，属于 WorkBuddy 工作台自身的持久化方式，不是 CodeBuddy 规则系统。

### 3.3 与 Cursor / CodeBuddy IDE / CodeBuddy Code 的迁移映射

| 来源 | 目标（WorkBuddy 代码开发，按 CLI 格式） |
|---|---|
| Cursor `.cursor/rules/foo.mdc` | `<项目>/.codebuddy/rules/foo.md`（去掉 `.mdc` 目录式约定） |
| Cursor `alwaysApply: true` | 省略 `alwaysApply` 或写 `true` |
| Cursor `globs: ...` | `paths: ...` |
| Cursor `description: ...` | CLI 无对应字段；可写进正文首行，或改用 IDE 式规则 |
| Cursor Team Rules | 无对应；用项目规则 + git 共享 |
| CodeBuddy IDE `.codebuddy/rules/foo/RULE.mdc` | `<项目>/.codebuddy/rules/foo.md`（若 WorkBuddy 桌面按 CLI 加载） |
| IDE「智能体请求」 | CLI 不支持模型智能选规则；近似为 `alwaysApply:false` + `paths` 条件触发，或保留在 IDE 场景使用 |
| IDE「手动」`@name` | CLI 无 `@RuleName`；用 `@path/to/file` 引用文件触发条件规则 |
| `AGENTS.md` | 保留可用；`CODEBUDDY.md` 存在时优先，官方建议新项目用 `CODEBUDDY.md` |

## 4. 未能核实的问题

1. WorkBuddy 桌面「代码开发」模式到底按 CLI 式 `.md` 规则加载，还是同时支持 IDE 式 `RULE.mdc`；官方文档只说「包括规则」并链接到 CLI 目录说明，未逐字确认格式。
2. 用户级 `.codebuddy` 配置在 WorkBuddy 桌面端的完整加载时机（是否需重启、是否每次新会话生效），官方只说「自动识别并加载」「优先级合并」。
3. WorkBuddy 通用（非代码）任务是否读取 `.codebuddy/rules/`；文档未提及，推断为不读取。
4. 旧迁移笔记中的 `~/.workbuddy/rules/pstack-models.mdc` 来源依据；本机无该目录，建议按 `~/.codebuddy/rules/pstack-models.md` 修正后实测。

## 5. 来源

- [WorkBuddy 系统设置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting)
- [WorkBuddy 记忆](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Memory)
- [WorkBuddy 简介](https://www.workbuddy.cn/docs/workbuddy/Overview)
- [.codebuddy 目录结构说明](https://www.workbuddy.cn/docs/cli/codebuddy-dir)
- [管理 CodeBuddy 的记忆（规则系统）](https://www.workbuddy.cn/docs/cli/memory)
- [CodeBuddy IDE 规则](https://www.codebuddy.cn/docs/ide/User-guide/Rules)（对比用，非 WorkBuddy 桌面文档）
- [Cursor Rules](https://cursor.com/docs/rules)（对比用）
- 本机只读路径：`C:/Users/zheng/.workbuddy/settings.json`、`C:/Users/zheng/.workbuddy/`、`C:/Users/zheng/.codebuddy/`、`E:/AIWorkspace/vibecoding/cursor-plugins/.workbuddy/`
