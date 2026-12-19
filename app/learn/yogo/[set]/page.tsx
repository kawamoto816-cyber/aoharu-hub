import { seasonOgImages } from "@/lib/season/og";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { PrintButton } from "@/components/station/PrintButton";
import { SeasonLand } from "@/components/season/SeasonLand";
import { getLecture } from "@/lib/lecture";
import { getMatomeSet, matomeHref, matomeTestHref } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { yogoOf, yogoSets, YOGO_MIN } from "@/lib/yogo";
import { yogoCardsHref } from "@/lib/yogo/cards";

// /learn/yogo/<set>：学年・科目ごとの用語集（2026-12-19 流入づくり 第2便 G2）。
// 単元の本文にある「〜を◯◯といいます」の文だけを取り出して並べる（lib/yogo）。新しい説明は書かない。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return yogoSets().map((s) => ({ set: s.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }): Promise<Metadata> {
  const set = getMatomeSet((await params).set);
  if (!set) return {};
  const terms = yogoOf(set);
  const url = `${SITE}/learn/yogo/${set.id}`;
  const title = `${set.name}の用語集｜${terms.length}語の意味を、授業の言葉でたしかめる（無料・印刷できる）｜アオハルラーン`;
  const description = `${set.name}の重要語${terms.length}語（${terms.slice(0, 4).map((t) => t.plain).join("・")}など）の意味を、単元の順にならべました。それぞれ、図解の授業のページへ進めます。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("yogo", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ set: string }> }) {
  const set = getMatomeSet((await params).set);
  if (!set) notFound();
  const terms = yogoOf(set);
  if (terms.length < YOGO_MIN) notFound();
  const kids = set.level === "sho";
  const url = `${SITE}/learn/yogo/${set.id}`;
  const units = set.units.map((u) => ({ ...u, terms: terms.filter((t) => t.unit === u.id) })).filter((u) => u.terms.length);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: `${set.name}の用語集`,
      url,
      inLanguage: "ja",
      hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.plain, description: t.text.replace(/《[^》]*》/g, "").replace(/｜/g, ""), url: `${SITE}/learn/lecture/${t.unit}` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "用語集", item: `${SITE}/learn/yogo` },
        { "@type": "ListItem", position: 3, name: `${set.name}の用語集`, item: url },
      ],
    },
  ];
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/yogo", label: "用語集" }, { label: set.name }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="yogo_view" id={set.id} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8] print:text-[#15172B]">
        用語集　{set.levelName}・{set.subject}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight print:text-[20px]">
        <Rich text={`${set.nameRuby ?? set.name}の${kids ? "用語集《ようごしゅう》" : "用語集"}`} />
      </h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55] print:hidden">
        <Rich
          text={
            kids
              ? `授業《じゅぎょう》に 出《で》てくる 大事《だいじ》な ことば ${terms.length}語《ご》の 意味《いみ》を、単元《たんげん》の 順《じゅん》に ならべました。説明《せつめい》は、授業《じゅぎょう》の ページの 文《ぶん》です。`
              : `授業に出てくる重要語${terms.length}語の意味を、単元の順にならべました。説明は、図解の授業のページにある文です。`
          }
        />
      </p>
      <p className="m-0 mt-1 hidden text-[11px] text-[#3A3D55] print:block">アオハルラーン　app.bluespring.co.jp/learn/yogo/{set.id}</p>
      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="yogo_print" id={set.id} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <Link href={yogoCardsHref(set.id)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <Rich text={kids ? "暗記《あんき》カードで おぼえる　→" : "暗記カードでおぼえる　→"} />
        </Link>
      </div>

      {units.map((u) => (
        <section key={u.id} className="mt-6 print:mt-3">
          <h2 className="m-0 text-[16px] font-black print:text-[12.5px]">
            <Link href={`/learn/lecture/${u.id}`} className="text-[#15172B] underline decoration-[#C9C6B4] underline-offset-4 print:no-underline">
              <Rich text={getLectureName(u.id) ?? u.name} />
            </Link>
          </h2>
          <dl className="m-0 mt-2 grid gap-2 print:gap-1">
            {u.terms.map((t) => (
              <div key={t.plain} id={encodeURIComponent(t.plain)} className="break-inside-avoid rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 print:rounded-none print:border-0 print:border-b print:border-[#ccc] print:px-0 print:py-1">
                <dt className="text-[15.5px] font-black print:text-[12px]">
                  <Rich text={t.term} />
                  <span className="ml-1 text-[12px] font-bold text-[#3A3D55] print:text-[10px]">とは</span>
                </dt>
                <dd className={`m-0 mt-0.5 text-[14px] text-[#15172B] print:text-[11px] ${kids ? "leading-[2.1] print:leading-[1.9]" : "leading-relaxed"}`}>
                  <Rich text={t.text} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2 print:hidden">
        <Link href={matomeHref(set.id)} className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>{set.name}のまとめ（要点3行ずつ）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href={yogoCardsHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>{set.name}の暗記カード（めくって覚える・折って作るカードを印刷）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href={matomeTestHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>{set.name} 一問一答テスト</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/yogo" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          用語集の一覧（小学校・中学校・高校）
        </Link>
      </nav>
    </LearnShell>
  );
}

function getLectureName(unit: string) {
  return getLecture(unit)?.nameRuby;
}
