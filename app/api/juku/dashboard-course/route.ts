import { NextResponse } from "next/server";
import { getKokoPref } from "@/lib/exam/koko";
import { jstToday } from "@/lib/juku/course-plan";
import { courseKeyOf, isExamCourse } from "@/lib/juku/courses";
import { KOU_ON } from "@/lib/juku/kou";
import { getTeamAccess } from "@/lib/team-pass/access";
import { clearCourseCheck, CourseError, setCourseCheck, setCoursePlan, setExamPlan, setExamPlanAll, setKouOk, setKouSwitch } from "@/lib/team-pass/course-store";

// POST /api/juku/dashboard-course：先生が、コースの名簿で決めること（2027-01-02）。
//   { k, action: "plan", no, name, type, apply, exam, redo? } … その生徒の方式・出願の締切・試験の日（redo: true で、きょうから数え直す）
//   { k, action: "check", no, name, session, marks: [0|1|2 ×3], next: 0|1|2|null } … その回のチェック表の印と「次に直す1点」
//   { k, action: "uncheck", no, name, session } … その回のチェックを消す
//   { k, action: "kou", on, agree: [true, true, true] } … 「下書きを先生に見せる」を、教室で使う・やめる（管理用のURLだけ。やめると、預かっている下書きは全部消える）
//   { k, action: "kouOk", no, name, on } … その生徒の「保護者の方の同意」を入れる・切る（切ると、その生徒の下書きは消える）
//     この2つは、全体のスイッチ（TOC_LIVE.jukuKou）が入っているときだけ通る。決まりは lib/juku/kou.ts。
// 公立高校対策コース（2027-01-02）は、c: "koko" を付ける（c が無ければ、総合型）：
//   { k, c: "koko", action: "plan", no, name, type, exam, pref, redo? } … その生徒の進め方（空＝おまかせ）・入試の日・受ける都道府県
//   { k, c: "koko", action: "planAll", type, exam, pref, over? } … 名簿の全員に、同じものをまとめて入れる（over が無ければ、入試の日がまだの生徒にだけ）
//   { k, c: "koko", action: "check" | "uncheck", … } … 総合型と同じ
// 共通テスト対策コース（2027-01-02）は、c: "kyotsu"。公立高校と同じ4つ（exam＝共通テストの日。pref は受け取らない）。
// k は先生用のページの鍵（管理用・先生ごと、どちらでも）。生徒は番号と名前で指す（userId は画面に出さない）。
// 保存するのは、型・日付・印だけ。生徒が書いた文章は、受け取らない。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const access = b ? await getTeamAccess(b.k).catch(() => null) : null;
  if (!b || !access) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const { pass, role } = access;
  const today = jstToday();
  const c = courseKeyOf(b.c);
  try {
    if (isExamCourse(c)) {
      // 都道府県は、県別の型がある47都道府県の中から（知らない値は、入れない）。公立高校だけ
      if (c === "koko" && typeof b.pref === "string" && b.pref !== "" && !getKokoPref(b.pref)) return NextResponse.json({ error: "input", message: "都道府県を、えらび直してください。" }, { status: 400 });
      switch (b.action) {
        case "plan": {
          const e = await setExamPlan(pass, { no: b.no, name: b.name, type: b.type, exam: b.exam, pref: b.pref, redo: b.redo }, today, c);
          return NextResponse.json({ ok: true, type: e.type ?? null, exam: e.exam ?? null, pref: e.pref ?? null, start: e.start ?? null });
        }
        case "planAll":
          return NextResponse.json({ ok: true, count: await setExamPlanAll(pass, { type: b.type, exam: b.exam, pref: b.pref, over: b.over }, today, c) });
        case "check":
          return NextResponse.json({ ok: true, check: await setCourseCheck(pass, { no: b.no, name: b.name, session: b.session, marks: b.marks, next: b.next }, today, c) });
        case "uncheck":
          await clearCourseCheck(pass, { no: b.no, name: b.name, session: b.session }, c);
          return NextResponse.json({ ok: true });
        default:
          return NextResponse.json({ error: "input" }, { status: 400 });
      }
    }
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
      case "kou": {
        if (!KOU_ON) return NextResponse.json({ error: "input" }, { status: 400 });
        if (role !== "owner") return NextResponse.json({ error: "input", message: "この設定は、管理用のURLで開いたときだけ変えられます。" }, { status: 400 });
        return NextResponse.json({ ok: true, ...(await setKouSwitch(pass, b.on, b.agree, today)) });
      }
      case "kouOk": {
        if (!KOU_ON) return NextResponse.json({ error: "input" }, { status: 400 });
        return NextResponse.json({ ok: true, ...(await setKouOk(pass, { no: b.no, name: b.name, on: b.on }, today)) });
      }
      default:
        return NextResponse.json({ error: "input" }, { status: 400 });
    }
  } catch (e) {
    if (e instanceof CourseError) return NextResponse.json({ error: "input", message: e.message }, { status: 400 });
    console.error("[juku/dashboard-course]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
