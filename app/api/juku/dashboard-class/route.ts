import { NextResponse } from "next/server";
import { getTeamAccess } from "@/lib/team-pass/access";
import { addClass, assignClasses, ClassError, removeClass, renameClass } from "@/lib/team-pass/classes";
import { detachClass } from "@/lib/team-pass/kadai-store";

// POST /api/juku/dashboard-class：先生が、クラスを作る・名前を変える・消す・だれがどのクラスかを決める（2026-12-28）。
//   { k, action: "add", name } → { ok, id }／{ k, action: "rename", id, name }／{ k, action: "remove", id }
//   { k, action: "assign", list: [{ no, name, cls }] }（cls が空なら「クラスなし」）
// k は先生用のページの鍵（管理用・先生ごと、どちらでも）。生徒は番号と名前で指す（userId は画面に出さない）。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const access = b ? await getTeamAccess(b.k).catch(() => null) : null;
  if (!b || !access) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const { pass } = access;
  try {
    switch (b.action) {
      case "add": {
        const c = await addClass(pass, b.name);
        return NextResponse.json({ ok: true, id: c.id });
      }
      case "rename":
        await renameClass(pass, b.id, b.name);
        return NextResponse.json({ ok: true });
      case "remove": {
        const members = await removeClass(pass, b.id);
        // このクラスが相手の課題は、いままで入っていた人が相手の課題に書きかえる
        await detachClass(pass, b.id as string, members);
        return NextResponse.json({ ok: true });
      }
      case "assign": {
        const list = (Array.isArray(b.list) ? b.list.slice(0, 300) : []).map((x) => {
          const o = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
          return { no: o.no, name: o.name, cls: o.cls };
        });
        if (!list.length) return NextResponse.json({ error: "input" }, { status: 400 });
        await assignClasses(pass, list);
        return NextResponse.json({ ok: true });
      }
      default:
        return NextResponse.json({ error: "input" }, { status: 400 });
    }
  } catch (e) {
    if (e instanceof ClassError) return NextResponse.json({ error: "input", message: e.message }, { status: 400 });
    console.error("[juku/dashboard-class]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
