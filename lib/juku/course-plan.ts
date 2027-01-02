// 総合型選抜・推薦対策コース：入試方式ごとの「型」と、出願日からの逆算（2027-01-02 じゅんさん：「あと5つ」の実装）。
// 純粋な関数だけ（DB も画面もさわらない。サーバーとブラウザの両方で使う）。
//
// 先生がえらぶのは「方式」と「出願の締切」（分かれば「試験の日」）だけ。えらぶと、その生徒の回の並びと、回ごとの目安の日が決まる。
//   ・書類までの回（自分を知る・進路・書く・推薦と活動の準備・出願書類の点検）… きょうから「出願の締切の7日前」までに、同じ間隔でならべる。
//   ・話す回（面接・口頭試問・発表と討論）… 出願の締切から「試験の日の2日前」までにならべる。試験の日が分からなければ、出願のあと1週間ごと。
//   ・あとの回（結果のあと・合格のあと）… 試験の日（分からなければ、話す回のあと）から1週間ごと。
// 日付はどれも目安。回の順番は、先生が生徒に合わせて入れかえてよい（画面にもそう書く）。合格・成績は約束しない。

export type CourseType = "sogo" | "kobo" | "shitei" | "tanki";
export const COURSE_TYPE_KEYS = ["sogo", "kobo", "shitei", "tanki"] as const;

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const COURSE_TYPES: Record<CourseType, { name: string; who: string; order: number[] }> = {
  sogo: {
    name: "総合型選抜",
    who: "総合型選抜で受ける人。幹の25回に、活動の枝と直前の枝を足します。",
    order: [...range(1, 10), 31, ...range(11, 15), 32, ...range(16, 20), 21, 22, 23, 33, 24, 25, 34, 35],
  },
  kobo: {
    name: "学校推薦型（公募）",
    who: "公募の学校推薦型選抜で受ける人。幹の25回に、推薦の枝と直前の枝を足します。",
    order: [...range(1, 7), 26, 8, 9, 10, 27, 28, ...range(11, 20), 21, 22, 23, 29, 24, 25, 34, 35, 30],
  },
  shitei: {
    name: "学校推薦型（指定校）",
    who: "指定校の学校推薦型選抜で受ける人。幹から15回をえらび、推薦の枝を先に進めます。",
    order: [26, 27, 1, 2, 5, 8, 10, 28, ...range(11, 15), 21, 22, 23, 29, 24, 25, 34, 30],
  },
  tanki: {
    name: "短期（出願まで6週間を切っている）",
    who: "出願が近い人。志望理由書と面接にしぼります。",
    order: [11, 12, 13, 14, 15, 21, 22, 24, 34],
  },
};

/** 型を決めていないときの並び（幹の25回を、第1回から） */
export const DEFAULT_ORDER = range(1, 25);

export const isCourseType = (v: unknown): v is CourseType => typeof v === "string" && (COURSE_TYPE_KEYS as readonly string[]).includes(v);

/** 話す回（出願のあとに置く） */
const TALK = new Set([21, 22, 23, 24, 25, 29, 33]);
/** あとの回（試験・結果のあとに置く） */
const AFTER = new Set([35, 30]);

export type PlanPhase = "pre" | "talk" | "after";
export const phaseOf = (no: number): PlanPhase => (AFTER.has(no) ? "after" : TALK.has(no) ? "talk" : "pre");

export interface PlanRow {
  no: number;
  phase: PlanPhase;
  /** 目安の日（YYYY-MM-DD）。出願の締切を入れていなければ null */
  due: string | null;
}

export interface PlanInput {
  type: CourseType | null;
  /** 数えはじめる日（計画を決めた日。YYYY-MM-DD） */
  start: string;
  /** 出願の締切 */
  apply: string | null;
  /** 試験（面接）の日 */
  exam: string | null;
}

const DAY = 86_400_000;
const toMs = (d: string) => Date.parse(`${d}T00:00:00Z`);
const toDate = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (d: string, n: number) => toDate(toMs(d) + n * DAY);
export const daysBetween = (from: string, to: string) => Math.round((toMs(to) - toMs(from)) / DAY);

/** YYYY-MM-DD の形で、ほんとうにある日か */
export function isDay(v: unknown): v is string {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const ms = toMs(v);
  return Number.isFinite(ms) && toDate(ms) === v;
}

/** 日本時間のきょう（YYYY-MM-DD） */
export const jstToday = (now = Date.now()) => toDate(now + 9 * 3600_000);

/** その型の、回の並び */
export const orderOf = (type: CourseType | null | undefined): number[] => (type ? COURSE_TYPES[type].order : DEFAULT_ORDER);

/** 回の並びと、回ごとの目安の日 */
export function buildPlan(input: PlanInput): PlanRow[] {
  const order = orderOf(input.type);
  const rows: PlanRow[] = order.map((no) => ({ no, phase: phaseOf(no), due: null }));
  const { start, apply, exam } = input;
  if (!apply) return rows;
  const pre = rows.filter((r) => r.phase === "pre");
  const talk = rows.filter((r) => r.phase === "talk");
  const after = rows.filter((r) => r.phase === "after");
  // 書類までの回：きょう（計画を決めた日）から、出願の締切の7日前まで。もう過ぎていれば、全部が「きょうまで」
  const span = Math.max(0, daysBetween(start, apply) - 7);
  pre.forEach((r, i) => {
    r.due = addDays(start, Math.round(((i + 1) * span) / pre.length));
  });
  // 話す回：出願の締切から、試験の2日前まで。試験の日が分からなければ、出願のあと1週間ごと
  const examOk = exam && daysBetween(apply, exam) > 0 ? exam : null;
  if (examOk) {
    const span2 = Math.max(0, daysBetween(apply, examOk) - 2);
    talk.forEach((r, i) => {
      r.due = addDays(apply, Math.round(((i + 1) * span2) / talk.length));
    });
  } else {
    talk.forEach((r, i) => {
      r.due = addDays(apply, 7 * (i + 1));
    });
  }
  // あとの回：試験の日（分からなければ、話す回の最後。それも無ければ出願の締切）から1週間ごと
  const base = examOk ?? talk.at(-1)?.due ?? apply;
  after.forEach((r, i) => {
    r.due = addDays(base, 7 * (i + 1));
  });
  return rows;
}

export type DoneMap = Record<string, string>;

/** 目安の日を過ぎていて、まだ終わっていない回の数 */
export const lateCount = (rows: PlanRow[], done: DoneMap, today: string) => rows.filter((r) => r.due !== null && r.due < today && !done[String(r.no)]).length;

/** つぎの回（並びの中で、まだ終わっていない、いちばん前の回）。全部終わっていれば null */
export const nextRow = (rows: PlanRow[], done: DoneMap) => rows.find((r) => !done[String(r.no)]) ?? null;

/** 終わった回の数（その型の並びに入っている回だけを数える） */
export const doneCount = (rows: PlanRow[], done: DoneMap) => rows.filter((r) => done[String(r.no)]).length;

/** 「1月9日（土）」の形 */
export function dayLabel(d: string): string {
  const ms = toMs(d);
  const dt = new Date(ms);
  return `${dt.getUTCMonth() + 1}月${dt.getUTCDate()}日（${"日月火水木金土"[dt.getUTCDay()]}）`;
}
