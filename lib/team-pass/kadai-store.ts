import { randomBytes } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import { getClassBook, type ClassBook } from "./classes";
import { readAll, unitInfoOf } from "./dashboard";
import {
  clsOf,
  isKadaiRule,
  isTestRule,
  pctOf,
  testHref,
  jstDate,
  KADAI_MAX,
  KADAI_MAX_UNITS,
  kadaiState,
  okDue,
  unitState,
  type Kadai,
  type KadaiState,
  type StudentKadai,
  type TestResult,
  type Try,
} from "./kadai";
import { loadScores, triesOf } from "./scores";
import { coversKyoka } from "./seats";
import { loadTests } from "./test-scores";
import { roleOf, type TeamPass } from "./store";

// 課題（今週の単元）の保存と読み出し（2026-12-27）。決まりは ./kadai.ts。
// 保存先は app_settings の team_pass_tasks:<CODE>（招待コードごとに1行・JSON）。新しいテーブルは作らない。

export class KadaiError extends Error {}

const KEY = (code: string) => `team_pass_tasks:${code}`;

/** 新しい順 */
export async function listKadai(code: string): Promise<Kadai[]> {
  const v = await getSetting(KEY(code));
  if (!v) return [];
  const a = JSON.parse(v) as unknown;
  return Array.isArray(a) ? (a as Kadai[]) : [];
}
const save = (code: string, list: Kadai[]) =>
  setSetting(KEY(code), JSON.stringify(list));

const nameOf = (pass: TeamPass, no: number) => {
  const u = pass.users[no - 1];
  return u ? pass.names?.[u] || `${no}人目` : null;
};
/** 画面の番号と名前から、だれかを決める。一覧がずれていたら止める */
function userAt(pass: TeamPass, no: unknown, name: unknown): string {
  if (
    typeof no !== "number" ||
    !Number.isInteger(no) ||
    typeof name !== "string" ||
    nameOf(pass, no) !== name
  )
    throw new KadaiError(
      "生徒の一覧が新しくなっています。ページを開き直してください。",
    );
  return pass.users[no - 1];
}

/** 課題を出せる相手か（教科の記録が出る席の生徒。先生の席と総合型選抜の席は入れない） */
export function canReceive(pass: TeamPass, userId: string): boolean {
  const role = roleOf(pass, userId);
  return role !== "teacher" && coversKyoka(role);
}
/** この課題の相手（いま名簿にいる人だけ）。相手がクラスのときは、いま、そのクラスにいる人 */
export const targetsOf = (pass: TeamPass, t: Kadai, book: ClassBook): string[] => {
  const cls = clsOf(t.to);
  return pass.users.filter((u) => canReceive(pass, u) && (t.to === "all" || (cls !== null ? book.of[u] === cls : (t.to as string[]).includes(u))));
};
const EMPTY_BOOK: ClassBook = { list: [], of: {} };
/** クラスが相手の課題があるときだけ、クラスの割り当てを読む */
const bookFor = (pass: TeamPass, tasks: Kadai[]) => (tasks.some((t) => clsOf(t.to) !== null) ? getClassBook(pass.code) : Promise.resolve(EMPTY_BOOK));
/** 相手を、先生に見せる言葉にする（全員・クラスの名前・◯人） */
const toLabel = (t: Kadai, book: ClassBook, n: number) => {
  const cls = clsOf(t.to);
  return t.to === "all" ? "全員" : cls !== null ? (book.list.find((c) => c.id === cls)?.name ?? "（消したクラス）") : `${n}人`;
};

export async function addKadai(
  pass: TeamPass,
  input: { units: unknown; to: unknown; due: unknown; rule: unknown },
  now = Date.now(),
): Promise<Kadai> {
  if (Date.parse(pass.endsAt) <= now)
    throw new KadaiError(
      "招待コードの期限が切れているので、課題を出せません。",
    );
  const units = [
    ...new Set(Array.isArray(input.units) ? (input.units as unknown[]) : []),
  ].filter((u): u is string => typeof u === "string");
  const { canAssign } = await import("./kadai-units");
  if (!units.length || units.length > KADAI_MAX_UNITS || !units.every(canAssign))
    throw new KadaiError(`単元を1〜${KADAI_MAX_UNITS}つ選んでください。`);
  if (!okDue(input.due, jstDate(now)))
    throw new KadaiError("期限の日を、きょうから180日先までで選んでください。");
  if (!isKadaiRule(input.rule))
    throw new KadaiError("「できた」の基準を選んでください。");
  let to: Kadai["to"] = "all";
  const wantCls = input.to && typeof input.to === "object" && !Array.isArray(input.to) ? (input.to as { cls?: unknown }).cls : undefined;
  if (wantCls !== undefined) {
    const book = await getClassBook(pass.code);
    if (typeof wantCls !== "string" || !book.list.some((c) => c.id === wantCls)) throw new KadaiError("このクラスは、もうありません。ページを開き直してください。");
    to = { cls: wantCls };
  } else if (input.to !== "all") {
    const list = Array.isArray(input.to) ? input.to.slice(0, 300) : [];
    to = [
      ...new Set(
        list.map((x) => {
          const o = (x && typeof x === "object" ? x : {}) as Record<
            string,
            unknown
          >;
          return userAt(pass, o.no, o.name);
        }),
      ),
    ].filter((u) => canReceive(pass, u));
    if (!(to as string[]).length) throw new KadaiError("課題を出す生徒を選んでください。");
  }
  const list = await listKadai(pass.code);
  if (list.length >= KADAI_MAX)
    throw new KadaiError(
      `課題は${KADAI_MAX}個まで残せます。終わった課題を消してから、出してください。`,
    );
  const task: Kadai = {
    id: randomBytes(6).toString("hex"),
    units,
    to,
    due: input.due,
    rule: input.rule,
    at: new Date(now).toISOString(),
  };
  await save(pass.code, [task, ...list]);
  return task;
}

async function change(
  pass: TeamPass,
  id: unknown,
  f: (t: Kadai) => Kadai | null,
): Promise<void> {
  const list = await listKadai(pass.code);
  const i = list.findIndex((t) => t.id === id);
  if (i < 0)
    throw new KadaiError("この課題は、もうありません。ページを開き直してください。");
  const next = f(list[i]);
  await save(
    pass.code,
    next ? list.map((t, j) => (j === i ? next : t)) : list.filter((_, j) => j !== i),
  );
}

export const removeKadai = (pass: TeamPass, id: unknown) =>
  change(pass, id, () => null);

export const setKadaiDue = (
  pass: TeamPass,
  id: unknown,
  due: unknown,
  now = Date.now(),
) =>
  change(pass, id, (t) => {
    if (!okDue(due, jstDate(now)))
      throw new KadaiError("期限の日を、きょうから180日先までで選んでください。");
    return { ...t, due };
  });

/** 紙でやった分などを、先生が手で「できた」にする・もどす */
export const setKadaiHand = (
  pass: TeamPass,
  id: unknown,
  who: { no: unknown; name: unknown },
  unit: unknown,
  on: boolean,
) =>
  change(pass, id, (t) => {
    const u = userAt(pass, who.no, who.name);
    if (typeof unit !== "string" || !t.units.includes(unit))
      throw new KadaiError("単元が見つかりませんでした。");
    const mine = (t.hand?.[u] ?? []).filter((x) => x !== unit);
    if (on) mine.push(unit);
    const hand = { ...(t.hand ?? {}) };
    if (mine.length) hand[u] = mine;
    else delete hand[u];
    return { ...t, hand };
  });

/**
 * クラスを消すとき：そのクラスが相手の課題を、消す前にクラスにいた人が相手の課題に書きかえる（課題が、だれにも出ていない形で残らないように）。
 * 課題を出せる人が1人もいなかったクラスの課題は、消す。
 */
export async function detachClass(pass: TeamPass, classId: string, members: string[]): Promise<void> {
  const list = await listKadai(pass.code);
  if (!list.some((t) => clsOf(t.to) === classId)) return;
  const keep = members.filter((u) => canReceive(pass, u));
  await save(
    pass.code,
    list.flatMap((t) => (clsOf(t.to) !== classId ? [t] : keep.length ? [{ ...t, to: keep }] : [])),
  );
}

// ---- できたかどうか ----

export interface KadaiCell {
  unit: string;
  state: KadaiState;
  /** 先生が手で「できた」にした */
  hand: boolean;
  /** 課題を出したあとの、単元模試の最高点（%）。まだなら null */
  best: number | null;
  /** 課題を出したあとに解いた数 */
  solved: number;
  /** best が、確認テスト（はじめの回）の、その単元の得点率 */
  test?: boolean;
}
export interface KadaiPerson {
  no: number;
  name: string;
  state: KadaiState;
  cells: KadaiCell[];
  /** 確認テストの課題のとき：その人の点（まだ受けていなければ null） */
  test?: TestResult | null;
}
export interface KadaiView {
  task: Kadai;
  /** 相手（全員・クラスの名前・◯人） */
  toLabel: string;
  /** 期限の日を過ぎたか */
  late: boolean;
  units: { id: string; name: string; where: string }[];
  /** まだ → とちゅう → できた の順 */
  people: KadaiPerson[];
  count: Record<KadaiState, number>;
  /** 確認テストの課題のとき：受けた人数と、はじめの回の得点率の平均（%。だれも受けていなければ null） */
  test?: { taken: number; avg: number | null };
}

const ORDER: Record<KadaiState, number> = { yet: 0, doing: 1, done: 2 };

/** 課題と記録を合わせる。only を渡すと、その人の分だけを読む */
export async function viewKadai(
  pass: TeamPass,
  tasks: Kadai[],
  only?: string,
  now = Date.now(),
): Promise<KadaiView[]> {
  if (!tasks.length) return [];
  const today = jstDate(now);
  const book = await bookFor(pass, tasks);
  const all = tasks.map((t) => targetsOf(pass, t, book));
  const targets = all.map((x) => x.filter((u) => !only || u === only));
  const users = [...new Set(targets.flat())];
  const units = [...new Set(tasks.flatMap((t) => t.units))];
  const first = tasks.reduce((a, t) => (t.at < a ? t.at : a), tasks[0].at);
  const log = users.length
    ? await readAll<{ user_id: string; at: string; unit: string; solved: number }>(
        (from, to) =>
          getSupabaseAdmin()
            .from("station_learn_log")
            .select("user_id,at,unit,solved")
            .in("user_id", users)
            .in("unit", units)
            .gte("at", first)
            .order("at", { ascending: false })
            .order("user_id")
            .order("unit")
            .range(from, to),
      )
    : [];
  const byUser = new Map<string, typeof log>();
  for (const x of log) {
    const a = byUser.get(x.user_id);
    if (a) a.push(x);
    else byUser.set(x.user_id, [x]);
  }
  const scores = await loadScores(users);
  // 確認テストの課題があるときだけ、テストの点を読む
  const tests = tasks.some((t) => isTestRule(t.rule)) ? await loadTests(users) : new Map<string, Record<string, TestResult>>();

  return tasks.map((task, i) => {
    const since = Date.parse(task.at);
    const isTest = isTestRule(task.rule);
    const people = targets[i].map((u): KadaiPerson => {
      const no = pass.users.indexOf(u) + 1;
      const rows = byUser.get(u) ?? [];
      const test = isTest ? (tests.get(u)?.[task.id] ?? null) : undefined;
      const cells = task.units.map((unit): KadaiCell => {
        const solved = rows.reduce(
          (a, x) =>
            x.unit === unit && Date.parse(x.at) >= since ? a + x.solved : a,
          0,
        );
        const m = scores.get(u)?.moshi[unit];
        const tries: Try[] = m ? triesOf(m) : [];
        const mine = tries.filter((t) => Date.parse(t.at) >= since);
        const hand = (task.hand?.[u] ?? []).includes(unit);
        // 確認テストの課題：テストを受けていれば、どの単元も「できた」。点は、はじめの回の、その単元の得点率
        const part = test?.units?.[unit];
        return {
          unit,
          state: hand || test ? "done" : unitState(task.rule, task.at, solved, tries),
          hand,
          best: isTest ? (part ? pctOf(part) : null) : mine.length ? Math.max(...mine.map((t) => t.pct)) : null,
          solved,
          ...(isTest ? { test: true } : {}),
        };
      });
      return {
        no,
        name: nameOf(pass, no)!,
        state: kadaiState(cells.map((c) => c.state)),
        cells,
        ...(isTest ? { test } : {}),
      };
    });
    const took = people.filter((p) => p.test);
    const count = { done: 0, doing: 0, yet: 0 };
    for (const p of people) count[p.state]++;
    return {
      task,
      toLabel: toLabel(task, book, all[i].length),
      late: task.due < today,
      units: task.units.map((id) => ({ id, ...unitInfoOf(id) })),
      people: people.sort((a, b) => ORDER[a.state] - ORDER[b.state] || a.no - b.no),
      count,
      ...(isTest ? { test: { taken: took.length, avg: took.length ? Math.round(took.reduce((a, p) => a + pctOf(p.test!.first), 0) / took.length) : null } } : {}),
    };
  });
}

/**
 * この人たちのだれかに出した課題のうち、期限がその月（YYYY-MM）のもの。期限の早い順（月ごとの学習レポート lib/team-pass/month-report-store.ts）。
 * 1人だけのときは、その人の分だけを読む。何人かのときは、課題の相手の全員の分が入る（people から、番号でさがす）。
 */
export async function monthKadai(pass: TeamPass, userIds: string[], month: string, now = Date.now()): Promise<KadaiView[]> {
  if (!userIds.length) return [];
  const list = (await listKadai(pass.code)).filter((t) => t.due.slice(0, 7) === month);
  if (!list.length) return [];
  const book = await bookFor(pass, list);
  const tasks = list.filter((t) => targetsOf(pass, t, book).some((u) => userIds.includes(u)));
  return (await viewKadai(pass, tasks, userIds.length === 1 ? userIds[0] : undefined, now)).filter((v) => v.people.length > 0).sort((a, b) => a.task.due.localeCompare(b.task.due) || a.task.at.localeCompare(b.task.at));
}

/** 期限を過ぎてからも出しておく日数（まだできていない課題だけ） */
const LATE_DAYS = 30;

/** 生徒のページに出す課題：期限がまだの課題と、期限を過ぎてできていない課題（30日まで）。期限の近い順 */
export async function studentKadai(
  pass: TeamPass,
  userId: string,
  now = Date.now(),
): Promise<StudentKadai[]> {
  const oldest = jstDate(now - LATE_DAYS * 86400000);
  const recent = (await listKadai(pass.code)).filter((t) => t.due >= oldest);
  const book = await bookFor(pass, recent);
  const tasks = recent.filter((t) => targetsOf(pass, t, book).includes(userId));
  const views = await viewKadai(pass, tasks, userId, now);
  return views
    .filter((v) => !v.late || v.people[0]?.state !== "done")
    .sort((a, b) => a.task.due.localeCompare(b.task.due))
    .map((v) => ({
      id: v.task.id,
      due: v.task.due,
      late: v.late,
      rule: v.task.rule,
      at: v.task.at,
      units: v.units.map((u, i) => ({ ...u, state: v.people[0].cells[i].state })),
      ...(isTestRule(v.task.rule) ? { test: { href: testHref(v.task.id), last: v.people[0].test ? ([v.people[0].test.last[0], v.people[0].test.last[1]] as [number, number]) : null, n: v.people[0].test?.n ?? 0 } } : {}),
    }));
}
