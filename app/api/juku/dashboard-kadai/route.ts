import { NextResponse } from "next/server";
import { addKadai, KadaiError, removeKadai, setKadaiDue, setKadaiHand } from "@/lib/team-pass/kadai-store";
import { getTeamPassByAnyKey } from "@/lib/team-pass/access";

// POST /api/juku/dashboard-kadai：先生が、課題（今週の単元）を出す・期限を変える・手で「できた」にする・消す。
//   { k, action: "add", units, to: "all" | { cls: クラスのID } | [{ no, name }], due, rule } → { ok, id }
//   { k, action: "due", id, due }／{ k, action: "hand", id, no, name, unit, on }／{ k, action: "delete", id }
// k は先生用のページの鍵。生徒は番号と名前で指す（userId は画面に出さない）。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const pass =
    b && typeof b.k === "string"
      ? await getTeamPassByAnyKey(b.k).catch(() => null)
      : null;
  if (!b || !pass)
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  try {
    switch (b.action) {
      case "add": {
        const t = await addKadai(pass, { units: b.units, to: b.to, due: b.due, rule: b.rule });
        return NextResponse.json({ ok: true, id: t.id });
      }
      case "due":
        await setKadaiDue(pass, b.id, b.due);
        return NextResponse.json({ ok: true });
      case "hand":
        await setKadaiHand(pass, b.id, { no: b.no, name: b.name }, b.unit, b.on === true);
        return NextResponse.json({ ok: true });
      case "delete":
        await removeKadai(pass, b.id);
        return NextResponse.json({ ok: true });
      default:
        return NextResponse.json({ error: "input" }, { status: 400 });
    }
  } catch (e) {
    if (e instanceof KadaiError)
      return NextResponse.json({ error: "input", message: e.message }, { status: 400 });
    console.error("[juku/dashboard-kadai]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
