import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { watchSeat } from "@/lib/plus/watch-store";
import { loadRoom } from "@/lib/station/room-store";

// アオハルーム（無料の自習室）のいま。
//   GET /api/station/room → { signedIn, ready, member, present, rows, watch? }
//   watch＝ニックネームは決めていないが、見守りの予定がある人（入室と集中の記録だけ、送ってよい。2026-12-31）
// 登録していない人にも、部屋の様子（いまいる人・ランキング）は見せる。座る（記録する）のは登録した人だけ。
export const dynamic = "force-dynamic";

export async function GET() {
  const userId = await getCurrentUserId();
  const room = await loadRoom(userId ?? null);
  if (userId && room.ready && !room.member && (await watchSeat(userId))) room.watch = true;
  return NextResponse.json(room, { headers: { "Cache-Control": "no-store" } });
}
