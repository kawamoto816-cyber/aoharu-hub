import { addDays, dowOf, jstDate, mdLabel } from "@/lib/station/bin";
import { DOW } from "@/lib/station/mimamori";
import { SAMPLE_BEFORE, buildMap, levelFor, unitStats, unitsIn, type ReportLog, type ReportMap, type ReportUnit, type SchoolLevel } from "@/lib/station/mimamori-report";
import type { KadaiState } from "./kadai";
import { coversKyoka, coversSogo, type SeatRole } from "./seats";

// 教室版の「月ごとの学習レポート」（保護者の方にわたす1枚。2026-12-28 じゅんさんの指示）の中身を作る。
// ここは純粋な関数だけ（DBにも画面にも触らない）。読むのは ./month-report-store.ts、絵にするのは components/juku/MonthReport.tsx。
//
// 1枚に入れるもの（生徒さん1人・1か月。月は、日本時間の1日から末日まで）：
//   1. 学習した日（カレンダー。日ごとの解いた問題の数）
//   2. 解いた問題と正解・単元模試の回数・この3か月の解いた問題
//   3. この月に学んだ単元と、理解度の目安（決まりは、見守りコースのレポートと同じ。lib/station/mimamori-report.ts の LEVEL_RULE）
//   4. 先生からの課題と、確認テスト（この月が期限のもの）・模試
//   5. 学びの地図（これまでの全部の記録から）
//   6. 先生から（先生が画面で打つ。保存しない。ここでは作らない）
// 席（lib/team-pass/seats.ts）：教科の席の人は 1〜5、総合型選抜の席の人は、添削・面接練習の回数と、使った日だけ。
// 書かないこと：ほかの生徒とくらべる数字・順位／成績や合格の見こみ／メールアドレスなどの個人の情報。

/** 1枚に出す数（多いときは「ほかに◯件」と書く） */
export const MONTH_MAX = { units: 6, tasks: 5, exams: 2 } as const;
/** カレンダーの色の段（その日に解いた問題の数）。0＝なし／1＝1問から／2＝10問から／3＝30問から */
export const CAL_STEPS = [1, 10, 30] as const;
export const calStep = (solved: number): 0 | 1 | 2 | 3 => (solved >= CAL_STEPS[2] ? 3 : solved >= CAL_STEPS[1] ? 2 : solved >= CAL_STEPS[0] ? 1 : 0);

export const isMonth = (v: unknown): v is string => typeof v === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(v);
/** 月をずらす（"2027-01", -1 → "2026-12"） */
export function addMonths(month: string, n: number): string {
  const [y, m] = month.split("-").map(Number);
  const t = y * 12 + (m - 1) + n;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
}
/** その月の日数 */
export const daysIn = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
};
/** 日本時間で、その時刻がある月 */
export const monthOf = (ms: number) => jstDate(ms).slice(0, 7);
/** その月の、はじめ（日本時間の1日 0時）と、終わり（次の月の1日 0時の1ミリ秒前） */
export const monthRange = (month: string) => {
  const from = Date.parse(`${month}-01T00:00:00+09:00`);
  return { from, to: Date.parse(`${addMonths(month, 1)}-01T00:00:00+09:00`) - 1 };
};
/** 「1月」 */
export const monthShort = (month: string) => `${Number(month.slice(5, 7))}月`;
/** 「2027年1月」 */
export const monthLabel = (month: string) => `${Number(month.slice(0, 4))}年${monthShort(month)}`;

/** えらべる月（新しい順。いまの月から、招待コードを出した月まで。12か月まで） */
export function reportMonths(nowMs: number, createdAt: string, max = 12): string[] {
  const cur = monthOf(nowMs);
  const firstMs = Date.parse(createdAt);
  const first = Number.isFinite(firstMs) && monthOf(firstMs) <= cur ? monthOf(firstMs) : cur;
  const out: string[] = [];
  for (let m = cur; m >= first && out.length < max; m = addMonths(m, -1)) out.push(m);
  return out;
}
/** URLの m（月）を確かめる。えらべる月でなければ、いちばん新しい月 */
export const pickMonth = (m: string | undefined, months: string[]) => (m && months.includes(m) ? m : months[0]);

// ---------- レポートの形 ----------

export interface MonthDay {
  date: string;
  /** 日（1〜31） */
  day: number;
  /** その日に解いた問題の数・単元模試の回数 */
  solved: number;
  moshi: number;
  /** その日に使った、添削・面接練習・AIの学習の回数 */
  ai: number;
  /** まだ来ていない日 */
  future: boolean;
}

export interface MonthBar {
  month: string;
  /** 「1月」 */
  label: string;
  solved: number;
  /** 問題を解いた日の数 */
  days: number;
}

/** 先生からの課題（その生徒さんの分） */
export interface MonthTask {
  id: string;
  /** 単元の名前（「・」でつないだもの） */
  title: string;
  /** 期限の日（YYYY-MM-DD） */
  due: string;
  kind: "kadai" | "test";
  state: KadaiState;
  /** 「できた」の基準の言葉（単元模試で6割以上 など） */
  rule: string;
  /** 確認テストの点：はじめの回・いちばん高い回 [得点, 満点]・受けた回数。まだ受けていなければ null */
  test: { first: [number, number]; best: [number, number]; n: number } | null;
}

export interface MonthExam {
  title: string;
  /** 受けた日（YYYY-MM-DD） */
  date: string;
  score: number;
  total: number;
}

/** AIの利用の1回（その席の人の分として数えるものだけ） */
export interface MonthAiFact {
  at: string;
  kind: "tensaku" | "mensetsu" | "other";
  /** 結果まで出した（添削・面接練習だけ） */
  done: boolean;
}

export interface MonthReport {
  /** 見本（実在の生徒さんの記録ではない） */
  sample: boolean;
  name: string;
  org: string;
  month: string;
  /** 「2027年1月」 */
  label: string;
  /** 「1月」 */
  short: string;
  /** 「1月1日（金）〜1月31日（日）」 */
  span: string;
  /** この月が、まだ終わっていない */
  open: boolean;
  /** 教科の記録を出す席か・添削と面接練習の記録を出す席か */
  kyoka: boolean;
  sogo: boolean;
  sum: { studyDays: number; days: number; solved: number; correct: number; pct: number | null; moshi: number; units: number };
  /** カレンダー（月曜はじまり。1週間ずつ。月の外は null） */
  weeks: (MonthDay | null)[][];
  /** この月をふくむ3か月（古い順） */
  bars: MonthBar[];
  units: ReportUnit[];
  moreUnits: number;
  tasks: { list: MonthTask[]; total: number; done: number; more: number };
  exams: { list: MonthExam[]; more: number };
  /** 添削・面接練習は、結果まで出した回数。other は、そのほかのAIの学習 */
  ai: { tensaku: number; mensetsu: number; other: number };
  map: ReportMap | null;
}

export interface MonthInput {
  /** 紙に出す名前（先生用の表の名前。まだ無ければ空） */
  name: string;
  org: string;
  /** YYYY-MM（日本時間） */
  month: string;
  nowMs: number;
  seat: SeatRole;
  /** これまでの全部の学習ログ（教科の記録を出さない席なら、空でよい） */
  log: ReportLog[];
  /** AIの利用（この月の分だけでよい） */
  ai: MonthAiFact[];
  /** この月が期限の課題（その生徒さんの分。期限の早い順） */
  tasks: MonthTask[];
  /** 模試（時間をはかる試験）の結果 */
  exams: { title: string; at: string; score: number; total: number }[];
  /** 地図の学校段階。えらばなければ、記録のいちばん多い段階 */
  level?: SchoolLevel;
  sample?: boolean;
}

const mdw = (date: string) => `${mdLabel(date)}（${DOW[dowOf(date)]}）`;

export function buildMonthReport(input: MonthInput): MonthReport {
  const { month, nowMs } = input;
  const kyoka = coversKyoka(input.seat);
  const sogo = coversSogo(input.seat);
  const { from, to } = monthRange(month);
  const n = daysIn(month);
  const today = jstDate(nowMs);
  // 前の月のレポートを、あとから開いても同じになるように、月の終わりより後の記録は使わない
  const until = Math.min(to, nowMs);
  const log = kyoka ? input.log : [];
  const rows = log.map((l) => ({ ...l, ms: Date.parse(l.at) })).filter((l) => Number.isFinite(l.ms) && l.ms <= until && (l.solved > 0 || l.moshi > 0));
  const stats = unitStats(log, until);
  const inMonth = rows.filter((l) => l.ms >= from);
  const ai = input.ai.map((a) => ({ ...a, ms: Date.parse(a.at) })).filter((a) => Number.isFinite(a.ms) && a.ms >= from && a.ms <= until);

  // 日ごと
  const days: MonthDay[] = Array.from({ length: n }, (_, i) => {
    const date = `${month}-${String(i + 1).padStart(2, "0")}`;
    return { date, day: i + 1, solved: 0, moshi: 0, ai: 0, future: date > today };
  });
  const dayAt = (ms: number) => days[Number(jstDate(ms).slice(8, 10)) - 1];
  for (const l of inMonth) {
    const d = dayAt(l.ms);
    d.solved += l.solved;
    d.moshi += l.moshi;
  }
  for (const a of ai) dayAt(a.ms).ai++;
  const lead = (dowOf(`${month}-01`) + 6) % 7;
  const flat: (MonthDay | null)[] = [...Array<null>(lead).fill(null), ...days];
  while (flat.length % 7) flat.push(null);
  const weeks = Array.from({ length: flat.length / 7 }, (_, i) => flat.slice(i * 7, i * 7 + 7));

  // 3か月
  const bars: MonthBar[] = [-2, -1, 0].map((back) => {
    const m = addMonths(month, back);
    const r = monthRange(m);
    const mine = rows.filter((l) => l.ms >= r.from && l.ms <= r.to);
    return { month: m, label: monthShort(m), solved: mine.reduce((a, l) => a + l.solved, 0), days: new Set(mine.map((l) => jstDate(l.ms))).size };
  });

  const solved = inMonth.reduce((a, l) => a + l.solved, 0);
  const correct = inMonth.reduce((a, l) => a + Math.min(l.correct, l.solved), 0);
  const monthUnits = unitsIn(inMonth, stats, from);
  const tasks = kyoka ? input.tasks.filter((t) => t.due.slice(0, 7) === month).sort((a, b) => a.due.localeCompare(b.due)) : [];
  const exams = (kyoka ? input.exams : [])
    .map((e) => ({ ...e, ms: Date.parse(e.at) }))
    .filter((e) => Number.isFinite(e.ms) && e.ms >= from && e.ms <= until)
    .sort((a, b) => a.ms - b.ms)
    .map((e): MonthExam => ({ title: e.title, date: jstDate(e.ms), score: e.score, total: e.total }));

  return {
    sample: input.sample === true,
    name: input.name,
    org: input.org,
    month,
    label: monthLabel(month),
    short: monthShort(month),
    span: `${mdw(`${month}-01`)}〜${mdw(addDays(`${month}-01`, n - 1))}`,
    open: nowMs <= to,
    kyoka,
    sogo,
    sum: {
      studyDays: days.filter((d) => d.solved > 0 || d.moshi > 0 || d.ai > 0).length,
      days: days.filter((d) => !d.future).length,
      solved,
      correct,
      pct: solved > 0 ? Math.round((correct / solved) * 100) : null,
      moshi: inMonth.reduce((a, l) => a + l.moshi, 0),
      units: monthUnits.length,
    },
    weeks,
    bars,
    units: monthUnits.slice(0, MONTH_MAX.units),
    moreUnits: Math.max(0, monthUnits.length - MONTH_MAX.units),
    tasks: { list: tasks.slice(0, MONTH_MAX.tasks), total: tasks.length, done: tasks.filter((t) => t.state === "done").length, more: Math.max(0, tasks.length - MONTH_MAX.tasks) },
    exams: { list: exams.slice(0, MONTH_MAX.exams), more: Math.max(0, exams.length - MONTH_MAX.exams) },
    ai: {
      tensaku: ai.filter((a) => a.kind === "tensaku" && a.done).length,
      mensetsu: ai.filter((a) => a.kind === "mensetsu" && a.done).length,
      other: ai.filter((a) => a.kind === "other").length,
    },
    map: kyoka ? buildMap(stats, input.level ?? levelFor("", stats), from) : null,
  };
}

// ---------- 見本（導入のご案内に出す。本物と同じ関数で作る） ----------

export const SAMPLE_MONTH = "2027-01";

/** 見本のレポート（実在の生徒さんの記録ではない）。中学2年生・教科の席・1か月が終わったあと */
export function sampleMonthReport(): MonthReport {
  const month = SAMPLE_MONTH;
  const at = (date: string, hm: string) => `${date}T${hm}:00+09:00`;
  const log: ReportLog[] = [];
  // 前の2か月（11月・12月）：見守りコースの見本と同じ単元を、2か月にちらす
  SAMPLE_BEFORE.forEach(([unit, solved, correct], i) => log.push({ at: at(addDays("2026-12-27", -((i * 9) % 55)), "19:20"), unit, solved, correct, moshi: i % 6 === 0 ? 1 : 0 }));
  // この月：[日, 単元, 解いた数, 正解の数, 単元模試の回数]
  const jan: [number, string, number, number, number][] = [
    [4, "j-math-2-renritsu", 18, 15, 0],
    [5, "j-math-2-renritsu", 14, 12, 1],
    [7, "j-math-2-ichiji-kansu", 16, 11, 0],
    [8, "j-en-2-futeishi", 20, 12, 0],
    [9, "j-sci-2-kagaku-henka", 12, 7, 0],
    [11, "j-math-2-renritsu", 12, 11, 1],
    [12, "j-math-2-ichiji-kansu", 20, 15, 0],
    [12, "j-en-2-futeishi", 12, 8, 0],
    [14, "j-en-2-futeishi", 16, 11, 0],
    [15, "j-en-2-domeishi", 14, 12, 0],
    [16, "j-sci-2-kagaku-henka", 16, 10, 1],
    [18, "j-math-2-ichiji-kansu", 18, 15, 1],
    [19, "j-math-2-heiko-godo", 12, 6, 0],
    [21, "j-en-2-futeishi", 14, 10, 1],
    [22, "j-en-2-domeishi", 16, 14, 0],
    [23, "j-soc-hist-edo-seiritsu", 14, 10, 0],
    [25, "j-math-2-heiko-godo", 20, 11, 0],
    [25, "j-en-2-domeishi", 14, 12, 0],
    [26, "j-sci-2-shitsuryo", 10, 5, 0],
    [28, "j-math-2-ichiji-kansu", 12, 11, 0],
    [29, "j-ja-2-kanji", 16, 14, 0],
    [30, "j-soc-hist-edo-seiritsu", 12, 10, 0],
  ];
  for (const [d, unit, solved, correct, moshi] of jan) log.push({ at: at(`${month}-${String(d).padStart(2, "0")}`, "19:30"), unit, solved, correct, moshi });
  const tasks: MonthTask[] = [
    { id: "s1", title: "連立方程式", due: "2027-01-08", kind: "kadai", state: "done", rule: "単元模試で6割以上", test: null },
    { id: "s2", title: "連立方程式・一次関数", due: "2027-01-15", kind: "test", state: "done", rule: "確認テスト", test: { first: [30, 40], best: [35, 40], n: 2 } },
    { id: "s3", title: "不定詞・動名詞", due: "2027-01-22", kind: "kadai", state: "done", rule: "問題を10問以上解く", test: null },
    { id: "s4", title: "平行と合同", due: "2027-01-29", kind: "test", state: "done", rule: "確認テスト", test: { first: [10, 20], best: [10, 20], n: 1 } },
    { id: "s5", title: "化学変化と質量", due: "2027-01-31", kind: "kadai", state: "doing", rule: "単元模試で8割以上", test: null },
  ];
  return buildMonthReport({ name: "ソラ", org: "見本の教室", month, nowMs: Date.parse(at("2027-02-01", "07:00")), seat: "kyoka", log, ai: [], tasks, exams: [], level: "chu", sample: true });
}

/** 月の日（MonthDay）を、さわったときに出す言葉にする */
export function dayTitle(d: MonthDay, opt: { kyoka: boolean }): string {
  const parts: string[] = [];
  if (opt.kyoka) parts.push(`${d.solved}問`);
  if (d.moshi) parts.push(`単元模試${d.moshi}回`);
  if (d.ai) parts.push(`添削・面接練習・AIの学習 ${d.ai}回`);
  return `${mdw(d.date)}：${d.future ? "これから" : parts.join("・") || "記録なし"}`;
}
