import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { cleanKou, KOU_BODY_MAX, KOU_ON, KOU_PROBLEM_TEXT, kouDay } from "@/lib/juku/kou";
import { getCourseBook, isSessionNo } from "@/lib/team-pass/course-store";
import { dropKou, loadKouOfUser, saveKou } from "@/lib/team-pass/kou-store";
import { courseOpen, type TeamPass } from "@/lib/team-pass/store";
import { teamPassOf } from "@/lib/team-pass/test-scores";

// 下書きを先生に見せる：生徒の入口（2027-01-02。決まりは lib/juku/kou.ts・docs/juku-kou.md）。
//   GET    /api/juku/course/kou?no=3       → { ok, text, at, n }   自分が見せている、その回の下書き（書き直すときに読む）
//   POST   /api/juku/course/kou { no, text } → { ok, at, n }        見せる（同じ回は、上書き）
//   DELETE /api/juku/course/kou?no=3       → { ok }                見せるのをやめる（その場で消す。招待コードを入れている本人なら、いつでも）
// 読む・見せるを使えるのは、次の全部がそろった本人だけ。1つでも欠けたら 404（機能があることも知らせない）：
//   全体のスイッチ（TOC_LIVE.jukuKou）／招待コードを入れていて、コースの名簿に出る人（courseOpen）／
//   教室が「使う」を入れている／先生が、その生徒の保護者の方の同意を確かめている
// 受け取るのは、回の番号と、本人が貼った文章（文字だけ・4,000字まで）。文章は、ログに出さない。AIにも渡さない。
// 電話番号・メールアドレス・郵便番号のように見える文字が入っているものは、預からずに返す。
export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store" };
const none = () => NextResponse.json({ ok: false, reason: "not_found" }, { status: 404, headers });

/** この人が、いま下書きを見せられるか。見せられるなら、その教室 */
async function gate(): Promise<{ userId: string; pass: TeamPass } | null> {
  if (!KOU_ON) return null;
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return null;
  const pass = await teamPassOf(userId);
  if (!pass || !courseOpen(pass, userId)) return null;
  const book = await getCourseBook(pass.code);
  return book.kou && book.of[userId]?.kouOk ? { userId, pass } : null;
}

const noOf = (req: Request) => {
  const v = new URL(req.url).searchParams.get("no");
  const n = v && /^\d{1,2}$/.test(v) ? Number(v) : NaN;
  return isSessionNo(n) ? n : null;
};

export async function GET(req: Request) {
  try {
    const g = await gate();
    const no = noOf(req);
    if (!g || no === null) return none();
    const item = (await loadKouOfUser(g.pass.code, g.userId, Date.now()))[String(no)];
    if (!item) return none();
    return NextResponse.json({ ok: true, text: item.text, at: kouDay(item.at), n: item.n }, { headers });
  } catch (err) {
    console.error("[juku/course/kou GET]", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 503, headers });
  }
}

export async function POST(req: Request) {
  try {
    const g = await gate();
    if (!g) return none();
    // 大きすぎる本文は、読む前に止める
    const raw = await req.text();
    if (Buffer.byteLength(raw, "utf8") > KOU_BODY_MAX) return NextResponse.json({ ok: false, reason: "long", message: KOU_PROBLEM_TEXT.long }, { status: 400, headers });
    let b: Record<string, unknown> | null = null;
    try {
      b = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      b = null;
    }
    if (!b || !isSessionNo(b.no)) return NextResponse.json({ ok: false, reason: "input" }, { status: 400, headers });
    const c = cleanKou(b.text);
    if (!c.ok) return NextResponse.json({ ok: false, reason: c.why, message: KOU_PROBLEM_TEXT[c.why] }, { status: 400, headers });
    const saved = await saveKou(g.pass.code, g.userId, b.no, c.text, c.n, Date.now());
    return NextResponse.json({ ok: true, at: kouDay(saved.at), n: c.n }, { headers });
  } catch (err) {
    console.error("[juku/course/kou POST]", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 503, headers });
  }
}

export async function DELETE(req: Request) {
  try {
    // 消すのは、自分の分なら、いつでもできる（席が変わった・同意が切れた、のあとでも。残っていれば消える）
    const userId = KOU_ON ? await getCurrentUserId().catch(() => null) : null;
    const pass = userId ? await teamPassOf(userId) : null;
    const no = noOf(req);
    if (!userId || !pass || no === null) return none();
    await dropKou(pass.code, userId, no);
    return NextResponse.json({ ok: true }, { headers });
  } catch (err) {
    console.error("[juku/course/kou DELETE]", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 503, headers });
  }
}
