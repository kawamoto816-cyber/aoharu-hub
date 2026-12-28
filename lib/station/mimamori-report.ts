import { LEVELS } from "@/lib/school";
import { addDays, dowOf, jstDate, mdLabel } from "./bin";
import { DOW, hmLabel, sessionOn, weekDates, type CycleFact, type DayState, type MimamoriConfig } from "./mimamori";

// 見守りコースの「図でみる1枚レポート」の中身を作る（2026-12-28 じゅんさんの指示）。
// ここは純粋な関数だけ（DBにも画面にも触らない）。読むのは lib/station/mimamori-store.ts の loadReport、絵にするのは components/station/MimamoriReport.tsx。
//
// 1枚に入れるもの：
//   1. この週：予定の日に入室したか・日ごとの集中の時間・解いた数と正解の数・単元模試の回数
//   2. この週に学んだ単元と、理解度の目安
//   3. 学びの地図：お子さんの学校段階（小・中・高）の全部の単元のうち、どこまで色がついたか（これまでの全部の記録から）
//
// 理解度の目安の決まり（紙にも小さく書く。LEVEL_RULE）：
//   その単元で、いちばん新しい20問までの正解の割合。8割以上＝よくできた／6割以上＝できた／6割未満＝もう少し。5問に足りない単元は、まだ出さない。
//   もとになるのは、自動で採点する問題（単元模試・さかのぼりのチェック問題など）の記録だけ。読んだだけ・紙でやった分は入らない。
// 書かないこと：ほかの子とくらべる数字・順位／成績や合格の見こみ／指導の言葉。

export const LEVEL_RULE = { minSolved: 5, recent: 20, good: 80, ok: 60 } as const;
export type UnitLevel = "good" | "ok" | "more";
export const LEVEL_NAME: Record<UnitLevel, string> = { good: "よくできた", ok: "できた", more: "もう少し" };
export const LEVEL_MARK: Record<UnitLevel, string> = { good: "◎", ok: "○", more: "△" };
/** 地図の1ます：まだ／はじめた（もう少し・5問未満をふくむ）／できた／よくできた */
export type MapState = "none" | "start" | "ok" | "good";
export const MAP_STATE_NAME: Record<MapState, string> = { none: "まだ", start: "はじめた", ok: "できた", good: "よくできた" };

const MIN = 60_000;
const DAY = 24 * 60 * MIN;

export interface ReportLog {
  /** ISO 8601 */
  at: string;
  unit: string;
  solved: number;
  correct: number;
  moshi: number;
}

export interface UnitStat {
  id: string;
  solved: number;
  correct: number;
  moshi: number;
  firstMs: number;
  lastMs: number;
  /** いちばん新しい20問までの正解の割合（%）。5問に足りなければ null */
  pct: number | null;
  level: UnitLevel | null;
}

export const levelOf = (pct: number | null): UnitLevel | null => (pct === null ? null : pct >= LEVEL_RULE.good ? "good" : pct >= LEVEL_RULE.ok ? "ok" : "more");
export const mapStateOf = (s: UnitStat | undefined): MapState => (!s ? "none" : s.level === "good" ? "good" : s.level === "ok" ? "ok" : "start");

/** 学習ログを、単元ごとにまとめる。until より後の記録は入れない（前の週のレポートを、あとから開いても同じになるように） */
export function unitStats(log: ReportLog[], untilMs = Infinity): Map<string, UnitStat> {
  const rows = log
    .map((l) => ({ ...l, ms: Date.parse(l.at) }))
    .filter((l) => Number.isFinite(l.ms) && l.ms <= untilMs && (l.solved > 0 || l.moshi > 0))
    .sort((a, b) => b.ms - a.ms);
  const out = new Map<string, UnitStat>();
  const recent = new Map<string, { n: number; ok: number }>();
  for (const l of rows) {
    const s = out.get(l.unit) ?? { id: l.unit, solved: 0, correct: 0, moshi: 0, firstMs: l.ms, lastMs: l.ms, pct: null, level: null };
    s.solved += l.solved;
    s.correct += Math.min(l.correct, l.solved);
    s.moshi += l.moshi;
    s.firstMs = Math.min(s.firstMs, l.ms);
    s.lastMs = Math.max(s.lastMs, l.ms);
    out.set(l.unit, s);
    // 新しい順に、20問に届くまで数える（1回の記録で20問をこえるときは、足りない分だけを、その記録の正解の割合で数える）
    const r = recent.get(l.unit) ?? { n: 0, ok: 0 };
    if (r.n < LEVEL_RULE.recent && l.solved > 0) {
      const take = Math.min(l.solved, LEVEL_RULE.recent - r.n);
      r.n += take;
      r.ok += take === l.solved ? Math.min(l.correct, l.solved) : Math.round((Math.min(l.correct, l.solved) * take) / l.solved);
      recent.set(l.unit, r);
    }
  }
  for (const s of out.values()) {
    const r = recent.get(s.id);
    s.pct = r && s.solved >= LEVEL_RULE.minSolved && r.n > 0 ? Math.round((r.ok / r.n) * 100) : null;
    s.level = levelOf(s.pct);
  }
  return out;
}

// ---------- 学校の教科の地図（lib/school）から引く ----------

export type SchoolLevel = "sho" | "chu" | "ko";
interface Place {
  level: SchoolLevel;
  levelName: string;
  subject: string;
  group: string;
  name: string;
}
let PLACES: Map<string, Place> | null = null;
function places(): Map<string, Place> {
  if (!PLACES) {
    PLACES = new Map();
    for (const l of LEVELS) for (const s of l.subjects) for (const g of s.groups) for (const u of g.units) PLACES.set(u.id, { level: l.key as SchoolLevel, levelName: l.name, subject: s.name, group: g.title, name: u.name });
  }
  return PLACES;
}
export const placeOf = (unit: string): Place | undefined => places().get(unit);

/** 学年（小5・中2・高1 など）から、地図に出す学校段階を決める。分からないときは、記録のいちばん多い段階（それも無ければ中学校） */
export function levelFor(grade: string, stats: Map<string, UnitStat>): SchoolLevel {
  if (grade.startsWith("小")) return "sho";
  if (grade.startsWith("中")) return "chu";
  if (grade.startsWith("高")) return "ko";
  const n: Record<SchoolLevel, number> = { sho: 0, chu: 0, ko: 0 };
  for (const id of stats.keys()) {
    const p = placeOf(id);
    if (p) n[p.level]++;
  }
  return n.ko > n.chu && n.ko > n.sho ? "ko" : n.sho > n.chu ? "sho" : "chu";
}

// ---------- レポートの形 ----------

export interface ReportDay {
  date: string;
  /** 月・火… */
  dow: string;
  /** 予定の時刻（「19:00」。予定の無い日は null） */
  plan: string | null;
  /** 入室したか。予定の無い日・まだ来ていない日は null */
  entered: boolean | null;
  focusMin: number;
  solved: number;
}

export interface ReportUnit {
  id: string;
  name: string;
  /** 「数学・中2」 */
  where: string;
  /** この週に解いた数・正解の数 */
  solved: number;
  correct: number;
  moshi: number;
  /** 理解度の目安（これまでの、いちばん新しい20問まで） */
  pct: number | null;
  level: UnitLevel | null;
  /** この週に、はじめて記録がついた */
  fresh: boolean;
}

export interface MapUnit {
  id: string;
  name: string;
  state: MapState;
  fresh: boolean;
}
export interface MapSubject {
  name: string;
  groups: { title: string; units: MapUnit[] }[];
  total: number;
  /** 色がついた数（はじめた・できた・よくできた） */
  colored: number;
}

/** 学びの地図（1つの学校段階の全部の単元） */
export interface ReportMap {
  level: SchoolLevel;
  levelName: string;
  subjects: MapSubject[];
  total: number;
  count: Record<MapState, number>;
  /** 色がついた割合（%） */
  pct: number;
  /** この期間（週・月）に、新しく色がついた数 */
  fresh: number;
  /** もう少しの単元（新しい順に3つまで） */
  more: string[];
  /** ほかの学校段階・地図に無い単元で、記録があるもの */
  other: { name: string; count: number }[];
}

export interface WeekBar {
  monday: string;
  /** 「1/11〜」 */
  label: string;
  focusMin: number;
  solved: number;
}

export interface Report {
  /** 見本（実在のお子さんの記録ではない） */
  sample: boolean;
  nick: string;
  grade: string;
  monday: string;
  /** 「1月11日（月）〜1月17日（日）」 */
  span: string;
  /** この週が、まだ終わっていない */
  open: boolean;
  week: { planned: number; entered: number; focusMin: number; solved: number; correct: number; pct: number | null; moshi: number; studyDays: number };
  days: ReportDay[];
  /** この週をふくむ4週間（古い順） */
  weeks: WeekBar[];
  /** この週に学んだ単元（解いた数の多い順。6つまで） */
  units: ReportUnit[];
  moreUnits: number;
  map: ReportMap;
  /** これまでの合計（記録のある全部の期間） */
  total: { units: number; solved: number; since: string | null };
}

export interface ReportInput {
  nick: string;
  grade: string;
  /** この週の月曜（日本時間・YYYY-MM-DD） */
  monday: string;
  nowMs: number;
  config: MimamoriConfig;
  days: Record<string, DayState>;
  /** この週と、その前の3週の集中の記録 */
  cycles: CycleFact[];
  /** これまでの全部の学習ログ */
  log: ReportLog[];
  sample?: boolean;
}

const jstStart = (date: string) => Date.parse(`${date}T00:00:00+09:00`);
const mdw = (date: string) => `${mdLabel(date)}（${DOW[dowOf(date)]}）`;
export const spanLabel = (monday: string) => `${mdw(monday)}〜${mdw(addDays(monday, 6))}`;
const shortGroup = (title: string) => title.replace(/的分野$/, "");

/** ある期間（fromMs から）の記録を、単元ごとにまとめる（解いた数の多い順）。rows は、その期間の記録だけを渡す */
export function unitsIn(rows: { unit: string; solved: number; correct: number; moshi: number }[], stats: Map<string, UnitStat>, fromMs: number): ReportUnit[] {
  const byUnit = new Map<string, { solved: number; correct: number; moshi: number }>();
  for (const l of rows) {
    const u = byUnit.get(l.unit) ?? { solved: 0, correct: 0, moshi: 0 };
    u.solved += l.solved;
    u.correct += Math.min(l.correct, l.solved);
    u.moshi += l.moshi;
    byUnit.set(l.unit, u);
  }
  return [...byUnit.entries()]
    .filter(([, u]) => u.solved > 0 || u.moshi > 0)
    .map(([id, u]): ReportUnit => {
      const p = placeOf(id);
      const s = stats.get(id);
      return { id, name: p?.name ?? "そのほかの学習", where: p ? `${p.subject}・${shortGroup(p.group)}` : "", ...u, pct: s?.pct ?? null, level: s?.level ?? null, fresh: !!s && s.firstMs >= fromMs };
    })
    .sort((a, b) => b.solved - a.solved || b.moshi - a.moshi || a.name.localeCompare(b.name, "ja"));
}

/** 学びの地図を作る。fromMs より後に、はじめて記録がついた単元は「新しく色がついた」と数える */
export function buildMap(stats: Map<string, UnitStat>, level: SchoolLevel, fromMs: number): ReportMap {
  const lv = LEVELS.find((l) => l.key === level)!;
  const count: Record<MapState, number> = { none: 0, start: 0, ok: 0, good: 0 };
  let fresh = 0;
  const subjects: MapSubject[] = lv.subjects.map((s) => {
    let colored = 0;
    const groups = s.groups.map((g) => ({
      title: shortGroup(g.title),
      units: g.units.map((u): MapUnit => {
        const st = stats.get(u.id);
        const state = mapStateOf(st);
        const isFresh = !!st && st.firstMs >= fromMs;
        count[state]++;
        if (state !== "none") colored++;
        if (isFresh) fresh++;
        return { id: u.id, name: u.name, state, fresh: isFresh };
      }),
    }));
    return { name: s.name, groups, total: groups.reduce((a, g) => a + g.units.length, 0), colored };
  });
  const total = count.none + count.start + count.ok + count.good;
  const coloredAll = total - count.none;
  const more = [...stats.values()]
    .filter((s) => s.level === "more" && placeOf(s.id)?.level === level)
    .sort((a, b) => b.lastMs - a.lastMs)
    .slice(0, 3)
    .map((s) => placeOf(s.id)!.name);
  const otherCount = new Map<string, number>();
  for (const s of stats.values()) {
    const p = placeOf(s.id);
    if (p?.level === level) continue;
    const name = p ? `${p.levelName}の単元` : "そのほかの学習";
    otherCount.set(name, (otherCount.get(name) ?? 0) + 1);
  }
  return {
    level,
    levelName: lv.name,
    subjects,
    total,
    count,
    pct: total ? Math.round((coloredAll / total) * 100) : 0,
    fresh,
    more,
    // 小学校 → 中学校 → 高校 → そのほか の順
    other: [...LEVELS.map((l) => `${l.name}の単元`), "そのほかの学習"].filter((name) => otherCount.has(name)).map((name) => ({ name, count: otherCount.get(name)! })),
  };
}

export function buildReport(input: ReportInput): Report {
  const { monday, nowMs, config, days } = input;
  const from = jstStart(monday);
  const to = from + 7 * DAY - 1;
  const today = jstDate(nowMs);
  const dates = weekDates(monday);
  // 前の週のレポートを、あとから開いても同じになるように、週の終わりより後の記録は使わない
  const until = Math.min(to, nowMs);
  const rows = input.log.map((l) => ({ ...l, ms: Date.parse(l.at) })).filter((l) => Number.isFinite(l.ms) && l.ms <= until);
  const stats = unitStats(input.log, until);
  const inWeek = rows.filter((l) => l.ms >= from);

  // 日ごと
  const reportDays: ReportDay[] = dates.map((date) => {
    const st = days[date];
    const s = sessionOn(date, config);
    // すぎた日は、定時の処理が残した記録だけを信じる（あとで予定を変えても、前の週の数が変わらないように）。きょうから先は、いまの予定
    const plan = st?.plan ? st.plan.split("/")[0] || null : date >= today && s && !config.paused ? (config.days[dowOf(date)] ?? null) : null;
    let entered: boolean | null = null;
    if (plan) {
      if (st?.enter !== undefined) entered = true;
      else if (date < today) entered = false;
      else if (date === today && s && nowMs > s.endMs) entered = false;
    }
    const d0 = jstStart(date);
    const sec = input.cycles.filter((c) => c.atMs >= d0 && c.atMs < d0 + DAY).reduce((a, c) => a + c.focusSec, 0);
    return { date, dow: DOW[dowOf(date)], plan: plan ? hmLabel(plan) : null, entered, focusMin: Math.floor(sec / 60), solved: inWeek.filter((l) => l.ms >= d0 && l.ms < d0 + DAY).reduce((a, l) => a + l.solved, 0) };
  });
  const weekSec = input.cycles.filter((c) => c.atMs >= from && c.atMs <= to).reduce((a, c) => a + c.focusSec, 0);
  const solved = inWeek.reduce((a, l) => a + l.solved, 0);
  const correct = inWeek.reduce((a, l) => a + Math.min(l.correct, l.solved), 0);
  const studyDates = new Set<string>();
  for (const l of inWeek) studyDates.add(jstDate(l.ms));
  for (const d of reportDays) if (d.focusMin > 0) studyDates.add(d.date);

  // 4週間
  const weeks: WeekBar[] = [3, 2, 1, 0].map((back) => {
    const m = addDays(monday, -7 * back);
    const f = jstStart(m);
    const t = f + 7 * DAY;
    return {
      monday: m,
      label: `${Number(m.slice(5, 7))}/${Number(m.slice(8, 10))}〜`,
      focusMin: Math.floor(input.cycles.filter((c) => c.atMs >= f && c.atMs < t).reduce((a, c) => a + c.focusSec, 0) / 60),
      solved: rows.filter((l) => l.ms >= f && l.ms < t).reduce((a, l) => a + l.solved, 0),
    };
  });

  // この週の単元と、学びの地図
  const weekUnits = unitsIn(inWeek, stats, from);
  const map = buildMap(stats, levelFor(input.grade, stats), from);

  const first = rows.length ? Math.min(...rows.map((l) => l.ms)) : null;
  return {
    sample: input.sample === true,
    nick: input.nick,
    grade: input.grade,
    monday,
    span: spanLabel(monday),
    open: nowMs <= to,
    week: {
      planned: reportDays.filter((d) => d.plan).length,
      entered: reportDays.filter((d) => d.entered === true).length,
      focusMin: Math.floor(weekSec / 60),
      solved,
      correct,
      pct: solved > 0 ? Math.round((correct / solved) * 100) : null,
      moshi: inWeek.reduce((a, l) => a + l.moshi, 0),
      studyDays: studyDates.size,
    },
    days: reportDays,
    weeks,
    units: weekUnits.slice(0, 6),
    moreUnits: Math.max(0, weekUnits.length - 6),
    map,
    total: { units: stats.size, solved: [...stats.values()].reduce((a, s) => a + s.solved, 0), since: first === null ? null : jstDate(first) },
  };
}

/** 「172分」→「2時間52分」 */
export function hourLabel(min: number): string {
  if (min < 60) return `${min}分`;
  return min % 60 ? `${Math.floor(min / 60)}時間${min % 60}分` : `${Math.floor(min / 60)}時間`;
}

/** えらべる週（新しい順。この週から、申し込みの週まで。12週まで） */
export function reportWeeks(nowMs: number, createdAt: string): string[] {
  const dayOf = (ms: number) => jstDate(ms);
  const mondayOfDate = (date: string) => addDays(date, -((dowOf(date) + 6) % 7));
  const cur = mondayOfDate(dayOf(nowMs));
  const firstMs = Date.parse(createdAt);
  const first = Number.isFinite(firstMs) ? mondayOfDate(dayOf(firstMs)) : cur;
  const out: string[] = [];
  for (let m = cur; m >= first && out.length < 12; m = addDays(m, -7)) out.push(m);
  return out.length ? out : [cur];
}

/** URLの w（週の月曜）を確かめる。えらべる週でなければ、いちばん新しい週 */
export const pickWeek = (w: string | undefined, weeks: string[]) => (w && weeks.includes(w) ? w : weeks[0]);

// ---------- 見本（ご案内のページとフライヤーに出す。本物と同じ関数で作る） ----------

/** 見本の週（lib/station/mimamori.ts の sampleMails と同じ週・同じ数字） */
export const SAMPLE_MONDAY = "2027-01-11";

/** 見本（中学生）の、これまでに学んだ単元：[単元, 解いた数, 正解の数] */
export const SAMPLE_BEFORE: readonly (readonly [string, number, number])[] = [
  ["j-math-1-seifu", 30, 28],
  ["j-math-1-moji", 26, 22],
  ["j-math-1-hoteishiki", 34, 30],
  ["j-math-1-hirei", 22, 15],
  ["j-math-1-heimen", 18, 15],
  ["j-math-1-kukan", 12, 8],
  ["j-math-1-data", 8, 7],
  ["j-math-2-shiki", 24, 21],
  ["j-en-1-be", 20, 19],
  ["j-en-1-ippan", 24, 21],
  ["j-en-1-meishi", 14, 10],
  ["j-en-1-daimeishi", 12, 11],
  ["j-en-1-gimonshi", 16, 9],
  ["j-en-1-can", 10, 9],
  ["j-en-1-shinkokei", 12, 8],
  ["j-en-1-kakokei", 18, 15],
  ["j-en-2-kako-shinko", 10, 9],
  ["j-en-2-mirai", 14, 10],
  ["j-ja-1-kanji", 20, 17],
  ["j-ja-1-bunpo-tani", 10, 7],
  ["j-ja-1-bunpo-hinshi", 8, 4],
  ["j-ja-2-kanji", 12, 10],
  ["j-sci-1-shokubutsu-bunrui", 12, 11],
  ["j-sci-1-busshitsu", 10, 7],
  ["j-sci-1-hikari", 14, 8],
  ["j-sci-2-genshi", 10, 9],
  ["j-sci-2-kagaku-henka", 4, 2],
  ["j-soc-geo-sekai-sugata", 12, 11],
  ["j-soc-geo-nihon-sugata", 10, 8],
  ["j-soc-hist-bunmei", 8, 6],
  ["j-soc-hist-nihon-naritachi", 3, 2],
];

function sampleChu(): Report {
  const monday = SAMPLE_MONDAY;
  const at = (date: string, hm: string) => `${date}T${hm}:00+09:00`;
  const log: ReportLog[] = [];
  const add = (date: string, hm: string, unit: string, solved: number, correct: number, moshi = 0) => log.push({ at: at(date, hm), unit, solved, correct, moshi });
  // これまで（前の週まで）の記録
  SAMPLE_BEFORE.forEach(([unit, n, ok], i) => add(addDays(monday, -7 - (i % 20)), "19:20", unit, n, ok));
  // 前の3週の集中（分）と、この週（月・水・金。合わせて172分）
  const cycles: CycleFact[] = [];
  const focus = (date: string, hm: string, min: number) => cycles.push({ atMs: Date.parse(at(date, hm)), focusSec: min * 60, completed: true });
  [
    [-21, 50],
    [-19, 45],
    [-14, 55],
    [-12, 50],
    [-10, 40],
    [-7, 50],
    [-5, 55],
    [-3, 45],
  ].forEach(([d, m]) => focus(addDays(monday, d), "19:02", m));
  focus(monday, "19:01", 60);
  focus(addDays(monday, 2), "19:02", 50);
  focus(addDays(monday, 4), "19:03", 62);
  // この週の学習（84問・63問正解・単元模試2回。水曜は、当日の報告の見本と同じ 24問・19問正解）
  add(monday, "19:30", "j-math-2-renritsu", 22, 20);
  add(addDays(monday, 2), "19:25", "j-math-2-renritsu", 14, 12, 1);
  add(addDays(monday, 2), "19:50", "j-math-2-ichiji-kansu", 10, 7);
  add(addDays(monday, 4), "19:20", "j-math-2-ichiji-kansu", 18, 13, 1);
  add(addDays(monday, 4), "19:45", "j-en-2-futeishi", 20, 11);
  const days: Record<string, DayState> = {};
  for (const [i, min] of [
    [0, 1],
    [2, 2],
    [4, 3],
  ] as const) {
    const date = addDays(monday, i);
    days[date] = { plan: "19:00/60", enter: Date.parse(at(date, "19:00")) + min * MIN, daily: true };
  }
  return buildReport({
    nick: "ソラ",
    grade: "中2",
    monday,
    nowMs: Date.parse(at(addDays(monday, 7), "07:00")),
    config: { days: { 1: "19:00", 3: "19:00", 5: "19:00" }, length: 60, email: "", paused: false },
    days,
    cycles,
    log,
    sample: true,
  });
}

export type SampleKind = "chu" | "sho" | "ko";
export const isSampleKind = (v: unknown): v is SampleKind => v === "chu" || v === "sho" || v === "ko";
export const SAMPLE_KINDS: { key: SampleKind; label: string }[] = [
  { key: "sho", label: "小学生の見本" },
  { key: "chu", label: "中学生の見本" },
  { key: "ko", label: "高校生の見本" },
];

/** 見本の作り方（小学生・高校生）。どの学年・科目に、どのくらい記録があるかを決めて、同じ計算（buildReport）に通す */
const SAMPLE_PLAN: Record<Exclude<SampleKind, "chu">, { grade: string; level: SchoolLevel; days: Partial<Record<number, string>>; length: 30 | 60 | 90; miss: number[]; cover: [RegExp, number][]; week: [string, string, number][] }> = {
  sho: {
    grade: "小5",
    level: "sho",
    days: { 2: "17:00", 4: "17:00", 6: "10:00" },
    length: 30,
    miss: [],
    cover: [
      [/^小[1-3]$/, 75],
      [/^小4$/, 60],
      [/^小5$/, 22],
      [/小3・4/, 45],
      [/小5・6/, 14],
    ],
    // [教科, 学年・科目, 何番目の単元か]
    week: [
      ["算数", "小5", 2],
      ["算数", "小5", 3],
      ["国語", "小5", 0],
      ["理科", "小5", 1],
    ],
  },
  ko: {
    grade: "高2",
    level: "ko",
    days: { 1: "20:00", 2: "20:00", 3: "20:00", 4: "20:00", 5: "20:00" },
    length: 90,
    miss: [3],
    cover: [
      [/^数学Ⅰ$/, 85],
      [/^数学A$/, 70],
      [/^数学Ⅱ$/, 35],
      [/^現代の国語$|^言語文化$/, 45],
      [/^語彙$|^文法$/, 45],
      [/^物理基礎$|^化学基礎$/, 55],
      [/^生物基礎$/, 30],
      [/^歴史総合$|^地理総合$|^公共$|^情報Ⅰ$/, 30],
    ],
    week: [
      ["数学", "数学Ⅱ", 5],
      ["数学", "数学Ⅱ", 6],
      ["英語", "文法", 9],
      ["英語", "文法", 10],
      ["理科", "化学基礎", 7],
      ["地理歴史", "歴史総合", 6],
      ["国語", "言語文化", 5],
    ],
  },
};

/** 文字列から決まる、0〜99 の数（見本を、いつ作っても同じにするため。乱数は使わない） */
const hash = (id: string, salt: number) => {
  let h = salt;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973;
  return h % 100;
};

function samplePlanned(kind: Exclude<SampleKind, "chu">): Report {
  const plan = SAMPLE_PLAN[kind];
  const monday = SAMPLE_MONDAY;
  const at = (date: string, hm: string) => `${date}T${hm}:00+09:00`;
  const lv = LEVELS.find((l) => l.key === plan.level)!;
  const log: ReportLog[] = [];
  const weekIds = new Set<string>();
  for (const [subject, group, n] of plan.week) {
    const u = lv.subjects.find((s) => s.name === subject)?.groups.find((g) => g.title === group)?.units[n];
    if (u) weekIds.add(u.id);
  }
  // これまでの記録
  for (const s of lv.subjects)
    for (const g of s.groups) {
      const cover = plan.cover.find(([re]) => re.test(g.title))?.[1] ?? 0;
      for (const u of g.units) {
        if (weekIds.has(u.id) || hash(u.id, 7) >= cover) continue;
        const k = hash(u.id, 13);
        const [n, ok] = k < 55 ? [20, 18] : k < 78 ? [20, 14] : k < 90 ? [16, 8] : [3, 2];
        log.push({ at: at(addDays(monday, -8 - (hash(u.id, 3) % 40)), "19:30"), unit: u.id, solved: n, correct: ok, moshi: k < 40 ? 1 : 0 });
      }
    }
  // この週：予定の日（入室しなかった日は miss）に、単元を順に
  const cycles: CycleFact[] = [];
  const days: Record<string, DayState> = {};
  const dates = weekDates(monday);
  const ids = [...weekIds];
  let next = 0;
  for (const back of [21, 14, 7]) for (const d of dates) if (plan.days[dowOf(d)] && hash(d, back) < 80) cycles.push({ atMs: Date.parse(at(addDays(d, -back), plan.days[dowOf(d)]!)) + 2 * MIN, focusSec: (plan.length - 6 - (hash(d, back) % 9)) * 60, completed: true });
  for (const d of dates) {
    const hm = plan.days[dowOf(d)];
    if (!hm) continue;
    const missed = plan.miss.includes(dowOf(d));
    days[d] = { plan: `${hm}/${plan.length}`, daily: true, ...(missed ? { late: true } : { enter: Date.parse(at(d, hm)) + (1 + (hash(d, 5) % 4)) * MIN }) };
    if (missed) continue;
    cycles.push({ atMs: Date.parse(at(d, hm)) + 2 * MIN, focusSec: (plan.length - 4 - (hash(d, 9) % 8)) * 60, completed: true });
    // 1日に、1〜2単元
    for (let i = 0; i < (ids.length - next > dates.filter((x) => x > d && plan.days[dowOf(x)] && !plan.miss.includes(dowOf(x))).length ? 2 : 1) && next < ids.length; i++, next++) {
      const k = hash(ids[next], 17);
      const n = 12 + (k % 9);
      log.push({ at: new Date(Date.parse(at(d, hm)) + (15 + 20 * i) * MIN).toISOString(), unit: ids[next], solved: n, correct: Math.round((n * (k < 45 ? 88 : k < 80 ? 70 : 50)) / 100), moshi: k % 3 === 0 ? 1 : 0 });
    }
  }
  return buildReport({
    nick: "ソラ",
    grade: plan.grade,
    monday,
    nowMs: Date.parse(at(addDays(monday, 7), "07:00")),
    config: { days: plan.days, length: plan.length, email: "", paused: false },
    days,
    cycles,
    log,
    sample: true,
  });
}

/** 見本のレポート（実在のお子さんの記録ではない）。中学生の見本は、メールの見本（sampleMails）と同じ週・同じ数字 */
export function sampleReport(kind: SampleKind = "chu"): Report {
  return kind === "chu" ? sampleChu() : samplePlanned(kind);
}
