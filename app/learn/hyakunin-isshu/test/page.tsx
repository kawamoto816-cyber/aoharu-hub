import type { Metadata } from "next";
import { HyakuninTestPage } from "@/components/hyakunin/TestPage";
import { LearnShell } from "@/components/learn/LearnShell";
import { HT_HOME } from "@/lib/hyakunin/test";
import { seasonOgImages } from "@/lib/season/og";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/hyakunin-isshu/test：百人一首の暗記テストメーカー（2026-12-20 第5便 M1）。
// 番号の範囲と形をえらんで、テストと答えを印刷する。冬休みの宿題・1月の百人一首のテストやかるた大会の前の入口。

const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}${HT_HOME}`;
const TITLE = "百人一首テスト メーカー｜番号の範囲をえらんで暗記テストを印刷（下の句・上の句・作者／答えつき・無料）｜アオハルラーン";
const DESCRIPTION = "小倉百人一首の暗記テストを、番号の範囲（1〜10番、1〜20番など）と形（下の句を書く・上の句を書く・作者を書く・はじめの句から全部を書く）をえらんで作れます。答えのページつきで A4 に印刷でき、同じテストをリンクで渡せます。冬休みの宿題や、百人一首のテスト・かるた大会の前に。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: seasonOgImages("hyakunin", TITLE) },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "百人一首 一覧", item: `${SITE}/learn/hyakunin-isshu` },
      { "@type": "ListItem", position: 3, name: "百人一首テスト メーカー", item: PAGE_URL },
    ],
  };
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/hyakunin-isshu", label: "百人一首" }, { label: "テスト" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HyakuninTestPage
        from={1}
        to={10}
        path={HT_HOME}
        id="index"
        h1="百人一首テスト メーカー"
        lead="番号の範囲と、書くところ（下の句・上の句・作者・全部）をえらぶと、百人一首の暗記テストができます。答えのページつきで印刷でき、同じテストをリンクで渡すこともできます。登録なし・無料です。"
      />
    </LearnShell>
  );
}
