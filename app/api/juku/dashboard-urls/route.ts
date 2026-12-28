import { NextResponse } from "next/server";
import { AccessError, addTeacherKey, dashboardUrl, getTeamAccess, removeTeacherKey, renewOwnerKey, renewTeacherKey } from "@/lib/team-pass/access";

// POST /api/juku/dashboard-urls：先生用のページのURLを、出す・止める・作り直す（2026-12-28）。管理用のURLで開いている人だけ。
//   { k, action: "add", name } → { ok, url }（先生ごとのURLを1つ出す）
//   { k, action: "remove", id }（そのURLを止める）／{ k, action: "renew", id } → { ok, url }（そのURLを作り直す）
//   { k, action: "renew-owner" } → { ok, url }（管理用のURLを作り直す。前のURLは、すぐに開けなくなる）
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const access = b ? await getTeamAccess(b.k).catch(() => null) : null;
  if (!b || !access) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (access.role !== "owner")
    return NextResponse.json({ error: "forbidden", message: "URLを出す・止める・作り直すのは、管理用のURLからできます。" }, { status: 403 });
  const { pass } = access;
  const headers = { "Cache-Control": "no-store" };
  try {
    switch (b.action) {
      case "add": {
        const t = await addTeacherKey(pass, b.name);
        return NextResponse.json({ ok: true, url: dashboardUrl(t.key) }, { headers });
      }
      case "remove":
        await removeTeacherKey(pass, b.id);
        return NextResponse.json({ ok: true }, { headers });
      case "renew": {
        const t = await renewTeacherKey(pass, b.id);
        return NextResponse.json({ ok: true, url: dashboardUrl(t.key) }, { headers });
      }
      case "renew-owner": {
        const key = await renewOwnerKey(pass.code);
        return NextResponse.json({ ok: true, url: dashboardUrl(key), k: key }, { headers });
      }
      default:
        return NextResponse.json({ error: "input" }, { status: 400 });
    }
  } catch (e) {
    if (e instanceof AccessError) return NextResponse.json({ error: "input", message: e.message }, { status: 400 });
    console.error("[juku/dashboard-urls]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
