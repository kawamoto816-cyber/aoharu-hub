import type { Metadata } from "next";
import { ParentsV2 } from "@/components/parents/ParentsV2";

// /parents/v2：「保護者の方へ」の新しい形の確認用（2026-12-28）。
// じゅんさんが本番で目で見て OK を出したら、lib/toc/flags.ts の TOC_LIVE.parents を true にして /parents を切りかえる。
// それまでは検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。切りかえたあとは、このページは /parents と同じ中身になる。

// 受験シーズンパスの早割（日付で値段が変わる）と、売っている期間で出る場面が変わるので、1時間ごとに作り直す
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "保護者の方へ（新しい形の確認用）｜アオハルOS",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://app.bluespring.co.jp/parents" },
};

export default function ParentsV2Page() {
  return <ParentsV2 preview />;
}
