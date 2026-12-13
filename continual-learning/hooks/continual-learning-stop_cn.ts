/// <reference types="bun-types-no-globals/lib/index.d.ts" />

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { stdin } from "bun";

// 状态文件路径：记录上一次触发记忆更新的时间、累计轮次等信息
const STATE_PATH = resolve(".cursor/hooks/state/continual-learning.json");
// 增量处理索引文件路径：记录已处理对话记录的 mtime，用于判断哪些记录需要重新处理
const INCREMENTAL_INDEX_PATH = resolve(
  ".cursor/hooks/state/continual-learning-index.json"
);
// 常规模式下触发记忆更新所需的最小轮次
const DEFAULT_MIN_TURNS = 10;
// 常规模式下触发记忆更新所需的最小间隔分钟数
const DEFAULT_MIN_MINUTES = 120;
// 试用模式下触发所需的最小轮次
const TRIAL_DEFAULT_MIN_TURNS = 3;
// 试用模式下触发所需的最小间隔分钟数
const TRIAL_DEFAULT_MIN_MINUTES = 15;
// 试用模式默认持续时长（分钟）：24 小时
const TRIAL_DEFAULT_DURATION_MINUTES = 24 * 60;

// 满足触发条件后回传给主代理的后续跟进消息（提示其执行记忆更新流程）
const FOLLOWUP_MESSAGE =
  `立即运行 \`continual-learning\` 技能。使用 \`agents-memory-updater\` 子代理执行完整的记忆更新流程。基于索引文件 \`${INCREMENTAL_INDEX_PATH}\` 采用增量方式处理对话记录：仅处理尚未纳入索引、或修改时间（mtime）新于索引中已记录 mtime 的对话记录。让子代理刷新索引中的 mtime，删除已删除对话记录对应的条目，并且仅将高价值、反复出现的用户纠正以及长期有效的工作区事实更新到 \`AGENTS.md\`。排除一次性/临时性细节和敏感信息。若不存在有价值的更新，严格按以下内容回复：No high-signal memory updates.`;

// Stop 钩子的输入结构（由 Cursor 通过标准输入传入）
interface StopHookInput {
  conversation_id: string; // 会话 ID
  generation_id?: string; // 本次生成 ID，用于去重，避免同一代重复触发
  status: "completed" | "aborted" | "error" | string; // 本次生成的结束状态
  loop_count: number; // 当前处于第几次循环（0 表示主循环首轮）
  transcript_path?: string | null; // 本次对话记录文件路径
}

// 持久化到状态文件中的连续学习状态
interface ContinuousLearningState {
  version: 1; // 状态结构版本号
  lastRunAtMs: number; // 上一次触发记忆更新的时间戳（毫秒）
  turnsSinceLastRun: number; // 自上一次触发以来累计的有效轮次
  lastTranscriptMtimeMs: number | null; // 上一次处理时对话记录的 mtime（毫秒）
  lastProcessedGenerationId: string | null; // 上一次已处理的生成 ID，用于去重
  trialStartedAtMs: number | null; // 试用模式开始时间戳（毫秒），未开始则为 null
}

/**
 * 解析正整数配置项；值为空、解析失败或不大于 0 时返回兜底值
 * @param value 环境变量原始字符串
 * @param fallback 兜底默认值
 */
function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return parsed;
}

/**
 * 解析布尔型环境变量；识别 1 / true / yes / on（不区分大小写），其余一律视为 false
 */
function parseBoolean(value: string | undefined): boolean {
  if (!value) {
    return false;
  }
  const normalized = value.trim().toLowerCase();
  return (
    normalized === "1" ||
    normalized === "true" ||
    normalized === "yes" ||
    normalized === "on"
  );
}

/**
 * 读取环境变量：优先取新名称，缺失时回退到旧名称（legacy）
 */
function readEnvValue(primary: string, legacy: string): string | undefined {
  return process.env[primary] ?? process.env[legacy];
}

/**
 * 读取并校验本地状态文件；文件不存在、版本不符或解析失败时返回初始兜底状态
 */
function loadState(): ContinuousLearningState {
  const fallback: ContinuousLearningState = {
    version: 1,
    lastRunAtMs: 0,
    turnsSinceLastRun: 0,
    lastTranscriptMtimeMs: null,
    lastProcessedGenerationId: null,
    trialStartedAtMs: null,
  };

  if (!existsSync(STATE_PATH)) {
    return fallback;
  }

  try {
    const raw = readFileSync(STATE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<ContinuousLearningState>;
    if (parsed.version !== 1) {
      return fallback;
    }
    return {
      version: 1,
      lastRunAtMs:
        typeof parsed.lastRunAtMs === "number" && Number.isFinite(parsed.lastRunAtMs)
          ? parsed.lastRunAtMs
          : 0,
      turnsSinceLastRun:
        typeof parsed.turnsSinceLastRun === "number" &&
        Number.isFinite(parsed.turnsSinceLastRun) &&
        parsed.turnsSinceLastRun >= 0
          ? parsed.turnsSinceLastRun
          : 0,
      lastTranscriptMtimeMs:
        typeof parsed.lastTranscriptMtimeMs === "number" &&
        Number.isFinite(parsed.lastTranscriptMtimeMs)
          ? parsed.lastTranscriptMtimeMs
          : null,
      lastProcessedGenerationId:
        typeof parsed.lastProcessedGenerationId === "string"
          ? parsed.lastProcessedGenerationId
          : null,
      trialStartedAtMs:
        typeof parsed.trialStartedAtMs === "number" &&
        Number.isFinite(parsed.trialStartedAtMs)
          ? parsed.trialStartedAtMs
          : null,
    };
  } catch {
    return fallback;
  }
}

/**
 * 将当前状态写入状态文件；目录不存在时递归创建
 */
function saveState(state: ContinuousLearningState): void {
  const directory = dirname(STATE_PATH);
  if (!existsSync(directory)) {
    mkdirSync(directory, { recursive: true });
  }
  writeFileSync(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`, "utf-8");
}

/**
 * 获取对话记录文件的修改时间（mtime，毫秒）；路径为空或文件不存在时返回 null
 */
function getTranscriptMtimeMs(transcriptPath: string | null | undefined): number | null {
  if (!transcriptPath) {
    return null;
  }

  try {
    return statSync(transcriptPath).mtimeMs;
  } catch {
    return null;
  }
}

/**
 * 判断本次轮次是否计入有效轮次：仅生成成功（completed）且处于主循环首轮（loop_count === 0）才计数
 */
function shouldCountTurn(input: StopHookInput): boolean {
  return input.status === "completed" && input.loop_count === 0;
}

/**
 * 从标准输入读取钩子入参并解析为 JSON
 */
async function parseHookInput<T>(): Promise<T> {
  const text = await stdin.text();
  return JSON.parse(text) as T;
}

/**
 * 主流程：读取钩子入参与状态，按累计轮次、时间间隔和对话记录更新情况判断是否触发记忆更新；
 * 触发时输出后续跟进消息，否则输出空对象。任何异常都不阻断主流程，统一返回退出码 0。
 */
async function main(): Promise<number> {
  try {
    const input = await parseHookInput<StopHookInput>();
    const state = loadState();

    // 同一代（generation_id）已处理过则直接跳过，避免重复触发
    if (input.generation_id && input.generation_id === state.lastProcessedGenerationId) {
      console.log(JSON.stringify({}));
      return 0;
    }
    state.lastProcessedGenerationId = input.generation_id ?? null;

    // 统计本次是否为有效轮次，并累计自上一次触发以来的轮次数
    const countedTurn = shouldCountTurn(input);
    const turnIncrement = countedTurn ? 1 : 0;
    const turnsSinceLastRun = state.turnsSinceLastRun + turnIncrement;
    const now = Date.now();

    // 试用模式：开启后在首个有效轮次记录试用开始时间
    const trialEnabled = parseBoolean(
      readEnvValue("CONTINUAL_LEARNING_TRIAL_MODE", "CONTINUOUS_LEARNING_TRIAL_MODE")
    );
    if (trialEnabled && countedTurn && state.trialStartedAtMs === null) {
      state.trialStartedAtMs = now;
    }

    // 试用模式下的触发阈值：持续时长、最小轮次、最小间隔分钟数
    const trialDurationMinutes = parsePositiveInt(
      readEnvValue(
        "CONTINUAL_LEARNING_TRIAL_DURATION_MINUTES",
        "CONTINUOUS_LEARNING_TRIAL_DURATION_MINUTES"
      ),
      TRIAL_DEFAULT_DURATION_MINUTES
    );
    const trialMinTurns = parsePositiveInt(
      readEnvValue(
        "CONTINUAL_LEARNING_TRIAL_MIN_TURNS",
        "CONTINUOUS_LEARNING_TRIAL_MIN_TURNS"
      ),
      TRIAL_DEFAULT_MIN_TURNS
    );
    const trialMinMinutes = parsePositiveInt(
      readEnvValue(
        "CONTINUAL_LEARNING_TRIAL_MIN_MINUTES",
        "CONTINUOUS_LEARNING_TRIAL_MIN_MINUTES"
      ),
      TRIAL_DEFAULT_MIN_MINUTES
    );
    // 当前是否处于试用窗口内：试用已开启、已开始计时且未超过持续时长
    const inTrialWindow =
      trialEnabled &&
      state.trialStartedAtMs !== null &&
      now - state.trialStartedAtMs < trialDurationMinutes * 60_000;

    // 常规模式下的触发阈值：最小轮次、最小间隔分钟数
    const minTurns = parsePositiveInt(
      readEnvValue("CONTINUAL_LEARNING_MIN_TURNS", "CONTINUOUS_LEARNING_MIN_TURNS"),
      DEFAULT_MIN_TURNS
    );
    const minMinutes = parsePositiveInt(
      readEnvValue("CONTINUAL_LEARNING_MIN_MINUTES", "CONTINUOUS_LEARNING_MIN_MINUTES"),
      DEFAULT_MIN_MINUTES
    );

    // 根据是否处于试用窗口，选择实际生效的阈值
    const effectiveMinTurns = inTrialWindow ? trialMinTurns : minTurns;
    const effectiveMinMinutes = inTrialWindow ? trialMinMinutes : minMinutes;
    // 距上一次触发的分钟数；从未触发过则视为无穷大（满足时间条件）
    const minutesSinceLastRun =
      state.lastRunAtMs > 0
        ? Math.floor((now - state.lastRunAtMs) / 60000)
        : Number.POSITIVE_INFINITY;
    // 对话记录是否有更新：本次 mtime 存在且新于上一次记录的 mtime
    const transcriptMtimeMs = getTranscriptMtimeMs(input.transcript_path);
    const hasTranscriptAdvanced =
      transcriptMtimeMs !== null &&
      (state.lastTranscriptMtimeMs === null || transcriptMtimeMs > state.lastTranscriptMtimeMs);

    // 触发条件：有效轮次 + 累计轮次达标 + 间隔时间达标 + 对话记录有更新
    const shouldTrigger =
      countedTurn &&
      turnsSinceLastRun >= effectiveMinTurns &&
      minutesSinceLastRun >= effectiveMinMinutes &&
      hasTranscriptAdvanced;

    if (shouldTrigger) {
      // 记录本次触发时间，重置轮次计数与对话记录 mtime
      state.lastRunAtMs = now;
      state.turnsSinceLastRun = 0;
      state.lastTranscriptMtimeMs = transcriptMtimeMs;
      saveState(state);

      // 输出后续跟进消息，由 Cursor 交回主代理执行记忆更新
      console.log(
        JSON.stringify({
          followup_message: FOLLOWUP_MESSAGE,
        })
      );
      return 0;
    }

    // 未触发：保留累计轮次并落盘，输出空对象
    state.turnsSinceLastRun = turnsSinceLastRun;
    saveState(state);
    console.log(JSON.stringify({}));
    return 0;
  } catch (error) {
    console.error("[continual-learning-stop] 执行失败", error);
    console.log(JSON.stringify({}));
    return 0;
  }
}

const exitCode = await main();
process.exit(exitCode);
