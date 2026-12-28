import type { Metadata } from "next";
import { JishuLanding } from "@/components/station/JishuLanding";

// /station/v2：「アオハル オンライン自習室」の入口の確認用（2026-12-28）。
// じゅんさんが本番で目で見て OK を出したら、lib/toc/flags.ts の TOC_LIVE.jishushitsu を true にして、/station を切りかえる。
// それまでは検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。切りかえたあとは、このページは /station と同じ中身になる。
export const metadata: Metadata = {
  title: "アオハル オンライン自習室（入口の確認用）｜アオハルラーン",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://app.bluespring.co.jp/station" },
};

export default function StationV2Page() {
  return <JishuLanding preview />;
}
