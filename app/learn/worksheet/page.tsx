import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { MATOME_SETS, matomeHref, matomeTestHref, type MatomeLevel } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/worksheet：穴うめワークシートの一覧（2026-12-19 流入づくり F3）。学年・科目ごとに、単元のプリントへ。
// SEASON_PUBLIC が false のあいだは確認用（noindex）。

const SITE = "https://app.bluespring.co.jp";
const UNITS = MATOME_SETS.reduce((a, s) => a + s.units.length, 0);

export const metadata: Metadata = {
  title: `無料プリント・ワークシート一覧｜小学校・中学校・高校の全${UNITS}単元（穴うめ・答えつき）｜アオハルラーン`,
  description: `小学校・中学校・高校の全${UNITS}単元に、1枚ずつプリントがあります。重要語の穴うめ、確認の問い、まちがい直し。答えつきで、そのまま印刷できます。登録なし・無料です。`,
  alternates: { canonical: `${SITE}/learn/worksheet` },
  robots: seasonRobots(SEASON_PUBLIC),
};

const LEVELS: { key: MatomeLevel; name: string }[] = [
  { key: "sho", name: "小学校" },
  { key: "chu", name: "中学校" },
  { key: "ko", name: "高校" },
];

export default function Page() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "プリント" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">穴うめワークシート</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">単元ごとの無料プリント</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        全{UNITS}単元に、1枚ずつプリントがあります。重要語の穴うめ、確認の問い、まちがい直しの3つで、答えは次のページに出ます。学年・科目を開いて、単元をえらんでください。
      </p>
      <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
        家庭での復習にも、学校や塾の授業にも、そのまま印刷して使えます。登録はいりません。
      </p>
      {LEVELS.map((l) => {
        const sets = MATOME_SETS.filter((s) => s.level === l.key);
        const subjects = [...new Set(sets.map((s) => s.subject))];
        return (
          <section key={l.key} className="mt-8">
            <h2 className="m-0 text-[19px] font-black">{l.name}</h2>
            {subjects.map((subj) => (
              <div key={subj} className="mt-3">
                <h3 className="m-0 text-[13px] font-black text-[#1533B8]">{subj}</h3>
                <div className="mt-1.5 grid gap-1.5">
                  {sets
                    .filter((s) => s.subject === subj)
                    .map((s) => (
                      <details key={s.id} id={s.id} className="group rounded-[12px] border-[1.5px] border-[#15172B] bg-white">
                        <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 px-3 text-[14.5px] font-black [&::-webkit-details-marker]:hidden">
                          <span>
                            {s.name}のプリント<span className="ml-1.5 text-[12px] font-bold text-[#3A3D55]">{s.units.length}枚</span>
                          </span>
                          <span aria-hidden="true" className="text-[#1533B8] transition-transform group-open:rotate-90">
                            ›
                          </span>
                        </summary>
                        <ol className="m-0 grid list-none gap-0 border-t border-[#E4E1D2] p-0">
                          {s.units.map((u, i) => (
                            <li key={u.id} className="border-b border-[#EFEDE2] last:border-b-0">
                              <Link href={`/learn/worksheet/${u.id}`} className="flex min-h-[44px] items-center gap-2 px-3 py-2 text-[14px] font-bold text-[#15172B] no-underline">
                                <span className="w-6 shrink-0 text-right text-[12px] font-black text-[#1533B8]">{i + 1}</span>
                                <span>{u.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ol>
                        <p className="m-0 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#E4E1D2] px-3 py-2 text-[12.5px] font-bold">
                          <Link href={`/learn/worksheet/set/${s.id}`} className="inline-flex min-h-[36px] items-center text-[#1533B8] underline underline-offset-2">
                            {s.name}のプリントをまとめて見る
                          </Link>
                          <Link href={matomeHref(s.id)} className="inline-flex min-h-[36px] items-center text-[#1533B8] underline underline-offset-2">
                            {s.name}のまとめ
                          </Link>
                          <Link href={matomeTestHref(s.id)} className="inline-flex min-h-[36px] items-center text-[#1533B8] underline underline-offset-2">
                            一問一答テスト
                          </Link>
                        </p>
                      </details>
                    ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </LearnShell>
  );
}
