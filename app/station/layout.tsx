import type { Metadata } from "next";
import type { ReactNode } from "react";

// ラーニングステーション。入口（/station）・学習便のご案内・アオハルームは検索に出す（2026-11-23 代表の公開OK）。
// ここは「既定は noindex」のまま。実験室・サークル・教壇など準備中の試作は、この既定で検索に出ない。
// 検索に出すページは、各 page.tsx で robots: { index: true } を置く。
// description を置かないと、サイト全体の説明文（app/layout.tsx）がそのまま出てしまうので、駅の内容に合う文をここで決める。
export const metadata: Metadata = {
  title: "アオハルステーション｜ラーニングトレインと無料の自習室｜アオハルラーン",
  description:
    "行き先のない勉強は、もうおしまい。学びは無料、学ぶ場と時間に会費がかかる学習の駅「アオハルステーション」。決まった時刻にオンライン自習室に集まる「アオハル ラーニングトレイン」（通称ラートレ・旧称 学習便。試験運用・モニター募集中）と、無料の自習室「アオハルーム」があります。",
  openGraph: {
    title: "アオハルステーション｜行き先のない勉強は、もうおしまい。",
    description: "決まった時刻にオンラインの自習室に集まり、見守り役のもとで90分学ぶ「ラーニングトレイン」。出席と学習量を、その日のうちに保護者の方へお届けします。中学生・モニター募集中。",
    url: "https://app.bluespring.co.jp/station",
    images: [{ url: "/og-learning-train.png", width: 1200, height: 630, alt: "アオハル ラーニングトレイン：「勉強しなさい」を、わたしたちが引き受けます。" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-learning-train.png"] },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
