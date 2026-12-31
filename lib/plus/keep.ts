import "server-only";
import { TOC_LIVE } from "@/lib/toc/flags";
import { plusOk } from "./access";
import { wipeStart } from "./save";

// 学習の記録を、サーバーに残してよいアカウントか（2026-12-31 じゅんさん決定：無料は記録を残さない）。
// プラスルームの公開の前・切りかえの日（PLUS.wipeFrom の朝4時）より前は、いままでどおり、登録している人みんなの記録を残す。
// 切りかえのあとは、プラスルームの人（お試し・教室の席・Pro などもふくむ）だけ。
// 使えるかどうかが分からないとき（読めなかった）は、残す（あとで消すことはできるが、残さなかった記録は取りもどせないため）。
// 使うところ：まなぶの進み具合（app/api/learn/progress）・学習便の学習ログ（app/api/station/log）。

export async function keepsRecords(userId: string, now: number = Date.now()): Promise<boolean> {
  const live: boolean = TOC_LIVE.plusRoom;
  if (!live || now < wipeStart()) return true;
  const ok = await plusOk(userId).catch(() => null);
  return ok !== false;
}
