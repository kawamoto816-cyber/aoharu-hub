import { PLUS_AI } from "./config";
import type { PlusVia } from "./rules";

// 教科のAI（なぜなぜ先生・ツッコミAI・声で説明・オシエル）の回数の決まり（2026-12-31 じゅんさん決定。docs/plus-room.md の「教科のAIの回数」）。
// ここは純粋な値と関数だけ（画面からもサーバーからも読める）。数えるのは、それぞれの limits.ts（usage_log）。
//
// 段（tier）：
//   公開の前（TOC_LIVE.plusRoom が false）… guest（登録なし）／free（無料登録）／pro／max。いままでどおり。
//   公開のあと … free の代わりに、basic（登録ずみで、プラスルームでない人。登録なしと同じ回数）／trial（お試し中）／plus（プラスルーム）。
//   Pro・受験シーズンパス（max）・教科の席（pro）は、いままでの回数のまま（月の天井も無い）。

export type AiTier = "guest" | "basic" | "free" | "trial" | "plus" | "pro" | "max";

/** 画面に出す段の名前 */
export const AI_TIER_LABEL: Record<AiTier, string> = { guest: "登録なし", basic: "登録ずみ", free: "無料登録", trial: "プラスルーム（お試し）", plus: "プラスルーム", pro: "Pro", max: "Max" };

/** なぜなぜ先生・ツッコミAI・声で説明の、1日の回数（それぞれ別に数える） */
export const AI_DAILY: Record<AiTier, number> = {
  guest: PLUS_AI.guest.daily,
  basic: PLUS_AI.guest.daily,
  free: 10,
  trial: PLUS_AI.plus.daily,
  plus: PLUS_AI.plus.daily,
  pro: 30,
  max: 30,
};

/** オシエル（マスター判定まで進んだ回） */
export const OSHIERU_RULE: Record<AiTier, { n: number; per: "day" | "month" }> = {
  guest: { n: PLUS_AI.guest.oshieruDaily, per: "day" },
  basic: { n: PLUS_AI.guest.oshieruDaily, per: "day" },
  free: { n: 10, per: "month" },
  trial: { n: PLUS_AI.plus.oshieruDaily, per: "day" },
  plus: { n: PLUS_AI.plus.oshieruDaily, per: "day" },
  pro: { n: 10, per: "day" },
  max: { n: 20, per: "day" },
};

/** オシエルの採点しなおし。公開の前は、だれでも1日5回（いままでどおり） */
export function rejudgeRule(tier: AiTier, live: boolean): { n: number; per: "day" | "month" } {
  if (!live) return { n: 5, per: "day" };
  if (tier === "guest" || tier === "basic") return { n: PLUS_AI.guest.rejudgeDaily, per: "day" };
  if (tier === "trial" || tier === "plus") return { n: PLUS_AI.plus.rejudgeMonthly, per: "month" };
  return { n: 5, per: "day" };
}

/** 月の天井（4つのAIを合わせて）がある段か */
export const hasMonthCap = (tier: AiTier) => tier === "trial" || tier === "plus";

/** 今月の合計（単位）。なぜなぜ先生・ツッコミAI・声で説明は1回＝1、オシエルは完走1回＝oshieruWeight */
export const monthUnits = (starts: number, oshieru: number) => starts + oshieru * PLUS_AI.plus.oshieruWeight;
/** 月の天井までの残り（単位） */
export const monthLeft = (used: number) => Math.max(0, PLUS_AI.plus.monthlyCap - used);

/** 1日の残りと、月の残り（単位。weight＝1回が何単位か）を合わせる。少ないほうが、その人の残り */
export function mergeLeft(dayLeft: number, dayPer: "day" | "month", monthLeftUnits: number, weight = 1): { remaining: number; per: "day" | "month" } {
  const m = Math.floor(monthLeftUnits / weight);
  return m < dayLeft ? { remaining: Math.max(0, m), per: "month" } : { remaining: Math.max(0, dayLeft), per: dayPer };
}

/**
 * 公開のあとの段。free（無料登録）を、プラスルームかどうかで分ける。
 *   state … lib/plus/access.ts の plusState（null＝読めなくて分からない）
 * 分からないときは、お試しと同じ回数で通す（読めないときは止めない、の決まり）。
 */
export function liveTier(tier: "free" | "pro" | "max", state: { ok: true; via: PlusVia } | { ok: false } | null): AiTier {
  if (tier !== "free") return tier;
  if (state === null) return "trial";
  if (!state.ok) return "basic";
  return state.via === "trial" ? "trial" : "plus";
}

/** 運営の月のAI予算（lib/ai-budget.ts）をこえたときの扱い。お金をいただいていない段（登録なし・登録ずみ・無料登録・お試し）から止める */
export function budgetTier(tier: AiTier): "guest" | "free" | "pro" | "max" {
  if (tier === "guest") return "guest";
  if (tier === "basic" || tier === "free" || tier === "trial") return "free";
  return tier === "plus" ? "pro" : tier;
}

/**
 * 回数をつかいきったときに出す文。
 *   公開の前（live が false）… いままでの文（legacy）のまま。
 *   公開のあと … その人の回数だけを言う（ほかの段や値段は言わない）。
 *   what … 数え方の一言（例「なぜなぜ先生は、会話を始めた回を数えています。」）／low … 小1・小2むけ（ひらがな多め）の題にする
 */
export function limitCopy(o: { live: boolean; low?: boolean; legacy: string; what: string; limit: number; per: "day" | "month" }): { title: string; note: string } {
  const month = o.per === "month";
  const title = o.low ? (month ? "こんげつの かいすうを つかいきりました" : "きょうの かいすうを つかいきりました") : `${month ? "今月" : "きょう"}の回数をつかいきりました`;
  if (!o.live) return { title, note: o.legacy };
  if (month)
    return {
      title,
      note: `教科のAI（なぜなぜ先生・ツッコミAI・声で説明・オシエル）は、合わせて月${PLUS_AI.plus.monthlyCap}回までです（オシエルは1回を${PLUS_AI.plus.oshieruWeight}回ぶんに数えます）。来月の1日に、また使えます。`,
    };
  return { title, note: `${o.what}${o.limit > 0 ? `きょうの分（${o.limit}回）を使いました。` : ""}あした、また使えます。` };
}
