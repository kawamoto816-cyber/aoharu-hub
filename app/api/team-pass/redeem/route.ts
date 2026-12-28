import { NextResponse } from "next/server";
import { getCurrentUserId } from "@bluespring/aoharu-entitlements";
import { joinClass } from "@/lib/team-pass/classes";
import { normalizeCode, redeemTeamPass } from "@/lib/team-pass/store";

// POST /api/team-pass/redeem { code, name?, g? } → { ok, endsAt, left } | { ok:false, reason }
// g：クラスごとの招待URLから来たときの、クラスのID。コードが使えたあとで、そのクラスに入れる（クラスが無ければ何もしない）。
// 生徒・指導者が、塾から受け取った招待コードを自分のアカウントで入れる。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ ok: false, reason: "unauthenticated" }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { code?: string; name?: string; g?: unknown };
  if (!b.code || b.code.length < 8) return NextResponse.json({ ok: false, reason: "not_found" }, { status: 400 });
  try {
    const r = await redeemTeamPass(b.code, userId, typeof b.name === "string" ? b.name : "");
    // クラスに入れるのに失敗しても、コードの利用は止めない（先生が、あとから分けられる）
    if (r.ok && b.g) await joinClass(normalizeCode(b.code), userId, b.g).catch((e) => console.error("[team-pass/redeem] class", e instanceof Error ? e.message : e));
    return NextResponse.json(r, { status: r.ok ? 200 : 400 });
  } catch (e) {
    console.error("[team-pass/redeem]", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 500 });
  }
}
