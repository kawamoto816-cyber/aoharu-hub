import { seasonOgImages } from "@/lib/season/og";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WinterLinks } from "@/components/course/WinterLinks";
import { LearnShell } from "@/components/learn/LearnShell";
import { MatomeTest } from "@/components/matome/Test";
import { getLecture } from "@/lib/lecture";
import { MATOME_SETS, getMatomeSet, type MatomeSet } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/matome/<set>/test：学年・科目ごとの「一問一答テスト」（2026-12-19 流入づくり F2）。75セット・全2,623問。
// 問いは単元データの確認の問い（lec.check）だけ。SEASON_PUBLIC が false のあいだは確認用（noindex）。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return MATOME_SETS.map((s) => ({ set: s.id }));
}
export const dynamicParams = false;

const countOf = (set: MatomeSet) => set.units.reduce((a, u) => a + (getLecture(u.id)?.check.length ?? 0), 0);

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }): Promise<Metadata> {
  const { set: id } = await params;
  const set = getMatomeSet(id);
  if (!set) return {};
  const q = countOf(set);
  const url = `${SITE}/learn/matome/${set.id}/test`;
  const title = `${set.name} 一問一答テスト（全${q}問・答えつき）｜無料・印刷できる｜アオハルラーン`;
  const description = `${set.name}の確認の問い全${q}問を、単元の順に並べた一問一答テストです。答えとわけつき。登録なし・無料で、印刷もできます。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("matome", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ set: string }> }) {
  const { set: id } = await params;
  const set = getMatomeSet(id);
  if (!set) notFound();
  const url = `${SITE}/learn/matome/${set.id}/test`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "まとめ", item: `${SITE}/learn/matome` },
      { "@type": "ListItem", position: 3, name: `${set.name}のまとめ`, item: `${SITE}/learn/matome/${set.id}` },
      { "@type": "ListItem", position: 4, name: "一問一答テスト", item: url },
    ],
  };
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/matome", label: "まとめ" }, { href: `/learn/matome/${set.id}`, label: set.name }, { label: "一問一答" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <MatomeTest set={set} total={countOf(set)} />
      <WinterLinks unit={set.units[0]?.id} />
    </LearnShell>
  );
}
