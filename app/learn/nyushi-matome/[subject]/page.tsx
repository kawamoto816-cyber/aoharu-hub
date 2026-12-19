import type { Metadata } from "next";
import { SendRow } from "@/components/season/SendRow";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { PrintButton } from "@/components/station/PrintButton";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { getLecture } from "@/lib/lecture";
import { pointsOf } from "@/lib/lecture/points";
import { matomeTestHref } from "@/lib/matome/sets";
import { NYUSHI_SUBJECTS, getNyushiSubject, nyushiHref, nyushiUnits } from "@/lib/nyushi";
import { KOKO_PUBLIC, SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { seasonOgImages } from "@/lib/season/og";
import { YOGO_MIN, yogoHref, yogoOf } from "@/lib/yogo";

// /learn/nyushi-matome/<教科>：高校入試の総まとめ（2026-12-19 流入づくり 第4便 I1）。
// 中学3年間の全単元の要点3行と、まちがえやすい所1つを、教科ごとに1ページに。新しい事実は足さない。印刷できる。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return NYUSHI_SUBJECTS.map((s) => ({ subject: s.key }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const s = getNyushiSubject((await params).subject);
  if (!s) return {};
  const n = nyushiUnits(s);
  const url = `${SITE}${nyushiHref(s.key)}`;
  const title = `高校入試 ${s.name}の総まとめ｜中学3年間 全${n}単元の要点（無料・印刷できる）｜アオハルラーン`;
  const description = `高校入試に向けて、中学校の${s.name}の全${n}単元の要点を、3行ずつにまとめました。まちがえやすい所つき。${s.sets.map((x) => x.name).join("・")}の一問一答テスト・プリントへ進めます。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("matome", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ subject: string }> }) {
  const s = getNyushiSubject((await params).subject);
  if (!s) notFound();
  const n = nyushiUnits(s);
  const url = `${SITE}${nyushiHref(s.key)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `高校入試 ${s.name}の総まとめ`,
      description: `中学校の${s.name}の全${n}単元の要点と、まちがえやすい所のまとめ。`,
      url,
      inLanguage: "ja",
      learningResourceType: "要点のまとめ",
      isAccessibleForFree: true,
      educationalLevel: "中学校",
      publisher: { "@type": "Organization", name: "株式会社ブルースプリング", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "高校入試の総まとめ", item: `${SITE}/learn/nyushi-matome` },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
  ];
  let no = 0;
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/nyushi-matome", label: "高校入試の総まとめ" }, { label: s.name }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="nyushi_matome_view" id={s.key} />
      <QrCode url={url} size={68} label="このページの QR コード" className="absolute right-0 top-0 hidden print:block" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8] print:text-[#15172B]">高校入試の総まとめ　中学3年間</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight print:text-[20px]">高校入試 {s.name}の総まとめ</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55] print:hidden">
        中学校の{s.name}の全{n}単元の要点を、3行ずつにまとめました。まちがえやすい所も1つずつのせています。あやしい単元は、名前をおして図解のページで読み直せます。
      </p>
      <p className="m-0 mt-1 hidden text-[11px] text-[#3A3D55] print:block">アオハルラーン　app.bluespring.co.jp{nyushiHref(s.key)}</p>
      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="nyushi_matome_print" id={s.key} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
      </div>
      <nav aria-label="学年・分野" className="mt-3 flex flex-wrap gap-x-3 text-[13.5px] font-bold print:hidden">
        {s.sets.map((x) => (
          <a key={x.id} href={`#${x.id}`} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
            {x.name}（{x.units.length}）
          </a>
        ))}
      </nav>

      {s.sets.map((x) => (
        <section key={x.id} id={x.id} className="mt-7 scroll-mt-4 print:mt-4">
          <h2 className="m-0 text-[19px] font-black print:text-[14px]">{x.name}</h2>
          <ol className="m-0 mt-2.5 grid list-none gap-2.5 p-0 print:gap-0">
            {x.units.map((u) => {
              const lec = getLecture(u.id);
              if (!lec) return null;
              const points = pointsOf(u.id);
              const miss = lec.mistakes[0];
              no++;
              return (
                <li key={u.id} className="break-inside-avoid rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5 print:rounded-none print:border-0 print:border-b print:border-[#bbb] print:px-0 print:py-1.5">
                  <h3 className="m-0 text-[16px] font-black leading-snug print:text-[12.5px]">
                    <span className="mr-1.5 text-[#1533B8] print:text-[#15172B]">{no}.</span>
                    <Link href={`/learn/lecture/${u.id}`} className="text-[#15172B] underline decoration-[#C9C6B4] underline-offset-4 print:no-underline">
                      {u.name}
                    </Link>
                  </h3>
                  {points && (
                    <ol className="m-0 mt-1.5 grid list-decimal gap-0.5 pl-5 text-[14px] leading-relaxed print:text-[11.5px] print:leading-snug">
                      {points.map((p) => (
                        <li key={p}><Rich text={p} /></li>
                      ))}
                    </ol>
                  )}
                  {miss && (
                    <p className="m-0 mt-1.5 text-[13px] leading-relaxed text-[#3A3D55] print:text-[10.5px] print:leading-snug">
                      <span className="mr-1 font-black text-[#D9341F] print:text-[#15172B]">✕</span>
                      <Rich text={miss.wrong} />
                      <span className="mx-1.5 font-black text-[#1533B8] print:text-[#15172B]">→ ○</span>
                      <Rich text={miss.right} />
                    </p>
                  )}
                  <Link href={`/learn/worksheet/${u.id}`} className="mt-1 inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2 print:hidden">
                    プリント（穴うめ）<span aria-hidden="true">　→</span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="m-0 mt-2 flex flex-wrap gap-x-4 text-[13px] font-bold print:hidden">
            <Link href={matomeTestHref(x.id)} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
              {x.name} 一問一答テスト
            </Link>
            {yogoOf(x).length >= YOGO_MIN && (
              <Link href={yogoHref(x.id)} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
                {x.name}の用語集
              </Link>
            )}
          </p>
        </section>
      ))}

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2 print:hidden">
        <SendRow path={nyushiHref(s.key)} text={`高校入試 ${s.name}の総まとめ（中学3年間の要点）`} place="nyushi_matome" />
        <p className="m-0 flex flex-wrap gap-2">
          {NYUSHI_SUBJECTS.filter((o) => o.key !== s.key).map((o) => (
            <Link key={o.key} href={nyushiHref(o.key)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
              {o.name}の総まとめ
            </Link>
          ))}
        </p>
        {KOKO_PUBLIC && (
          <Link href="/learn/koko-guide" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>公立高校入試の日程と配点（都道府県別）</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        <Link href="/learn/ato-nannichi" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>入試まであと何日</span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </LearnShell>
  );
}
