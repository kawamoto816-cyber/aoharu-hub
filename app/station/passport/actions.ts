"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import {
  ensureStationShare,
  regenerateStationShare,
} from "@/lib/station/share-store";

// アオハルパスポートの「見守る大人に見せるリンク」を作る・作り直す。
// 鍵は station_shares（lib/station/share-store）。マイページの「保護者と共有」（受験書類の進み具合）とは別の鍵。
// 確認用のページ（/station/v2/passport。新しい名前に切りかえる前だけ）から押したときも、そのページが新しくなるようにしてある。

export async function createStaffLinkAction() {
  const userId = await getCurrentUserId();
  if (!userId) return;
  await ensureStationShare(userId);
  revalidatePath("/station/passport");
  revalidatePath("/station/v2/passport");
}

export async function regenerateStaffLinkAction() {
  const userId = await getCurrentUserId();
  if (!userId) return;
  await regenerateStationShare(userId);
  revalidatePath("/station/passport");
  revalidatePath("/station/v2/passport");
}
