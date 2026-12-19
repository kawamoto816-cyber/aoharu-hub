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
import { TESTMAKER_GRADES, TESTMAKER_HOME, TESTMAKER_KEYS, TESTMAKER_KO, getTestMakerGrade, getTestMakerKo, testMakerHref, testMakerSets, type TmSet } from "@/lib/testmaker";

// /learn/test-maker/<学年>：範囲テストメーカー（2026-12-20 第5便 L2）。小1〜小6・中1〜中3。
// /learn/test-maker/ko-<教科>：高校は教科ごと（国語・数学・英語・理科・地理歴史・公民・情報。第5便 M4）。
// 学校の範囲表のとおりに単元をえらぶと、その単元の「確認の問い」で確認テストができる。答えのページつきで印刷でき、同じテストをリンクで渡せる。
// 冬休み明けの課題テスト・実力テスト、学年末テストの前をねらう。問いは単元データのまま（新しい問題や事実は足さない）。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return TESTMAKER_KEYS.map((key) => ({ grade: key }));
}
export const dynamicParams = false;

interface Desc {
  key: string;
  /** 小5・中1・高校数学 */
  label: string;
  /** 小学5年生・中学1年生・高校数学 */
  name: string;
  /** 題名の「◯◯の単元をえらんで」に入る言葉 */
  scope: string;
  /** 説明に出す教科・科目の名前 */
  subjects: string;
  kids: boolean;
  ko: boolean;
  sets: TmSet[];
  units: number;
  qs: number;
}

function describe(key: string): Desc | undefined {
  const g = getTestMakerGrade(key);
  const k = g ? undefined : getTestMakerKo(key);
  const src = g ?? k;
  if (!src) return undefined;
  const sets = testMakerSets(src);
  const units = sets.reduce((a, s) => a + s.units.length, 0);
  const qs = sets.reduce((a, s) => a + s.units.reduce((b, u) => b + u.qs.length, 0), 0);
  if (g) return { key, label: g.label, name: gakunenName(g), scope: gakunenScope(g), subjects: [...new Set(g.sets.map((s) => s.subject))].join("・"), kids: g.kids, ko: false, sets, units, qs };
  const names = k!.sets.map((s) => s.name).join("・");
  return { key, label: k!.label, name: k!.label, scope: `${k!.sets.slice(0, 3).map((s) => s.name).join("・")}${k!.sets.length > 3 ? "など" : ""}`, subjects: names, kids: false, ko: true, sets, units, qs };
}

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const d = describe((await params).grade);
  if (!d) return {};
  const url = `${SITE}${testMakerHref(d.key)}`;
  const title = `${d.name}の範囲テストメーカー｜${d.scope}の単元をえらんで確認テストを印刷（答えつき・無料）｜アオハルラーン`;
  const description = d.ko
    ? `${d.name}（${d.subjects}）の${d.units}単元から、テスト範囲の単元をえらぶと、確認テストと答えのページを A4 で印刷できます（確認の問い 全${d.qs}問から）。定期テスト・学年末テストの前や、共通テストの前の確かめに。登録なし・無料。`
    : `${d.name}（${d.label}）の${d.subjects}の${d.units}単元から、テスト範囲の単元をえらぶと、確認テストと答えのページを A4 で印刷できます（確認の問い 全${d.qs}問から）。冬休み明けの課題テスト・実力テスト、学年末テストの前の確かめに。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("test-maker", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ grade: string }> }) {
  const d = describe((await params).grade);
  if (!d) notFound();
  const k = d.kids;
  const url = `${SITE}${testMakerHref(d.key)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "範囲テストメーカー", item: `${SITE}${TESTMAKER_HOME}` },
      { "@type": "ListItem", position: 3, name: `${d.name}の範囲テストメーカー`, item: url },
    ],
  };
  const nameRuby = d.name.replace("小学", "小学《しょうがく》").replace("年生", "年生《ねんせい》");
  const more = d.ko
    ? [
        { href: "/learn/matome", label: "科目ごとのまとめと一問一答テスト（高校の科目）" },
        { href: "/learn/kyotsu-chokuzen", label: "共通テストの直前チェック（科目別）" },
        { href: "/learn/sensei#riyo", label: "授業や学級通信での使い方（無料・出典を書けば自由に使えます）" },
      ]
    : [
        { href: gakunenTestHref(d.key), label: k ? `${d.label}の まとめテスト（教科《きょうか》ごとに 5問《もん》ずつ）` : `${d.label}の5教科まとめテスト（教科ごとに5問ずつ）` },
        { href: gakunenHref(d.key), label: k ? `${d.label}の 総復習《そうふくしゅう》（まとめ・プリント）` : `${d.label}の総復習（まとめ・一問一答・プリント）` },
        { href: "/learn/sensei#riyo", label: "授業や学級通信での使い方（無料・出典を書けば自由に使えます）" },
      ];
  const lead = k
    ? `学校《がっこう》の テストの 範囲《はんい》と 同《おな》じ 単元《たんげん》を えらぶと、${d.label}の かくにんテストが できます。問《と》いは、単元《たんげん》ごとの「確認《かくにん》の 問《と》い」（${d.units}単元《たんげん》・${d.qs}問《もん》）から 出《だ》します。答《こた》えの ページも いっしょに 印刷《いんさつ》できます。無料《むりょう》です。`
    : d.ko
      ? `学校の範囲表のとおりに単元をえらぶと、${d.label}の確認テストができます。問いは、単元ごとの「確認の問い」（${d.units}単元・${d.qs}問）から出します。科目の名前をおすと、単元の一覧が開きます。答えのページつきで印刷でき、同じテストをリンクで渡すこともできます。登録なし・無料です。`
      : `学校の範囲表のとおりに単元をえらぶと、${d.label}の確認テストができます。問いは、単元ごとの「確認の問い」（${d.units}単元・${d.qs}問）から出します。答えのページつきで印刷でき、同じテストをリンクで渡すこともできます。登録なし・無料です。`;
  const pill = "inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline";
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { href: TESTMAKER_HOME, label: "範囲テストメーカー" }, { label: d.label }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="testmaker_view" id={d.key} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Rich text={k ? "範囲《はんい》テストメーカー" : "範囲テストメーカー"} />
        </p>
        <h1 className="m-0 mt-1 text-balance text-[26px] font-black leading-tight">
          <Rich text={k ? `${nameRuby}の 範囲《はんい》テストメーカー` : `${d.name}の範囲テストメーカー`} />
        </h1>
        <p className="m-0 mt-2 text-[15px] leading-[2] text-[#3A3D55]">
          <Rich text={lead} />
        </p>
        {!k && !d.ko && <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">社会は、地理・歴史・公民の3分野をどの学年にも出しています（習う学年が学校によってちがうため）。</p>}
      </div>

      <div className="mt-5 print:mt-0">
        <TestMaker gradeKey={d.key} gradeLabel={d.label} kids={k} sets={d.sets} path={testMakerHref(d.key)} ko={d.ko} />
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

        <nav aria-label="ほかの学年・教科" className="mt-6">
          <h2 className="m-0 text-[15px] font-black">
            <Rich text={k ? "ほかの 学年《がくねん》" : "ほかの学年"} />
          </h2>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
            {TESTMAKER_GRADES.filter((x) => x.key !== d.key).map((x) => (
              <li key={x.key}>
                <Link href={testMakerHref(x.key)} className={pill}>
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="m-0 mt-4 text-[15px] font-black">
            <Rich text={k ? "高校《こうこう》（教科《きょうか》ごと）" : "高校（教科ごと）"} />
          </h2>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
            {TESTMAKER_KO.filter((x) => x.key !== d.key).map((x) => (
              <li key={x.key}>
                <Link href={testMakerHref(x.key)} className={pill}>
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
