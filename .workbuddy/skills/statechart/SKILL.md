---
name: statechart
description: "用 TLC 检查 TLA+ 模型，或检查 Lean 4 证明，并画成 Mermaid 图。TLA+ 报告最短 bug 路径；Lean 4 报告通俗英文引理图、证明树、缺口、失败步骤、原生代码和自定义公理。供 /statechart 使用。"
disable-model-invocation: true
---

# 状态图（Statechart）

用阅读它的人的语言，画出 TLA+ 系统如何在状态之间迁移，或一份 Lean 4 证明如何推进。

## 运行

`scripts/statechart` 用 Node 22.18～22.x、Node 23.6 及以上、Bun 1.1.5 及以上或 Deno 2.0 及以上运行 `scripts/statechart.ts`。在原生 Windows 上，用 Node 22.18～22.x 或 Node 23.6 及以上运行 `node --disable-warning=ExperimentalWarning <skill dir>/scripts/statechart.ts`。第一个位置参数选择 TLA+ 或 Lean 4 模式。两种模式下 `--out DIR` 都必须是新建或空目录。

### TLA+ 模型

在仓库外的临时文件夹里工作，写一份 TLA+ spec 及其配置，然后运行：

```sh
<skill dir>/scripts/statechart SPEC.tla [--config FILE] [--view FILE] [--out DIR]
```

首次 TLA+ 运行会用 mise 安装 TLC 和 Java，需要联网。`--tactics` 仅作用于 `.lean` 文件，传入 `.tla` 输入时退出码为 2。

### Lean 4 证明

针对固定到 Lean `v4.34.1` 的 `.lean` 文件，或没有 `lean-toolchain` 的独立 `.lean` 文件运行：

```sh
<skill dir>/scripts/statechart FILE.lean THEOREM [--view FILE] [--tactics] [--out DIR]
```

- `THEOREM` 填完整声明名，或 `FILE.lean` 中唯一的点分后缀。不安全声明和非定理定义退出码为 2。
- `--out` 指向仓库外的临时文件夹，让图表留在你的检出目录之外。不带 `--out` 时，输出写到 `FILE.lean` 旁边的 `<short-theorem>-proof`。
- `--view FILE` 把通俗英文视图模块应用到 `lemmas.mmd` 和 `proof.mmd`。
- `--tactics` 在 `proof.mmd` 方框内显示原始 Lean tactic 行。
- `--config` 仅作用于 TLA+ spec，传入 `.lean` 输入时退出码为 2。
- 工具链查找顺序：先查 `LEAN_SYSROOT`，再查 `PATH` 上的 `lean` 和 `lake`（从包根目录起），最后查 mise 固定安装的 `http:lean` `v4.34.1`。每个解析到的二进制都必须报告 `v4.34.1`，其他固定版本或版本号退出码为 2。
- 在 Lake 包内运行时会就地调用 `lake setup-file`。`lake setup-file` 写入被 git 忽略的 `.lake/` 文件夹，包内原本没有 `lake-manifest.json` 时还会创建它。先把 Lake 包复制到临时文件夹，让 `.lake/` 留在你的检出目录之外。

## TLA+ 工作流

### 编写 spec

- 把读者认同的每一条规则写成一个 `INVARIANT`。一条规则可以检查画面、结果、存储值或消息。加上规则所需的任何变量，绝不要为了让规则成立而削弱它。
- 把 `Next` 写成各动作的析取，例如 `YouPressPlay \/ YouPressStop`。否则 TLC 会把每一步都命名为 `Next`。
- 一个没有出步的状态会破坏 `NoDeadlock`，即使它是合法的结束状态。若某个 `INVARIANT` 或 `PROPERTY` 已经使用 `NoDeadlock`，规则名就是 `CHECK_DEADLOCK`。给 `Next` 加一个仅在结束状态为真且不改变任何变量的空操作结束状态动作，例如 `Done == phase \in {"paid", "failed"} /\ UNCHANGED vars`，并在 `step()` 中给它标签。

### 选择 TLA+ 图

把读者的状态标签、箭头标签、阶段、颜色和标题放进一个 `--view FILE` 模块。它的 `state(vars)` 导出决定图的形态：

- 字符串画扁平图：`export const state = (v) => (v.paid ? "Paid" : "Paying");`
- 数组画父状态：`export const state = (v) => v.main.split(".");`
- 对象为每个键画一个并行区域：`export const state = (v) => ({ Playback: v.playback, Volume: v.volume });`

用读者看到或关心的东西给状态加标签，例如 "Paying" 或 "Lease held, write pending"，不要出现变量名。在 `vars` 中，TLA+ 序列是键从 1 开始的对象，所以 `v.pc[1]` 就是 `pc[1]`；集合是数组。

导出 `step(action, from, to)` 为箭头加标签，依据 TLC 动作名和前后 `vars`。写读者看到发生的事，例如 "you press play" 或 "the connect fails"，不要出现代码或 TLA+ 动作名。产生相同图上迁移的两个动作给相同标签，让它们共用一支箭头。

某一步需要条件时，用读者的语言把条件追加在方括号里，例如 `you press play [while the file loads]`。在区域图中，其他区域的条件省略方括号；命令会自动追加其他区域条件，如 `[when Offline]`，自定义方括号会覆盖它们。当未加标签的值决定目标状态时，在标签中点出结果，例如 "the roster read fails"。

视图还可以导出三个可选属性：

- `group(vars)` 返回阶段名。若一个图状态背后的模型状态分属不同分组，该状态不着色。
- `colors` 把每个分组名映射为 `blue`、`orange`、`purple`、`yellow`、`teal`、`tan` 或 `pink`。
- `title` 设置图表标题。

让 `state()`、`group()` 和 `step()` 只依赖各自参数。命令对每个模型状态最多调用一次 `state()` 和 `group()`，对每一步最多调用一次 `step()`，图和 `report.md` 复用这些结果。

图会省略停留在同一状态标签内的步。当读者必须看到这样一步时，拆分标签。

目标控制在 20 支箭头以内。先粗化 `state()` 标签，合并行为相同的值，省略读者不需要的细节（例如返回不改变任何东西的飞行中调用）。保留每条 bug 路径上的状态和每个标记。绝不能把 `breaks` 状态降为 `mayBreak`，也不能合并破坏不同规则的状态。图仍然太繁忙时，对不需要的步从 `step()` 返回 `null`，例如全局重置或重复箭头。隐藏步时遵守四条规则：

- 保持每个图状态都能从某个起始状态经箭头到达。
- 模型中可出步的每个图状态至少保留一支出箭头。
- 一支箭头背后的步要么全隐藏，要么全不隐藏，避免收窄其条件。
- 在交接中列出被隐藏的步。

### 阅读 TLA+ 报告

- 当一个状态背后的每个模型状态都破坏规则时，该状态标记 `breaks`；只有部分破坏时标记 `mayBreak`。图例按标记列出被破坏的规则，并把多条规则合并到同一个标记上，因此交接时要写明哪个状态破坏哪条规则。在区域图中，当包含某状态的每一种区域状态组合都可能破坏规则时，该状态才得到标记；若某组合可能破坏规则而其中没有任何状态带标记，该组合中的每个状态都得到标记。
- TLC 会越过已破坏的状态继续探索，因此图包含 bug 之后的状态，无界模型可能永远运行下去。保持常量较小，或添加 `CONSTRAINT`。
- 使用 `VIEW` 或 `SYMMETRY` 时，TLC 把等价状态折叠为一个代表。箭头可能指向该代表而非步实际到达的状态，`report.md` 会注明。
- TLC 会检查越过 `CONSTRAINT` 或 `ACTION_CONSTRAINT` 的状态中的规则，但不探索这些状态，也不检查死锁。只有当最短 bug 路径结束于此类状态时，图才画出它，`report.md` 给出该路径。TLC 也会检查被 `ACTION_CONSTRAINT` 排除的步之后的规则，即使另一条路径到达了下一个状态；只有当最短 bug 路径以该被排除步结束时，图才画出它。
- 命令按写好的配置用单 worker 运行 TLC。某条规则被破坏时，移除该规则并重跑 TLC，直到没有规则被破坏。首次破坏之后的重跑在 10 万个不同状态处停止。若重跑到达上限或因错误停止，`report.md` 在 "Rules not checked" 下列出跳过的规则，图中不对它们做标记；这些规则可能成立也可能被破坏。从配置中移除被破坏的规则或缩小模型才能检查它们。由于上限模块会改变 TLC 变量顺序，`PROPERTY` 重跑可能返回不同反例。
- `tlc.out` 保存按写好的配置运行 TLC 的输出。当图省略某条被破坏规则的 bug 路径时，`tlc-RULE.out` 保存找到该路径那次运行的输出。当 Java 以 `-XX:+UseParallelGC` 运行且 TLC 重复第一条警告时，`tlc.out` 只记录该警告一次，因为 TLC 从 `-tool` 输出中省略了重复项。

## Lean 4 工作流

一次运行会对 `FILE.lean` 做一次 elaboration，并向 `--out` 写入至多四个文件：

- `lemmas.mmd` 以 `flowchart TD` 画出定理依赖图，节点上限 60。每个引理先显示其文档字符串摘要（在词或子句边界截断），再显示短名；图例注明 `Arrows mean uses`。实线只跨越编译器辅助定义；虚线 `via def` 跨越用户定义、opaque 或归纳类型；粗线追踪最短未证明路径。
- `proof.mmd` 当定理含 tactic 步时以 `flowchart TD` 画证明树，块上限 40。方框省略类型和绑定前缀，并剥离嵌套拆分中重复的父前缀（如 `mp.`）。标准 Lean 情形标签 `mp`、`mpr`、`inl`、`inr`、`zero`、`succ`、`nil`、`cons`、`true`、`false` 译为通俗英文。不带 `--tactics` 时，方框省略原始 tactic 脚本，只显示主张、新增局部假设、调用的引理和结果：`Proven`、`Unproven gap (sorry)`、`Failing step`、`Open goal` 或 `Depends on unproven gap`。
- `report.md` 列出审计结论、最短未证明路径、完整公理清单、未截断的假设、目标，以及每个块、引理陈述和限定在目标定理范围内的 Lean 诊断。
- `facts.json` 保存来自 `scripts/lean/Extract.lean` 的 `format: 1` JSON。

### 编写 Lean 4 视图

把通俗英文标题、主张摘要、分组名和分支描述放进 `--view FILE` 模块：

- `title` 为字符串或 `{ lemmas?: string, proof?: string }`。
- `lemma(info)` 返回通俗英文字符串、`{ label, group?, hide? }`、`null`（隐藏一个干净的支撑引理）或 `undefined`。
- `group(info)` 返回通俗英文子图标题以替换原始模块名，或 `null`、`undefined`。
- `branch(info)` 为证明树节点返回通俗英文字符串或 `{ label, detail? }`。`info` 携带稳定的 `id`（如 `"root"`、`"root.0"`），以及 `goal`、`newHyps`、`tactics`、`lemmas`、`status`、`caseTag`、`rawCaseTag`、`depth`、`isRoot`、`isLeaf`、`times`。当 `times > 1` 折叠了带不同目标的分支时，`info.goal` 为 `""`，`info.newHyps` 为空。
- `caseLabel(tag, info)` 返回拆分分支的通俗英文边标签，或 `undefined`。

编译器强制执行三条可靠性规则：

- 视图绝不能隐藏目标定理、任何含 `sorry` 或失败步的节点、任何自定义公理、任何原生计算节点，或任何依赖未证明缺口/公理的引理。视图试图隐藏其一，命令退出码为 2。
- 视图绝不能改变信任级别，也不能把未证明分支标绿。状态类别、红/琥珀形状、粗边和信任徽章始终来自 Lean 事实。
- 视图隐藏干净支撑引理时，编译器跨越它桥接传递依赖边，保留所有公理以使 `checkAxioms` 仍与 `Lean.collectAxioms` 一致，并在图例和 `report.md` 中记录隐藏数量。

### 退出码与信任边界

- 退出 `0`：证明闭合，且至多使用 `propext`、`Classical.choice` 和 `Quot.sound`。
- 退出 `1`：审计发现问题：`sorry`、目标定理中的失败步、未关闭目标、未检查的原生代码（如 `native_decide` 或 `Lean.ofReduceBool`），或自定义公理。
- 退出 `2`：参数无效、`--view` 导出有误或违反可靠性规则、不支持的 Lean 固定版本、带 `module` 头的文件、定理缺失或歧义，或 `checkAxioms` / `checkTree` 不变量失败。
- 退出 `130` 或 `143`：`SIGINT` 或 `SIGTERM` 终止运行，worker 进程组被杀，未写入任何文件。

tactic 提取会 elaboration 包代码，因此 Lean 图表用于解释证明，不能替代独立构建或公理校验门禁。

## 展示图

TLA+ 展示 `chart.mmd`；Lean 4 先展示 `lemmas.mmd`，`proof.mmd` 作为可选下钻。均以 `mermaid` 代码块呈现。

TLA+ 的图表预算为 TLC 按写好的配置统计的 500 个状态。超过 500 个状态时，命令只画 bug 路径；没有规则被破坏时不写出 `chart.mmd`。它仍会检查每条规则，`report.md` 给出状态数和每条 bug 路径。要画完整图需缩小模型。

当读者要求图片，或图表太大无法作为文本阅读时，按 `references/render.md` 用 Pele 渲染。除非读者要求，不要使用其他渲染器。

## 交接

把每张图、其 Mermaid 文本，以及把文件重新生成到新 `--out` 文件夹的命令交给读者。

- TLA+：每条 bug 加一行，写明规则、读者对该规则的句子，以及 `report.md` 中的编号路径。说明模型省略了什么，以及 `--view` 隐藏了哪些步。
- Lean 4：以通俗英文引理图 `lemmas.mmd` 开头，`proof.mmd` 作为可选下钻。列出每条未证明路径和 `report.md` 的退出结论，并注明 `--view` 隐藏了哪些支撑引理。

当 TLA+ 模型描述代码时，把每条 bug 路径对照真实代码重放为测试或现场复现，每个动作对应一步。若 bug 未复现，先认定模型有误，直到你证明它不是。
