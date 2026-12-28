import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { LEVELS } from "@/lib/school";
import { loadScores, type ExamScore } from "./scores";
import { coversKyoka, coversSogo, type SeatRole } from "./seats";
import { roleOf, type TeamPass } from "./store";

// 塾・教室の先生用ダッシュボード (/juku/dashboard) の数字を作る。
// 見せるのは、招待コードを入れた人の「名前（本人が決めたもの）」と「回数」だけ。書いた文章の中身・メールアドレスは読まない。
//  - 添削・面接練習・そのほかのAIの利用：usage_log（app_key と日時）
//  - 問題を解いた数・正解・単元模試：station_learn_log（端末の記録から送られる差分。docs/station-log.sql）
//  - 覚えたカード：learn_progress
// どれかが読めなくても、読めた分だけで表を出す。
// 教室版の席（lib/team-pass/seats.ts）：教科の席の人は教科の記録だけ、総合型選抜の席の人は添削・面接練習の記録だけを数える。
// 「最後に使った日」と「覚えたカード」は、席に関係なく出す。席の種類がないコード（お試しなど）は、全部を数える。

export interface StudentRow {
  /** 表での並び（コードを入れた順） */
  no: number;
  name: string;
  /** 席（席の種類がないコードは、全員 both） */
  seat: SeatRole;
  /** 添削の結果まで出した回数（志望理由書の構成案をふくむ） */
  tensaku: number;
  /** 評価レポートまで進んだ面接練習の回数 */
  mensetsu: number;
  /** ヒント・書き直し・面接の1往復など、とちゅうの利用 */
  tensakuSteps: number;
  mensetsuSteps: number;
  otherAi: number;
  solved: number;
  correct: number;
  moshi: number;
  units: number;
  cards: number;
  /** 単元模試の最高点の平均（%）。得点がまだ届いていなければ null */
  moshiAvg: number | null;
  /** 選んだ期間に、1度でも使ったか */
  used: boolean;
  /** いちばん新しい利用（ISO。期間に関係なく）。まだ無ければ null */
  last: string | null;
}

/** 先生が選べる期間。回数はこの期間の分だけを数える（最後に使った日は、いつも全部から出す） */
export const PERIODS = [
  { key: "7", label: "7日間", days: 7 },
  { key: "30", label: "30日間", days: 30 },
  { key: "90", label: "90日間", days: 90 },
  { key: "all", label: "全期間", days: null },
] as const;
export type Period = (typeof PERIODS)[number];
export const periodOf = (key?: string): Period =>
  PERIODS.find((p) => p.key === key) ?? PERIODS[1];

export interface Dashboard {
  rows: StudentRow[];
  /** 読めなかった表（画面に小さく出す） */
  missing: string[];
}

// usage_log には、結果を出した1回（score・report・outline）と、とちゅうの1回（ヒント・面接の1往復など）が、同じ1行で入る。
// 「添削◯回・面接練習◯回」には結果まで出した回だけを数え、とちゅうの分は分けて出す（決まりは config/plans.ts の FREE_TIER_POLICY）。
const DONE_ACTIONS = new Set(["score", "score_ticket", "report", "outline"]);
const AI_KIND: Record<string, { group: "tensaku" | "mensetsu"; label: string }> = {
  tensakun: { group: "tensaku", label: "文章の添削（小論文・志望理由書など）" },
  shiboriyu: { group: "tensaku", label: "志望理由書づくり" },
  mensatsu: { group: "mensetsu", label: "面接練習" },
};
/** 勉強に使うAIだけ、名前を出す。自己分析などは「そのほかのAI」とだけ書く（何を調べたかまでは先生に見せない） */
const STUDY_AI: Record<string, string> = {
  naze: "なぜなぜ先生",
  oshieru: "オシエル（AIに教える）",
  tsukkomi: "ツッコミAI",
  koe: "声で説明",
};
const aiLabel = (app: string) =>
  AI_KIND[app]?.label ?? STUDY_AI[app] ?? "そのほかのAI";
/** このAIの記録を、この席の人の分として先生に見せるか（教科のAIは教科の席、ほかは総合型選抜の席） */
const aiCovered = (app: string, seat: SeatRole) =>
  STUDY_AI[app] ? coversKyoka(seat) : coversSogo(seat);
const DAY = 86400000;

/**
 * usage_log の1行を、先生に見せる形に分ける（月ごとの学習レポート lib/team-pass/month-report-store.ts でも使う）。
 * その席の人の分として数えないものは null。done は、結果まで出した添削・面接練習。
 */
export function aiFact(app: string, action: string, seat: SeatRole): { kind: "tensaku" | "mensetsu" | "other"; done: boolean } | null {
  if (!aiCovered(app, seat)) return null;
  const group = AI_KIND[app]?.group;
  return { kind: group ?? "other", done: !!group && DONE_ACTIONS.has(action) };
}

/** サーバーが1回に返す行数には上限があるので、続きを読みながら最大 20,000 行まで集める */
export async function readAll<T>(
  page: (
    from: number,
    to: number,
  ) => PromiseLike<{ data: unknown; error: unknown }>,
  max = 20000,
): Promise<T[]> {
  const out: T[] = [];
  while (out.length < max) {
    const { data, error } = await page(out.length, out.length + 999);
    if (error) throw error;
    const rows = (data ?? []) as T[];
    out.push(...rows);
    if (!rows.length) break;
  }
  return out;
}

export async function loadDashboard(
  pass: TeamPass,
  now = Date.now(),
  period: Period = PERIODS[3],
): Promise<Dashboard> {
  const users = pass.users.slice(0, 200);
  const rows = new Map<string, StudentRow>(
    users.map((u, i) => [
      u,
      {
        no: i + 1,
        name: pass.names?.[u] || `${i + 1}人目`,
        seat: roleOf(pass, u),
        tensaku: 0,
        mensetsu: 0,
        tensakuSteps: 0,
        mensetsuSteps: 0,
        otherAi: 0,
        solved: 0,
        correct: 0,
        moshi: 0,
        units: 0,
        cards: 0,
        moshiAvg: null,
        used: false,
        last: null,
      },
    ]),
  );
  const missing: string[] = [];
  if (!users.length) return { rows: [], missing };
  const since = period.days === null ? 0 : now - period.days * DAY;
  /** 最後に使った日を更新し、選んだ期間の中の記録なら true */
  const touch = (r: StudentRow, at: string): boolean => {
    if (!r.last || at > r.last) r.last = at;
    const inside = Date.parse(at) >= since;
    if (inside) r.used = true;
    return inside;
  };
  const db = getSupabaseAdmin();

  try {
    const log = await readAll<{
      user_id: string;
      app_key: string;
      action: string;
      created_at: string;
    }>((from, to) =>
      db
        .from("usage_log")
        .select("user_id,app_key,action,created_at")
        .in("user_id", users)
        .order("created_at", { ascending: false })
        .order("user_id")
        .range(from, to),
    );
    for (const x of log) {
      const r = rows.get(x.user_id);
      if (!r || !touch(r, x.created_at) || !aiCovered(x.app_key, r.seat)) continue;
      const group = AI_KIND[x.app_key]?.group;
      const done = DONE_ACTIONS.has(x.action);
      if (group === "tensaku") r[done ? "tensaku" : "tensakuSteps"]++;
      else if (group === "mensetsu") r[done ? "mensetsu" : "mensetsuSteps"]++;
      else r.otherAi++;
    }
  } catch {
    missing.push("AIの利用");
  }

  try {
    const log = await readAll<{
      user_id: string;
      at: string;
      unit: string;
      solved: number;
      correct: number;
      moshi: number;
    }>((from, to) =>
      db
        .from("station_learn_log")
        .select("user_id,at,unit,solved,correct,moshi")
        .in("user_id", users)
        .order("at", { ascending: false })
        .order("user_id")
        .order("unit")
        .range(from, to),
    );
    const unitSet = new Map<string, Set<string>>();
    for (const x of log) {
      const r = rows.get(x.user_id);
      if (!r || !touch(r, x.at) || !coversKyoka(r.seat)) continue;
      r.solved += x.solved;
      r.correct += x.correct;
      r.moshi += x.moshi;
      const set = unitSet.get(x.user_id) ?? new Set<string>();
      set.add(x.unit);
      unitSet.set(x.user_id, set);
    }
    for (const [u, set] of unitSet) rows.get(u)!.units = set.size;
  } catch {
    missing.push("学習の記録");
  }

  try {
    const log = await readAll<{ user_id: string; updated_at: string }>(
      (from, to) =>
        db
          .from("learn_progress")
          .select("user_id,updated_at")
          .in("user_id", users)
          .order("updated_at", { ascending: false })
          .order("user_id")
          .range(from, to),
    );
    for (const x of log) {
      const r = rows.get(x.user_id);
      if (r && touch(r, x.updated_at)) r.cards++;
    }
  } catch {
    missing.push("カード");
  }

  // 単元模試の最高点は「いつの点か」が分からない（端末のまとめだけが届く）ので、全期間のときだけ出す
  try {
    const snaps = period.days === null ? await loadScores(users) : [];
    for (const [u, snap] of snaps) {
      const r = rows.get(u);
      const bests = Object.values(snap.moshi).map((m) => m.best);
      if (!r || !bests.length || !coversKyoka(r.seat)) continue;
      r.moshiAvg = Math.round(bests.reduce((a, b) => a + b, 0) / bests.length);
      r.moshi = Math.max(
        r.moshi,
        Object.values(snap.moshi).reduce((a, m) => a + m.c, 0),
      );
    }
  } catch {
    missing.push("模試の得点");
  }

  return { rows: [...rows.values()], missing };
}

// ---- 生徒ひとりの内訳（/juku/dashboard?k=…&s=<番号>） ----

export interface UnitRow {
  unit: string;
  /** 単元の名前（一覧に無いIDは、IDのまま） */
  name: string;
  /** 例：中学校・数学・中2 */
  where: string;
  solved: number;
  correct: number;
  /** 単元模試の回数・最高・最後の得点率（得点がまだ届いていなければ null） */
  moshi: number;
  best: number | null;
  lastPct: number | null;
  /** いちばん新しい日（ISO） */
  last: string | null;
}

/** 添削・面接練習・AIの1日分（同じ日の同じものは1行にまとめる） */
export interface AiDay {
  /** 日本時間の日付 YYYY-MM-DD */
  date: string;
  label: string;
  /** 結果まで出した回数。添削・面接練習だけ（ほかのAIは null） */
  done: number | null;
  /** とちゅうの利用（ほかのAIは、使った回数） */
  steps: number;
}

export interface StudentDetail {
  no: number;
  name: string;
  seat: SeatRole;
  tensaku: number;
  mensetsu: number;
  tensakuSteps: number;
  mensetsuSteps: number;
  otherAi: number;
  cards: number;
  /** 新しい順 */
  aiDays: AiDay[];
  units: UnitRow[];
  exams: ExamScore[];
  /** 得点（単元模試・模試）が端末から届いた日。まだなら null */
  scoresAt: string | null;
  missing: string[];
}

let unitInfo: Map<string, { name: string; where: string }> | null = null;
export function unitInfoOf(unit: string) {
  if (!unitInfo) {
    unitInfo = new Map();
    for (const l of LEVELS)
      for (const s of l.subjects)
        for (const g of s.groups)
          for (const u of g.units)
            unitInfo.set(u.id, {
              name: u.name,
              where: `${l.name}・${s.name}・${g.title}`,
            });
  }
  return unitInfo.get(unit) ?? { name: unit, where: "" };
}

/** 弱い単元の目安：5問以上解いて、正解が6割に届かない */
export const isWeak = (u: UnitRow) =>
  u.solved >= 5 && u.correct / u.solved < 0.6;

export async function loadStudentDetail(
  pass: TeamPass,
  no: number,
  /** これより新しい記録だけを数える（報告文の期間）。0 なら全期間 */
  since = 0,
): Promise<StudentDetail | null> {
  const userId = pass.users[no - 1];
  if (!userId) return null;
  const seat = roleOf(pass, userId);
  const inside = (at: string) => Date.parse(at) >= since;
  const missing: string[] = [];
  const db = getSupabaseAdmin();

  const ai = {
    tensaku: 0,
    mensetsu: 0,
    tensakuSteps: 0,
    mensetsuSteps: 0,
    otherAi: 0,
  };
  const days = new Map<string, AiDay>();
  try {
    const log = await readAll<{
      app_key: string;
      action: string;
      created_at: string;
    }>((from, to) =>
      db
        .from("usage_log")
        .select("app_key,action,created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .range(from, to),
    );
    for (const x of log) {
      if (!inside(x.created_at) || !aiCovered(x.app_key, seat)) continue;
      const group = AI_KIND[x.app_key]?.group;
      const done = !!group && DONE_ACTIONS.has(x.action);
      if (!group) ai.otherAi++;
      else if (done) ai[group]++;
      else ai[`${group}Steps`]++;
      const date = new Date(Date.parse(x.created_at) + 9 * 3600000)
        .toISOString()
        .slice(0, 10);
      const label = aiLabel(x.app_key);
      const key = `${date} ${label}`;
      const d = days.get(key) ?? {
        date,
        label,
        done: group ? 0 : null,
        steps: 0,
      };
      if (done) d.done = (d.done ?? 0) + 1;
      else d.steps++;
      days.set(key, d);
    }
  } catch {
    missing.push("添削・面接練習");
  }

  let cards = 0;
  try {
    const log = await readAll<{ updated_at: string }>((from, to) =>
      db
        .from("learn_progress")
        .select("updated_at")
        .eq("user_id", userId)
        .order("updated_at", { ascending: false })
        .range(from, to),
    );
    cards = log.filter((x) => inside(x.updated_at)).length;
  } catch {
    missing.push("カード");
  }

  const units = new Map<string, UnitRow>();
  const row = (unit: string): UnitRow => {
    let r = units.get(unit);
    if (!r) {
      r = {
        unit,
        ...unitInfoOf(unit),
        solved: 0,
        correct: 0,
        moshi: 0,
        best: null,
        lastPct: null,
        last: null,
      };
      units.set(unit, r);
    }
    return r;
  };
  const newer = (r: UnitRow, at: string) => {
    if (at && (!r.last || at > r.last)) r.last = at;
  };

  try {
    // 総合型選抜の席の人は、教科の記録を読まない
    const { data, error } = coversKyoka(seat)
      ? await db
          .from("station_learn_log")
          .select("at,unit,solved,correct,moshi")
          .eq("user_id", userId)
          .order("at", { ascending: false })
          .limit(20000)
      : { data: [], error: null };
    if (error) throw error;
    for (const x of (data ?? []) as {
      at: string;
      unit: string;
      solved: number;
      correct: number;
      moshi: number;
    }[]) {
      if (!inside(x.at)) continue;
      const r = row(x.unit);
      r.solved += x.solved;
      r.correct += x.correct;
      r.moshi += x.moshi;
      newer(r, x.at);
    }
  } catch {
    missing.push("学習の記録");
  }

  let exams: ExamScore[] = [];
  let scoresAt: string | null = null;
  try {
    const snap = coversKyoka(seat) ? (await loadScores([userId])).get(userId) : undefined;
    if (snap) {
      scoresAt = snap.at || null;
      exams = snap.exams.filter((e) => inside(e.at)).sort((a, b) => (a.at < b.at ? 1 : -1));
      // 単元模試の最高点は、いつの点か分からないので、全期間のときだけ使う
      for (const [unit, m] of since ? [] : Object.entries(snap.moshi)) {
        const r = row(unit);
        r.moshi = Math.max(r.moshi, m.c);
        r.best = m.best;
        r.lastPct = m.last;
        newer(r, m.at);
      }
    }
  } catch {
    missing.push("模試の得点");
  }

  const list = [...units.values()].sort((a, b) =>
    (a.last ?? "") < (b.last ?? "") ? 1 : -1,
  );
  return {
    no,
    name: pass.names?.[userId] || `${no}人目`,
    seat,
    ...ai,
    cards,
    aiDays: [...days.values()].sort((a, b) => b.date.localeCompare(a.date)),
    units: list,
    exams,
    scoresAt,
    missing,
  };
}
