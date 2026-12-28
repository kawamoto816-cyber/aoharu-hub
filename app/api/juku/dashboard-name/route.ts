import { NextResponse } from "next/server";
import { getTeamPassByAnyKey } from "@/lib/team-pass/access";
import { renameTeamUser } from "@/lib/team-pass/store";

// POST /api/juku/dashboard-name { k, no, from, to }：先生用のページに出す名前だけを直す。
// 生徒の登録名やメールアドレスは変えない。from は、画面に出ていた名前（一覧がずれていないかの確かめ）。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const pass =
    typeof b.k === "string"
      ? await getTeamPassByAnyKey(b.k).catch(() => null)
      : null;
  if (!pass) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (typeof b.from !== "string" || typeof b.to !== "string")
    return NextResponse.json({ error: "input" }, { status: 400 });
  try {
    const ok = await renameTeamUser(pass, Number(b.no), b.from, b.to);
    return ok
      ? NextResponse.json({ ok: true })
      : NextResponse.json({ error: "changed" }, { status: 409 });
  } catch (e) {
    console.error("[juku/dashboard-name]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
