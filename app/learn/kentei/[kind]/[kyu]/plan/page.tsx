import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { KenteiPlanner } from "@/components/course/KenteiPlanner";
import { KENTEI_KINDS, KENTEI_LEVELS, KENTEI_NOTE, calcRange, findKentei } from "@/lib/kentei";
import { hasSugakuKoTest } from "@/lib/kentei/test";
import { KENTEI_DAYS } from "@/lib/course/kentei";

// /learn/kentei/<種類>/<級>/plan：検定コース（30日の計画。2026-12-16 戦略キュー S33）。
// 級のページの教材を30日に割りふる。協会の公式の教材ではない。合格をうけあう言い方はしない。
// 新しいページなので、本番で目で確かめるまで検索には出さない（noindex・robots・級のページからはまだリンクしない）。

export function generateStaticParams() {
  return KENTEI_LEVELS.map((l) => ({ kind: l.kind, kyu: l.kyu }));
}
export const dynamicParams = false;

type P = { params: Promise<{ kind: string; kyu: string }> };

const hasTest = (l: NonNullable<ReturnType<typeof findKentei>>) => (l.kind !== "sugaku" && !l.noTest) || !!calcRange(l) || hasSugakuKoTest(l);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { kind, kyu } = await params;
  const l = findKentei(kind, kyu);
  if (!l) return {};
  const head = l.kind === "sugaku" ? l.name : `${KENTEI_KINDS[l.kind].name}${l.name}`;
  return { title: `${head}の${KENTEI_DAYS}日コース（確認用）｜アオハルラーン`, robots: { index: false, follow: false } };
}

export default async function KenteiPlanPage({ params }: P) {
  const { kind, kyu } = await params;
  const l = findKentei(kind, kyu);
  if (!l) notFound();
  const K = KENTEI_KINDS[l.kind];
  const head = l.kind === "sugaku" ? l.name : `${K.name}${l.name}`;
  const base = `/learn/kentei/${l.kind}/${l.kyu}`;
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/kentei", label: "検定" }, { href: base, label: head }, { label: `${KENTEI_DAYS}日コース` }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">コース</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">{head}の{KENTEI_DAYS}日コース</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        {l.meyasu}。{head}の範囲に合わせた教材を、1日1つずつ{KENTEI_DAYS}日に並べました。{hasTest(l) ? "1週間ごとに練習テストで、できているかをたしかめます。" : ""}
      </p>
      <KenteiPlanner id={`${l.kind}-${l.kyu}`} links={l.links} testHref={hasTest(l) ? `${base}/test` : null} gap={l.gap} />
      <p className="m-0 mt-6 text-[12px] leading-relaxed text-[#3A3D55]">{KENTEI_NOTE(l.kind)}</p>
    </LearnShell>
  );
}
