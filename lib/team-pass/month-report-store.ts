import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { loadLogAll } from "@/lib/station/mimamori-store";
import type { ReportLog, SchoolLevel } from "@/lib/station/mimamori-report";
import { aiFact, readAll } from "./dashboard";
import { isTestRule, KADAI_RULES } from "./kadai";
import { monthKadai, type KadaiPerson, type KadaiView } from "./kadai-store";
import { buildMonthReport, monthRange, type MonthAiFact, type MonthReport, type MonthTask } from "./month-report";
import { loadScores, type ScoreSnap } from "./scores";
import { coversKyoka } from "./seats";
import { roleOf, type TeamPass } from "./store";

// 教室版の「月ごとの学習レポート」を、いまある記録から作る（2026-12-28）。新しい保存はしない（読むだけ）。
//   ・学習ログ（station_learn_log）：これまでの全部（理解度の目安と、学びの地図に使う）。生徒さんごとに読む
//   ・AIの利用（usage_log）：その月の分だけ（添削・面接練習・AIの学習の回数と、使った日）
//   ・模試の得点（juku_scores:<userId>）・課題と確認テストの点（team_pass_tasks:<コード>・juku_tests:<userId>）
// どれかが読めなかったときは、レポートを作らない（保護者の方にわたす紙に、足りない数字をのせないため）。エラーは、呼ぶ側で受ける。
// 何人ぶんかを、まとめて作れる（まとめて刷るページ）。課題・得点・AIの利用は、人数に関係なく1回ずつ読む。

/** まとめて刷るページの、1ページに出す人数 */
export const SHEETS_MAX = 40;
/** 学習ログを、同時に何人ぶん読むか */
const LOG_PARALLEL = 6;

/** 課題の表の1人ぶんを、レポートの1行にする */
export function taskRow(v: KadaiView, p: KadaiPerson = v.people[0]): MonthTask {
  const test = isTestRule(v.task.rule);
  return {
    id: v.task.id,
    title: v.units.map((u) => u.name).join("・"),
    due: v.task.due,
    kind: test ? "test" : "kadai",
    state: p.state,
    rule: test ? "確認テスト" : KADAI_RULES[v.task.rule].label,
    test: p.test ? { first: [p.test.first[0], p.test.first[1]], best: [p.test.best[0], p.test.best[1]], n: p.test.n } : null,
  };
}

/** 何人ぶんかのレポートを、まとめて作る。nos は、先生用の表の番号。いない番号の所は null */
export async function loadMonthReports(pass: TeamPass, nos: number[], month: string, nowMs: number = Date.now(), opt: { level?: SchoolLevel } = {}): Promise<(MonthReport | null)[]> {
  const people = nos.map((no) => {
    const userId = pass.users[no - 1];
    return userId ? { no, userId, seat: roleOf(pass, userId) } : null;
  });
  const real = people.filter((p) => p !== null);
  if (!real.length) return people.map(() => null);
  const users = real.map((p) => p.userId);
  const kyokaUsers = real.filter((p) => coversKyoka(p.seat)).map((p) => p.userId);
  const { from, to } = monthRange(month);
  const db = getSupabaseAdmin();

  // 学習ログ：教科の記録を出す席の人だけ。何人かずつ読む
  const logs = new Map<string, ReportLog[]>();
  const loadLogs = async () => {
    for (let i = 0; i < kyokaUsers.length; i += LOG_PARALLEL) {
      const part = kyokaUsers.slice(i, i + LOG_PARALLEL);
      const got = await Promise.all(part.map((u) => loadLogAll(u)));
      part.forEach((u, j) => logs.set(u, got[j]));
    }
  };
  const [, usage, scores, views] = await Promise.all([
    loadLogs(),
    readAll<{ user_id: string; app_key: string; action: string; created_at: string }>((a, b) =>
      db
        .from("usage_log")
        .select("user_id,app_key,action,created_at")
        .in("user_id", users)
        .gte("created_at", new Date(from).toISOString())
        .lte("created_at", new Date(Math.min(to, nowMs)).toISOString())
        .order("created_at", { ascending: false })
        .order("user_id")
        .range(a, b),
    ),
    kyokaUsers.length ? loadScores(kyokaUsers) : Promise.resolve(new Map<string, ScoreSnap>()),
    // 課題：この月が期限のもので、この人たちのだれかが相手のもの（期限の早い順）
    monthKadai(pass, kyokaUsers, month, nowMs),
  ]);

  return people.map((p) => {
    if (!p) return null;
    const ai: MonthAiFact[] = [];
    for (const x of usage) {
      if (x.user_id !== p.userId) continue;
      const f = aiFact(x.app_key, x.action, p.seat);
      if (f) ai.push({ at: x.created_at, ...f });
    }
    const tasks: MonthTask[] = [];
    for (const v of views) {
      const person = v.people.find((x) => x.no === p.no);
      if (person) tasks.push(taskRow(v, person));
    }
    return buildMonthReport({
      name: pass.names?.[p.userId] ?? "",
      org: pass.org ?? "",
      month,
      nowMs,
      seat: p.seat,
      log: logs.get(p.userId) ?? [],
      ai,
      tasks,
      exams: scores.get(p.userId)?.exams ?? [],
      level: opt.level,
    });
  });
}

/** 1人ぶん。いない番号は null */
export async function loadMonthReport(pass: TeamPass, no: number, month: string, nowMs: number = Date.now(), opt: { level?: SchoolLevel } = {}): Promise<MonthReport | null> {
  return (await loadMonthReports(pass, [no], month, nowMs, opt))[0];
}
