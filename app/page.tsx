import { TOP_PLAN } from "@/lib/billing/sale";
import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { getEntitlement, getOrCreateSubscription } from "@bluespring/aoharu-entitlements";
import { APPS } from "@/lib/apps-config";
import { PlanActions } from "@/components/PlanActions";
import { CheckoutIntentHandler } from "@/components/CheckoutIntentHandler";
import { CheckoutSuccessTracker } from "@/components/CheckoutSuccessTracker";
import { PurchaseWelcome } from "@/components/billing/PurchaseWelcome";
import { HOME_COPY, HomeTop } from "@/components/landing/HomeTop";
import { Landing } from "@/components/landing/Landing";
import { HOME_STATS } from "@/lib/home/stats";
import { TOC_LIVE } from "@/lib/toc/flags";
import { homeSeason } from "@/lib/toc/season";
import { LearnResumeCard } from "@/components/learn/LearnResumeCard";
import { resumeTopics } from "@/lib/learn/topics";
import { ApplicationBoard } from "@/components/ApplicationBoard";
import { listApplications, type Application } from "@/lib/applications/store";
import { ParentShareCard } from "@/components/ParentShareCard";
import { getShareToken } from "@/lib/parent-share/store";
import { SeasonPassOffer } from "@/components/billing/SeasonPassOffer";

const SITE_URL = "https://app.bluespring.co.jp";

// 表紙の題と説明（2027-01-02。メインコピーは components/landing/HomeTop.tsx の HOME_COPY）。
// ログインしている人にはマイページが出るが、検索やSNSのカードに出るのは、ログインしていない人の表紙なので、その中身に合わせる。
const HOME_TITLE = `アオハルOS｜${HOME_COPY.join("")}`;
const HOME_DESCRIPTION = `小学校から高校までの図解の授業（全${HOME_STATS.units}単元）・単元模試・入試の形の模試・プリントを、無料でひらいています（一部の機能は有料）。志望理由書・小論文の添削と面接の練習ができるAI、学びの記録が残るアオハル プラスルーム、塾・学校の先生のための教室版も。`;
const HOME_OG = { url: "/og-top.png", width: 1200, height: 630, alt: `アオハルOS — ${HOME_COPY.join("")}` };

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, url: `${SITE_URL}/`, siteName: "アオハルOS", locale: "ja_JP", type: "website", images: [HOME_OG] },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION, images: [HOME_OG.url] },
};

const PLAN_LABEL: Record<"free" | "pro" | "max", string> = {
  free: "Free",
  pro: "Pro",
  max: "Max",
};

const STATUS_LABEL: Record<string, string> = {
  active: "有効",
  trialing: "トライアル中",
  past_due: "お支払いエラー",
  canceled: "解約済み",
  incomplete: "手続き未完了",
  incomplete_expired: "手続き期限切れ",
  unpaid: "未払い",
};

function formatDate(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export default async function Home() {
  const { userId } = await auth();

  if (!userId) {
    return <LandingPage />;
  }

  const [entitlement, applications, shareToken, jukuState] = await Promise.all([
    getEntitlement(userId),
    listApplications(userId),
    getShareToken(userId),
    // 塾・教室の招待コードで使っている人か（生徒のページ /juku/home への入口を出す。2026-12-26）。読めないときは出さない。
    // 教室版の「教科の席」の人（subscriptions は free）には、個人向けの有料プランの案内を出さない（2026-12-27）。
    // コードを読むのは、コードで使っている人だけ（ほかの人のトップを重くしない）
    getOrCreateSubscription(userId)
      .then(async (r) => {
        if (!r.stripe_price_id?.startsWith("team_pass:")) return { juku: false, kyokaSeat: false }; // lib/team-pass/store.ts の TEAM_METADATA_KIND と同じ
        const { jukuSeatOf } = await import("@/lib/team-pass/kyoka-plan");
        const seat = await jukuSeatOf(userId, r.stripe_price_id).catch(() => null);
        return { juku: true, kyokaSeat: seat?.role === "kyoka" };
      })
      .catch(() => ({ juku: false, kyokaSeat: false })),
  ]);
  const shareUrl = shareToken ? `${SITE_URL}/parent-view/${shareToken}` : null;
  return (
    <Hub
      plan={entitlement.plan}
      entitlement={entitlement}
      applications={applications}
      shareUrl={shareUrl}
      juku={jukuState.juku}
      kyokaSeat={jukuState.kyokaSeat}
    />
  );
}

// ------------------------------------------------------------------
// ログイン後ハブ
// ------------------------------------------------------------------

function Hub({
  plan,
  entitlement,
  applications,
  shareUrl,
  juku,
  kyokaSeat,
}: {
  plan: "free" | "pro" | "max";
  entitlement: Awaited<ReturnType<typeof getEntitlement>>;
  applications: Application[];
  shareUrl: string | null;
  /** 塾・教室の招待コードで使っている人か */
  juku: boolean;
  /** 教室版の「教科の席」で使っている人か（個人向けの有料プランの案内を出さない） */
  kyokaSeat: boolean;
}) {
  const periodEnd = formatDate(entitlement.currentPeriodEnd);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16 sm:py-20">
      <CheckoutIntentHandler />
      <PurchaseWelcome />
      <CheckoutSuccessTracker />
      <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">
        アオハルOS
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
        マイページ
      </h1>

      {juku && (
        <Link
          href="/juku/home"
          className="mt-6 flex min-h-[60px] items-center justify-between gap-3 rounded-2xl border-2 border-[#15172B] bg-[#FFE45C] px-5 py-3 text-[#15172B] no-underline"
        >
          <span>
            <span className="block text-xs font-bold">塾・教室の招待コードで使っている人へ</span>
            <span className="block text-base font-bold">塾・教室の生徒のページを開く</span>
          </span>
          <span aria-hidden="true" className="text-lg font-bold">
            →
          </span>
        </Link>
      )}

      <LearnResumeCard topics={resumeTopics()} />

      <ApplicationBoard applications={applications} />

      <ParentShareCard shareUrl={shareUrl} />

      {/* メールや添削画面の「料金とプラン」(/#pricing) は、ログイン中はここへ飛ぶ */}
      <section id="pricing" className="mt-10 scroll-mt-20 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-slate-500">現在のプラン</p>
            <p className="mt-1 text-xl font-bold text-slate-900">
              {kyokaSeat ? "塾・教室の招待コード" : `${PLAN_LABEL[plan]}プラン`}
            </p>
            {entitlement.status !== "active" && plan !== "free" && (
              <p className="mt-1 text-xs font-bold text-amber-600">
                状態: {STATUS_LABEL[entitlement.status] ?? entitlement.status}
              </p>
            )}
            {entitlement.cancelAtPeriodEnd && periodEnd && (
              <p className="mt-1 text-xs text-slate-500">
                {periodEnd} をもって自動更新が停止します。
              </p>
            )}
            {!entitlement.cancelAtPeriodEnd && periodEnd && plan !== "free" && (
              <p className="mt-1 text-xs text-slate-500">
                次回更新日: {periodEnd}
              </p>
            )}
          </div>
          {!kyokaSeat && <PlanActions plan={plan} />}
        </div>
        {plan === "free" && !kyokaSeat && (
          <SeasonPassOffer location="hub_pricing" lead="受験生は、出願・面接が終わるまで月額ではなく1回払いで全部使えるパスがおすすめです。" />
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-bold text-slate-900">利用できるアプリ</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {APPS.map((app) => {
            const hasAccess = entitlement.hasAccess(app.key);
            return (
              <div
                key={app.key}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{app.icon}</span>
                    <span className="text-sm font-bold text-slate-900">
                      {app.name}
                    </span>
                    {hasAccess ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                        利用可能
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                        お試し利用可
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {app.description}
                  </p>
                </div>
                <a
                  href={app.url}
                  className="mt-4 inline-flex w-fit items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-indigo-500"
                >
                  アプリを開く →
                </a>
              </div>
            );
          })}
        </div>
        {kyokaSeat && (
          <p className="mt-4 text-xs text-slate-500">
            塾・教室の招待コードで使っています。教科の学習は「塾・教室の生徒のページ」から進めます。上のアプリは、毎月決まった回数まで使えます。使い方は、先生に聞いてください。
          </p>
        )}
        {plan === "free" && !kyokaSeat && (
          <p className="mt-4 text-xs text-slate-500">
            Freeプランでは、テンサクンの添削レポート(月2本)、メンサツの評価レポート(月1回)、しぼりゆの構成案(月1回)など、各アプリの「結果」まで無料でお試しいただけます。その他のアプリは月3回まで。上限に達した場合はProプランへのアップグレードをご案内します。
          </p>
        )}
        {plan === "pro" && (
          <p className="mt-4 text-xs text-slate-500">
            Proプランの対象外アプリも、各アプリ月3回まで無料でお試しいただけます。全アプリを回数制限なく使うには、{TOP_PLAN}をご利用ください。
          </p>
        )}
      </section>

      <footer className="mt-16 text-xs text-slate-400">
        <Link href="/legal/tokushoho" className="underline underline-offset-2 hover:text-slate-600">
          特定商取引法に基づく表記
        </Link>
      </footer>
    </main>
  );
}

// ------------------------------------------------------------------
// ログイン前LP
// ------------------------------------------------------------------

function LandingPage() {
  // 2027-01-02：新しい表紙（メインコピー「人は何者にでもなれる。勉強をすべての人へ」）。中身は components/landing/HomeTop.tsx。
  //   季節（12月29日〜3月15日は入試の直前。lib/toc/season.ts）で、上の帯と「入試の直前」の欄が出る。
  // 前の表紙（2026-10 リニューアル。components/landing/Landing.tsx）は、lib/toc/flags.ts の homeMission を false にするともどる。確認用は /top/v2
  const season = TOC_LIVE.homeSeason ? homeSeason() : "sogo";
  if (!TOC_LIVE.homeMission) return <Landing season={season} pricing={TOC_LIVE.pricing} />;
  // 検索に伝える、サイトと会社のこと（事実だけ）
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "アオハルOS", description: HOME_DESCRIPTION, inLanguage: "ja", publisher: { "@id": `${SITE_URL}/#org` } },
      { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "株式会社ブルースプリング", url: "https://bluespring.co.jp/" },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeTop season={season} />
    </>
  );
}
