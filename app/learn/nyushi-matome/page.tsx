import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { NYUSHI_SUBJECTS, nyushiHref, nyushiUnits } from "@/lib/nyushi";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { seasonOgImages } from "@/lib/season/og";

// /learn/nyushi-matome：高校入試の総まとめの一覧（5教科）。2026-12-19 流入づくり 第4便 I1。
const SITE = "https://app.bluespring.co.jp";
const TOTAL = NYUSHI_SUBJECTS.reduce((a, s) => a + nyushiUnits(s), 0);
const TITLE = `高校入試の総まとめ｜中学3年間・5教科 全${TOTAL}単元の要点（無料・印刷できる）｜アオハルラーン`;
const DESCRIPTION = `高校入試に向けて、中学3年間の国語・数学・英語・理科・社会の全${TOTAL}単元の要点を、教科ごとに1ページにまとめました。まちがえやすい所つき。一問一答テストとプリントへ進めます。登録なし・無料。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/learn/nyushi-matome` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/learn/nyushi-matome`, images: seasonOgImages("matome", TITLE) },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function Page() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "高校入試の総まとめ" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">中学3年間</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">高校入試の総まとめ</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        中学3年間の全{TOTAL}単元の要点を、教科ごとに1ページにまとめました。3行の要点と、まちがえやすい所を、入試の前にひととおり見直せます。印刷もできます。
      </p>
      <ul className="m-0 mt-5 grid list-none gap-2 p-0">
        {NYUSHI_SUBJECTS.map((s) => (
          <li key={s.key}>
            <Link href={nyushiHref(s.key)} className="flex min-h-[56px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[#15172B] no-underline">
              <span>
                <b className="block text-[16px]">高校入試 {s.name}の総まとめ</b>
                <span className="text-[12.5px] text-[#3A3D55]">{s.sets.map((x) => x.name).join("・")}　全{nyushiUnits(s)}単元</span>
              </span>
              <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="ほかのページ" className="mt-6 grid gap-2">
        <Link href="/learn/ato-nannichi" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>入試まであと何日</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/koko-guide" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>公立高校入試の日程と配点（都道府県別）</span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </LearnShell>
  );
}
