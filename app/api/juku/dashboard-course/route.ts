import { NextResponse } from "next/server";
import { jstToday } from "@/lib/juku/course-plan";
import { getTeamAccess } from "@/lib/team-pass/access";
import { clearCourseCheck, CourseError, setCourseCheck, setCoursePlan } from "@/lib/team-pass/course-store";

// POST /api/juku/dashboard-course：先生が、コースの名簿で決めること（2027-01-02）。
//   { k, action: "plan", no, name, type, apply, exam, redo? } … その生徒の方式・出願の締切・試験の日（redo: true で、きょうから数え直す）
//   { k, action: "check", no, name, session, marks: [0|1|2 ×3], next: 0|1|2|null } … その回のチェック表の印と「次に直す1点」
//   { k, action: "uncheck", no, name, session } … その回のチェックを消す
// k は先生用のページの鍵（管理用・先生ごと、どちらでも）。生徒は番号と名前で指す（userId は画面に出さない）。
// 保存するのは、型・日付・印だけ。生徒が書いた文章は、受け取らない。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const access = b ? await getTeamAccess(b.k).catch(() => null) : null;
  if (!b || !access) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const { pass } = access;
  const today = jstToday();
  try {
    switch (b.action) {
      case "plan": {
        const e = await setCoursePlan(pass, { no: b.no, name: b.name, type: b.type, apply: b.apply, exam: b.exam, redo: b.redo }, today);
        return NextResponse.json({ ok: true, type: e.type ?? null, apply: e.apply ?? null, exam: e.exam ?? null, start: e.start ?? null });
      }
      case "check": {
        const c = await setCourseCheck(pass, { no: b.no, name: b.name, session: b.session, marks: b.marks, next: b.next }, today);
        return NextResponse.json({ ok: true, check: c });
      }
      case "uncheck":
        await clearCourseCheck(pass, { no: b.no, name: b.name, session: b.session });
        return NextResponse.json({ ok: true });
      default:
        return NextResponse.json({ error: "input" }, { status: 400 });
    }
  } catch (e) {
    if (e instanceof CourseError) return NextResponse.json({ error: "input", message: e.message }, { status: 400 });
    console.error("[juku/dashboard-course]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
