import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { CombinedList } from "@/components/matome/CombinedList";
import { PrintButton } from "@/components/station/PrintButton";
import { DaysLeft } from "@/components/season/DaysLeft";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { KYOTSU_HANI_SOURCE, KYOTSU_SOURCE, KYOTSU_SUBJECTS, getKyotsuSubject, kyotsuChokuzenHref, kyotsuUnits } from "@/lib/kyotsu-chokuzen";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { TESTMAKER_HOME, testMakerHrefOfSet } from "@/lib/testmaker";
import { seasonOgImages } from "@/lib/season/og";

// /learn/kyotsu-chokuzen/<科目>：共通テストの直前チェック（2026-12-19 流入づくり 第4便 I2）。
// 共通テストの科目と同じ名前の高校の科目の単元を、要点3行とまちがえやすい所1つで並べる。新しい事実は足さない。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return KYOTSU_SUBJECTS.map((s) => ({ subject: s.key }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const s = getKyotsuSubject((await params).subject);
  if (!s) return {};
  const n = kyotsuUnits(s);
  const url = `${SITE}${kyotsuChokuzenHref(s.key)}`;
  const title = `共通テスト「${s.name}」直前チェック｜${n}単元の要点とまちがえやすい所（無料・印刷できる）｜アオハルラーン`;
  const description = `大学入学共通テストの「${s.name}」に向けて、${s.sets.map((x) => x.name).join("・")}の${n}単元の要点を、3行ずつにまとめました。まちがえやすい所つき。一問一答テストとプリントへ進めます。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("matome", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ subject: string }> }) {
  const s = getKyotsuSubject((await params).subject);
  if (!s) notFound();
  const n = kyotsuUnits(s);
  const url = `${SITE}${kyotsuChokuzenHref(s.key)}`;
  // その教科の範囲テストメーカー（科目が2つの教科にまたがるとき＝地理総合/歴史総合/公共 は、入口へ）
  const makers = [...new Set(s.sets.map((x) => testMakerHrefOfSet(x.id)).filter((x): x is string => !!x))];
  const makerHref = makers.length === 1 ? makers[0] : makers.length > 1 ? TESTMAKER_HOME : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "共通テストの直前チェック", item: `${SITE}/learn/kyotsu-chokuzen` },
      { "@type": "ListItem", position: 3, name: s.name, item: url },
    ],
  };
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/kyotsu-chokuzen", label: "共通テストの直前チェック" }, { label: s.name }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="kyotsu_chokuzen_view" id={s.key} />
      <QrCode url={url} size={68} label="このページの QR コード" className="absolute right-0 top-0 hidden print:block" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8] print:text-[#15172B]">共通テストの直前チェック　{s.kyoka}</p>
      <h1 className="m-0 mt-1 text-[24px] font-black leading-tight print:text-[19px]">共通テスト「{s.name}」直前チェック</h1>
      <p className="m-0 mt-2 flex flex-wrap items-center gap-2 text-[13.5px] font-bold text-[#3A3D55] print:hidden">
        <span>本試験：2027年1月16日（土）・17日（日）</span>
        <DaysLeft date="2027-01-16" className="rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-2.5 py-0.5 text-[12.5px] font-black text-[#15172B]" />
      </p>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55] print:hidden">
        {s.sets.map((x) => x.name).join("・")}の{n}単元の要点を、3行ずつにまとめました。まちがえやすい所も1つずつのせています。あやしい単元は、名前をおして図解のページで読み直せます。
      </p>
      {s.note && <p className="m-0 mt-2 rounded-[12px] bg-[#FFFBE6] px-3.5 py-2 text-[13.5px] font-bold leading-relaxed print:hidden">{s.note}</p>}
      <p className="m-0 mt-1 hidden text-[11px] text-[#3A3D55] print:block">アオハルラーン　app.bluespring.co.jp{kyotsuChokuzenHref(s.key)}</p>
      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="kyotsu_chokuzen_print" id={s.key} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <Link href="/learn/kyotsu-moshi" className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          共通テスト模試を解く　→
        </Link>
        {makerHref && (
          <Link href={makerHref} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            単元をえらんで確認テストを作る　→
          </Link>
        )}
      </div>
      {s.sets.length > 1 && (
        <nav aria-label="科目" className="mt-3 flex flex-wrap gap-x-3 text-[13.5px] font-bold print:hidden">
          {s.sets.map((x) => (
            <a key={x.id} href={`#${x.id}`} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
              {x.name}（{x.units.length}）
            </a>
          ))}
        </nav>
      )}

      <CombinedList sets={s.sets} />

      <section className="mt-8 print:mt-3">
        <h2 className="m-0 text-[14px] font-black text-[#3A3D55] print:text-[10px]">このページについて</h2>
        <ul className="m-0 mt-1.5 grid gap-1 pl-5 text-[12.5px] leading-relaxed text-[#3A3D55] print:text-[9px]">
          <li>
            科目の名前と日程は、
            <a href={KYOTSU_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline underline-offset-2 print:text-[#3A3D55] print:no-underline">
              {KYOTSU_SOURCE.label}
            </a>
            によります。
          </li>
          {s.hani && (
            <li>
              {s.hani}試験時間と配点も、
              <a href={KYOTSU_HANI_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline underline-offset-2 print:text-[#3A3D55] print:no-underline">
                {KYOTSU_HANI_SOURCE.label}
              </a>
              によります。
            </li>
          )}
          <li>単元は、アオハルラーンの高校の授業（{s.sets.map((x) => x.name).join("・")}）のものです。共通テストの出題範囲のすべてをおおうものではありません。</li>
        </ul>
      </section>

      <nav aria-label="ほかの科目" className="mt-8 print:hidden">
        <h2 className="m-0 text-[15px] font-black">ほかの科目の直前チェック</h2>
        <p className="m-0 mt-2 flex flex-wrap gap-2">
          {KYOTSU_SUBJECTS.filter((o) => o.key !== s.key).map((o) => (
            <Link key={o.key} href={kyotsuChokuzenHref(o.key)} className="inline-flex min-h-[40px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] no-underline">
              {o.name}
            </Link>
          ))}
        </p>
        <Link href="/guide/kyotsu-mochimono-jikanwari-2027" className="mt-3 inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          共通テスト2027の持ち物と時間割
        </Link>
      </nav>
    </LearnShell>
  );
}
