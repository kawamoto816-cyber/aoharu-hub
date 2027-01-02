import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { buildPlan, jstToday } from "@/lib/juku/course-plan";
import { getCourseBook, isSessionNo, loadCourseDone, mergeCourseDone, setCourseDone } from "@/lib/team-pass/course-store";
import { coversSogo } from "@/lib/team-pass/seats";
import { roleOf, type TeamPass } from "@/lib/team-pass/store";
import { teamPassOf } from "@/lib/team-pass/test-scores";

// 総合型選抜・推薦対策コース：生徒の進み具合（2027-01-02）。
//   GET  /api/juku/course                → { ok, member, who, done, type, apply, exam, plan, checks }
//     who は、端末の控えを人ごとに分けるための短い印（userId そのものは返さない）
//   POST /api/juku/course { no, on }     → 「この回は終わった」の印をつける・はずす
//   POST /api/juku/course { merge: {…} } → 端末に残っていた印を、サーバーの印に足す（はじめて開いたとき）
// 受け取るのは、招待コードを入れている本人の、回の番号と日付だけ。書いた文章・AIとの対話・点数は、受け取らない。
// 招待コードを入れていない人・教科の席だけの人には、member: false を返す（印は、その端末にだけ残る）。
export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store" };

async function member(userId: string): Promise<TeamPass | null> {
  const pass = await teamPassOf(userId);
  return pass && coversSogo(roleOf(pass, userId)) ? pass : null;
}

export async function GET() {
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return NextResponse.json({ ok: true, member: false }, { headers });
  try {
    const pass = await member(userId);
    if (!pass) return NextResponse.json({ ok: true, member: false }, { headers });
    const today = jstToday();
    const [doneMap, book] = await Promise.all([loadCourseDone([userId], today), getCourseBook(pass.code)]);
    const e = book.of[userId] ?? {};
    const plan = buildPlan({ type: e.type ?? null, start: e.start ?? today, apply: e.apply ?? null, exam: e.exam ?? null });
    return NextResponse.json(
      { ok: true, member: true, who: createHash("sha256").update(`juku-course:${userId}`).digest("hex").slice(0, 12), done: doneMap.get(userId) ?? {}, type: e.type ?? null, apply: e.apply ?? null, exam: e.exam ?? null, plan, checks: e.checks ?? {} },
      { headers },
    );
  } catch (err) {
    console.error("[juku/course GET]", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 503, headers });
  }
}

export async function POST(req: Request) {
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return NextResponse.json({ ok: false, reason: "unauthenticated" }, { status: 401, headers });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ ok: false, reason: "input" }, { status: 400, headers });
  try {
    if (!(await member(userId))) return NextResponse.json({ ok: false, reason: "not_member" }, { status: 403, headers });
    const today = jstToday();
    if (b.merge && typeof b.merge === "object") return NextResponse.json({ ok: true, done: await mergeCourseDone(userId, b.merge, today) }, { headers });
    if (!isSessionNo(b.no) || typeof b.on !== "boolean") return NextResponse.json({ ok: false, reason: "input" }, { status: 400, headers });
    return NextResponse.json({ ok: true, done: await setCourseDone(userId, b.no, b.on, today) }, { headers });
  } catch (err) {
    console.error("[juku/course POST]", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 503, headers });
  }
}
