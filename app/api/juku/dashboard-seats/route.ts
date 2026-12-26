import { NextResponse } from "next/server";
import { ApplyError, assignSeats } from "@/lib/team-pass/monthly";
import { isSeatRole, type SeatRole } from "@/lib/team-pass/seats";
import { getTeamPassByManagerKey } from "@/lib/team-pass/store";

// POST /api/juku/dashboard-seats { k, list: [{ no, name, role }] }：先生が、だれがどの席かを決める（教室版）。
// k は先生用のページの鍵。契約した席の数の中でだけ変えられる（数を変えるのは、契約のページ）。
// name は、画面に出ていた名前（一覧がずれていないかの確かめ）。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const pass =
    typeof b.k === "string"
      ? await getTeamPassByManagerKey(b.k).catch(() => null)
      : null;
  if (!pass) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const list: { no: number; name: string; role: SeatRole }[] = [];
  for (const x of Array.isArray(b.list) ? b.list.slice(0, 300) : []) {
    const o = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
    if (!Number.isInteger(o.no) || typeof o.name !== "string" || !isSeatRole(o.role))
      return NextResponse.json({ error: "input" }, { status: 400 });
    list.push({ no: o.no as number, name: o.name, role: o.role });
  }
  if (!list.length)
    return NextResponse.json({ error: "input" }, { status: 400 });
  try {
    await assignSeats(pass.code, list);
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof ApplyError)
      return NextResponse.json(
        { error: "input", message: e.message },
        { status: 400 },
      );
    console.error("[juku/dashboard-seats]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
