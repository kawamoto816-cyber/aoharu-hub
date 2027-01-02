import type { Metadata } from "next";
import { Landing } from "@/components/landing/Landing";

// /top/v2：前の表紙（2027-01-02 まで。総合型選抜・学校推薦型選抜の添削が主役）。
// 2027-01-02 に、表紙（/）を新しい形（components/landing/HomeTop.tsx。メインコピー「人は何者にでもなれる。勉強をすべての人へ」）にしたので、
// ここは、前の形を見くらべるために残している（lib/toc/flags.ts の homeMission を false にすると、表紙がこの形にもどる）。
// もとは、表紙の「入試の直前」の形と、場面で見せる料金の確認用だった（2026-12-28）。
// じゅんさんが本番で目で見て OK を出したら、lib/toc/flags.ts の TOC_LIVE.homeSeason・pricing を true にして、表紙を切りかえる
// （homeSeason は、1月1日〜3月15日だけ入試の直前になる。lib/toc/season.ts）。
// それまでは検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。ログインしていても、この見本が出る。申し込みのボタンは本物。

// 「あと何日」と、売っている場面は日付で変わるので、開くたびに作る
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "前の表紙（2027年1月2日まで。見くらべる用）｜アオハルOS",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://app.bluespring.co.jp/" },
};

export default function TopV2Page() {
  return <Landing season="nyushi" pricing preview />;
}
