import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { DaysLeft } from "@/components/season/DaysLeft";
import { KOKO_GUIDE_AREAS, KOKO_GUIDES } from "@/lib/koko/guide";
import { kokoExamOf } from "@/lib/season/countdown";
import { KOKO_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/koko-guide：公立高校入試の県別ガイドの一覧（2026-12-19 流入づくり F6）。都道府県ごと。
const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}/learn/koko-guide`;
const TITLE = `公立高校入試 2027年（令和9年度）の日程と配点｜${KOKO_GUIDES.length}都道府県の一覧｜アオハルラーン`;
const DESCRIPTION = `令和9年度（2027年4月入学）の公立高校入試の日程・学力検査の教科と時間・調査書の扱いを、${KOKO_GUIDES.length}都道府県について、各教育委員会の実施要綱から整理しました。出典つき。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL },
  robots: seasonRobots(KOKO_PUBLIC),
};

export default function Page() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "公立高校入試ガイド" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">公立高校入試ガイド</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        公立高校入試の日程と配点
        <span className="block text-[17px]">令和9年度（2027年4月入学）・{KOKO_GUIDES.length}都道府県</span>
      </h1>
      <p className="m-0 mt-3 text-[15px] leading-relaxed text-[#3A3D55]">
        各教育委員会の実施要綱・要項を開いて、確かめられた項目だけを県ごとにまとめました。日程、学力検査の教科と時間、調査書と点の合わせ方がわかります。
      </p>
      <nav aria-label="地方をえらぶ" className="mt-4 flex flex-wrap gap-1.5">
        {KOKO_GUIDE_AREAS.map((x, i) => (
          <a key={x.area} href={`#chiho-${i + 1}`} className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline">
            {x.area}
          </a>
        ))}
      </nav>
      {KOKO_GUIDE_AREAS.map(({ area, guides }, i) => (
        <section key={area} id={`chiho-${i + 1}`} className="mt-6 scroll-mt-20">
          <h2 className="m-0 text-[17px] font-black">{area}</h2>
            <ul className="m-0 mt-2 grid list-none gap-2 p-0">
              {guides.map((g) => {
                const e = kokoExamOf(g.id);
                return (
                  <li key={g.id}>
                    <Link href={`/learn/koko-guide/${g.id}`} className="flex min-h-[56px] items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[#15172B] no-underline">
                      <span>
                        <b className="block text-[15.5px]">{g.pref}</b>
                        <span className="text-[12.5px] text-[#3A3D55]">{e ? `${e.name}：${e.dateText}` : "日程・教科・調査書"}</span>
                      </span>
                      {e ? <DaysLeft date={e.date} className="shrink-0 rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-2.5 py-0.5 text-[12.5px] font-black" /> : <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
        </section>
      ))}
      <p className="m-0 mt-4 text-[12.5px] leading-relaxed text-[#3A3D55]">日程は変わることがあります。出願の前に、かならず各教育委員会の最新の資料で確かめてください。出典は県ごとのページにあります。</p>
      <Link href="/learn/ato-nannichi" className="mt-4 flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
        <span>試験まであと何日（共通テスト・英検・高校入試）</span>
        <span aria-hidden="true">→</span>
      </Link>
    </LearnShell>
  );
}
