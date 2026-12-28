import { getOrCreateSubscription } from "@bluespring/aoharu-entitlements";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { setSetting } from "@/lib/social/store";
import type { TestResult, TestScore } from "./kadai";
import { getTeamPass, TEAM_METADATA_KIND, type TeamPass } from "./store";

// 画面で解く確認テストの点（2026-12-28）。生徒さんが解き終わったときに、1回ずつ届く（app/api/juku/test）。
// 保存先は app_settings の juku_tests:<userId>（1人1行。課題のID → 点）。新しいテーブルは作らない。
//   ・生徒さんごとの行にしてある：教室で何人もが同時に解き終わっても、ほかの人の点を上書きしない。
//   ・単元模試・模試の得点の行（juku_scores:<userId>。端末からまとめて届く）とも別にしてある：書きこみが重ならないように。
// 入れるのは、課題のID・得点・満点・日時・単元ごとの得点だけ。答えの中身は入れない。

const KEY = (userId: string) => `juku_tests:${userId}`;
/** 残しておく確認テストの数（1人あたり。新しい順） */
const MAX_TESTS = 120;

/** 確認テストの1回分を足す（純粋な関数）。はじめの回はそのまま残し、最高点は高いほう（同じなら早いほう） */
export function addTestTry(prev: TestResult | undefined, score: number, total: number, at: string, units?: Record<string, [number, number]>): TestResult {
  const cur: TestScore = [score, total, at];
  if (!prev) return { n: 1, first: cur, best: cur, last: cur, ...(units ? { units } : {}) };
  const better = score * prev.best[1] > prev.best[0] * total;
  return { ...prev, n: prev.n + 1, best: better ? cur : prev.best, last: cur };
}

const isScore = (v: unknown): v is TestScore => Array.isArray(v) && typeof v[0] === "number" && typeof v[1] === "number" && typeof v[2] === "string";

/** 何人分かをまとめて読む（userId → 課題のID → 点）。まだ受けていない人は入らない */
export async function loadTests(userIds: string[]): Promise<Map<string, Record<string, TestResult>>> {
  const out = new Map<string, Record<string, TestResult>>();
  if (!userIds.length) return out;
  const { data, error } = await getSupabaseAdmin().from("app_settings").select("key,value").in("key", userIds.map(KEY));
  if (error) throw new Error(`app_settings select: ${error.message}`);
  for (const x of (data ?? []) as { key: string; value: string }[]) {
    try {
      const v = JSON.parse(x.value) as Record<string, TestResult>;
      const ok: Record<string, TestResult> = {};
      for (const [id, r] of Object.entries(v && typeof v === "object" ? v : {})) if (r && typeof r.n === "number" && isScore(r.first) && isScore(r.best) && isScore(r.last)) ok[id] = r;
      out.set(x.key.slice("juku_tests:".length), ok);
    } catch {
      // こわれた行は読まない
    }
  }
  return out;
}

/** 確認テストの点を、その人の行に足す */
export async function saveTestTry(userId: string, taskId: string, score: number, total: number, units: Record<string, [number, number]> | undefined, now = Date.now()): Promise<TestResult> {
  const tests = { ...((await loadTests([userId])).get(userId) ?? {}) };
  tests[taskId] = addTestTry(tests[taskId], score, total, new Date(now).toISOString(), units);
  const kept = Object.fromEntries(
    Object.entries(tests)
      .sort((a, b) => (a[1].last[2] < b[1].last[2] ? 1 : -1))
      .slice(0, MAX_TESTS),
  );
  await setSetting(KEY(userId), JSON.stringify(kept));
  return kept[taskId];
}

/** その人の、いま有効な招待コード（利用権の行から引く）。無ければ null */
export async function teamPassOf(userId: string): Promise<TeamPass | null> {
  const row = await getOrCreateSubscription(userId);
  const price = row.stripe_price_id ?? "";
  const head = `${TEAM_METADATA_KIND}:`;
  if (!price.startsWith(head)) return null;
  const pass = await getTeamPass(price.slice(head.length));
  return pass && pass.users.includes(userId) && Date.parse(pass.endsAt) > Date.now() ? pass : null;
}
