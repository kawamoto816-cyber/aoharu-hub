import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { loadLogAll } from "@/lib/station/mimamori-store";
import type { SchoolLevel } from "@/lib/station/mimamori-report";
import { aiFact, readAll } from "./dashboard";
import { isTestRule, KADAI_RULES } from "./kadai";
import { monthKadai, type KadaiView } from "./kadai-store";
import { buildMonthReport, monthRange, type MonthAiFact, type MonthReport, type MonthTask } from "./month-report";
import { loadScores, type ScoreSnap } from "./scores";
import { coversKyoka } from "./seats";
import { roleOf, type TeamPass } from "./store";

// 教室版の「月ごとの学習レポート」を、いまある記録から作る（2026-12-28）。新しい保存はしない（読むだけ）。
//   ・学習ログ（station_learn_log）：これまでの全部（理解度の目安と、学びの地図に使う）
//   ・AIの利用（usage_log）：その月の分だけ（添削・面接練習・AIの学習の回数と、使った日）
//   ・模試の得点（juku_scores:<userId>）・課題と確認テストの点（team_pass_tasks:<コード>・juku_tests:<userId>）
// どれかが読めなかったときは、レポートを作らない（保護者の方にわたす紙に、足りない数字をのせないため）。エラーは、呼ぶ側で受ける。

/** 課題の表（その人の分だけを読んだもの）を、レポートの1行にする */
export function taskRow(v: KadaiView): MonthTask {
  const p = v.people[0];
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

export async function loadMonthReport(pass: TeamPass, no: number, month: string, nowMs: number = Date.now(), opt: { level?: SchoolLevel } = {}): Promise<MonthReport | null> {
  const userId = pass.users[no - 1];
  if (!userId) return null;
  const seat = roleOf(pass, userId);
  const kyoka = coversKyoka(seat);
  const { from, to } = monthRange(month);
  const db = getSupabaseAdmin();
  const [log, usage, scores, tasks] = await Promise.all([
    kyoka ? loadLogAll(userId) : Promise.resolve([]),
    readAll<{ app_key: string; action: string; created_at: string }>((a, b) =>
      db
        .from("usage_log")
        .select("app_key,action,created_at")
        .eq("user_id", userId)
        .gte("created_at", new Date(from).toISOString())
        .lte("created_at", new Date(Math.min(to, nowMs)).toISOString())
        .order("created_at", { ascending: false })
        .range(a, b),
    ),
    kyoka ? loadScores([userId]) : Promise.resolve(new Map<string, ScoreSnap>()),
    kyoka ? monthKadai(pass, userId, month, nowMs) : Promise.resolve([]),
  ]);
  const ai: MonthAiFact[] = [];
  for (const x of usage) {
    const f = aiFact(x.app_key, x.action, seat);
    if (f) ai.push({ at: x.created_at, ...f });
  }
  const name = pass.names?.[userId] ?? "";
  return buildMonthReport({
    name,
    org: pass.org ?? "",
    month,
    nowMs,
    seat,
    log,
    ai,
    tasks: tasks.map(taskRow),
    exams: scores.get(userId)?.exams ?? [],
    level: opt.level,
  });
}
