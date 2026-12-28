import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JISHU_META } from "@/lib/station/brand-meta";
import { TOC_LIVE } from "@/lib/toc/flags";

// ラーニングステーション。入口（/station）・学習便のご案内・アオハルームは検索に出す（2026-11-23 代表の公開OK）。
// ここは「既定は noindex」のまま。実験室・サークル・教壇など準備中の試作は、この既定で検索に出ない。
// 検索に出すページは、各 page.tsx で robots: { index: true } を置く。
// description を置かないと、サイト全体の説明文（app/layout.tsx）がそのまま出てしまうので、駅の内容に合う文をここで決める。
// 新しい名前（アオハル オンライン自習室）に切りかえたあとは、lib/station/brand-meta.ts の題と説明文になる。
export const metadata: Metadata = TOC_LIVE.jishushitsu ? { ...JISHU_META, robots: { index: false, follow: false } } : {
  title: "アオハルステーション｜ラーニングトレインと無料の自習室｜アオハルラーン",
  description:
    "行き先のない勉強は、もうおしまい。学びは無料、学ぶ場と時間に会費がかかる学習の駅「アオハルステーション」。決まった時刻にオンライン自習室に集まる「アオハル ラーニングトレイン」（通称ラートレ・旧称 学習便。次は春休みと新学期）と、無料の自習室「アオハルーム」があります。",
  openGraph: {
    title: "アオハルステーション｜行き先のない勉強は、もうおしまい。",
    description: "時刻表のある列車「ラーニングトレイン」、無料の自習室「アオハルーム」、学んだ記録が残る「アオハルパスポート」。行き先に合わせて、のりばをえらべる学習の駅です。",
    url: "https://app.bluespring.co.jp/station",
    images: [{ url: "/og-station.png", width: 1200, height: 630, alt: "アオハルステーション：行き先のない勉強は、もうおしまい。" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-station.png"] },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
