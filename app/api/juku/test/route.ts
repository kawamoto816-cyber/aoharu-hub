import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { getClassBook } from "@/lib/team-pass/classes";
import { clsOf, isTestRule } from "@/lib/team-pass/kadai";
import { listKadai, targetsOf } from "@/lib/team-pass/kadai-store";
import { buildKadaiTest } from "@/lib/team-pass/kadai-test";
import { saveTestTry, teamPassOf } from "@/lib/team-pass/test-scores";

// POST /api/juku/test { task, score, total, units? }：画面で解く確認テストの点を受け取る（2026-12-28）。
//   → { ok, n }（n は、これまでに受けた回数）
// 受け取るのは、招待コードを入れている本人の点だけ。課題がその教室のもので、本人が相手で、満点がその課題のテストと合っているときだけ保存する。
// 点そのものは、端末で採点したもの（単元模試の得点と同じ）。答えの中身は受け取らない。
export const dynamic = "force-dynamic";

const int = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : NaN);

export async function POST(req: Request) {
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return NextResponse.json({ ok: false, reason: "unauthenticated" }, { status: 401 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const headers = { "Cache-Control": "no-store" };
  if (!b || typeof b.task !== "string" || !/^[a-f0-9]{6,24}$/.test(b.task)) return NextResponse.json({ ok: false, reason: "input" }, { status: 400, headers });
  try {
    const pass = await teamPassOf(userId);
    if (!pass) return NextResponse.json({ ok: false, reason: "not_member" }, { status: 403, headers });
    const task = (await listKadai(pass.code)).find((t) => t.id === b.task);
    if (!task || !isTestRule(task.rule)) return NextResponse.json({ ok: false, reason: "not_found" }, { status: 404, headers });
    const book = clsOf(task.to) !== null ? await getClassBook(pass.code) : { list: [], of: {} };
    if (!targetsOf(pass, task, book).includes(userId)) return NextResponse.json({ ok: false, reason: "not_target" }, { status: 403, headers });
    const test = buildKadaiTest(task);
    const score = int(b.score);
    const total = int(b.total);
    if (!test || total !== test.exam.total || !(score >= 0 && score <= total)) return NextResponse.json({ ok: false, reason: "input" }, { status: 400, headers });
    // 単元ごとの点：このテストに出る単元だけ・満点をこえない分だけ
    const units: Record<string, [number, number]> = {};
    const raw = b.units && typeof b.units === "object" ? (b.units as Record<string, unknown>) : {};
    for (const u of test.exam.units) {
      const v = raw[u];
      if (Array.isArray(v) && int(v[1]) > 0 && int(v[0]) >= 0 && int(v[0]) <= int(v[1]) && int(v[1]) <= total) units[u] = [int(v[0]), int(v[1])];
    }
    const r = await saveTestTry(userId, task.id, score, total, Object.keys(units).length ? units : undefined);
    return NextResponse.json({ ok: true, n: r.n }, { headers });
  } catch (e) {
    console.error("[juku/test]", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 503, headers });
  }
}
