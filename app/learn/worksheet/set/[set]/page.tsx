import { seasonOgImages } from "@/lib/season/og";
import { SendRow } from "@/components/season/SendRow";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WinterLinks } from "@/components/course/WinterLinks";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { SeasonLand } from "@/components/season/SeasonLand";
import { getLecture } from "@/lib/lecture";
import { MATOME_SETS, getMatomeSet, matomeHref, matomeTestHref, type MatomeSet } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { buildCloze } from "@/lib/worksheet/cloze";
import { YOGO_MIN, yogoHref, yogoOf } from "@/lib/yogo";

// /learn/worksheet/set/<set>：学年・科目ごとのプリント集（2026-12-19 流入づくり 第2便 G3）。75。
// 「小5 理科 プリント 無料」のような探し方の入口。単元ごとのプリントへのリンクと、各プリントの穴うめ1問めを見本として出す。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return MATOME_SETS.map((s) => ({ set: s.id }));
}
export const dynamicParams = false;

const tail = (set: MatomeSet) => (set.level === "sho" ? "家庭学習・冬休みの復習に" : set.level === "chu" ? "定期テスト・高校入試の前に" : "定期テスト・入試の前に");

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }): Promise<Metadata> {
  const set = getMatomeSet((await params).set);
  if (!set) return {};
  const n = set.units.length;
  const url = `${SITE}/learn/worksheet/set/${set.id}`;
  const title = `${set.name} プリント 無料｜全${n}単元の穴うめ・確認問題（答えつき・印刷できる）｜アオハルラーン`;
  const description = `${set.name}の全${n}単元（${set.units.slice(0, 3).map((u) => u.name).join("・")}など）のプリントを、無料で印刷できます。重要語の穴うめ・確認の問い・まちがい直しの3つで、答えつき。${tail(set)}。登録はいりません。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("worksheet", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ set: string }> }) {
  const set = getMatomeSet((await params).set);
  if (!set) notFound();
  const kids = set.level === "sho";
  const url = `${SITE}/learn/worksheet/set/${set.id}`;
  const same = MATOME_SETS.filter((s) => s.level === set.level && s.subjectKey === set.subjectKey && s.id !== set.id);
  const rows = set.units.map((u) => {
    const lec = getLecture(u.id);
    const c = lec ? buildCloze(lec) : [];
    return { u, lec, first: c[0], count: c.length };
  });
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${set.name}のプリント`,
      numberOfItems: rows.length,
      itemListElement: rows.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: `${r.u.name}のプリント`, url: `${SITE}/learn/worksheet/${r.u.id}` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "プリント", item: `${SITE}/learn/worksheet` },
        { "@type": "ListItem", position: 3, name: `${set.name}のプリント`, item: url },
      ],
    },
  ];
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/worksheet", label: "プリント" }, { label: set.name }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="worksheet_set_view" id={set.id} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        無料プリント　{set.levelName}・{set.subject}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        <Rich text={`${set.nameRuby ?? set.name}のプリント`} />
      </h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        {set.name}の全{set.units.length}単元に、1枚ずつプリントがあります。重要語の穴うめ・確認の問い・まちがい直しの3つで、答えは次のページに出ます。単元をえらんで、そのまま印刷できます（無料・登録なし）。
      </p>

      <Link href={`/learn/worksheet/set/${set.id}/print`} className="mt-4 flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
        <span>全{set.units.length}枚をまとめて印刷する</span>
        <span aria-hidden="true">→</span>
      </Link>

      <ol className="m-0 mt-5 grid list-none gap-2.5 p-0">
        {rows.map(({ u, lec, first, count }, i) => (
          <li key={u.id}>
            <Link href={`/learn/worksheet/${u.id}`} className="block rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5 text-[#15172B] no-underline">
              <span className="flex items-center justify-between gap-2">
                <span className="text-[16px] font-black leading-snug">
                  <span className="mr-1.5 text-[#1533B8]">{i + 1}.</span>
                  <Rich text={lec?.nameRuby ?? u.name} />
                </span>
                <span aria-hidden="true" className="shrink-0 font-black text-[#1533B8]">→</span>
              </span>
              {first && (
                <span className={`mt-1.5 block text-[13px] text-[#3A3D55] ${kids ? "leading-[2.1]" : "leading-relaxed"}`}>
                  <span className="mr-1 text-[11.5px] font-black text-[#1533B8]">穴うめの例</span>
                  <Rich text={first.before} />
                  <span className="mx-1 inline-block min-w-[4em] border-b-[1.5px] border-[#15172B]">&nbsp;</span>
                  <Rich text={first.after} />
                </span>
              )}
              <span className="mt-1 block text-[11.5px] font-bold text-[#3A3D55]">
                穴うめ{count}問・確認の問い{Math.min(3, lec?.check.length ?? 0)}問・まちがい直し{Math.min(2, lec?.mistakes.length ?? 0)}問
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2">
        <SendRow path={`/learn/worksheet/set/${set.id}`} text={`${set.name}の無料プリント（${set.units.length}枚・答えつき）`} place="worksheet_set" kids={set.level === "sho"} />
        <Link href={matomeHref(set.id)} className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>{set.name}のまとめ（要点3行ずつ）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href={matomeTestHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>{set.name} 一問一答テスト</span>
          <span aria-hidden="true">→</span>
        </Link>
        {yogoOf(set).length >= YOGO_MIN && (
          <Link href={yogoHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>{set.name}の用語集</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {same.length > 0 && (
          <p className="m-0 mt-2 flex flex-wrap gap-x-3 text-[13px] font-bold">
            {same.map((s) => (
              <Link key={s.id} href={`/learn/worksheet/set/${s.id}`} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
                {s.name}のプリント
              </Link>
            ))}
          </p>
        )}
        <Link href="/learn/worksheet" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          プリントの一覧（小学校・中学校・高校）
        </Link>
        <Link href="/learn/sensei#riyo" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          授業や学級通信での使い方（無料・出典を書けば自由に使えます）
        </Link>
      </nav>
      <WinterLinks unit={set.units[0]?.id} />
    </LearnShell>
  );
}
