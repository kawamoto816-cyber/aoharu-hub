import type { Metadata } from "next";
import { HomeTop } from "@/components/landing/HomeTop";

// /top/v3：表紙（/）の、入試の直前ではない時期（3月16日〜12月28日。lib/toc/season.ts）の形を見るためのページ（2027-01-02）。
// 表紙は日付で切りかわるので、いま（12月29日〜3月15日）は、この形を / では見られない。上の帯・「入試の直前」の欄・スマホの下のボタンがちがう。
// 検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。ログインしていても、この見本が出る。ボタンは本物。

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "表紙（入試の直前ではない時期の形・確認用）｜アオハルOS",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://app.bluespring.co.jp/" },
};

export default function TopV3Page() {
  return <HomeTop season="sogo" />;
}
