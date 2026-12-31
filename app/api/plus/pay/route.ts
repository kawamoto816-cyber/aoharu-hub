import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { PLUS } from "@/lib/plus/config";
import { ensureFamilyCode, resetFamily } from "@/lib/plus/code-store";
import { isPayPlan, subAlive, subEnded } from "@/lib/plus/rules";
import { getPlus, getPlusByKey, savePlus } from "@/lib/plus/store";
import { saveWatch } from "@/lib/plus/watch-store";
import { PlusError, cardUpdateUrl, createCheckout, resendLink, setCancel, upgradeToFamily } from "@/lib/plus/stripe";
import { TOC_LIVE } from "@/lib/toc/flags";

// アオハル プラスルームの申し込みと、保護者の方の設定の窓口（2026-12-31）。決まりは lib/plus/rules.ts、支払いは lib/plus/stripe.ts。
//   POST /api/plus/pay { action: "apply", plan: "monthly" | "family" | "year", agree: true }
//        … ログイン中のアカウント（お子さんが使うアカウント）で、保護者の方が申し込む → { url }（Stripe の支払いの画面）
//   POST /api/plus/pay { action: "resend" }                       … ログイン中のアカウント。設定ページのリンクを、登録してある保護者の方のアドレスに送り直す
//   POST /api/plus/pay { as: "parent", action: "cancel" | "resume" } … 解約する・解約を取り消す → { ok, sub }
//   POST /api/plus/pay { as: "parent", action: "card" }              … カードを変える Stripe の画面 → { url }
//   POST /api/plus/pay { as: "parent", action: "upgrade", agree: true } … 月払い → 家族プラン（次のお支払いから月800円）
//   POST /api/plus/pay { as: "parent", action: "family_code" | "family_reset" } … きょうだい用のコードを出す／きょうだいの登録を外して、コードを作り直す
//   POST /api/plus/pay { as: "parent", action: "report", off }       … 週の報告を止める・もどす
//   POST /api/plus/pay { as: "parent", action: "watch", kid, config } … 見守りの設定（お子さんごとの、自習の曜日と時刻・お知らせの停止）を保存 → { ok, config }
//   POST /api/plus/pay { as: "parent", action: "close" }             … 設定ページを閉じる（クッキーを消す）
// 解約や設定の変更ができるのは、保護者の方に届いたメールのリンクを開いた人だけ（鍵は、リンクを開いたときに2時間だけクッキーに入る。app/plus/hogosha/k/[key]）。
// ログイン中のアカウント（お子さん）からは、変えられない。
// 公開の前（TOC_LIVE.plusRoom が false）は、管理者（@bluespring.co.jp でログイン中）だけが、ためしに申し込める。ためしでも、本物のお支払いになる。
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE });

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    const text = await req.text();
    if (text.length > 2000) return json({ error: "入力が長すぎます。" }, 413);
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
        jar.delete(PLUS.cookie);
        return json({ ok: true });
      }
      const rec = await getPlusByKey(jar.get(PLUS.cookie)?.value);
      if (!rec) return json({ error: "設定ページの時間が切れました。メールのリンクから、もう一度ひらいてください。", reason: "expired" }, 401);
      if (action === "cancel" || action === "resume") {
        const next = await setCancel(rec, action === "cancel");
        return json({ ok: true, sub: next?.sub ? { status: next.sub.status, cancelAtPeriodEnd: next.sub.cancelAtPeriodEnd, periodEnd: next.sub.periodEnd } : null });
      }
      if (action === "card") return json({ url: await cardUpdateUrl(rec, origin) });
      // 月払い → 家族プラン（次のお支払いから値段が変わる）。確かめのチェックを入れた人だけ
      if (action === "upgrade") {
        if (body.agree !== true) return json({ error: "内容をお確かめのうえ、チェックを入れてください。" }, 400);
        const next = await upgradeToFamily(rec);
        const family = next && subAlive(next.sub) && next.sub!.plan === "family" ? await ensureFamilyCode(next.userId).catch(() => null) : null;
        return json({ ok: true, sub: next?.sub ? { plan: next.sub.plan, status: next.sub.status, cancelAtPeriodEnd: next.sub.cancelAtPeriodEnd, periodEnd: next.sub.periodEnd } : null, family });
      }
      // きょうだい用のコード（家族プランの契約が続いているときだけ）
      if (action === "family_code" || action === "family_reset") {
        if (!subAlive(rec.sub) || rec.sub!.plan !== "family") return json({ error: "家族プランのご契約が見つかりませんでした。" }, 400);
        return json({ ok: true, family: action === "family_code" ? await ensureFamilyCode(rec.userId) : await resetFamily(rec.userId) });
      }
      // 見守りの設定（お子さんごとの、自習の曜日と時刻。lib/plus/watch.ts）。kid＝設定ページに出した順の番号
      if (action === "watch") {
        const r = await saveWatch(rec, body.kid, body.config);
        return r.ok ? json({ ok: true, config: r.config }) : json({ error: r.error }, 400);
      }
      if (action === "report") {
        const off = body.off === true;
        const fresh = (await getPlus(rec.userId)) ?? rec;
        const next = { ...fresh };
        if (off) next.reportOff = true;
        else delete next.reportOff;
        await savePlus(next);
        return json({ ok: true, reportOff: off });
      }
      return json({ error: "この操作はできません。" }, 400);
    }

    // ---- ログイン中のアカウント ----
    const userId = await getCurrentUserId().catch(() => null);
    if (!userId) return json({ error: "ログインが必要です。", reason: "auth_required" }, 401);
    if (action === "apply") {
      const open = TOC_LIVE.plusRoom || (await isAdminUser().catch(() => ({ ok: false }))).ok;
      if (!open) return json({ error: "お申し込みの受付は、準備中です。", reason: "closed" }, 403);
      if (!isPayPlan(body.plan)) return json({ error: "プランをえらんでください。" }, 400);
      if (body.agree !== true) return json({ error: "内容をお確かめのうえ、チェックを入れてください。" }, 400);
      return json({ url: await createCheckout(userId, body.plan, origin) });
    }
    if (action === "resend") {
      const rec = await getPlus(userId);
      if (!rec?.key || !rec.mail || (subEnded(rec.sub) && !(rec.passEnds && Date.parse(rec.passEnds) > Date.now()))) return json({ error: "お申し込みが見つかりませんでした。" }, 404);
      const sent = await resendLink(rec);
      return sent ? json({ ok: true }) : json({ error: "少し前に、お送りしています。1時間ほどあけて、もう一度おためしください。" }, 429);
    }
    return json({ error: "この操作はできません。" }, 400);
  } catch (e) {
    if (e instanceof PlusError) return json({ error: e.message }, 400);
    console.error("[plus] pay", action, e instanceof Error ? e.message : e);
    return json({ error: "うまくいきませんでした。少し待って、もう一度おためしください。" }, 500);
  }
}
