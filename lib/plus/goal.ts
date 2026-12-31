// プラスルームの「めあて」と「集中タイマーの記録」（端末の localStorage に置き、プラスルームの人はサーバーにも写す。lib/plus/save.ts の一覧に入っている）。
// ここに入れるのは、えらんだもの・日付・数字だけ（自由に書いた文は入れない。志望校の名前・作戦・ふりかえりは、端末の中だけの別の置き場）。
// 純粋な関数だけ（画面にも保存領域にも触らない）。

export const GOAL_KEY = "aoharu.plus.goal.v1";
export const FOCUS_KEY = "aoharu.plus.focus.v1";

/** テストの名前は、えらぶ（自由に書かない） */
export const TEST_NAMES = ["中間テスト", "期末テスト", "学年末テスト", "実力テスト", "小テスト"] as const;

export interface TeikiSubjectGoal {
  /** 範囲の単元（単元の id） */
  range: string[];
  /** 前のテストの点（0〜100。入れていなければ null） */
  last: number | null;
  /** 目標の点（自分で決めていなければ null＝おすすめを出す） */
  goal: number | null;
}
export interface TeikiGoal {
  name: string;
  /** テストの日（YYYY-MM-DD） */
  day: string;
  /** 教科の名前 → 範囲と点 */
  subjects: Record<string, TeikiSubjectGoal>;
}
/** 終わったテスト（自分で入れた点。学習歴にのる） */
export interface DoneTest {
  name: string;
  day: string;
  scores: Record<string, number>;
}
export interface GoalState {
  teiki: TeikiGoal | null;
  /** 入試の日（YYYY-MM-DD） */
  examDay: string | null;
  /** カードの「あと何日」に出すほう（えらんでいなければ、近いほう） */
  picked: "teiki" | "exam" | null;
  /** 付けている称号（称号の id） */
  title: string | null;
  /** 今月のばす力（ちからの名前） */
  power: string | null;
  done: DoneTest[];
}

export const EMPTY_GOAL: GoalState = { teiki: null, examDay: null, picked: null, title: null, power: null, done: [] };

export const isYmd = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00+09:00`));
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const point = (v: unknown): number | null => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 100 ? v : null);
const short = (v: unknown, max: number): string | null => (typeof v === "string" && v.length > 0 && v.length <= max ? v : null);
const testName = (v: unknown): string | null => (typeof v === "string" && (TEST_NAMES as readonly string[]).includes(v) ? v : null);

/** 保存してある文字列 → めあて（こわれていたら、空のめあて。知らない形の部分は捨てる） */
export function parseGoal(raw: string | null): GoalState {
  let v: unknown = null;
  try {
    v = raw ? JSON.parse(raw) : null;
  } catch {
    v = null;
  }
  if (!isObj(v)) return EMPTY_GOAL;
  let teiki: TeikiGoal | null = null;
  if (isObj(v.teiki) && testName(v.teiki.name) && isYmd(v.teiki.day) && isObj(v.teiki.subjects)) {
    const subjects: Record<string, TeikiSubjectGoal> = {};
    for (const [s, g] of Object.entries(v.teiki.subjects).slice(0, 12)) {
      if (!isObj(g) || s.length > 12) continue;
      const range = Array.isArray(g.range) ? g.range.filter((x): x is string => typeof x === "string" && x.length <= 80).slice(0, 120) : [];
      subjects[s] = { range, last: point(g.last), goal: point(g.goal) };
    }
    teiki = { name: testName(v.teiki.name)!, day: v.teiki.day, subjects };
  }
  const done: DoneTest[] = [];
  for (const d of Array.isArray(v.done) ? v.done.slice(-30) : []) {
    if (!isObj(d) || !testName(d.name) || !isYmd(d.day) || !isObj(d.scores)) continue;
    const scores: Record<string, number> = {};
    for (const [s, n] of Object.entries(d.scores).slice(0, 12)) if (s.length <= 12 && point(n) !== null) scores[s] = n as number;
    if (Object.keys(scores).length) done.push({ name: d.name as string, day: d.day, scores });
  }
  return {
    teiki,
    examDay: isYmd(v.examDay) ? v.examDay : null,
    picked: v.picked === "teiki" || v.picked === "exam" ? v.picked : null,
    title: short(v.title, 24),
    power: short(v.power, 24),
    done,
  };
}

export const serializeGoal = (g: GoalState): string => JSON.stringify(g);

/** 目標点のおすすめ：前回より5〜10点上（前回が低いほど、上げ幅を大きく。100点はこえない）。決めるのは本人 */
export function suggestGoal(last: number): number {
  const up = last < 60 ? 10 : last < 80 ? 8 : 5;
  return Math.min(100, last + up);
}

/** 時期から、よくあるテストの名前（目安。本人が直す）。month＝1〜12 */
export function seasonTestName(month: number): string {
  if (month >= 1 && month <= 3) return "学年末テスト";
  if (month === 4 || month === 5 || month === 9 || month === 10) return "中間テスト";
  return "期末テスト";
}

/**
 * 範囲のおすすめ：その教科の、学年の単元（ならび順）を3つの学期に分けた目安。
 *   4〜8月＝はじめの3分の1／9〜12月＝まん中／1〜3月＝おわり。学校によってちがうので、本人が直す。
 */
export function suggestRange(ids: string[], month: number): string[] {
  const n = ids.length;
  if (!n) return [];
  const term = month >= 4 && month <= 8 ? 0 : month >= 9 ? 1 : 2;
  const a = Math.floor((n * term) / 3);
  const b = term === 2 ? n : Math.max(a + 1, Math.floor((n * (term + 1)) / 3));
  return ids.slice(a, b);
}

// ---- 集中タイマーの記録（1日ごとの分。中身は数字だけ）
export interface FocusState {
  days: Record<string, number>;
}
const KEEP_DAYS = 400;
const MAX_MIN_PER_DAY = 600;

export function parseFocus(raw: string | null): FocusState {
  let v: unknown = null;
  try {
    v = raw ? JSON.parse(raw) : null;
  } catch {
    v = null;
  }
  const days: Record<string, number> = {};
  if (isObj(v) && isObj(v.days)) for (const [k, n] of Object.entries(v.days)) if (isYmd(k) && typeof n === "number" && Number.isFinite(n) && n > 0) days[k] = Math.min(MAX_MIN_PER_DAY, Math.round(n));
  return { days };
}

/** その日に、集中した分を足す（古い日は KEEP_DAYS 日ぶんだけ残す） */
export function addFocus(s: FocusState, day: string, minutes: number): FocusState {
  if (!isYmd(day) || !(minutes > 0)) return s;
  const days = { ...s.days, [day]: Math.min(MAX_MIN_PER_DAY, Math.round((s.days[day] ?? 0) + minutes)) };
  const keys = Object.keys(days).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - KEEP_DAYS))) delete days[k];
  return { days };
}
