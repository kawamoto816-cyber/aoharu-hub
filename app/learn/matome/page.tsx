import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { MATOME_SETS, matomeHref, matomeTestHref, type MatomeLevel } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/matome：まとめと一問一答テストの一覧（2026-12-19 流入づくり F1）。
// SEASON_PUBLIC が false のあいだは確認用（noindex）。

const SITE = "https://app.bluespring.co.jp";
const UNITS = MATOME_SETS.reduce((a, s) => a + s.units.length, 0);

export const metadata: Metadata = {
  title: `学年・科目ごとのまとめと一問一答テスト｜小学校・中学校・高校の全${UNITS}単元（無料・印刷できる）｜アオハルラーン`,
  description: `小学校・中学校・高校の全${UNITS}単元の要点を、学年・科目ごとに1枚にまとめました。一問一答テスト（答えつき）もあります。登録なし・無料で、印刷もできます。`,
  alternates: { canonical: `${SITE}/learn/matome` },
  robots: seasonRobots(SEASON_PUBLIC),
};

const LEVELS: { key: MatomeLevel; name: string }[] = [
  { key: "sho", name: "小学校" },
  { key: "chu", name: "中学校" },
  { key: "ko", name: "高校" },
];

export default function Page() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "まとめ" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">まとめ・一問一答</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">学年・科目ごとのまとめ</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        全{UNITS}単元の要点を、学年・科目ごとに1枚にまとめました。一問一答テストは、答えとわけつきです。どちらも印刷できます。
      </p>
      <Link href="/learn/gakunen" className="mt-3 flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
        <span>学年ごとの総復習（小1〜中3。全教科をまとめて見る・まとめテスト）</span>
        <span aria-hidden="true">→</span>
      </Link>
      {LEVELS.map((l) => {
        const sets = MATOME_SETS.filter((s) => s.level === l.key);
        const subjects = [...new Set(sets.map((s) => s.subject))];
        return (
          <section key={l.key} className="mt-8">
            <h2 className="m-0 text-[19px] font-black">{l.name}</h2>
            {subjects.map((subj) => (
              <div key={subj} className="mt-3">
                <h3 className="m-0 text-[13px] font-black text-[#1533B8]">{subj}</h3>
                <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
                  {sets
                    .filter((s) => s.subject === subj)
                    .map((s) => (
                      <li key={s.id} className="flex items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 py-1.5">
                        <Link href={matomeHref(s.id)} className="min-h-[40px] flex-1 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
                          {s.name}のまとめ<span className="ml-1.5 text-[12px] font-bold text-[#3A3D55]">{s.units.length}単元</span>
                        </Link>
                        <Link href={matomeTestHref(s.id)} className="inline-flex min-h-[36px] items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[12.5px] font-black text-[#15172B] no-underline">
                          一問一答
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </section>
        );
      })}
    </LearnShell>
  );
}
