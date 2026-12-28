import type { Metadata } from "next";
import { SeasonPassPage } from "@/components/billing/SeasonPassPage";
import { SEASON_ENDS_LABEL } from "@/lib/aoharu-entitlements/config/season-price";
import { TOC_LIVE } from "@/lib/toc/flags";

// /season：受験シーズンパスの1枚ページ。
// しぼりゆ・メンサツ（別のアプリ）で無料枠を使い切った人が ?from=<アプリ> つきで来る。
// 買うボタンは SeasonPassOffer（ログインしていなければ登録 → トップで自動的に支払い画面へ）。
// 早割の値段は日付で変わる（このページは ?from を読むので毎回作る）。
// 中身は components/billing/SeasonPassPage.tsx。料金を場面で見せる形への切りかえは lib/toc/flags.ts の pricing（確認用 /season/v2）。

export const metadata: Metadata = {
  title: "受験シーズンパス｜志望理由書・小論文の添削と面接練習が出願まで使い放題｜アオハルOS",
  description: `志望理由書・小論文の添削、構成づくり、AI面接官との面接練習が${SEASON_ENDS_LABEL}まで使い放題。1回払い・自動更新なし。`,
  alternates: { canonical: "https://app.bluespring.co.jp/season" },
};

export default async function SeasonPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  return <SeasonPassPage from={from} scene={TOC_LIVE.pricing} />;
}
