import { seasonOgImages } from "@/lib/season/og";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WinterLinks } from "@/components/course/WinterLinks";
import { LearnShell } from "@/components/learn/LearnShell";
import { MatomeSheet } from "@/components/matome/Sheet";
import { MATOME_SETS, getMatomeSet, type MatomeSet } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/matome/<set>：学年・科目ごとの「まとめ」（2026-12-19 流入づくり F1）。75セット。
// 単元データ（要点3行・よくあるまちがい）を1枚に並べるだけで、新しい事実は足さない。
// SEASON_PUBLIC が false のあいだは確認用（noindex・サイトマップなし・リンクなし）。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return MATOME_SETS.map((s) => ({ set: s.id }));
}
export const dynamicParams = false;

function tail(set: MatomeSet): string {
  if (set.level === "sho") return "の要点と自学ノートのネタ（無料・印刷できる）";
  if (set.level === "chu") return set.subjectKey === "bijutsu" ? "の要点（定期テストの前に）" : "の要点（定期テスト・高校入試の前に）";
  return "の要点（定期テスト・入試の前に）";
}

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }): Promise<Metadata> {
  const { set: id } = await params;
  const set = getMatomeSet(id);
  if (!set) return {};
  const n = set.units.length;
  const url = `${SITE}/learn/matome/${set.id}`;
  const title = `${set.name}のまとめ｜全${n}単元${tail(set)}｜アオハルラーン`;
  const sample = set.units.slice(0, 3).map((u) => u.name).join("・");
  const description = `${set.name}の全${n}単元（${sample}など）の要点を、3行ずつにまとめました。まちがえやすい所つき。登録なし・無料で、印刷もできます。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("matome", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ set: string }> }) {
  const { set: id } = await params;
  const set = getMatomeSet(id);
  if (!set) notFound();
  const same = MATOME_SETS.filter((s) => s.level === set.level && s.subjectKey === set.subjectKey);
  const i = same.findIndex((s) => s.id === set.id);
  const url = `${SITE}/learn/matome/${set.id}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${set.name}のまとめ`,
      description: `${set.name}の全${set.units.length}単元の要点と、まちがえやすい所のまとめ。`,
      url,
      inLanguage: "ja",
      learningResourceType: "要点のまとめ",
      isAccessibleForFree: true,
      educationalLevel: set.levelName,
      about: { "@type": "Thing", name: `${set.subject}・${set.group}` },
      publisher: { "@type": "Organization", name: "株式会社ブルースプリング", url: SITE },
      isPartOf: { "@type": "WebSite", name: "アオハルラーン", url: `${SITE}/learn` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "まとめ", item: `${SITE}/learn/matome` },
        { "@type": "ListItem", position: 3, name: `${set.name}のまとめ`, item: url },
      ],
    },
  ];
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/matome", label: "まとめ" }, { label: set.name }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <MatomeSheet set={set} prev={i > 0 ? same[i - 1] : undefined} next={i >= 0 ? same[i + 1] : undefined} />
      <WinterLinks unit={set.units[0]?.id} />
    </LearnShell>
  );
}
