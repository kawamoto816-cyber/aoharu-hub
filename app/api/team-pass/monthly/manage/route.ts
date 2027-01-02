import { NextResponse } from "next/server";
import {
  ApplyError,
  cardUpdateUrl,
  getTeamPassByContractKey,
  removeUser,
  setCancel,
  setSeats,
} from "@/lib/team-pass/monthly";

// POST /api/team-pass/monthly/manage { k, action, ... } → { ok } か { url }
// 契約の変更。k は、申し込んだ人だけに渡す契約の鍵（先生用ページの鍵とは別）。
//   seats { seats: { kyoka, sogo, both, course } }／remove { no, name }／cancel／resume／card
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  try {
    const pass =
      typeof b.k === "string" ? await getTeamPassByContractKey(b.k) : null;
    if (!pass)
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    switch (b.action) {
      case "seats": {
        const o = (b.seats && typeof b.seats === "object" ? b.seats : {}) as Record<string, unknown>;
        await setSeats(pass, { kyoka: Number(o.kyoka ?? 0), sogo: Number(o.sogo ?? 0), both: Number(o.both ?? 0), course: Number(o.course ?? 0) });
        break;
      }
      case "remove":
        await removeUser(pass.code, Number(b.no), String(b.name ?? ""));
        break;
      case "cancel":
        await setCancel(pass, true);
        break;
      case "resume":
        await setCancel(pass, false);
        break;
      case "card":
        return NextResponse.json({
          url: await cardUpdateUrl(pass, new URL(req.url).origin),
        });
      default:
        return NextResponse.json({ error: "bad_action" }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof ApplyError)
      return NextResponse.json(
        { error: "input", message: e.message },
        { status: 400 },
      );
    console.error("[juku-monthly/manage]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
