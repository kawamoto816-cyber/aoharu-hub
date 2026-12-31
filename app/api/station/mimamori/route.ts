import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { watchToday } from "@/lib/plus/watch-store";
import { MIMAMORI, subEnded, mimamoriMoved } from "@/lib/station/mimamori";
import { getRecord, getRecordByKey, resendLink, saveConfig, todayView } from "@/lib/station/mimamori-store";
import { MimamoriError, cardUpdateUrl, createApply, setCancel } from "@/lib/station/mimamori-stripe";

// アオハル自習室「見守りコース」の窓口（2026-12-28）。決まりは lib/station/mimamori.ts。
//   GET  /api/station/mimamori
//        → { signedIn, member, today }。自由席の画面が、見守りコースを使っている人にだけ「きょうの予定」を出すために読む（値段・申し込みの案内は返さない）
//          アオハル プラスルームの「見守りの設定」で予定がある人には { kind: "plus", plan, paused } を足して返す（2026-12-31）
//   POST /api/station/mimamori { action: "apply", config, agree } … ログイン中のアカウント（お子さんのアカウント）で申し込む → { url }（Stripe の支払いの画面）
//   POST /api/station/mimamori { action: "resend" }                … ログイン中のアカウント。設定ページのリンクを、登録してある保護者の方のアドレスに送り直す → { ok }
//   POST /api/station/mimamori { as: "parent", action: "save", config }        … 保護者の方の設定ページ。予定・送り先・報告の停止を保存 → { ok, config }
//   POST /api/station/mimamori { as: "parent", action: "cancel" | "resume" }   … 解約する・解約を取り消す → { ok, sub }
//   POST /api/station/mimamori { as: "parent", action: "card" }                … カードを変える Stripe の画面 → { url }
//   POST /api/station/mimamori { as: "parent", action: "close" }               … 設定ページを閉じる（クッキーを消す）
// 設定を変えられるのは、保護者の方に届いたメールのリンクを開いた人だけ（鍵は、リンクを開いたときに2時間だけクッキーに入る。app/station/mimamori/k/[key]/route.ts）。
// ログイン中のアカウント（お子さん）からは、変えられない。
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE });

export async function GET() {
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return json({ signedIn: false, member: false, today: null });
  const v = await todayView(userId);
  // 見守りコースを使っていない人：アオハル プラスルームの「見守りの設定」（保護者の方が、設定ページで決めた予定。lib/plus/watch.ts）があれば、それを返す
  if (!v.member) {
    const w = await watchToday(userId).catch(() => null);
    if (w?.member) return json({ signedIn: true, member: true, today: w.today, kind: "plus", plan: w.plan, paused: w.paused, ...(w.skipToday ? { skipToday: true } : {}) });
  }
  return json({ signedIn: true, ...v });
}

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    const text = await req.text();
    if (text.length > 4000) return json({ error: "入力が長すぎます。" }, 413);
    const v: unknown = text ? JSON.parse(text) : {};
    if (v && typeof v === "object" && !Array.isArray(v)) body = v as Record<string, unknown>;
  } catch {
    return json({ error: "送信の形式が正しくありません。" }, 400);
  }
  const action = typeof body.action === "string" ? body.action : "";
  const origin = new URL(req.url).origin;

  try {
    // ---- 保護者の方の設定ページ（メールのリンクを開いた人） ----
    if (body.as === "parent") {
      const jar = await cookies();
      if (action === "close") {
        jar.delete(MIMAMORI.cookie);
        return json({ ok: true });
      }
      const rec = await getRecordByKey(jar.get(MIMAMORI.cookie)?.value);
      if (!rec) return json({ error: "設定ページの時間が切れました。メールのリンクから、もう一度ひらいてください。", reason: "expired" }, 401);
      if (action === "save") {
        const r = await saveConfig(rec, body.config);
        return r.ok ? json({ ok: true, config: r.rec.config }) : json({ error: r.error }, 400);
      }
      if (action === "cancel" || action === "resume") {
        const next = await setCancel(rec, action === "cancel");
        return json({ ok: true, sub: next?.sub ? { status: next.sub.status, cancelAtPeriodEnd: next.sub.cancelAtPeriodEnd, periodEnd: next.sub.periodEnd } : null });
      }
      if (action === "card") return json({ url: await cardUpdateUrl(rec, origin) });
      return json({ error: "この操作はできません。" }, 400);
    }

    // ---- ログイン中のアカウント ----
    const userId = await getCurrentUserId().catch(() => null);
    if (!userId) return json({ error: "ログインが必要です。", reason: "auth_required" }, 401);
    if (action === "apply") {
      // 受付の前（MIMAMORI.open が false）は、管理者（@bluespring.co.jp でログイン中）だけが、ためしに申し込める（2026-12-29。本番で1回、通しで確かめるため）。
      // ほかの人には、これまでどおり「準備中」と返す。
      // アオハル プラスルームの公開のあとは、新しいお申し込みを受けつけない（プラスルームにまとめた。lib/station/mimamori.ts の mimamoriMoved）
      if (mimamoriMoved()) return json({ error: "見守りコースの新しいお申し込みは、終わりました。記録を残して続けるしくみは、アオハル プラスルームに引きつぎました。", reason: "moved" }, 403);
      const trial = !MIMAMORI.open && (await isAdminUser().catch(() => ({ ok: false }))).ok;
      if (!MIMAMORI.open && !trial) return json({ error: "お申し込みの受付は、準備中です。", reason: "closed" }, 403);
      if (body.agree !== true) return json({ error: "内容をお確かめのうえ、チェックを入れてください。" }, 400);
      return json({ url: await createApply(userId, body.config, origin, { trial }) });
    }
    if (action === "resend") {
      const rec = await getRecord(userId);
      if (!rec || subEnded(rec.sub)) return json({ error: "ご契約が見つかりませんでした。" }, 404);
      const sent = await resendLink(rec);
      return sent ? json({ ok: true }) : json({ error: "少し前に、お送りしています。1時間ほどあけて、もう一度おためしください。" }, 429);
    }
    return json({ error: "この操作はできません。" }, 400);
  } catch (e) {
    if (e instanceof MimamoriError) return json({ error: e.message }, 400);
    console.error("[mimamori] api", action, e instanceof Error ? e.message : e);
    return json({ error: "うまくいきませんでした。少し待って、もう一度おためしください。" }, 500);
  }
}
