import { SangakkiSwap } from "@/components/course/UntilWinter";
import { SeasonLand } from "@/components/season/SeasonLand";
import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { DaysLeft } from "@/components/season/DaysLeft";
import { KOKO_GUIDE_AREAS } from "@/lib/koko/guide";
import { COUNTDOWN, type CountdownItem } from "@/lib/season/countdown";
import { KOKO_PUBLIC, SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/ato-nannichi：共通テスト・英検・公立高校入試まで「あと何日」（2026-12-19 流入づくり F6）。
// 日づけは公式の資料で確かめたものだけ（lib/season/countdown.ts）。日数は、開いた日の日本時間で数える。

const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}/learn/ato-nannichi`;
const KOKO = COUNTDOWN.filter((c) => c.group === "koko"); // 日づけの早い順
const KOKO_N = KOKO.length;
const FIRST = KOKO[0];
const LAST = KOKO[KOKO_N - 1];
const md = (d: string) => `${Number(d.slice(5, 7))}月${Number(d.slice(8, 10))}日`;
// 2026-12-26：検索の言葉が「高校受験まであと何日」「公立入試まであと何日」だったので、題名・説明文・見出しを高校受験から始める形にした
const TITLE = `高校受験まであと何日？｜2027年 公立高校入試の日（${KOKO_N}都道府県）と共通テスト・英検｜アオハルラーン`;
const DESCRIPTION = `高校受験まであと何日かを、都道府県ごとに確かめられます。2027年の公立高校入試（学力検査）の日を${KOKO_N}都道府県分のせています。大学入学共通テスト（1月16日・17日）と英検 第3回一次試験までの日数も。日づけは公式の資料で確かめたものです。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL },
  robots: seasonRobots(SEASON_PUBLIC),
};

const GROUPS: { key: CountdownItem["group"]; name: string; note: string }[] = [
  { key: "daigaku", name: "大学入試", note: "" },
  { key: "kentei", name: "検定", note: "" },
  { key: "koko", name: "公立高校入試（学力検査の日）", note: "県によっては、推薦・特色などの選抜が、これより早い日にあります。県ごとのページで確かめてください。" },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "試験まであと何日", item: PAGE_URL },
    ],
  };
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "あと何日" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="ato_nannichi_view" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">2027年の試験日</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">高校受験まで、あと何日？</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        公立高校入試の学力検査の日と、きょうからの日数を、都道府県ごとにのせています。大学入学共通テストと英検もあります。日づけは、各教育委員会・文部科学省・日本英語検定協会の資料で確かめたものだけです。
      </p>
      <dl className="m-0 mt-4 grid grid-cols-2 gap-2">
        {[
          { name: "いちばん早い日", date: FIRST.date },
          { name: "いちばんおそい日", date: LAST.date },
        ].map((x) => (
          <div key={x.name} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] p-3">
            <dt className="text-[12px] font-bold leading-snug">{x.name}</dt>
            <dd className="m-0">
              <DaysLeft date={x.date} className="block text-[24px] font-black leading-tight tabular-nums" />
              <span className="text-[12.5px] font-bold">{md(x.date)}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="m-0 mt-1.5 text-[12px] leading-relaxed text-[#3A3D55]">このページにのせた{KOKO_N}都道府県の、公立高校の学力検査（1日目）でくらべています。</p>
      <nav aria-label="都道府県からさがす" className="mt-4">
        <h2 className="m-0 text-[15px] font-black">都道府県からさがす</h2>
        <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
          {KOKO_GUIDE_AREAS.flatMap((a) => a.guides).filter((g) => KOKO.some((c) => c.id === g.id)).map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[13.5px] font-bold text-[#15172B] no-underline">
                {g.pref}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {GROUPS.map((g) => {
        const items = COUNTDOWN.filter((c) => c.group === g.key);
        if (!items.length) return null;
        return (
          <section key={g.key} className="mt-7">
            <h2 className="m-0 text-[18px] font-black">{g.name}</h2>
            {g.note && <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{g.note}</p>}
            <ul className="m-0 mt-2.5 grid list-none gap-2 p-0">
              {items.map((c) => {
                const link = c.href && (c.group !== "koko" || KOKO_PUBLIC);
                return (
                  <li key={c.id} id={c.id} className="scroll-mt-20 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="m-0 text-[14.5px] font-black leading-snug">{c.label}</p>
                        <p className="m-0 mt-0.5 text-[13px] text-[#3A3D55]">{c.dateText}</p>
                      </div>
                      <DaysLeft date={c.date} className="shrink-0 rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 py-1 text-[14px] font-black" />
                    </div>
                    {link && (
                      <Link href={c.href!} className="mt-1 inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                        {c.hrefLabel}
                        <span aria-hidden="true">　→</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <section className="mt-8 grid gap-2">
        <h2 className="m-0 text-[17px] font-black">のこりの日数でやること</h2>
        {KOKO_PUBLIC && (
          <Link href="/learn/koko-guide" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>公立高校入試の日程と配点（都道府県別）</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        <Link href="/learn/himekuri" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>「あと何日」を日めくりにして印刷する（1日1問つき）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/fuyu" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span><SangakkiSwap before="冬休みの14日の計画を作る" after="14日の学習計画を作る" /></span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/matome" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>学年・科目ごとのまとめと一問一答</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/yogo" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>学年・科目ごとの用語集</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/worksheet" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>単元ごとの無料プリント</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="mt-8">
        <h2 className="m-0 text-[14px] font-black text-[#3A3D55]">日づけについて</h2>
        <ul className="m-0 mt-2 grid gap-1 pl-5 text-[12.5px] leading-relaxed text-[#3A3D55]">
          <li>共通テスト：文部科学省「令和9年度大学入学者選抜に係る大学入学共通テスト実施要項」（2026年12月16日に確認）。</li>
          <li>英検：日本英語検定協会の2026年度第3回の日程（2026年12月19日に確認）。準会場の日程は会場によってちがいます。</li>
          <li>公立高校：各教育委員会の令和9年度入学者選抜の実施要綱・要項（2026年12月16日に確認）。出典は県ごとのページにあります。</li>
          <li>日程は変わることがあります。出願の前に、かならず公式の最新の資料で確かめてください。</li>
        </ul>
      </section>
    </LearnShell>
  );
}
