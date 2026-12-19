import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { DaysLeft } from "@/components/season/DaysLeft";
import { KYOTSU_SOURCE, KYOTSU_SUBJECTS, kyotsuChokuzenHref, kyotsuUnits } from "@/lib/kyotsu-chokuzen";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { seasonOgImages } from "@/lib/season/og";

// /learn/kyotsu-chokuzen：共通テストの直前チェックの一覧（科目をえらぶ）。2026-12-19 流入づくり 第4便 I2。
const SITE = "https://app.bluespring.co.jp";
const TITLE = "共通テスト2027 直前チェック｜科目ごとの要点とまちがえやすい所（無料・印刷できる）｜アオハルラーン";
const DESCRIPTION = "2027年1月16日・17日の大学入学共通テストに向けて、地理歴史・公民・数学・理科・情報の科目ごとに、単元の要点を3行ずつにまとめました。まちがえやすい所つき。一問一答テストと無料の模試へ進めます。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/learn/kyotsu-chokuzen` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/learn/kyotsu-chokuzen`, images: seasonOgImages("matome", TITLE) },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function Page() {
  const groups = [...new Set(KYOTSU_SUBJECTS.map((s) => s.kyoka))];
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "共通テストの直前チェック" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">大学入学共通テスト 2027</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">共通テストの直前チェック</h1>
      <p className="m-0 mt-2 flex flex-wrap items-center gap-2 text-[13.5px] font-bold text-[#3A3D55]">
        <span>本試験：2027年1月16日（土）・17日（日）</span>
        <DaysLeft date="2027-01-16" className="rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-2.5 py-0.5 text-[12.5px] font-black text-[#15172B]" />
      </p>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        科目をえらぶと、その科目の単元の要点（3行ずつ）と、まちがえやすい所が1ページで見られます。印刷もできます。
      </p>
      {groups.map((g) => (
        <section key={g} className="mt-6">
          <h2 className="m-0 text-[13px] font-black text-[#1533B8]">{g}</h2>
          <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
            {KYOTSU_SUBJECTS.filter((s) => s.kyoka === g).map((s) => (
              <li key={s.key}>
                <Link href={kyotsuChokuzenHref(s.key)} className="flex min-h-[52px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[#15172B] no-underline">
                  <span>
                    <b className="block text-[15px]">{s.name}</b>
                    <span className="text-[12px] text-[#3A3D55]">{kyotsuUnits(s)}単元</span>
                  </span>
                  <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="m-0 mt-5 text-[12.5px] leading-relaxed text-[#3A3D55]">
        国語と外国語（英語）は、単元と出題範囲の対応を確かめていないので、ここにはのせていません。高校の国語・英語の要点は
        <Link href="/learn/matome" className="font-bold text-[#1533B8] underline underline-offset-2">
          学年・科目ごとのまとめ
        </Link>
        から見られます。
      </p>
      <nav aria-label="ほかのページ" className="mt-5 grid gap-2">
        <Link href="/learn/kyotsu-moshi" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>共通テスト模試（無料・マーク式）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/guide/kyotsu-mochimono-jikanwari-2027" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>共通テスト2027の持ち物と時間割</span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
      <p className="m-0 mt-5 text-[12px] leading-relaxed text-[#3A3D55]">
        科目の名前と日程は、
        <a href={KYOTSU_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline underline-offset-2">
          {KYOTSU_SOURCE.label}
        </a>
        によります。
      </p>
    </LearnShell>
  );
}
