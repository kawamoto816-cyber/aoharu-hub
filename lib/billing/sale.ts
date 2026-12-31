// いま売っているプラン（2026-12-31 じゅんさんの決定：Max は契約者がいないので、新しい受付を止める）。
//
// 止めるのは「新しい申し込み」と「案内」だけ。Max の権限（subscriptions.plan = "max"）は、受験シーズンパスと教室版が使うので、しくみは残す
//   （lib/aoharu-entitlements/config/plans.ts・Stripe の Webhook・値段ID は、そのまま）。
// もどすときは、MAX_OPEN を true にする：料金表（PricingTable）・申し込みの窓（UpgradeModal）・マイページ（PlanActions）・/start（lib/toc/start-price.ts）・
//   申し込みのAPI（app/api/billing/checkout）が、もとにもどる。
//   特定商取引法の表記（app/legal/tokushoho）・利用規約（app/legal/terms）・public/llms.txt は、手で書きもどす。
// 注意：Max だけで使えた機能（ユニゼブの Lv4〜15 のカードなど）は、個人では受験シーズンパス（2027年3月31日まで）で使える。
//   シーズンが終わったあとの個人むけの入口は、決めていない（docs/plus-room.md の「Max を止めたあと」）。
export const MAX_OPEN = false;

/** 「いちばん上のプラン」を、画面で何と呼ぶか（Max を売っていないあいだは、受験シーズンパス） */
export const TOP_PLAN = MAX_OPEN ? "Max" : "受験シーズンパス";

/** 「有料のプラン」を、画面で何と呼ぶか */
export const PAID_PLANS = MAX_OPEN ? "Pro・Max" : "Pro・受験シーズンパス";
