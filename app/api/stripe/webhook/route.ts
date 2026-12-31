// app/api/stripe/webhook/route.ts
// アオハルOS全体で唯一のStripe Webhookエンドポイント。
// Stripeダッシュボードのwebhook設定はここ(app.bluespring.co.jp)だけに登録すること。
// (lib/aoharu-entitlements/stripe/webhook.ts のコメント参照。DBはSupabaseで
//  全アプリ共有のため、同期処理は1箇所で十分)
import { NextResponse } from "next/server";
import { getStripe, handleStripeWebhookEvent } from "@bluespring/aoharu-entitlements";
import { ensureTeamPassForSession, TEAM_METADATA_KIND } from "@/lib/team-pass/store";
import { ensureMonthlyForSession, MONTHLY_KIND, sendWelcomeOnce, syncMonthlyBySubscription } from "@/lib/team-pass/monthly";
import { grantTicketForSession, TICKET } from "@/lib/tensaku/ticket";
import { recordReferralSale } from "@/lib/referral/store";
import { COURSE_PASS_KIND, grantCoursePassForSession } from "@/lib/station/course-pass";
import { MIMAMORI } from "@/lib/station/mimamori";
import { ensureForSession as ensureMimamoriForSession, syncBySubscription as syncMimamoriBySubscription } from "@/lib/station/mimamori-stripe";
import { PLUS } from "@/lib/plus/config";
import { ensureForSession as ensurePlusForSession, syncPlusBySubscription } from "@/lib/plus/stripe";

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Webhook設定が不足しています" },
      { status: 400 }
    );
  }

  const body = await req.text();

  let event;
  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error("[stripe/webhook] signature verification failed:", err.message);
    return NextResponse.json(
      { error: `Webhook署名の検証に失敗しました: ${err.message}` },
      { status: 400 }
    );
  }

  try {
    // 塾向けシーズンプラン（ログインなしで塾が払う）：招待コードを発行して、メールで送る
    if (event.type === "checkout.session.completed" && event.data.object.metadata?.kind === TEAM_METADATA_KIND) {
      await ensureTeamPassForSession(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    // 塾向けの月払いの本契約：申し込みを契約にして、控えのメールを送る。そのあとの更新・失敗・解約は、契約の状態を写す
    if (event.type === "checkout.session.completed" && event.data.object.metadata?.kind === MONTHLY_KIND) {
      const pass = await ensureMonthlyForSession(event.data.object.id);
      if (pass) await sendWelcomeOnce(pass.code).catch((e) => console.error("[juku-monthly] welcome", e instanceof Error ? e.message : e));
      return NextResponse.json({ received: true });
    }
    if (
      (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") &&
      event.data.object.metadata?.kind === MONTHLY_KIND
    ) {
      await syncMonthlyBySubscription(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    // アオハル自習室の見守りコース（月額）：Pro・Max とは別の契約。下の共通の処理に渡すと、その人の Pro・Max の行を書きかえてしまうので、
    // 支払いの完了も、そのあとの更新・失敗・解約も、ここで受けて終わる（契約の状態は lib/station/mimamori-stripe.ts が写す）
    if (event.type === "checkout.session.completed" && event.data.object.metadata?.kind === MIMAMORI.metadataKind) {
      await ensureMimamoriForSession(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    if (
      (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") &&
      event.data.object.metadata?.kind === MIMAMORI.metadataKind
    ) {
      await syncMimamoriBySubscription(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    // アオハル プラスルーム（月払い・家族プラン・1年パス）：Pro とは別の契約。見守りコースと同じく、ここで受けて終わる（lib/plus/stripe.ts が記録に写す）。
    // 1年パスのコンビニ払いは、お支払いの確認があとから来る（async_payment_succeeded）
    if ((event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") && event.data.object.metadata?.kind === PLUS.metadataKind) {
      await ensurePlusForSession(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    if (event.type === "checkout.session.async_payment_failed" && event.data.object.metadata?.kind === PLUS.metadataKind) return NextResponse.json({ received: true });
    if ((event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") && event.data.object.metadata?.kind === PLUS.metadataKind) {
      await syncPlusBySubscription(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    // 1通分の添削（300円）：その人の添削の回数を2つ足す
    if (event.type === "checkout.session.completed" && event.data.object.metadata?.kind === TICKET.metadataKind) {
      await grantTicketForSession(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    // 直前コース（共通テスト・大学入試・公立高校入試・私立高校入試）：そのコースの利用権を期限つきで付ける
    if (event.type === "checkout.session.completed" && event.data.object.metadata?.kind === COURSE_PASS_KIND) {
      await grantCoursePassForSession(event.data.object.id);
      return NextResponse.json({ received: true });
    }
    // 紹介コードつきのパス：先生へのお礼の計算のために記録する（パスを付けるのは下の共通の処理）
    if (event.type === "checkout.session.completed" && event.data.object.metadata?.ref && event.data.object.payment_status === "paid") {
      const o = event.data.object;
      await recordReferralSale(o.metadata!.ref!, o.id, o.amount_total ?? 0).catch((e) => console.error("[referral] record", e instanceof Error ? e.message : e));
    }
    await handleStripeWebhookEvent(event);
    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("[stripe/webhook] handler error:", err);
    return NextResponse.json(
      { error: err?.message || "Webhook処理中にエラーが発生しました" },
      { status: 500 }
    );
  }
}
