import type { Metadata } from "next";
import { Landing } from "@/components/landing/Landing";

// /top/v2：表紙（/）の「入試の直前」の形と、場面で見せる料金の確認用（2026-12-28）。
// じゅんさんが本番で目で見て OK を出したら、lib/toc/flags.ts の TOC_LIVE.homeSeason・pricing を true にして、表紙を切りかえる
// （homeSeason は、1月1日〜3月15日だけ入試の直前になる。lib/toc/season.ts）。
// それまでは検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。ログインしていても、この見本が出る。申し込みのボタンは本物。

// 「あと何日」と、売っている場面は日付で変わるので、開くたびに作る
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "表紙（入試の直前の形・場面で見せる料金の確認用）｜アオハルOS",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://app.bluespring.co.jp/" },
};

export default function TopV2Page() {
  return <Landing season="nyushi" pricing preview />;
}
