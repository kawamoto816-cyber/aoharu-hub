// 課題（今週の単元）の決まり。画面とサーバーの両方で使う、純粋な部分だけ（2026-12-27）。
// 先生が、単元（1〜5つ）・相手・期限・「できた」の基準を決めて出す。できたかどうかは、いまある記録から自動で決める。
//  - 数えるのは、課題を出したあとの記録だけ（前に解いた分は入れない。復習の課題にも使えるように）
//  - 記録になるのは、単元模試と、さかのぼりのチェック問題。単元のページを読んだだけ・紙でやった分は入らない
//    → 紙でやった分は、先生が手で「できた」にできる
//  - しないこと：生徒どうしの順位・くらべる表／生徒への通知・メール／料金の案内

export const KADAI_MAX_UNITS = 5;
/** 1つの塾で残しておける課題の数 */
export const KADAI_MAX = 100;
/** 期限は、きょうから何日先まで選べるか */
export const KADAI_MAX_DAYS = 180;
/** 期限のはじめの値（きょうから何日後） */
export const KADAI_DEFAULT_DAYS = 7;

export const KADAI_RULES = {
  m60: { label: "単元模試で6割以上", student: "単元模試で6割とれたら「できた」", pct: 60 },
  m80: { label: "単元模試で8割以上", student: "単元模試で8割とれたら「できた」", pct: 80 },
  q10: { label: "問題を10問以上解く", student: "問題を10問解いたら「できた」", pct: null },
  // 2026-12-28：画面で解く確認テスト（えらんだ単元から、1つの単元につき4問。自動で採点して、点が先生に届く。lib/team-pass/kadai-test.ts）
  t: { label: "確認テスト（画面で解く・自動で採点）を受ける", student: "確認テストを受けたら「できた」", pct: null },
} as const;
export type KadaiRule = keyof typeof KADAI_RULES;
export const KADAI_RULE_KEYS = Object.keys(KADAI_RULES) as KadaiRule[];
export const isKadaiRule = (v: unknown): v is KadaiRule =>
  typeof v === "string" && Object.hasOwn(KADAI_RULES, v);
/** 「問題を10問以上」の数 */
const Q_COUNT = 10;

export interface Kadai {
  id: string;
  /** 単元のID（1〜5つ） */
  units: string[];
  /** all＝全員（あとから入った人もふくむ）。{ cls }＝そのクラスの全員（あとからクラスに入った人もふくむ。2026-12-28）。えらんだときは userId */
  to: "all" | string[] | { cls: string };
  /** 期限の日（日本時間 YYYY-MM-DD。その日の終わりまで） */
  due: string;
  rule: KadaiRule;
  /** 出した時刻（ISO） */
  at: string;
  /** 先生が手で「できた」にした単元（userId → 単元のID） */
  hand?: Record<string, string[]>;
}

/** 相手がクラスのとき、そのクラスのID（そうでなければ null） */
export const clsOf = (to: Kadai["to"]): string | null => (typeof to === "object" && !Array.isArray(to) && typeof to.cls === "string" ? to.cls : null);

export type KadaiState = "done" | "doing" | "yet";
export const KADAI_STATE_NAME: Record<KadaiState, string> = {
  done: "できた",
  doing: "とちゅう",
  yet: "まだ",
};

/** 確認テストの基準か */
export const isTestRule = (rule: KadaiRule) => rule === "t";
/** 生徒さんが確認テストを解くページ */
export const testHref = (taskId: string) => `/juku/test?t=${encodeURIComponent(taskId)}`;

/** 確認テストの点（生徒さんごと・課題ごと）。[得点, 満点, いつ] */
export type TestScore = [number, number, string];
export interface TestResult {
  /** 受けた回数 */
  n: number;
  /** はじめの回 */
  first: TestScore;
  /** いちばん高かった回（同じ点なら、早いほう） */
  best: TestScore;
  /** いちばん新しい回 */
  last: TestScore;
  /** はじめの回の、単元ごと [得点, 満点] */
  units?: Record<string, [number, number]>;
}
export const pctOf = (s: [number, number, ...unknown[]]) => (s[1] ? Math.round((s[0] / s[1]) * 100) : 0);

/** 単元模試1回分（いつ・得点率） */
export interface Try {
  at: string;
  pct: number;
}

/** 1つの単元の状態。solved は課題を出したあとに解いた数、tries は単元模試の記録（前の分が混ざっていてもよい） */
export function unitState(
  rule: KadaiRule,
  since: string,
  solved: number,
  tries: Try[],
): KadaiState {
  const from = Date.parse(since);
  const mine = tries.filter((t) => Date.parse(t.at) >= from);
  // 確認テストの課題は、テストを受けたかどうかで決める（kadai-store.ts）。ここでは、単元ごとの手がかりだけを見る
  if (isTestRule(rule)) return solved > 0 || mine.length > 0 ? "doing" : "yet";
  const { pct } = KADAI_RULES[rule];
  if (pct === null ? solved >= Q_COUNT : mine.some((t) => t.pct >= pct))
    return "done";
  return solved > 0 || mine.length > 0 ? "doing" : "yet";
}

/** 課題ぜんたいの状態：全部の単元ができたら「できた」、1つでも手をつけたら「とちゅう」 */
export function kadaiState(units: KadaiState[]): KadaiState {
  if (units.length && units.every((s) => s === "done")) return "done";
  return units.some((s) => s !== "yet") ? "doing" : "yet";
}

/** 日本時間の日付 YYYY-MM-DD */
export const jstDate = (ms: number) =>
  new Date(ms + 9 * 3600000).toISOString().slice(0, 10);
export const addDays = (date: string, n: number) =>
  new Date(Date.parse(`${date}T00:00:00Z`) + n * 86400000)
    .toISOString()
    .slice(0, 10);
/** 1月12日（火） */
export function dueLabel(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日（${"日月火水木金土"[d.getUTCDay()]}）`;
}
/** 期限の日として受け取れるか（ある日付で、きょうから180日先まで） */
export function okDue(v: unknown, today: string): v is string {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const t = Date.parse(`${v}T00:00:00Z`);
  return (
    !Number.isNaN(t) &&
    new Date(t).toISOString().slice(0, 10) === v &&
    v >= today &&
    v <= addDays(today, KADAI_MAX_DAYS)
  );
}

/** 生徒のページに出す1つの課題 */
export interface StudentKadai {
  id: string;
  due: string;
  late: boolean;
  rule: KadaiRule;
  at: string;
  units: { id: string; name: string; where: string; state: KadaiState }[];
  /** 確認テストの課題のとき：解くページと、いちばん新しい回の点（まだなら null） */
  test?: { href: string; last: [number, number] | null; n: number };
}
