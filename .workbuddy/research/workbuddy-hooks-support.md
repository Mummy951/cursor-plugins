# WorkBuddy 是否支持 Hooks：调研与结论

调研日期：2026-11-29。本文只依据一手资料：WorkBuddy/CodeBuddy 官方文档、官方托管文档站、本机 WorkBuddy 安装目录中的插件清单与插件文件（只读检查，未修改任何文件）。

## 0. 一句话结论

**能，但要分清楚“哪种 WorkBuddy、哪种 Hook”：**

1. **WorkBuddy 桌面工作台原生支持“Hook 插件”**——官方文档把 Hook 列为插件类型之一，并称插件可包含“自动化规则（Hooks），在特定时机自动执行操作”。用户侧的入口是**插件市场安装 / 添加第三方插件市场**，不是编辑 `~/.workbuddy/settings.json`。（【文档明确】）
2. **代码开发场景下，WorkBuddy 官方明确会加载用户级 `.codebuddy` 配置**：规则、技能、命令、MCP 等，并链接到 CodeBuddy 的 `.codebuddy` 目录与设置文档；后者的 `settings.json` 定义了 `hooks`、`disableAllHooks`、`allowUntrustedFrontmatterHooks` 字段，且有完整的 Hook 参考指南。因此 **`.codebuddy/settings.json` 的 hooks 配置在 WorkBuddy 代码开发中是有官方依据的高概率可用路径**，但文档没有逐字写“WorkBuddy 加载 hooks”，需实测确认。（【文档明确 + 推断】）
3. **WorkBuddy 自身设置面板没有 hooks 配置项**，本机 `~/.workbuddy/settings.json` 顶层也没有 `hooks` 键；不要往这里写 hooks 期待生效。（【文档明确 + 本地实测】）
4. **CodeBuddy IDE / CodeBuddy Code CLI 的 Hooks 文档不能直接等同于 WorkBuddy 桌面文档**，但 WorkBuddy 内置插件实际使用的 hooks 文件格式与它们高度一致（见 §3.2）。

## 1. 产品身份与文档路径

`workbuddy.cn/docs/` 同一域名下托管多个产品线，必须按路径区分：

| 文档路径 | 实际产品 | 与本次问题的关系 |
| --- | --- | --- |
| `/docs/workbuddy/*` | WorkBuddy 桌面工作台 | **问题主体**：插件系统页面明确列出 Hook 插件类型 |
| `/docs/workbuddyapp/*`、`/docs/workbuddymini/*` | WorkBuddy App / 小程序端 | 辅助参考（设置、附件与技能） |
| `/docs/cli/*` | CodeBuddy Code CLI | 代码开发场景的配置格式来源；页面标题为 CodeBuddy |
| `/docs/ide/*`、`codebuddy.cn/docs/ide/*` | CodeBuddy IDE | 对照参考，不等同于 WorkBuddy 桌面 |

来源：[WorkBuddy 简介](https://www.workbuddy.cn/docs/workbuddy/Overview)、[插件系统](https://www.workbuddy.cn/docs/workbuddy/Plugins)、[插件（功能说明）](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Plug-In)、[系统设置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting)、[`.codebuddy` 目录结构](https://www.workbuddy.cn/docs/cli/codebuddy-dir)、[设置配置](https://www.workbuddy.cn/docs/cli/settings)、[Hook 参考指南](https://www.workbuddy.cn/docs/cli/hooks)。

## 2. 发现

### 2.1 WorkBuddy 官方明确把 Hook 列为插件类型（文档明确）

- [插件系统](https://www.workbuddy.cn/docs/workbuddy/Plugins) 原文：“WorkBuddy 支持以下几种插件类型：**Skill / MCP / Hook 钩子插件，在特定时机自动执行操作** / Agent / Rule”。安装方式：左侧“插件”按钮 → 浏览内置列表 → 安装；管理：启用 / 停用 / 卸载；扩展：点击 `+` **添加第三方插件市场地址**。
- [插件（功能说明）](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Plug-In) 原文：插件可包含“**自动化规则（Hooks）**”，说明“在特定时机自动执行操作”，示例“生成文件后自动检查格式”。
- [WorkBuddy Changelog](https://www.workbuddy.cn/docs/workbuddy/Changelog) 5.3.5（2026-07-25）条目含“**WorkBuddy 扩展插件 Hook 代理问题修复**”，证明 WorkBuddy 侧确有 Hook 运行时。
- 官方全量文档 sitemap（`/docs/sitemap.xml` 下 5 个子 sitemap，194 个页面）与正文扫描：**没有独立的 WorkBuddy Hooks 配置页**；“hook”正文命中仅 7 页，其中 2 页是上述插件说明，其余为 Webhook / 文案“钩子”/ Changelog。也就是说：**支持 Hook 插件，但没有公开的自编 Hook 配置指南。**

### 2.2 本机 WorkBuddy 内置插件确实携带 hooks.json（本地实测）

只读检查 `C:\Users\zheng\.workbuddy\plugins\`：

- 在已安装插件中发现 **17 个 `hooks/hooks.json`**；其中 `workbuddy-builtin` 缓存下的 `workbuddy-sheetagent`、`workbuddy-docx`、`subscription-gate` 等均为 WorkBuddy 内置插件，`configured-plugins.json` 与 `installed_plugins.json` 均包含它们。
- 插件清单 `.codebuddy-plugin/plugin.json` 用 `"hooks": "./hooks/hooks.json"` 声明钩子文件；市场清单 `marketplace.json` 的插件条目同样带 `"hooks": "./plugins/.../hooks/hooks.json"`。
- 事件名统计（17 个文件）：`PreToolUse`(8)、`SessionStart`(8)、`UserPromptSubmit`(5)、`PostToolUse`(4)、`Stop`(4)、`SubagentStop`(2)、`UserPromptExpansion`(1)。其中 `UserPromptExpansion` 未出现在 CodeBuddy CLI 的事件表中，可能是 WorkBuddy 特有事件。
- 实例（`...\workbuddy-builtin\subscription-gate\...\hooks\hooks.json`）：

```json
{
  "hooks": {
    "PreToolUse": [{ "matcher": "Skill", "hooks": [
      { "type": "command", "command": "node \"${CODEBUDDY_PLUGIN_ROOT}/dist/gate.mjs\" skill ...", "timeout": 30 }
    ]}],
    "UserPromptExpansion": [{ "hooks": [
      { "type": "command", "command": "node \"${CODEBUDDY_PLUGIN_ROOT}/dist/gate.mjs\" expansion ...", "timeout": 30 }
    ]}]
  }
}
```

这与 CodeBuddy 的 hooks 格式（`matcher` → `hooks[]` → `{type, command, timeout}`）一致，并使用 `${CODEBUDDY_PLUGIN_ROOT}` 环境变量。

### 2.3 代码开发场景：WorkBuddy 会加载用户级 `.codebuddy` 配置（文档明确，hooks 细节为推断）

- [系统设置 · 代码开发的用户级配置兼容说明](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting) 原文：“进行代码开发时，WorkBuddy 会自动识别并加载你在个人环境中定义的**用户级 `.codebuddy` 配置**，包括规则、技能（Skills）、命令（Commands）、MCP 等”，并链接到 [`.codebuddy` 目录结构说明](https://www.workbuddy.cn/docs/cli/codebuddy-dir)。
- [设置配置](https://www.workbuddy.cn/docs/cli/settings)（`settings.json` 完整字段表）明确列出：
  - `hooks`：配置在工具执行前后运行的自定义命令；
  - `disableAllHooks`：禁用所有 hooks；
  - `allowUntrustedFrontmatterHooks`：是否允许非产品内置来源的 agent/skill frontmatter hooks，默认 `false`。
- [`.codebuddy` 目录结构说明](https://www.workbuddy.cn/docs/cli/codebuddy-dir) 给出作用域与优先级：`.codebuddy/settings.local.json` > `.codebuddy/settings.json` > `~/.codebuddy/settings.json` > 产品默认。
- 结论边界：WorkBuddy 该段列举的是“规则、技能、命令、MCP **等**”，没有单独出现“hooks”字样；因此 `.codebuddy/settings.json` 的 hooks 在 WorkBuddy 中是否完整生效，需要实测。但这是**有官方链路支撑**的路径，不是臆测。

### 2.4 WorkBuddy 自身设置面板无 hooks 项（文档明确 + 本地实测）

- [系统设置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting) 的设置项一览表只有通用、个人主页、套餐、外观、快捷键、个性化、记忆、智能体、模型、助理、设备连接、数据管理、应用管理、安全中心，无 Hooks。
- 本机 `C:\Users\zheng\.workbuddy\settings.json` 顶层键仅 `sandbox`、`claw`、`enabledPlugins`、`officeFileAssociationsRepairMarker`、`enableModelOptimization`、`skillOverrides`；无 `hooks` 键。文中两处 `hook` 命中分别是 `**\.githooks\**`（沙箱文件权限预设）与 `webhook`（企业微信连接模式），均与事件钩子无关。
- 因此：**不要写 `~/.workbuddy/settings.json` 的 `hooks` 字段，也不要建 `.workbuddy/hooks.json`，这些路径没有文档支持。**

### 2.5 对照：CodeBuddy Code CLI 的 Hook 参考（非 WorkBuddy 桌面文档）

[Hook 参考指南](https://www.workbuddy.cn/docs/cli/hooks) 面向 CodeBuddy Code v1.16.0+，Beta：

- 路径：`~/.codebuddy/settings.json`、`<项目根>/.codebuddy/settings.json`、`<项目根>/.codebuddy/settings.local.json`、企业策略；不同作用域 hooks **合并**而非覆盖，匹配 hooks 并行执行。
- 27+ 事件：`PreToolUse`、`PostToolUse`、`PostToolUseFailure`、`SessionStart`、`SessionEnd`、`Stop`、`StopFailure`、`SubagentStart`、`SubagentStop`、`UserPromptSubmit`、`Notification`、`PermissionRequest`、`PermissionDenied`、`Elicitation`、`ElicitationResult`、`PreCompact`、`PostCompact`、`InstructionsLoaded`、`ConfigChange`、`TaskCreated`、`TaskCompleted`、`TeammateIdle`、`FileChanged`、`CwdChanged`、`WorktreeCreate`、`WorktreeRemove`、`Setup`。
- 结构：`{ "hooks": { "EventName": [{ "matcher": "...", "hooks": [{ "type": "command"|"prompt", "command"|"prompt", "timeout" }] }] } }`；`type: prompt` 仅支持 `Stop`/`UserPromptSubmit`/`PreToolUse`，返回 `{ok, reason, impossible}`。
- stdin JSON 公共字段：`session_id`、`transcript_path`、`cwd`、`permission_mode`、`hook_event_name`（`generation_id` 可选）；stdout 支持 `continue`/`stopReason`/`reason`/`hookSpecificOutput`；退出码 `0` 成功、`2` 阻塞、其他非阻塞；默认超时 60 秒；Windows 强制 Git Bash。
- 插件 hooks 在 `hooks/hooks.json`，用 `${CODEBUDDY_PLUGIN_ROOT}`；Agent/Skill 的 YAML frontmatter 也可写 hooks，但非内置来源需 `allowUntrustedFrontmatterHooks: true`。
- 外部修改需通过 `/hooks` 面板审查后才生效（启动时快照）。

## 3. 怎么配置（可执行建议）

| 目标 | 做法 | 文档支持度 |
| --- | --- | --- |
| 给 WorkBuddy 桌面加事件自动化 | 左栏“插件”→ 浏览 Hook 类插件并安装；或点 `+` 添加第三方插件市场地址后安装其中的 Hook 插件 | 官方文档明确支持 Hook 插件类型与市场安装；自编插件的完整开发规范未公开 |
| 代码开发时自定义 hooks | 在 `~/.codebuddy/settings.json` 或项目 `.codebuddy/settings.json` 中按 CodeBuddy schema 写 `hooks`；WorkBuddy 官方说明会加载用户级 `.codebuddy` 配置 | 格式来自 CodeBuddy 官方设置文档；WorkBuddy 加载 hooks 本身未逐字写明，需实测 |
| 仅想做定时/提醒类自动化 | 用侧栏“定时任务”（支持间隔/单次/每天/每周/每月/每年，本地/项目/云端来源） | WorkBuddy 官方文档明确；但不能替代工具调用前后等事件钩子 |
| 不可行 | 写 `~/.workbuddy/settings.json` 的 `hooks`、建 `.workbuddy/hooks.json` | 无文档支持，本机配置也无此字段 |

## 4. 证据表

| # | 结论 | 类型 | 来源 |
| --- | --- | --- | --- |
| 1 | WorkBuddy 插件类型包含 Hook，作用是“在特定时机自动执行操作” | 文档明确 | https://www.workbuddy.cn/docs/workbuddy/Plugins |
| 2 | 插件可包含“自动化规则（Hooks）”，示例“生成文件后自动检查格式”；可安装/启用/停用/搜索，可添加第三方市场 | 文档明确 | https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Plug-In |
| 3 | Changelog 5.3.5 修复“WorkBuddy 扩展插件 Hook 代理问题” | 文档明确 | https://www.workbuddy.cn/docs/workbuddy/Changelog |
| 4 | 194 页官方文档全量扫描，无独立 WorkBuddy Hooks 配置页 | 文档扫描 | `/docs/sitemap-workbuddy-*.xml` 五份子 sitemap + 全页正文检索（本地临时副本） |
| 5 | 本机 WorkBuddy 内置插件含 17 个 hooks/hooks.json，事件 7 种，使用 `${CODEBUDDY_PLUGIN_ROOT}` | 本地实测 | `C:\Users\zheng\.workbuddy\plugins\cache\workbuddy-builtin\...\hooks\hooks.json`；`marketplaces\cb_teams_marketplace\.codebuddy-plugin\marketplace.json` |
| 6 | 插件清单通过 `"hooks": "./hooks/hooks.json"` 声明钩子 | 本地实测 | `...\workbuddy-builtin\workbuddy-docx\...\.codebuddy-plugin\plugin.json:18` |
| 7 | WorkBuddy 代码开发会加载用户级 `.codebuddy` 配置 | 文档明确 | https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting ，“代码开发的用户级配置兼容说明” |
| 8 | settings.json 有 `hooks`、`disableAllHooks`、`allowUntrustedFrontmatterHooks` 字段与优先级 | 文档明确（CodeBuddy） | https://www.workbuddy.cn/docs/cli/settings ；https://www.workbuddy.cn/docs/cli/codebuddy-dir |
| 9 | CodeBuddy Code hooks 27+ 事件、schema、stdin/stdout、退出码、Git Bash、60s 超时 | 文档明确（CodeBuddy，非 WorkBuddy 桌面） | https://www.workbuddy.cn/docs/cli/hooks |
| 10 | WorkBuddy 设置面板无 Hooks；本机 `~/.workbuddy/settings.json` 无 `hooks` 键 | 文档明确 + 本地实测 | https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting ；`C:\Users\zheng\.workbuddy\settings.json` |

## 5. 边界与未解决问题

- WorkBuddy 官方文档**没有**给出“自己写一个 Hook 插件”的完整开发规范、事件清单或 stdin/stdout 协议；本机内置插件格式只能证明运行时消费这种文件，不代表该格式对用户公开承诺。
- `.codebuddy/settings.json` 的 hooks 在 WorkBuddy 代码开发会话中是否逐项生效（尤其 `disableAllHooks`、`/hooks` 审查机制、`allowUntrustedFrontmatterHooks`），文档未逐字确认，**尚未实测**。
- `UserPromptExpansion` 事件仅在本机插件中出现，未见官方文档记载，含义未知。
- 定时任务只覆盖时间触发，不能等价替代 `PreToolUse`/`PostToolUse` 等生命周期钩子。

## 6. 给使用者的建议

1. 想要“生成文件后自动检查格式”这类能力：优先在 WorkBuddy 插件市场找 Hook 插件；找不到再考虑自建插件市场（官方文档支持添加第三方市场地址，但插件 Hook 开发规范未公开）。
2. 做代码开发且需要自定义 hooks：按 CodeBuddy 官方 schema 写 `.codebuddy/settings.json` 的 `hooks`，先用一个只打印 JSON 的脚本做小范围验证，确认 WorkBuddy 会话确实触发后再加大逻辑。
3. 不要把 CodeBuddy IDE 的 7 事件文档（`/docs/ide/Features/Hooks`）与 CodeBuddy Code CLI 的 27+ 事件文档（`/docs/cli/hooks`）混用；两者是不同产品的实现。
4. 需要严格审计/拦截且要求文档化保障时，当前 WorkBuddy 桌面侧证据不足；应实测或向官方确认后再作为生产方案。
