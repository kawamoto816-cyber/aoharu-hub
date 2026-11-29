"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import {
  ensureShareToken,
  regenerateShareToken,
} from "@/lib/parent-share/store";

// アオハルパスポートの「見守る大人に見せるリンク」を作る・作り直す。
// リンクの鍵は、マイページの「保護者と共有」と同じもの（lib/parent-share）。作り直すと、前のリンクはどちらも開けなくなる。

export async function createStaffLinkAction() {
  const userId = await getCurrentUserId();
  if (!userId) return;
  await ensureShareToken(userId);
  revalidatePath("/station/passport");
}

export async function regenerateStaffLinkAction() {
  const userId = await getCurrentUserId();
  if (!userId) return;
  await regenerateShareToken(userId);
  revalidatePath("/station/passport");
}
