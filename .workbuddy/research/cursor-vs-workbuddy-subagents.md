# Cursor 与 WorkBuddy / CodeBuddy IDE 的 Subagent 机制对比

调研日期：2026-11-29。所有事实均来自官方文档；每条结论后附来源链接。

## 0. 范围与命名说明

- 用户给出的 "WorkBuddy" 参考链接实际是 **CodeBuddy IDE** 的官方文档《Subagents 使用指南》（页面标题为"Subagents 使用指南 | 腾讯云代码助手 CodeBuddy"）：[codebuddy.cn/docs/ide/Features/Subagents](https://www.codebuddy.cn/docs/ide/Features/Subagents#%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E)。
- [WorkBuddy 官方 Overview](https://www.workbuddy.cn/docs/workbuddy/Overview) 介绍的是全场景 AI 工作台（文档、表格、PPT、连接器、专家与技能），**未列出 Subagent 文档页**；WorkBuddy 自身的多任务并行能力与本文所比较的 IDE 级 Subagents 不是同一个公开配置项。下文把 CodeBuddy IDE 的 Subagents 作为用户所指的"WorkBuddy 侧"实现来比较，并保留这一区别。
- Cursor 侧来源：[cursor.com/docs/subagents](https://cursor.com/docs/subagents)。

## 1. 一句话结论

两者都采用"Markdown 文件 + YAML frontmatter + 正文 System Prompt"来定义子代理，且都由主 Agent 依据 description 自动委派；核心差别在于 **Cursor 把子代理当成可由主 Agent 主动发起的 Task 调用（支持 `/name` 显式触发、前台/后台、嵌套、恢复、云上执行），而 CodeBuddy IDE 把子代理分成 agentic（自动委派、不可中途干预）与 manual（用户手动选中后完全替代主 Agent）两种模式，并把工具/MCP 白名单与工具授权（Auto Run）作为一等配置**。

## 1.1 直接回答：Cursor 定义的 agent 能否给 WorkBuddy 用？

- **不能指望直接用**：CodeBuddy IDE / CLI 官方文档只声明扫描 `.codebuddy/agents/` 与 `~/.codebuddy/agents/`，未声明读取 `.cursor/agents/` 或 `~/.cursor/agents/`，也没有任何兼容说明；WorkBuddy 桌面工作台的公开文档同样没有开放自定义 subagent 文件入口。原样复制过去不应视为会生效。
- **可以低成本迁移**：两边都是 Markdown + YAML frontmatter + prompt 正文，`name`、`description`、`model`（取值需换算）和整段 System Prompt 都能复用；要改的是目录、少数字段名和工具/权限模型。
- **如果目标是 WorkBuddy 桌面工作台**：更合适的落点是 Skill（`SKILL.md`，`name` + `description` + 指令正文；CLI 侧还支持 `context: fork` + `agent` + `model`，让技能在独立 subagent 上下文中执行）或 Expert。当前 WorkBuddy 会话实际支持项目级 `.workbuddy/skills/<name>/SKILL.md`。
- **注意命名**：用户给的链接是 CodeBuddy IDE 文档；`workbuddy.cn/docs/cli/*` 上托管的是 CodeBuddy Code CLI 文档；两者都不是 WorkBuddy 桌面工作台（Overview 所述的产品）。

## 2. Cursor

### 2.1 定义位置与作用域

| 类型 | 位置 | 生效范围 |
| --- | --- | --- |
| 项目级 | `.cursor/agents/` | 编辑器、CLI、Cloud Agents，当前项目 |
| 项目级（兼容） | `.claude/agents/` | 仅当前项目（Claude 兼容） |
| 项目级（兼容） | `.grok/agents/` | 同 `.cursor/agents/`（Grok 兼容） |
| 用户级 | `~/.cursor/agents/` | 编辑器中所有项目 + 自托管 worker（读 worker 自己的 home） |
| 用户级（兼容） | `~/.claude/agents/` | 当前用户所有项目（Claude 兼容） |
| 用户级（兼容） | `~/.grok/agents/` | 仅编辑器（Grok 兼容） |

`.grok/` 目录只在 **Settings → Agents → Third-Party Imports** 中开启 "Include Third-Party Plugins, Skills, and Other Configs" 后加载；CLI 和 hosted Cloud Agents 不读取用户 home 目录中的子代理；同名冲突时项目级优先，`.cursor/` 优先于 `.claude/` / `.grok/`。（来源：[File locations](https://cursor.com/docs/subagents#file-locations)）

### 2.2 文件格式与配置字段

每个子代理是一个带 YAML frontmatter 的 Markdown 文件，frontmatter 后是 prompt 正文。（[File format](https://cursor.com/docs/subagents#file-format)）

| 字段 | 类型 | 必填 | 默认 | 作用 |
| --- | --- | --- | --- | --- |
| `name` | string | 否 | 由文件名推导 | 显示名与标识，建议小写字母 + 连字符 |
| `description` | string | 否 | — | 显示在 Task 工具提示中；Agent 据此决定是否委派 |
| `model` | string | 否 | `inherit` | `inherit` 或具体模型 ID（如 `composer-2`、`gpt-5.6-sol`） |
| `readonly` | boolean | 否 | `false` | `true` 时限制写权限：不能编辑文件、不能执行改变状态的 shell 命令 |
| `is_background` | boolean | 否 | `false` | `true` 时后台运行，不阻塞父 Agent |

（来源：[Configuration fields](https://cursor.com/docs/subagents#configuration-fields)）

`model` 支持方括号参数：`composer-2.5[]` 固定基础模型、`composer-2.5[fast=false]` 关闭 fast 变体、`claude-opus-5[effort=high]` 设置推理强度、`claude-opus-5[context=300k]` 设置上下文窗口，可组合。团队管理员屏蔽模型、套餐不支持、旧版按量计划未开 Max Mode 时 Cursor 会改写为兼容模型；Auto/Grok/Composer 只作用于父 Agent，子代理可单独计费地使用第三方模型。（[Model configuration](https://cursor.com/docs/subagents#model-configuration)、[Parent model and usage pools](https://cursor.com/docs/subagents#parent-model-and-usage-pools)）

### 2.3 调用机制

- **自动委派**：Agent 根据任务复杂度和范围、项目里自定义子代理的 description、当前上下文与可用工具主动委派；在 description 里写 "use proactively" / "always use for" 会鼓励自动触发。（[Automatic delegation](https://cursor.com/docs/subagents#automatic-delegation)）
- **显式调用**：在 prompt 里用 `/<name>`，例如 `/verifier confirm the auth flow is complete`；也可以用自然语言 "Use the verifier subagent to ..."。（[Explicit invocation](https://cursor.com/docs/subagents#explicit-invocation)）
- **前台 / 后台**：前台阻塞直到完成并返回结果；后台立即返回、独立运行，输出写到 `~/.cursor/subagents/`，父 Agent 可读该文件查看进度。（[Foreground vs background](https://cursor.com/docs/subagents#foreground-vs-background)、[FAQ](https://cursor.com/docs/subagents#faq)）
- **并行**：父 Agent 在一条消息里发出多个 Task 工具调用，子代理同时运行。（[Parallel execution](https://cursor.com/docs/subagents#parallel-execution)）
- **恢复**：每次执行返回 agent ID，`Resume agent abc123 ...` 可带着完整上下文续跑。（[Resuming subagents](https://cursor.com/docs/subagents#resuming-subagents)）
- **嵌套**：自 Cursor 2.5 起子代理可再启动子代理；主 Agent 及其直接子代理可以发起，**孙级子代理不能再发起**，嵌套还需要当前模式具备 Task 工具权限，hooks 或工具策略可以阻止派生。（[FAQ](https://cursor.com/docs/subagents#faq)）
- **隔离**：默认共享父 Agent 的 checkout（多子代理同时改文件可能互相覆盖）；可要求每个子代理使用独立 Git worktree 或云端 VM/分支，改动留在各自分支直到父 Agent 合并。（[Isolated project copies](https://cursor.com/docs/subagents#isolated-project-copies)）
- **云端**：`/in-cloud` 把下一个任务交给云端子代理，`/autopilot` 让云端子代理接手 PR；云子代理运行在自己的 VM 和分支上，MCP 来自团队 `cursor.com/agents` 配置而非本地会话。（[Cloud subagents](https://cursor.com/docs/subagents#cloud-subagents)）
- **工具权限**：子代理默认继承父 Agent 的全部工具（包括 MCP server）；`readonly` 是唯一的写权限开关。（[FAQ](https://cursor.com/docs/subagents#faq)）
- **内置子代理**：`Explore`（代码库检索，默认用更快模型，可并行 10 路搜索）和 `Browser`（通过 MCP 控制浏览器），自动使用、无需配置。（[Built-in subagents](https://cursor.com/docs/subagents#built-in-subagents)）
- **管理与推荐做法**：让 Agent 帮忙生成或直接手写文件；自定义子代理会出现在 Agent 的可用工具列表中；建议 description 具体、prompt 简短、2–3 个聚焦子代理起步、把 `.cursor/agents/` 纳入版本控制、用 hooks 处理结构化输出文件。（[Managing subagents](https://cursor.com/docs/subagents#managing-subagents)、[Best practices](https://cursor.com/docs/subagents#best-practices)）

## 3. CodeBuddy IDE（用户所指的 WorkBuddy 侧）

### 3.1 定义位置与作用域

- 子代理在本地存储为 Markdown 文件；项目级位于 `.codebuddy/agents/`（仅当前工作区生效），用户级位于 `~/.codebuddy/agents/`（所有项目生效）。
- 也推荐在 IDE 的 **Settings → Agent Tab → Create Agent** 创建：当时选中的是 User Agent Tab 就创建 user 级，否则创建 project 级。（[核心概念 / 作用范围 / 创建 Subagents](https://www.codebuddy.cn/docs/ide/Features/Subagents#%E6%A0%B8%E5%BF%83%E6%A6%82%E5%BF%B5)）

### 3.2 两种模式（调用机制的核心）

| 模式 | 调用方式 | 行为 |
| --- | --- | --- |
| `agentic` | 由主 Agent（Craft Agent）自动判断调用时机 | 拥有独立上下文窗口，执行不污染主会话；**调用中途不能干预**——要么等它完成把结果返回主 Agent，要么手动中断当前对话 |
| `manual` | 用户在 Agent 选择框中手动选中 | 完全替代主 Agent，适用于深度定制交互流程；创建后可在 Agent 选择框中选中使用 |

模式会显示在设置页中 Subagents 名称后面。（[模式](https://www.codebuddy.cn/docs/ide/Features/Subagents#%E6%A8%A1%E5%BC%8F)）

### 3.3 配置字段

官方 "配置说明" 表格（[来源](https://www.codebuddy.cn/docs/ide/Features/Subagents#%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E)）：

| 名称 | 功能 | agentic | manual |
| --- | --- | --- | --- |
| Name | Subagents 的唯一标识 | Required | Required |
| Description | Subagents 用途的唯一描述 | Required | Optional |
| Auto Run | Subagents 调用工具时是否需要用户同意 | Optional | Optional |
| System Prompt | Subagents 执行时的系统提示词 | Optional | Optional |
| Model | Subagents 执行时使用的模型 | Optional | Optional |
| Tools Built-In | 执行时可用的内置工具列表 | Optional | Optional |
| Tools MCP | 执行时可用的 MCP Server | Optional | Optional |

文档示例中的 frontmatter 字段：`name`、`description`、`model: glm-4.6`、`tools: WebFetch, WebSearch`、`agentMode: agentic`、`enabled: true`、`enabledAutoRun: true`；manual 示例省略 description/model，使用 `agentMode: manual` 与同样的 `enabled` / `enabledAutoRun` / `tools`。frontmatter 之后是 System Prompt 正文。（[Subagents 示例](https://www.codebuddy.cn/docs/ide/Features/Subagents#subagents-%E7%A4%BA%E4%BE%8B)）

官方建议：单一明确职责；description 写清专长、范围、明确触发条件（文档给出 "expert code review specialist... Use immediately after writing or modifying code" 的好例子）；System Prompt 定义角色、流程、约束；只添加必要的 Tools，提升安全性并让子代理专注。（[Tips](https://www.codebuddy.cn/docs/ide/Features/Subagents#tips)）

## 3.5 CodeBuddy Code CLI 的子代理（补充：工程化能力最完整）

来源：[CodeBuddy Code 子代理](https://www.workbuddy.cn/docs/cli/sub-agents)、[CLI 参考 `--agents`](https://www.workbuddy.cn/docs/cli/cli-reference)。注意：页面托管在 `workbuddy.cn` 域名下，但标题与产品名是 CodeBuddy Code，不等同于 WorkBuddy 桌面工作台。

- **目录与优先级**：项目级 `.codebuddy/agents/`（最高）> CLI `--agents` 动态 JSON（中）> 用户级 `~/.codebuddy/agents/`（低）。同名冲突时项目级优先。
- **frontmatter 字段**（比 IDE 文档完整得多）：

  | 字段 | 作用 |
  | --- | --- |
  | `name` / `description` | 标识与自动委派路由信号，必填 |
  | `tools` | 内置工具白名单（逗号分隔）；省略则继承全部工具（含 MCP） |
  | `disallowedTools` | 工具黑名单，与 session 级 `disallowedTools` 取并集 |
  | `model` | 模型 ID / 别名 / `lite` / `reasoning` / `inherit` / `default` |
  | `effort` | 推理强度 `minimal`/`low`/`medium`/`high`/`xhigh`/`max`，省略继承会话 |
  | `permissionMode` | `default`/`acceptEdits`/`bypassPermissions`/`plan`/`ignore` |
  | `background` | `true` 时该子代理总是后台运行 |
  | `maxTurns` | 最大执行轮次 |
  | `skills` | 启动时自动加载的技能名 |
  | `mcpServers` | 子代理专属 MCP（引用全局或 inline；项目级 inline 需本地批准） |
  | `memory` | `user`/`project`/`local` 持久记忆，spawn 时注入 `MEMORY.md` |
  | `initialPrompt` | 作为主会话 agent（`--agent`）运行时首条用户消息前缀 |
  | `disable-model-invocation` | 仅从模型候选清单隐藏，不等于禁用调用 |

- **调用**：自动委派（description 写 "use PROACTIVELY" / "MUST BE USED" 强化）、自然语言点名、Agent 工具 `subagent_type` + `resume`（agentId 存于 `agent-{agentId}.jsonl`）、`run_in_background: true` + `TaskOutput`；`/agents` 界面可创建/编辑/查看定义。
- **边界**：嵌套深度封顶 5 层且子代理默认不持有 Agent 工具（需显式 `tools: Agent` 才能继续嵌套）；每根会话树默认并发 20 个子代理；每会话 spawn 预算 200 次；同步前台默认不限时，可用 `CODEBUDDY_SUBAGENT_TIMEOUT_MS` 开启；报告回传主对话前做非破坏性输出去毒。
- **内置**：General-Purpose / Plan / Explore（Explore 严格只读、默认 `lite`）。
- **兼容**：该文档未出现 "Cursor" 或任何迁移说明；不读取 `.cursor/agents/`。`readonly`、`is_background`、`agentMode`、`enabled`、`enabledAutoRun` 均不是 CLI 文档定义的字段。

## 4. 逐项对照

| 维度 | Cursor | CodeBuddy IDE |
| --- | --- | --- |
| 文件格式 | Markdown + YAML frontmatter + prompt 正文 | Markdown + YAML frontmatter + System Prompt 正文 |
| 项目级目录 | `.cursor/agents/`（另兼容 `.claude/agents/`、`.grok/agents/`） | `.codebuddy/agents/` |
| 用户级目录 | `~/.cursor/agents/`（另兼容 `~/.claude/agents/`、`~/.grok/agents/`） | `~/.codebuddy/agents/` |
| 模式概念 | 前台 / 后台（`is_background`）；另有 cloud subagent | `agentic`（自动委派）/ `manual`（用户选中替代主 Agent）；由 `agentMode` 表达 |
| 自动委派 | 有。依据 description、复杂度、上下文与工具；可用 "use proactively" 强化 | 有，仅 `agentic` 模式；description 为 Required |
| 显式调用 | `/<name>` 或自然语言点名 | 文档未写 `/name` 语法；manual 通过 Agent 选择框手动选中 |
| 执行中干预 | 前台等待 / 后台可查看进度并继续；可恢复会话 | agentic 模式明确不可中途干预，只能等待或中断对话 |
| 并行 | 明确支持：一条消息多个 Task 调用；也可要求独立 worktree/VM | 官方文档未说明并行能力 |
| 嵌套 | 支持一层（主 → 子 → 孙，孙不能再派生），需 Task 权限 | 官方文档未说明 |
| 上下文隔离 | 独立上下文窗口，父 Agent 只拿到最终结果 | agentic 模式独立上下文窗口，不污染主会话 |
| 模型 | `model: inherit` 或模型 ID，支持 `[effort=high,context=300k]` 参数；可被团队/套餐策略覆盖 | `model` 可选，示例为 `glm-4.6`；未说明参数化与回退规则 |
| 工具范围 | 默认继承父 Agent 所有工具（含 MCP）；`readonly` 限制写操作 | `Tools Built-In` + `Tools MCP` 显式白名单；`Auto Run` 控制工具调用是否需用户同意 |
| 内置子代理 | Explore、Browser，自动使用 | 官方文档未列出内置子代理 |
| 云端执行 | `/in-cloud`、`/autopilot`，独立 VM/分支，MCP 取团队配置 | 官方文档未说明 |
| 复用与共享 | 项目目录可入库共享；用户级跨项目 | 文档强调 user 级全局生效、跨项目复用与团队共享 |
| 创建入口 | 让 Agent 生成，或手写文件 | IDE 设置页 Create Agent，或手写文件 |

## 5. 对跨端插件兼容的实践建议

结合本仓库（Cursor 插件市场，现有 `agents/*.md` 例如 `advisor/agents/advisor-subagent.md` 使用 `name`/`description`/`model: grok-4.6[effort=xhigh]`/`readonly: true`）：

1. **共同子集**：`name`、`description`、`model`、`tools`、正文 prompt 在两边都有对应语义，优先只依赖这些字段。
2. **description 是最重要的路由信号**：Cursor 明确说 Agent 据此决定是否委派，CodeBuddy 把 agentic 的 description 定为 Required；两边都建议写清专长 + 触发条件，例如 "Use proactively / Use immediately after ..."。
3. **模式字段要分开处理**：`agentMode`、`enabled`、`enabledAutoRun` 是 CodeBuddy 侧；`readonly`、`is_background` 是 Cursor 侧。跨端发布时最稳妥的做法是分别维护 `.cursor/agents/` 与 `.codebuddy/agents/` 两份文件，或在同一份 frontmatter 中同时写入两侧字段（未识别字段是否被静默忽略，官方文档未明确承诺，需实测）。
4. **不要依赖工具继承**：Cursor 默认继承父级全部工具，CodeBuddy 由 `Tools Built-In` / `Tools MCP` 白名单决定；跨端文件应显式列出所需工具。Cursor 的 `readonly: true` 在 CodeBuddy 没有对应字段，只读约束要写进 System Prompt 并通过收缩工具列表实现。
5. **交互语义差异**：Cursor 的 `/name` 显式调用、后台恢复、嵌套在 CodeBuddy 文档中没有对应能力；CodeBuddy 的 manual 模式（完全替代主 Agent）在 Cursor 文档中没有对应模式。不要设计依赖这些特性的共享工作流。
6. **同名优先级**：Cursor 明确 `.cursor/` 优先于 `.claude/`、`.grok/`；CodeBuddy 文档未说明是否读取 `.cursor/agents/`，跨端仓库建议两个目录各放一份。

### 迁移配方（Cursor → CodeBuddy）

1. **换目录**：`.cursor/agents/foo.md` → `.codebuddy/agents/foo.md`（项目级）或 `~/.codebuddy/agents/foo.md`（用户级）。两者都建议纳入版本控制。
2. **改 frontmatter**：
   - 保留 `name`、`description`；description 加上明确的触发条件（"Use proactively when ..."）。
   - `model`：Cursor 的 `composer-2` / `gpt-5.6-sol` 等 ID 换成 CodeBuddy 支持的模型 ID、`inherit`、`lite` 或 `reasoning`；Cursor 的 `[effort=high,context=300k]` 参数中，`effort` 对应 CLI 的 `effort: high`，`context` 无对应字段。
   - `tools`：Cursor 官方配置表只有 `name`/`description`/`model`/`readonly`/`is_background` 五个字段，frontmatter 里通常没有 `tools`；CodeBuddy 需要显式补 `tools: Read, Grep, Glob, Bash`（IDE 文档里对应 Tools Built-In）。
   - `readonly: true`：CLI 用 `permissionMode: plan` 或去掉写工具 / `disallowedTools: Write, Edit, Bash`；IDE 通过收缩 Tools 白名单实现，并把"只读"写进 System Prompt。
   - `is_background: true`：CLI 对应 `background: true`；IDE 文档无对应字段。
   - IDE 另加 `agentMode: agentic`、`enabled: true`、`enabledAutoRun: true`；**不要把 `manual` 当成 Cursor 的子代理模式**——它是用户选中后完全替代主 Agent。
3. **正文照搬**：System Prompt 原样保留；若原 agent 依赖父会话历史，需注意两边都是干净上下文，把必要信息写进 prompt，或使用 `resume` / `memory`。
4. **换调用方式**：Cursor 的 `/name` 在 CodeBuddy 文档中无对应语法，改为自然语言"使用 foo 子代理……"、IDE 的 Agent 选择框，或 CLI 的 `Agent(subagent_type="foo")`。
5. **不要跨端依赖的特性**：Cursor 的 Git worktree / 云 VM 隔离、cloud subagent、Cloud Agents 等没有 CodeBuddy 对应项；嵌套/并发/预算上限也完全不同。

## 6. 官方文档未说明（不要据此推断）

- CodeBuddy 文档未说明：是否存在 `/name` 之类的显式调用语法、并行/嵌套/恢复机制、子代理数量上限、上下文 token 预算、MCP 字段在 frontmatter 中的确切键名（表格只写 "Tools MCP"，示例只出现 `tools`）、`enabled: false` 的行为、与 Cursor 目录格式的互通性。
- Cursor 文档未说明：子代理数量硬上限、子代理是否可直接使用 Hooks（只在最佳实践里建议用 hooks 处理输出）、`readonly` 与 hooks/工具策略的优先级细节。
- WorkBuddy 官方 Overview 未公开 Subagent 配置入口；本报告的"WorkBuddy 侧"数据严格来自 CodeBuddy IDE 文档，不能自动套用到 WorkBuddy 桌面工作台。

## 7. 主要来源

- [Cursor — Subagents](https://cursor.com/docs/subagents)（含 File locations / File format / Configuration fields / Model configuration / Using subagents / Cloud subagents / Performance and cost / FAQ 等章节）
- [CodeBuddy IDE — Subagents 使用指南](https://www.codebuddy.cn/docs/ide/Features/Subagents)（含 模式 / 作用范围 / 创建 Subagents / 配置说明 / 示例 / Tips）
- [CodeBuddy Code CLI — 子代理](https://www.workbuddy.cn/docs/cli/sub-agents)（文件位置、完整 frontmatter 字段、`mcpServers`、调用与恢复、并发/预算/嵌套/超时限制）
- [CodeBuddy Code CLI — CLI 参考](https://www.workbuddy.cn/docs/cli/cli-reference)（`--agents` JSON 定义与字段）
- [WorkBuddy — Overview](https://www.workbuddy.cn/docs/workbuddy/Overview)（用于确认 WorkBuddy 工作台文档未公开 Subagent 配置）
- [WorkBuddy — 技能](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)、[CodeBuddy IDE — Skills](https://www.workbuddy.cn/docs/ide/Features/Skills)、[CodeBuddy Code CLI — Skills](https://www.workbuddy.cn/docs/cli/skills)（WorkBuddy 侧可替代 subagent 的能力封装方式）
