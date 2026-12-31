import { NextResponse } from "next/server";
import { readPost } from "@/lib/station/bin-api";
import { noteWatchSeat, watchSeat } from "@/lib/plus/watch-store";
import { beat, getRoomMember } from "@/lib/station/room-store";

// アオハルーム：集中しているあいだ、画面が1分ごとに知らせる（登録してニックネームを決めた人のみ）。
// 2026-12-31：見守りの予定がある人（アオハル プラスルームの「見守りの設定」）は、ニックネームを決めていなくても受け取る。
//   保護者の方への「入室」のもとになるため。ニックネームが無い席は、ほかの人の画面には出ない（lib/station/room-store.ts の loadRoom）。
//   POST /api/station/room/beat  { on: boolean, mode: 25 | 50 }
// on:false は「席を立った」。知らせが2分半とぎれても、席は空く。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const got = await readPost(req);
  if ("res" in got) return got.res;
  const { userId, body } = got;
  if (!(await getRoomMember(userId)) && !(await watchSeat(userId))) return NextResponse.json({ ok: false, reason: "no_nick" }, { status: 409, headers: { "Cache-Control": "no-store" } });
  const ok = await beat(userId, body.on === true, body.mode === 50 ? 50 : 25);
  // 見守りの予定がある人は、この知らせを「入室」として、その場で残す（2026-12-31。5分ごとの定時の処理を待たない）
  if (ok && body.on === true) await noteWatchSeat(userId);
  return NextResponse.json({ ok }, { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
