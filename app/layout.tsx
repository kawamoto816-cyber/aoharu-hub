import type { Metadata } from "next";
import { SignUpTracker } from "@/components/SignUpTracker";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  UserButton,
  SignOutButton,
} from "@clerk/nextjs";
import Script from "next/script";
import { jaJP } from "@clerk/localizations";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { UpgradeModalProvider } from "@/components/UpgradeModal";
import { SeasonEarlyBanner } from "@/components/billing/SeasonEarlyBanner";
import { BillingPortalLink } from "@/components/BillingPortalLink";
import { AccountCorner } from "@/components/AccountCorner";
import { RefCapture } from "@/components/billing/RefCapture";
import { LearnLogSync } from "@/components/station/LearnLogSync";
import { ScoreSync } from "@/components/juku/ScoreSync";
import { PlusSync } from "@/components/plus/PlusSync";
import { TOC_LIVE } from "@/lib/toc/flags";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE = "アオハルOS";
// 2027-01-02：いまの中身に合わせた（前は、総合型選抜・就活・転職のAIアプリ群の説明だった）。表紙（/）の題と説明は app/page.tsx にある。
const SITE_DESCRIPTION =
  "アオハルOS — 人は何者にでもなれる。勉強をすべての人へ。小学校から高校までの図解の授業・模試と、志望理由書・小論文の添削と面接の練習ができるAI。授業は登録なしで読めます（無料。一部の機能は有料）。";
const SITE_URL = "https://app.bluespring.co.jp";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  // OGP / Twitter Card: X・LINE・Facebook・Slack等でURLをシェアした際に
  // リンクプレビューカードとして表示される情報。画像は public/og-top.png
  // (2027-01-02 から。メインコピー「人は何者にでもなれる。勉強をすべての人へ」の入ったカード。前の画像は public/og-image.png に残している)。
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_TITLE,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/og-top.png",
        width: 1200,
        height: 630,
        alt: "アオハルOS — 人は何者にでもなれる。勉強をすべての人へ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-top.png"],
  },
  // Google Search Console の所有権確認用メタタグ (削除すると確認が外れる)
  verification: {
    google: "SOkaKAbKZHbpq9vaoC0sWxBSAOoS-VommIZtaKD8qt8",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // 登録・ログイン画面は日本語で表示する (2026-10: 英語の「Create your account」のままで、
  // 14日間で登録ボタンが16回押されて登録0件だったため)
  return (
    <ClerkProvider localization={jaJP} signInForceRedirectUrl="/" signUpForceRedirectUrl="/">
      <html
        lang="ja"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-white text-slate-900">
          <SeasonEarlyBanner />
          <SignUpTracker />
          <RefCapture />
          <LearnLogSync />
          <ScoreSync />
          {/* プラスルームの「セーブ」（公開の前は、管理者が /plus を開いた端末でだけ動く。components/plus/PlusSync.tsx） */}
          <PlusSync live={TOC_LIVE.plusRoom} />
          {/* GA4計測タグ(gtag.js): コンバージョン計測(sign_up_click / begin_checkout /
              purchase)の土台。ページの見た目には一切影響しない。 */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              // 社内の閲覧を集計から外す: /admin・/internal を開いたブラウザは以後計測しない
              // (?ga_internal=off で解除)。管理画面の閲覧が「閲覧の多いページ」上位に混ざっていたため。
              try {
                var p = location.pathname;
                if (location.search.indexOf('ga_internal=off') >= 0) localStorage.removeItem('aoharu_internal');
                else if (p.indexOf('/admin') === 0 || p.indexOf('/internal') === 0) localStorage.setItem('aoharu_internal', '1');
                if (localStorage.getItem('aoharu_internal') === '1') window['ga-disable-${GA_MEASUREMENT_ID}'] = true;
              } catch (e) {}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `}
          </Script>
          <AccountCorner>
            <SignedOut>
              {/* モバイルでは固定表示のCTAを非表示にする:
                  ヒーロー・キャリキャラ導線・各料金プランのボタン等、
                  ページ内に既にCTAが多数あるため、狭い画面幅では
                  この固定ボタンが料金プランの申し込みボタン等と
                  重なってしまう不具合があった(sm未満のみ非表示)。 */}
              <SmartSignUpButton analyticsLocation="header" className="hidden rounded-full bg-[#1533B8] px-5 py-3 text-sm font-bold text-white shadow-[0_3px_0_#0B1F7A] transition-colors hover:bg-[#1A3BD0] sm:inline-flex">
                無料登録してはじめる
              </SmartSignUpButton>
            </SignedOut>
            <SignedIn>
              <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white/90 px-2 py-1.5 shadow-sm backdrop-blur-sm">
                <UserButton afterSignOutUrl="/" />
                <BillingPortalLink />
                {/* アイコンのメニューに気づかない利用者が多いため、明示的なログアウトボタンも置く */}
                <SignOutButton redirectUrl="/">
                  <button className="whitespace-nowrap px-2 text-[10px] font-bold text-slate-400 transition-colors hover:text-rose-600">
                    ログアウト
                  </button>
                </SignOutButton>
              </div>
            </SignedIn>
          </AccountCorner>
          <UpgradeModalProvider>{children}</UpgradeModalProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
