import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { SeasonLand } from "@/components/season/SeasonLand";
import { TestMaker } from "@/components/testmaker/Maker";
import { gakunenHref, gakunenName, gakunenScope, gakunenTestHref } from "@/lib/gakunen";
import { seasonOgImages } from "@/lib/season/og";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { TESTMAKER_GRADES, TESTMAKER_HOME, getTestMakerGrade, testMakerHref, testMakerSets } from "@/lib/testmaker";

// /learn/test-maker/<学年>：範囲テストメーカー（2026-12-20 第5便 L2）。小1〜小6・中1〜中3。
// 学校の範囲表のとおりに単元をえらぶと、その単元の「確認の問い」で確認テストができる。答えのページつきで印刷でき、同じテストをリンクで渡せる。
// 冬休み明けの課題テスト・実力テスト、学年末テストの前をねらう。問いは単元データのまま（新しい問題や事実は足さない）。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return TESTMAKER_GRADES.map((g) => ({ grade: g.key }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const g = getTestMakerGrade((await params).grade);
  if (!g) return {};
  const sets = testMakerSets(g);
  const units = sets.reduce((a, s) => a + s.units.length, 0);
  const qs = sets.reduce((a, s) => a + s.units.reduce((b, u) => b + u.qs.length, 0), 0);
  const url = `${SITE}${testMakerHref(g.key)}`;
  const subjects = [...new Set(g.sets.map((s) => s.subject))].join("・");
  const title = `${gakunenName(g)}の範囲テストメーカー｜${gakunenScope(g)}の単元をえらんで確認テストを印刷（答えつき・無料）｜アオハルラーン`;
  const description = `${gakunenName(g)}（${g.label}）の${subjects}の${units}単元から、テスト範囲の単元をえらぶと、確認テストと答えのページを A4 で印刷できます（確認の問い 全${qs}問から）。冬休み明けの課題テスト・実力テスト、学年末テストの前の確かめに。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("test-maker", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ grade: string }> }) {
  const g = getTestMakerGrade((await params).grade);
  if (!g) notFound();
  const k = g.kids;
  const sets = testMakerSets(g);
  const units = sets.reduce((a, s) => a + s.units.length, 0);
  const qs = sets.reduce((a, s) => a + s.units.reduce((b, u) => b + u.qs.length, 0), 0);
  const url = `${SITE}${testMakerHref(g.key)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "範囲テストメーカー", item: `${SITE}${TESTMAKER_HOME}` },
      { "@type": "ListItem", position: 3, name: `${gakunenName(g)}の範囲テストメーカー`, item: url },
    ],
  };
  const nameRuby = gakunenName(g).replace("小学", "小学《しょうがく》").replace("年生", "年生《ねんせい》");
  const more = [
    { href: gakunenTestHref(g.key), label: k ? `${g.label}の まとめテスト（教科《きょうか》ごとに 5問《もん》ずつ）` : `${g.label}の5教科まとめテスト（教科ごとに5問ずつ）` },
    { href: gakunenHref(g.key), label: k ? `${g.label}の 総復習《そうふくしゅう》（まとめ・プリント）` : `${g.label}の総復習（まとめ・一問一答・プリント）` },
    { href: "/learn/sensei#riyo", label: "授業や学級通信での使い方（無料・出典を書けば自由に使えます）" },
  ];
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { href: TESTMAKER_HOME, label: "範囲テストメーカー" }, { label: g.label }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="testmaker_view" id={g.key} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Rich text={k ? "範囲《はんい》テストメーカー" : "範囲テストメーカー"} />
        </p>
        <h1 className="m-0 mt-1 text-balance text-[26px] font-black leading-tight">
          <Rich text={k ? `${nameRuby}の 範囲《はんい》テストメーカー` : `${gakunenName(g)}の範囲テストメーカー`} />
        </h1>
        <p className="m-0 mt-2 text-[15px] leading-[2] text-[#3A3D55]">
          <Rich
            text={
              k
                ? `学校《がっこう》の テストの 範囲《はんい》と 同《おな》じ 単元《たんげん》を えらぶと、${g.label}の かくにんテストが できます。問《と》いは、単元《たんげん》ごとの「確認《かくにん》の 問《と》い」（${units}単元《たんげん》・${qs}問《もん》）から 出《だ》します。答《こた》えの ページも いっしょに 印刷《いんさつ》できます。無料《むりょう》です。`
                : `学校の範囲表のとおりに単元をえらぶと、${g.label}の確認テストができます。問いは、単元ごとの「確認の問い」（${units}単元・${qs}問）から出します。答えのページつきで印刷でき、同じテストをリンクで渡すこともできます。登録なし・無料です。`
            }
          />
        </p>
        {!k && <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">社会は、地理・歴史・公民の3分野をどの学年にも出しています（習う学年が学校によってちがうため）。</p>}
      </div>

      <div className="mt-5 print:mt-0">
        <TestMaker gradeKey={g.key} gradeLabel={g.label} kids={k} sets={sets} path={testMakerHref(g.key)} />
      </div>

      <div className="print:hidden">
        <section className="mt-8">
          <h2 className="m-0 text-[17px] font-black">
            <Rich text={k ? "つかい方《かた》の ヒント" : "使い方のヒント"} />
          </h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            {(k
              ? [
                  "範囲《はんい》が 広《ひろ》いときは、1単元《たんげん》あたり 1問《もん》に すると、ぜんたいを ひととおり たしかめられます。",
                  "まちがえた 単元《たんげん》だけを えらび直《なお》して、2問《もん》・3問《もん》に ふやすことも できます。",
                  "印刷《いんさつ》しないで、画面《がめん》の「答《こた》えを見《み》る」を おして たしかめることも できます。",
                  "「リンクを コピー」を おすと、えらんだ 範囲《はんい》の まま、同《おな》じ テストを ほかの 人《ひと》が ひらけます（テストの 題《だい》は 入《はい》りません）。",
                ]
              : [
                  "範囲が広いときは、1単元あたり1問にすると、全体をひととおり確かめられます。",
                  "まちがえた単元だけをえらび直して、2問・3問にふやすこともできます。「問いを入れかえる」で、出る問いが変わります。",
                  "印刷しないで、画面の「答えを見る」をおして確かめることもできます。",
                  "「リンクをコピー」をおすと、えらんだ範囲のまま、同じテストをほかの人が開けます（テストの題は入りません）。答えのページの QR コードからも、同じテストが開きます。",
                  "えらんだ範囲は、お使いの端末と、このページのリンクの中にだけ残ります。名前や学校名は聞きません。",
                ]
            ).map((t) => (
              <li key={t}>
                <Rich text={t} />
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="ほかの学年" className="mt-6">
          <h2 className="m-0 text-[15px] font-black">
            <Rich text={k ? "ほかの 学年《がくねん》" : "ほかの学年"} />
          </h2>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
            {TESTMAKER_GRADES.filter((x) => x.key !== g.key).map((x) => (
              <li key={x.key}>
                <Link href={testMakerHref(x.key)} className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline">
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="ほかのページ" className="mt-6 grid gap-2">
          {more.map((x) => (
            <Link key={x.href} href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
              <span>
                <Rich text={x.label} />
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </LearnShell>
  );
}
