import { SangakkiSwap } from "@/components/course/UntilWinter";
import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { gakunenName } from "@/lib/gakunen";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { TESTMAKER_GRADES, TESTMAKER_HOME, TESTMAKER_KO, testMakerHref, testMakerQCount, testMakerTotals, testMakerUnitCount } from "@/lib/testmaker";

// /learn/test-maker：範囲テストメーカーの入口（2026-12-20 第5便 L2）。
// 学校の範囲表のとおりに単元をえらんで、確認テストを印刷する。冬休み明けの課題テスト・実力テスト、学年末テストの前をねらう。
// 範囲は学校ごとにちがうので、「この時期はここが出る」とは書かない（範囲表を見てえらんでもらう）。

const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}${TESTMAKER_HOME}`;
const TOTAL = testMakerTotals();
const TITLE = "範囲テストメーカー｜単元をえらんで確認テストを印刷（小学校〜高校・答えつき・無料）｜アオハルラーン";
const DESC = `学校の範囲表のとおりに単元をえらぶと、確認テストと答えのページを A4 で印刷できます。冬休み明けの課題テスト・実力テスト、学年末テストの前の確かめに。小学1年生〜高校の${TOTAL.units}単元・${TOTAL.qs.toLocaleString("ja-JP")}問から。同じテストをリンクで渡せます。登録なし・無料。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESC, url: PAGE_URL },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function Page() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "範囲テストメーカー", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "範囲テストメーカー（学年）",
      itemListElement: [
        ...TESTMAKER_GRADES.map((g) => ({ name: `${gakunenName(g)}の範囲テストメーカー`, url: `${SITE}${testMakerHref(g.key)}` })),
        ...TESTMAKER_KO.map((k) => ({ name: `${k.label}の範囲テストメーカー`, url: `${SITE}${testMakerHref(k.key)}` })),
      ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
    },
  ];
  const groups = [
    { name: "小学校", grades: TESTMAKER_GRADES.filter((g) => g.kids) },
    { name: "中学校", grades: TESTMAKER_GRADES.filter((g) => !g.kids) },
  ];
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "範囲テストメーカー" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="testmaker_view" id="index" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">テストの前の確かめ（小学校〜高校）</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">範囲テストメーカー</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        学校の範囲表のとおりに単元をえらぶと、その範囲だけの確認テストができます。答えのページつきで印刷でき、同じテストをリンクで渡すこともできます。登録なし・無料です。
      </p>
      <ol className="m-0 mt-4 grid list-decimal gap-1.5 pl-5 text-[14.5px] leading-relaxed">
        <li>学年をえらぶ（高校は教科をえらぶ）</li>
        <li>範囲表と同じ単元にチェックを入れる（教科ごとに、まとめてえらぶこともできます）</li>
        <li>印刷する。または、リンクをコピーして渡す</li>
      </ol>

      {groups.map((gr) => (
        <section key={gr.name} className="mt-6">
          <h2 className="m-0 text-[17px] font-black">{gr.name}</h2>
          <ul className="m-0 mt-2 grid list-none gap-2 p-0 sm:grid-cols-2">
            {gr.grades.map((g) => (
              <li key={g.key}>
                <Link href={testMakerHref(g.key)} className="flex h-full min-h-[60px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[#15172B] no-underline">
                  <span>
                    <b className="block text-[16px]">{gakunenName(g)}</b>
                    <span className="text-[12.5px] text-[#3A3D55]">
                      {[...new Set(g.sets.map((s) => s.subject))].join("・")}　{testMakerUnitCount(g)}単元・{testMakerQCount(g)}問
                    </span>
                  </span>
                  <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-6">
        <h2 className="m-0 text-[17px] font-black">高校（教科ごと）</h2>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0 sm:grid-cols-2">
          {TESTMAKER_KO.map((k) => (
            <li key={k.key}>
              <Link href={testMakerHref(k.key)} className="flex h-full min-h-[60px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[#15172B] no-underline">
                <span>
                  <b className="block text-[16px]">{k.label}</b>
                  <span className="text-[12.5px] text-[#3A3D55]">
                    {k.sets.map((s) => s.name).join("・")}　{testMakerUnitCount(k)}単元・{testMakerQCount(k)}問
                  </span>
                </span>
                <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="m-0 text-[17px] font-black">冬休み明けのテスト・学年末テストの前に</h2>
        <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14.5px] leading-relaxed">
          <li>課題テスト・実力テスト・学年末テストの範囲は、学校ごとにちがいます。配られた範囲表を手元に置いて、同じ単元をえらんでください。</li>
          <li>範囲が広いときは、1単元あたり1問にすると、全体をひととおり確かめられます。まちがえた単元だけをえらび直して、2問・3問にふやすこともできます。</li>
          <li>
            範囲表がまだ出ていないときは、
            <Link href="/learn/gakunen" className="text-[#1533B8] underline underline-offset-2">
              学年のまとめテスト（教科ごとに5問）
            </Link>
            からどうぞ。
          </li>
          <li>
            小1〜中2の学年末には、テストの前の日に終わる時間割を作れる
            <Link href="/learn/gakunenmatsu" className="text-[#1533B8] underline underline-offset-2">
              学年末テスト対策
            </Link>
            もあります。
          </li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="m-0 text-[17px] font-black">問いについて</h2>
        <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
          <li>問いは、アオハルラーンの各単元の「確認の問い」です（1単元に2〜4問）。答えのページには、答えとそのわけが出ます。</li>
          <li>画面では、問いごとに「答えを見る」で答えを開けます。そこから、その単元の図解にもどれます。</li>
          <li>えらんだ範囲は、お使いの端末と、ページのリンクの中にだけ残ります。名前や学校名は聞きません。</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="m-0 text-[17px] font-black">先生・塾の方へ</h2>
        <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#3A3D55]">
          小テストや確認プリントとして使えます。えらんだ範囲はリンクに入るので、同じテストを学級やご家庭に渡せます。答えのページを「つけない」にすると、問いだけを印刷できます。
        </p>
        <Link href="/learn/sensei#riyo" className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-bold text-[#1533B8] underline underline-offset-2">
          授業や学級通信での使い方（無料・出典を書けば自由に使えます）
        </Link>
      </section>

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2">
        <SendRow path={TESTMAKER_HOME} text="範囲テストメーカー（単元をえらんで確認テストを印刷）" place="testmaker" />
        {[
          { href: "/learn/gakunen", label: "学年ごとの総復習（小1〜中3。まとめ・まとめテスト・プリント）" },
          { href: "/learn/matome", label: "学年・科目ごとのまとめと一問一答" },
          { href: "/learn/worksheet", label: "単元ごとの無料プリント（穴うめ・確認の問い）" },
          { href: "/learn/fuyu", label: "冬休みの学習計画メーカー（14日の計画表）" },
          { href: "/learn/himekuri", label: "日めくりカウントダウンメーカー（テスト・入試まであと何日）" },
        ].map((x) => (
          <Link key={x.href} href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
            <span>{x.href === "/learn/fuyu" ? <SangakkiSwap before={x.label} after="14日の学習計画メーカー（計画表を印刷）" /> : x.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>
    </LearnShell>
  );
}
