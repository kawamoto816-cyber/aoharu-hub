import type { Metadata } from "next";
import { LearnShell } from "@/components/learn/LearnShell";
import { HajimeTutorial, type HajimeDemo } from "@/components/start/HajimeTutorial";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import { teachPickOf } from "@/lib/oshieru/pick";

// /learn/hajime：アオハルラーンの学び方を体験する5画面（2026-12-16 戦略キュー S40）。
//   あるある → 60秒の体験（ためす → ハルに教える）→ 約束 → 宣言 → 最初の1単元。AI は呼ばない（台本はレクチャーと誤解セットのデータ）。
// /start の ABC テストに D 案として入れるのは、本番で目で見て じゅんさんの OK が出てから。それまでは検索に出さない（noindex・robots・リンクなし）。

export const metadata: Metadata = {
  title: "アオハルラーンのはじめかた（確認用）",
  robots: { index: false, follow: false },
};

const DEMO_UNITS: { level: HajimeDemo["level"]; unit: string }[] = [
  { level: "sho", unit: "e-math-5-wariai" },
  { level: "chu", unit: "j-math-1-seifu" },
  { level: "ko", unit: "h-math-2-sekibun" },
];

const DEMOS: HajimeDemo[] = DEMO_UNITS.flatMap(({ level, unit }) => {
  const lec = getLecture(unit);
  const t = teachPickOf(unit);
  const info = lectureUnitInfo(unit);
  if (!lec || !t || !lec.check[0]) return [];
  return [{ level, unit, name: info?.name ?? unit, check: lec.check[0], teach: { opener: t.opener, right: t.right, why: t.why, ack: t.ack, order: t.order } }];
});

export default function HajimePage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "はじめかた" }]}>
      <HajimeTutorial demos={DEMOS} />
    </LearnShell>
  );
}
