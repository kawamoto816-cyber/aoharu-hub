import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { YogoCards } from "@/components/yogo/Cards";
import { getMatomeSet, matomeHref, matomeTestHref } from "@/lib/matome/sets";
import { seasonOgImages } from "@/lib/season/og";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { YOGO_MIN, yogoHref, yogoSets } from "@/lib/yogo";
import { yogoCards, yogoCardsHref } from "@/lib/yogo/cards";

// /learn/yogo/<set>/cards：用語の暗記カード（2026-12-20 第5便 L4）。
// 用語集（/learn/yogo/<set>）と同じ文を使い、用語のところを（　　　）にして表、用語を裏にする。新しい説明は書かない。
// 画面でめくって覚える。印刷すると、切って折る紙のカードになる。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return yogoSets().map((s) => ({ set: s.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }): Promise<Metadata> {
  const set = getMatomeSet((await params).set);
  if (!set) return {};
  const cards = yogoCards(set);
  const url = `${SITE}${yogoCardsHref(set.id)}`;
  const title = `${set.name}の暗記カード｜重要語${cards.length}語をめくって覚える・折って作るカードを印刷（無料）｜アオハルラーン`;
  const description = `${set.name}の重要語${cards.length}語（${cards.slice(0, 4).map((c) => c.plain).join("・")}など）の暗記カードです。スマホでめくって覚えられ、A4 に印刷して折ると紙のカードにもなります。説明は、図解の授業のページにある文です。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("yogo", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ set: string }> }) {
  const set = getMatomeSet((await params).set);
  if (!set) notFound();
  const cards = yogoCards(set);
  if (cards.length < YOGO_MIN) notFound();
  const kids = set.level === "sho";
  const path = yogoCardsHref(set.id);
  const url = `${SITE}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "用語集", item: `${SITE}/learn/yogo` },
      { "@type": "ListItem", position: 3, name: `${set.name}の用語集`, item: `${SITE}${yogoHref(set.id)}` },
      { "@type": "ListItem", position: 4, name: "暗記カード", item: url },
    ],
  };
  const row = "flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline";
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/yogo", label: "用語集" }, { href: yogoHref(set.id), label: set.name }, { label: "暗記カード" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="yogo_cards_view" id={set.id} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          暗記カード　{set.levelName}・{set.subject}
        </p>
        <h1 className="m-0 mt-1 text-balance text-[26px] font-black leading-tight">
          <Rich text={`${set.nameRuby ?? set.name}の${kids ? " 暗記《あんき》カード" : "暗記カード"}`} />
        </h1>
        <p className={`m-0 mt-2 text-[15px] text-[#3A3D55] ${kids ? "leading-[2]" : "leading-relaxed"}`}>
          <Rich
            text={
              kids
                ? `大事《だいじ》な ことば ${cards.length}語《ご》の カードです。カードを おすと、答《こた》えが 出《で》ます。「おぼえた」「もう一度《いちど》」で 分《わ》けながら 進《すす》めましょう。`
                : `${set.name}の重要語${cards.length}語のカードです。カードをおすと、答えが出ます。「おぼえた」「もう一度」で分けながら進めましょう。説明は、図解の授業のページにある文です。`
            }
          />
        </p>
      </div>

      <div className="mt-5 print:mt-0">
        <YogoCards setId={set.id} setName={set.nameRuby ?? set.name} kids={kids} cards={cards} path={path} />
      </div>

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2 print:hidden">
        <SendRow path={path} text={`${set.name}の暗記カード（重要語${cards.length}語）`} place="yogo_cards" kids={kids} />
        <Link href={yogoHref(set.id)} className={row}>
          <span>{set.name}の用語集（{cards.length}語の意味を一覧で）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href={matomeTestHref(set.id)} className={row}>
          <span>{set.name} 一問一答テスト</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href={matomeHref(set.id)} className={row}>
          <span>{set.name}のまとめ（要点3行ずつ）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/yogo" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          用語集の一覧（小学校・中学校・高校）
        </Link>
      </nav>
    </LearnShell>
  );
}
