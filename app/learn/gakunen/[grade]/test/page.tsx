import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GakunenTest } from "@/components/gakunen/Test";
import { LearnShell } from "@/components/learn/LearnShell";
import { GAKUNEN_GRADES, GAKUNEN_HOME, gakunenHref, gakunenName, gakunenTestCount, gakunenTestHref, getGakunen } from "@/lib/gakunen";
import { seasonOgImages } from "@/lib/season/og";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/gakunen/<学年>/test：学年まとめテスト（2026-12-20 第5便 K1）。教科ごとに5問ずつ。答えつき・印刷できる。
// 問いは単元データの確認の問いだけ（新しい問題は作っていない）。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return GAKUNEN_GRADES.map((g) => ({ grade: g.key }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const g = getGakunen((await params).grade);
  if (!g) return {};
  const q = gakunenTestCount(g);
  const url = `${SITE}${gakunenTestHref(g.key)}`;
  const subjects = [...new Set(g.sets.map((s) => s.subject))].join("・");
  const title = g.kids
    ? `${gakunenName(g)}のまとめテスト（${subjects}・全${q}問・答えつき）｜無料・印刷できる｜アオハルラーン`
    : `${gakunenName(g)}の5教科まとめテスト（全${q}問・答えつき）｜無料・印刷できる｜アオハルラーン`;
  const description = `${gakunenName(g)}（${g.label}）の${subjects}から、教科ごとに5問ずつ、全${q}問のまとめテストです。学年末や冬休みの総復習、実力テストの前の確認に。答えとわけつき。登録なし・無料で、印刷もできます。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("gakunen", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ grade: string }> }) {
  const g = getGakunen((await params).grade);
  if (!g) notFound();
  const url = `${SITE}${gakunenTestHref(g.key)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "学年ごとの総復習", item: `${SITE}${GAKUNEN_HOME}` },
      { "@type": "ListItem", position: 3, name: `${gakunenName(g)}の総復習`, item: `${SITE}${gakunenHref(g.key)}` },
      { "@type": "ListItem", position: 4, name: "まとめテスト", item: url },
    ],
  };
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: GAKUNEN_HOME, label: "学年ごとの総復習" }, { href: gakunenHref(g.key), label: g.label }, { label: "まとめテスト" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <GakunenTest g={g} />
    </LearnShell>
  );
}
