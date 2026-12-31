"use server";

import { redirect } from "next/navigation";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { createCode, listCodes, setCodeOff } from "@/lib/plus/code-store";
import { ADMIN_KINDS, isAdminKind, isPlusCode, shogakuStock } from "@/lib/plus/codes";
import { getCount } from "@/lib/plus/store";

// /admin/plus のフォーム。社内アカウント（@bluespring.co.jp）だけが実行できる。支払いは通らない。

/** コードを出す */
export async function issuePlusCodeAction(formData: FormData): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  let to: string;
  try {
    const kind = formData.get("kind");
    if (!isAdminKind(kind)) throw new Error("コードの種類をえらんでください。");
    const daysRaw = String(formData.get("days") ?? "").trim();
    const max = Number(formData.get("max") ?? 1);
    // 奨学コードは、売れた1年パスの数まで（こえて出すときは、チェックを入れる）
    if (kind === "shogaku" && formData.get("force") !== "on") {
      const stock = shogakuStock(await getCount("year_sold"), await listCodes());
      if (max > stock.left) throw new Error(`奨学コードの在庫（残り ${Math.max(stock.left, 0)}）をこえています。こえて出すときは、「在庫をこえて出す」にチェックを入れてください。`);
    }
    const c = await createCode({ kind, days: daysRaw ? Number(daysRaw) : ADMIN_KINDS[kind].days, max, note: String(formData.get("note") ?? ""), expiresOn: String(formData.get("expiresOn") ?? "").trim() });
    console.log(`[plus] code issued by ${admin.email}: ${c.code} kind=${c.kind} days=${c.days} max=${c.max}`);
    to = `/admin/plus?issued=${encodeURIComponent(c.code)}`;
  } catch (e) {
    to = `/admin/plus?error=${encodeURIComponent(e instanceof Error ? e.message : "発行できませんでした")}`;
  }
  redirect(to);
}

/** コードを止める・もどす */
export async function togglePlusCodeAction(formData: FormData): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  let to = "/admin/plus";
  try {
    const code = formData.get("code");
    if (!isPlusCode(code)) throw new Error("コードが見つかりませんでした。");
    await setCodeOff(code, formData.get("off") === "1");
    console.log(`[plus] code ${formData.get("off") === "1" ? "stopped" : "resumed"} by ${admin.email}: ${code}`);
  } catch (e) {
    to = `/admin/plus?error=${encodeURIComponent(e instanceof Error ? e.message : "変更できませんでした")}`;
  }
  redirect(to);
}
