import type { Metadata } from "next";
import { SeasonPassPage } from "@/components/billing/SeasonPassPage";

// /season/v2：受験シーズンパスのページを「料金を場面で見せる形」にしたものの確認用（2026-12-28）。
// じゅんさんが本番で目で見て OK を出したら、lib/toc/flags.ts の TOC_LIVE.pricing を true にして /season を切りかえる。
// それまでは検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。申し込みのボタンは本物（押すと支払い画面へ進む）。

export const metadata: Metadata = {
  title: "受験の書類と面接の料金（新しい形の確認用）｜アオハルOS",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://app.bluespring.co.jp/season" },
};

export default async function SeasonV2Page({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  return <SeasonPassPage from={from} scene />;
}
