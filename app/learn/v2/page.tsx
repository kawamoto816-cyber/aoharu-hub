import type { Metadata } from "next";
import { LearnTopPage } from "@/components/learn/top/LearnTopPage";

// /learn/v2：アオハルラーンの表紙の新しい形「開いている本棚」の確認用（2026-12-28 じゅんさんの依頼）。
// 中身は components/learn/top。考え方は lib/learn/top.ts の頭。いまの /learn は、OK が出るまで変えない（スイッチは lib/toc/flags.ts の learnTop）。
// 検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。
// 前の案（2026-12-16 戦略キュー S52「きょうは、どこへ？」）は、ここから外した（git の c46c4d85e にある。つづきから・きょうの1冊・入試の入口は、この形に入れた）。
export const metadata: Metadata = {
  title: "アオハルラーン（新しい表紙の確認用）",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://app.bluespring.co.jp/learn" },
};

// 「きょうの1冊」は日付で変わるので、1時間ごとに作り直す
export const revalidate = 3600;

export default function LearnV2Page() {
  return <LearnTopPage place="v2_preview" />;
}
