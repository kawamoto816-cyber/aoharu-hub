import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { plusAccess, startTrial } from "@/lib/plus/access";
import { redeemCode } from "@/lib/plus/code-store";
import { CODE_MESSAGE } from "@/lib/plus/codes";
import { healPlus } from "@/lib/plus/stripe";
import { accessOf } from "@/lib/plus/rules";
import { getRoomMember } from "@/lib/station/room-store";
import { TOC_LIVE } from "@/lib/toc/flags";

// アオハル プラスルームの「自分の状態」（2026-12-31。決まりは lib/plus/rules.ts）。
//   GET  /api/plus/me → { live, signedIn, access: { ok, via, endsAt, canStartTrial, keepUntil }, member: { nick, grade } | null }
//        公開のあと（TOC_LIVE.plusRoom）は、ログイン中でまだお試しを始めていない人は、ここでお試しが始まる（登録＝お試しの入口）。
//   POST /api/plus/me { action: "start" } → お試しを始める（公開の前に、管理者がためすとき用。公開のあとは GET で自動に始まる）
//   POST /api/plus/me { action: "code", code } → コードを入れる（lib/plus/code-store.ts。1時間に10回まで）
// 公開の前は、管理者（@bluespring.co.jp でログイン中）にだけ答える。ほかの人には 404。
// 値段・申し込みは、ここでは返さない（生徒の画面に出さないため。保護者のページは別の窓口）。
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE });

async function allowed(): Promise<boolean> {
  if (TOC_LIVE.plusRoom) return true;
  return (await isAdminUser().catch(() => ({ ok: false }))).ok;
}

const pick = (a: { ok: boolean; via: string | null; endsAt: string | null; canStartTrial: boolean; keepUntil: string | null }) => ({ ok: a.ok, via: a.via, endsAt: a.endsAt, canStartTrial: a.canStartTrial, keepUntil: a.keepUntil });

export async function GET() {
  if (!(await allowed())) return json({ live: false }, 404);
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return json({ live: TOC_LIVE.plusRoom, signedIn: false, access: null, member: null });
  // 支払いが済んでいるのに写せていない分があれば、ここで写す（lib/plus/stripe.ts の healPlus）
  await healPlus(userId).catch(() => false);
  let a = await plusAccess(userId);
  // 公開のあと：まだお試しを始めていない人は、ここで始める（ほかの道でもう使えている人も、お試しの期限だけ先に決めておく）
  if (TOC_LIVE.plusRoom && a.canStartTrial) {
    await startTrial(userId).catch(() => null);
    a = await plusAccess(userId);
  }
  return json({ live: TOC_LIVE.plusRoom, signedIn: true, access: pick(a), member: await getRoomMember(userId) });
}

export async function POST(req: Request) {
  if (!(await allowed())) return json({ live: false }, 404);
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return json({ error: "ログインが必要です。", reason: "auth_required" }, 401);
  let body: { action?: unknown; code?: unknown } = {};
  try {
    const text = await req.text();
    if (text.length > 1000) return json({ error: "入力が長すぎます。" }, 413);
    const v: unknown = text ? JSON.parse(text) : {};
    if (v && typeof v === "object" && !Array.isArray(v)) body = v as { action?: unknown; code?: unknown };
  } catch {
    return json({ error: "送信の形式が正しくありません。" }, 400);
  }
  // コードを入れる（奨学コード・お試しコード・1年パスのコード・きょうだい用のコード）
  if (body.action === "code") {
    try {
      const r = await redeemCode(userId, body.code);
      if (!r.ok) return json({ ok: false, reason: r.reason, error: CODE_MESSAGE[r.reason] }, r.reason === "tries" ? 429 : 400);
      return json({ ok: true, kind: r.kind, again: r.again, access: pick(await plusAccess(userId)) });
    } catch (e) {
      console.error("[plus] code", e instanceof Error ? e.message : e);
      return json({ error: "うまくいきませんでした。少し待って、もう一度ためしてください。" }, 500);
    }
  }
  if (body.action !== "start") return json({ error: "できない操作です。" }, 400);
  const before = await plusAccess(userId);
  if (!before.canStartTrial) return json({ ok: true, access: pick(before) });
  const rec = await startTrial(userId);
  // いま集めたほかの契約はそのまま使い、新しい記録で判定し直す
  const after = accessOf(rec, { planActive: before.via === "plan", seat: before.via === "team", courseEnds: before.via === "course" ? before.endsAt : null }, Date.now());
  return json({ ok: true, access: pick(after) });
}
