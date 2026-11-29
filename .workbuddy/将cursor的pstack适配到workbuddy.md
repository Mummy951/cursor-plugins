# 将 cursor 的 pstack 适配到 WorkBuddy

## 目标

将【## 需要改造的技能】中的技能从 `E:\AIWorkspace\vibecoding\cursor-plugins\pstack\skills` **拷贝**到 `E:\AIWorkspace\vibecoding\cursor-plugins\.workbuddy\skills`，并按照【## 具体改造步骤和内容】适配到 WorkBuddy。

> **重要：是拷贝，不是剪切。** 源目录 `pstack\skills` 全程只读，不做任何改动；所有改动只发生在 `E:\AIWorkspace\vibecoding\cursor-plugins\.workbuddy` 目录下。

## 范围

- 源目录 `pstack\skills` 共 **59 个技能**；本方案只处理下表列出的 **33 个**。
- `setup-pstack` 经确认本轮不改造，其余 **32 个**为实际迁移对象。
- 表外技能（`poteto-help`、`poteto-mode`、24 个 `principle-*`）不在本轮范围。
- **补充（2026-11-29）**：用户追加要求迁移 `poteto-help` 与 24 个 `principle-*`，均已按同一规则完成，见「## 追加执行结果（2026-11-29）」。`poteto-mode` 与 `setup-pstack` 仍不改造。
- **补充（2026-11-29，Cursor 字样）**：用户明确迁移目的是从 Cursor 适配 WorkBuddy，要求能改的 Cursor 字样改掉、不能改的保留并标记原因。据此新增步骤 8（见下）。
- 进度与逐技能状态见 [迁移进度.md](迁移进度.md)。

## 其他要求

- 记录改造内容和改造进度（见 [迁移进度.md](迁移进度.md)）。
- 在改造前分析进度。
- 【## 具体改造步骤和内容】不一定全面，需不断优化补充。
- 技能如果明确写出需要使用其他技能，就要记录依赖哪些技能（见下表"依赖技能"列）。

## 具体改造步骤和内容

1. **整目录拷贝**：将技能从 `pstack\skills\<name>` 目录下的**所有文件**复制到 `.workbuddy\skills\<name>` 目录下，包括 `references/` 等子目录及其中的附属文件（`.tla`/`.cfg`/`.ts`/`.out`/`.exit` 等一律保留）。
2. **`_cn` 转正**：将原有 `_cn` 后缀的所有文件替换掉同名无 `_cn` 后缀文件，例如：删除 `SKILL.md`，将 `SKILL_cn.md` 更名为 `SKILL.md`。此删除仅限被替换的无后缀孪生文件（原步骤已批准）；其他删除必须先让用户审核批准并说明原因。
3. **修改文档内容**：
   - `.cursor/` 目录改为 `.workbuddy/`（项目内用 `<项目>/.workbuddy/`，用户级用 `~/.workbuddy/`）。
   - 要求"输出英文"的表述改为汉语或直接去掉——**按上下文逐处判断，不做硬编码字符串替换**。例如 `用平实的口语英语` → `用平实的口语`。技术术语（如 `Global English` 写作标准、`TLA+` 术语）保留。
4. **保留 frontmatter 属性**：`icon`/`color`/`disable-model-invocation` 等属性全部原样保留，不做归一或删除；WorkBuddy 无法识别也不会有影响。
5. **保留 Cursor 专有文本**：模型 slug、`generalPurpose`、`AskQuestion`、`Task`、`api2.cursor.sh`、Cursor 内置 `create-skill` 等按上下文保留原文，不改写。
6. **表外依赖只标注不改动**：对 `poteto-mode` 等表外技能的依赖，只在进度表/下表中标注，不改写技能正文的相关内容。（`principle-*` 已于 2026-11-29 纳入迁移，不再是表外依赖。）
7. **不做冒烟验证**：以文件检查为准，不实际调用/运行技能。
8. **Cursor 字样按"能改则改、不能改则标记"处理（2026-11-29 追加）**：用户目的是从 Cursor 迁移适配 WorkBuddy。描述性/生态介绍类 Cursor 文字（如"为 Cursor 构建"、"可在 Claude Code 安装"、"Cursor 的文档"、"Cursor 内置"）改为 WorkBuddy 视角或宿主中性表述；真实外链（如 GitHub/Cursor 文档 URL）、真实插件名（如 `cursor-team-kit`）、宿主内置命令名（`add-plugin`）、代码标识符（`subagent_type` 等）及规则 5 点名的专有文本保留，并在进度文档「Cursor 字样保留清单」逐条记录原因。

## 完成标准

一个技能只有同时满足以下 6 条，才可标为完成：

1. 目标目录存在 `<skill>/SKILL.md`，且目录内无残留的同名 `_cn` 文件。
2. frontmatter 属性全部保留不处理；仅要求 `name` 与目录名一致、`description` 已汉化。
3. Cursor 内容仅改文字/目录；删除文件须先经用户审核批准并说明原因。
4. 表外依赖只在进度表标明，不改动技能正文的任何相关内容。
5. 技能目录下所有文件（含 `references/` 等子目录）全部迁移，并复查是否符合本标准。
6. 不做冒烟验证，以文件检查为准。

## 执行结果（2026-11-28）

- 按依赖拓扑分 6 组 subagent 并行处理：5 组迁移 21 个技能 + 1 组存量复核 11 个技能。
- **32/32 技能通过独立文件核验**：`SKILL.md` 齐全、无 `_cn` 残留、无 `.cursor/` 路径、文件数与源目录预期一致。
- 源目录最终复核为 639 文件 / 123 个 `_cn`，与迁移前基线完全一致，全程只读未被改动。
- `statechart` 410 个文件全保留（含生成产物）；35 个 `_cn` 文件转正。
- 删除仅限 `_cn` 转正时移除的无后缀孪生文件，未发生其他删除。

## 需要改造的技能

链接指向迁移后的目标技能（相对本文件所在目录）。依赖列中 `[表外]` 表示不在本轮改造范围的技能。

| 用户想要 | Skill | 状态 | 依赖技能 |
|---|---|---|---|
| 在 agent 开始之前，确认它理解了用户的目标和问题 | [`/in-your-own-words`](skills/in-your-own-words/SKILL.md) | 完成 | — |
| 在发送前把提示词改写得更深入而非更长：顶尖专业人士会补充什么、他们的原始素材和方法，以及一次外部检查。它返回提示词，而不执行任务 | [`/sharpen`](skills/sharpen/SKILL.md) | 完成 | — |
| 为他们正在构建的东西学习专业术语，包括从邻近领域借来的词，检查每一处引用的来源，并用这些词改写他们的描述 | [`/reframe`](skills/reframe/SKILL.md) | 完成 | — |
| 了解代码现在如何工作，或新代码应该放在哪里 | [`/how`](skills/how/SKILL.md) | 完成 | — |
| 了解代码为何是这种形态，或某个数字从何而来 | [`/why`](skills/why/SKILL.md) | 完成 | — |
| 理解一项改动或子系统，用通俗的话解释 | [`/teach`](skills/teach/SKILL.md) | 完成 | how, unslop, why |
| 回顾他们自己近期在某个主题上的工作 | [`/recall`](skills/recall/SKILL.md) | 完成 | automate-me, session-pickup, [表外] poteto-mode, unslop |
| 回顾自他们上一条消息以来本对话中的变化，用通俗的话和小的可视化呈现，列出每一件等待他们处理的事项，且仅凭回复就能做出决定 | [`/ketchup`](skills/ketchup/SKILL.md) | 完成 | bro |
| 像 `/ketchup` 一样回顾，但以带字幕的幻灯片短视频形式，下方以文字呈现待办调用 | [`/ketchup-video`](skills/ketchup-video/SKILL.md) | 完成 | ketchup |
| 了解一个小的 diff 可能在其自身之外破坏什么 | [`/blast-radius`](skills/blast-radius/SKILL.md) | 完成 | arena, how, unslop, why |
| 在编写跨越函数边界的代码之前，确定类型和模块形态 | [`/architect`](skills/architect/SKILL.md) | 完成 | arena |
| 针对同一份简报获得多次尝试，并合并成最好的一个 | [`/arena`](skills/arena/SKILL.md) | 完成 | [表外] poteto-mode, [表外] principle-separate-before-serializing-shared-state, [表外] principle-redesign-from-first-principles, [表外] principle-prove-it-works |
| 以 cloud agent 的形式对切片并行检查，或让多个 worker 竞速 | [`/swarm`](skills/swarm/SKILL.md) | 完成 | [表外] poteto-mode |
| 让不同的模型审查一个 diff 并试图找出问题 | [`/interrogate`](skills/interrogate/SKILL.md) | 完成 | arena, in-your-own-words |
| 当存在廉价的本地测试时，以测试优先的方式修复 bug | [`/tdd`](skills/tdd/SKILL.md) | 完成 | — |
| 对 `.ts` 或 `.tsx` 工作应用 TypeScript 规则 | [`/typescript-best-practices`](skills/typescript-best-practices/SKILL.md) | 完成 | [表外] principle-type-system-discipline, [表外] principle-boundary-discipline |
| 在审查前移除注释，并让一个没有写过这些注释的审查者来审查 | [`/no-comments`](skills/no-comments/SKILL.md) | 完成 | architect, why, [表外] poteto-mode, [表外] principle-fix-root-causes, [表外] principle-redesign-from-first-principles |
| 清除散文中 AI 的痕迹 | [`/unslop`](skills/unslop/SKILL.md) | 完成 | — |
| 按照规范撰写文档、RFC、README、PR 描述或提交信息 | [`/technical-writing`](skills/technical-writing/SKILL.md) | 完成 | unslop |
| 用通俗的话再听一遍上一条回复 | [`/bro`](skills/bro/SKILL.md) | 完成 | — |
| 为 agent 提供脚本化驱动应用并证明行为的方式 | [`/create-verification-skill`](skills/create-verification-skill/SKILL.md) | 完成 | how, maintain-verification-skill |
| 让 verification skill 及其功能地图与应用重新保持一致 | [`/maintain-verification-skill`](skills/maintain-verification-skill/SKILL.md) | 完成 | create-verification-skill |
| 形式化验证竞态、不变量或测试很少触及的其他属性 | [`/create-formal-verification-skill`](skills/create-formal-verification-skill/SKILL.md) | 完成 | maintain-formal-verification-skill, statechart |
| 在其覆盖的代码变更后让形式化验证重新保持一致，并弄清失败是漂移还是 bug | [`/maintain-formal-verification-skill`](skills/maintain-formal-verification-skill/SKILL.md) | 完成 | create-formal-verification-skill |
| 向 PM 或设计师展示用户所见内容的图表，该图表由 TLA+ 模型校验，并给出通往每个违反规则状态的最短路径 | [`/statechart`](skills/statechart/SKILL.md) | 完成 | — |
| 在报告或依据某个性能数字采取行动之前对其进行审查 | [`/benchmark-checklist`](skills/benchmark-checklist/SKILL.md) | 完成 | why |
| 执行大型或跨领域的改动，或需要暂离后再审查的改动 | [`/figure-it-out`](skills/figure-it-out/SKILL.md) | 完成 | architect, arena, show-me-your-work, [表外] poteto-mode, [表外] principle-prove-it-works, [表外] principle-never-block-on-the-human, [表外] principle-foundational-thinking, [表外] principle-laziness-protocol, [表外] principle-separate-before-serializing-shared-state, [表外] principle-encode-lessons-in-structure |
| 在一次运行期间维护决策日志，并在之后回顾它 | [`/show-me-your-work`](skills/show-me-your-work/SKILL.md) | 完成 | unslop, why, [表外] poteto-mode, [表外] principle-encode-lessons-in-structure |
| 为每个角色挑选模型并设定推理预算 | `/setup-pstack`（源目录：[SKILL.md](E:/AIWorkspace/vibecoding/cursor-plugins/pstack/skills/setup-pstack/SKILL.md)） | 不改造 | architect, arena, create-formal-verification-skill, create-verification-skill, interrogate, reflect, swarm, why |
| 把他们自己的工作习惯变成个人 mode skill | [`/automate-me`](skills/automate-me/SKILL.md) | 完成 | unslop, [表外] poteto-mode |
| 把已完成任务带来的经验转化为 skill 修改 | [`/reflect`](skills/reflect/SKILL.md) | 完成 | — |
| 防止 agent 在本仓库中重复同样的错误 | [`/correct`](skills/correct/SKILL.md) | 完成 | — |
| 构建一个页面，其按钮通过 webhook 唤醒 Grok Bot | [`/make-bot-ui`](skills/make-bot-ui/SKILL.md) | 完成 | — |
| 在 pstack 中找到方向 | [`/poteto-help`](skills/poteto-help/SKILL.md) | 完成（2026-11-29 追加） | poteto-mode [表外], principle-*（已迁移）, setup-pstack（不改造）, 表内其余 32 个技能（路由表全量引用） |
| 从前提质疑一个假设 | [`/principle-attack-the-premise`](skills/principle-attack-the-premise/SKILL.md) | 完成（2026-11-29 追加） | — |
| 在边界处约束数据形态 | [`/principle-boundary-discipline`](skills/principle-boundary-discipline/SKILL.md) | 完成（2026-11-29 追加） | — |
| 构建可复用的杠杆而非一次性修补 | [`/principle-build-the-lever`](skills/principle-build-the-lever/SKILL.md) | 完成（2026-11-29 追加） | — |
| 把经验固化进结构与约束 | [`/principle-encode-lessons-in-structure`](skills/principle-encode-lessons-in-structure/SKILL.md) | 完成（2026-11-29 追加） | — |
| 穷举设计空间再收敛 | [`/principle-exhaust-the-design-space`](skills/principle-exhaust-the-design-space/SKILL.md) | 完成（2026-11-29 追加） | — |
| 先按使用体验取舍 | [`/principle-experience-first`](skills/principle-experience-first/SKILL.md) | 完成（2026-11-29 追加） | — |
| 解释数字从何而来 | [`/principle-explain-the-number`](skills/principle-explain-the-number/SKILL.md) | 完成（2026-11-29 追加） | — |
| 修复根因而非症状 | [`/principle-fix-root-causes`](skills/principle-fix-root-causes/SKILL.md) | 完成（2026-11-29 追加） | — |
| 从第一性原理重新设计 | [`/principle-redesign-from-first-principles`](skills/principle-redesign-from-first-principles/SKILL.md) | 完成（2026-11-29 追加） | — |
| 在序列化共享状态前先做分离 | [`/principle-separate-before-serializing-shared-state`](skills/principle-separate-before-serializing-shared-state/SKILL.md) | 完成（2026-11-29 追加） | — |
| 证明它确实可用，而非依赖代理指标 | [`/principle-prove-it-works`](skills/principle-prove-it-works/SKILL.md) | 完成（2026-11-29 追加） | — |
| 打好基础再往上建 | [`/principle-foundational-thinking`](skills/principle-foundational-thinking/SKILL.md) | 完成（2026-11-29 追加） | — |
| 保护上下文窗口 | [`/principle-guard-the-context-window`](skills/principle-guard-the-context-window/SKILL.md) | 完成（2026-11-29 追加） | — |
| 用懒惰协议推迟不必要的工作 | [`/principle-laziness-protocol`](skills/principle-laziness-protocol/SKILL.md) | 完成（2026-11-29 追加） | — |
| 让操作幂等 | [`/principle-make-operations-idempotent`](skills/principle-make-operations-idempotent/SKILL.md) | 完成（2026-11-29 追加） | — |
| 先迁移调用方再删除旧 API | [`/principle-migrate-callers-then-delete-legacy-apis`](skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | 完成（2026-11-29 追加） | — |
| 降低读者负担 | [`/principle-minimize-reader-load`](skills/principle-minimize-reader-load/SKILL.md) | 完成（2026-11-29 追加） | — |
| 建模领域而非照搬需求 | [`/principle-model-the-domain`](skills/principle-model-the-domain/SKILL.md) | 完成（2026-11-29 追加） | — |
| 可逆工作不等待人类 | [`/principle-never-block-on-the-human`](skills/principle-never-block-on-the-human/SKILL.md) | 完成（2026-11-29 追加） | — |
| 以结果而非步骤为导向 | [`/principle-outcome-oriented-execution`](skills/principle-outcome-oriented-execution/SKILL.md) | 完成（2026-11-29 追加） | — |
| 把可验证单元串成序列 | [`/principle-sequence-verifiable-units`](skills/principle-sequence-verifiable-units/SKILL.md) | 完成（2026-11-29 追加） | — |
| 先做减法再做加法 | [`/principle-subtract-before-you-add`](skills/principle-subtract-before-you-add/SKILL.md) | 完成（2026-11-29 追加） | — |
| 测试行为而非实现 | [`/principle-test-behavior-not-implementation`](skills/principle-test-behavior-not-implementation/SKILL.md) | 完成（2026-11-29 追加） | — |
| 用类型系统约束纪律 | [`/principle-type-system-discipline`](skills/principle-type-system-discipline/SKILL.md) | 完成（2026-11-29 追加） | — |
