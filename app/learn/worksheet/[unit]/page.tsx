import { seasonOgImages } from "@/lib/season/og";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { SHEET_CHECKS, SHEET_MISTAKES, Worksheet } from "@/components/worksheet/Sheet";
import { LECTURES, getLecture, lectureUnitInfo } from "@/lib/lecture";
import { matomeSetOf } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { tokiOfUnit } from "@/lib/course/tokiGrades";
import { buildCloze } from "@/lib/worksheet/cloze";

// /learn/worksheet/<単元id>：単元ごとの「穴うめワークシート」（2026-12-19 流入づくり F3）。872単元。
// 単元データ（本文の重要語・確認の問い・よくあるまちがい）を紙1枚の形に並べるだけで、新しい事実は足さない。
// SEASON_PUBLIC が false のあいだは確認用（noindex・サイトマップなし・ほかのページからリンクなし）。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return LECTURES.map((l) => ({ unit: l.unit }));
}
export const dynamicParams = false;

function facts(unit: string) {
  const lec = getLecture(unit);
  if (!lec) return undefined;
  const info = lectureUnitInfo(unit);
  const set = matomeSetOf(unit);
  const name = info?.name ?? unit;
  const cloze = buildCloze(lec);
  return {
    lec,
    set,
    name,
    cloze,
    /** 題名に使う 学年・科目（例：小5理科、中学社会（歴史）、生物基礎） */
    course: set?.name ?? (info ? `${info.level}${info.subject}` : ""),
    label: info ? `${info.level}・${info.subject}` : "",
    checks: Math.min(lec.check.length, SHEET_CHECKS),
    mistakes: Math.min(lec.mistakes.length, SHEET_MISTAKES),
  };
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  const f = facts(unit);
  if (!f) return {};
  const url = `${SITE}/learn/worksheet/${unit}`;
  const title = `${f.name} プリント｜${f.course}の穴うめ・確認問題（答えつき・無料で印刷）｜アオハルラーン`;
  const description = `${f.course}「${f.name}」の無料プリントです。重要語の穴うめ${f.cloze.length}問、確認の問い${f.checks}問、まちがい直し${f.mistakes}問。答えつきで、そのまま印刷できます。登録はいりません。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("worksheet", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ unit: string }> }) {
  const { unit } = await params;
  const f = facts(unit);
  if (!f) notFound();
  const { lec, set, name, cloze } = f;
  const i = set ? set.units.findIndex((u) => u.id === unit) : -1;
  const url = `${SITE}/learn/worksheet/${unit}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${name}のプリント`,
      description: `${f.course}「${name}」の穴うめ・確認問題のプリント（答えつき）。`,
      url,
      inLanguage: "ja",
      learningResourceType: "ワークシート",
      isAccessibleForFree: true,
      educationalLevel: lectureUnitInfo(unit)?.level,
      about: { "@type": "Thing", name },
      isBasedOn: `${SITE}/learn/lecture/${unit}`,
      publisher: { "@type": "Organization", name: "株式会社ブルースプリング", url: SITE },
      isPartOf: { "@type": "WebSite", name: "アオハルラーン", url: `${SITE}/learn` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "プリント", item: `${SITE}/learn/worksheet` },
        { "@type": "ListItem", position: 3, name: `${name}のプリント`, item: url },
      ],
    },
  ];
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/worksheet", label: "プリント" }, { label: name }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Worksheet
        lec={lec}
        name={name}
        label={f.label}
        kids={unit.startsWith("e-")}
        cloze={cloze}
        set={set}
        prev={set && i > 0 ? set.units[i - 1] : undefined}
        next={set && i >= 0 ? set.units[i + 1] : undefined}
        toki={tokiOfUnit(unit) ?? undefined}
      />
    </LearnShell>
  );
}
