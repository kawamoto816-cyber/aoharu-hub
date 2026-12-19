import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HyakuninTestPage } from "@/components/hyakunin/TestPage";
import { LearnShell } from "@/components/learn/LearnShell";
import { POEMS } from "@/lib/hyakunin/data";
import { HT_HOME, HT_RANGES, getHtRange, htRangeHref } from "@/lib/hyakunin/test";
import { seasonOgImages } from "@/lib/season/og";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/hyakunin-isshu/test/<範囲>：百人一首の暗記テスト（1〜10番、11〜20番 … と、1〜20番、21〜40番 …）（2026-12-20 第5便 M1）。
// はじめは「上の句を見て下の句を書く」形で出す。形・文字・順番は画面で切りかえられる。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return HT_RANGES.map((r) => ({ range: r.key }));
}
export const dynamicParams = false;

const firstKu = (n: number) => POEMS.find((p) => p.n === n)?.kami.split(" ")[0] ?? "";
const poetOf = (n: number) => POEMS.find((p) => p.n === n)?.poet ?? "";

export async function generateMetadata({ params }: { params: Promise<{ range: string }> }): Promise<Metadata> {
  const r = getHtRange((await params).range);
  if (!r) return {};
  const url = `${SITE}${htRangeHref(r.key)}`;
  const title = `百人一首テスト ${r.from}〜${r.to}番｜下の句・上の句・作者の暗記テストを印刷（答えつき・無料）｜アオハルラーン`;
  const description = `小倉百人一首 ${r.from}〜${r.to}番（${r.from}番 ${poetOf(r.from)}「${firstKu(r.from)}」〜${r.to}番 ${poetOf(r.to)}「${firstKu(r.to)}」）の暗記テストです。上の句を見て下の句を書く形のほか、上の句・作者・全部を書く形にも切りかえられます。答えのページつきで A4 に印刷できます。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("hyakunin", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ range: string }> }) {
  const r = getHtRange((await params).range);
  if (!r) notFound();
  const url = `${SITE}${htRangeHref(r.key)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "百人一首 一覧", item: `${SITE}/learn/hyakunin-isshu` },
      { "@type": "ListItem", position: 3, name: "百人一首テスト メーカー", item: `${SITE}${HT_HOME}` },
      { "@type": "ListItem", position: 4, name: `${r.from}〜${r.to}番`, item: url },
    ],
  };
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/hyakunin-isshu", label: "百人一首" }, { href: HT_HOME, label: "テスト" }, { label: `${r.from}〜${r.to}番` }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HyakuninTestPage
        from={r.from}
        to={r.to}
        path={htRangeHref(r.key)}
        id={r.key}
        h1={`百人一首テスト ${r.from}〜${r.to}番`}
        lead={`小倉百人一首の${r.from}〜${r.to}番（${r.to - r.from + 1}首）の暗記テストです。はじめは、上の句を見て下の句を書く形です。上の句・作者・全部を書く形にも切りかえられます。答えのページつきで印刷できます。登録なし・無料です。`}
      />
    </LearnShell>
  );
}
