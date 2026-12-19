import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { GAKUNEN_GRADES, gakunenHref, gakunenName, gakunenTestCount, gakunenTestHref, gakunenUnits } from "@/lib/gakunen";
import { seasonOgImages } from "@/lib/season/og";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/gakunen：学年ごとの総復習の一覧（2026-12-20 第5便 K1）。小1〜小6・中1〜中3。
// その学年のまとめ・一問一答テスト・プリントを1か所に集めたページへの入口。中身は単元データの並べかえだけ。
const SITE = "https://app.bluespring.co.jp";
const TITLE = "学年ごとの総復習｜小1〜中3の全教科まとめ・まとめテスト・プリント（無料・印刷できる）｜アオハルラーン";
const DESC = "小学1年生から中学3年生まで、学年ごとに全教科のまとめ・一問一答テスト・穴うめプリントを1か所に集めました。冬休み・学年末の総復習に。答えつき・登録なし・無料で、印刷もできます。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}/learn/gakunen` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}/learn/gakunen`, images: seasonOgImages("matome", TITLE) },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "学年ごとの総復習",
    itemListElement: GAKUNEN_GRADES.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: `${gakunenName(g)}の総復習`, url: `${SITE}${gakunenHref(g.key)}` })),
  };
  const groups = [
    { name: "小学校", grades: GAKUNEN_GRADES.filter((g) => g.kids) },
    { name: "中学校", grades: GAKUNEN_GRADES.filter((g) => !g.kids) },
  ];
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "学年ごとの総復習" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="gakunen_view" id="index" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">総復習</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">学年ごとの総復習（小1〜中3）</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        学年をえらぶと、その学年の全教科のまとめ・一問一答テスト・プリントが1か所にまとまっています。冬休みや学年末に、1年分をふり返るときに使えます。どれも無料で、印刷できます。
      </p>
      {groups.map((gr) => (
        <section key={gr.name} className="mt-6">
          <h2 className="m-0 text-[17px] font-black">{gr.name}</h2>
          <ul className="m-0 mt-2 grid list-none gap-2 p-0">
            {gr.grades.map((g) => (
              <li key={g.key} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
                <Link href={gakunenHref(g.key)} className="flex min-h-[44px] items-center justify-between gap-2 text-[#15172B] no-underline">
                  <span>
                    <b className="block text-[16.5px]">{gakunenName(g)}の総復習</b>
                    <span className="text-[12.5px] text-[#3A3D55]">
                      {[...new Set(g.sets.map((s) => s.subject))].join("・")}　全{gakunenUnits(g)}単元
                    </span>
                  </span>
                  <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
                </Link>
                <Link href={gakunenTestHref(g.key)} className="mt-1 inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                  {g.label}のまとめテスト（全{gakunenTestCount(g)}問・答えつき）
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="mt-7">
        <h2 className="m-0 text-[17px] font-black">テストの範囲が決まっているときは</h2>
        <Link href="/learn/test-maker" className="mt-2 flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
          <span>範囲テストメーカー（範囲の単元をえらんで、確認テストを答えつきで印刷）</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>
      <section className="mt-7">
        <h2 className="m-0 text-[17px] font-black">高校生・受験生は</h2>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0">
          {[
            { href: "/learn/matome", label: "科目ごとのまとめと一問一答テスト（高校の科目もここから）" },
            { href: "/learn/nyushi-matome", label: "高校入試の総まとめ（中学3年間・5教科）" },
            { href: "/learn/kyotsu-chokuzen", label: "共通テストの直前チェック（科目別）" },
          ].map((x) => (
            <li key={x.href}>
              <Link href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
                <span>{x.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </LearnShell>
  );
}
