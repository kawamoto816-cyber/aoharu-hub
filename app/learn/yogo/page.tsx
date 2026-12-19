import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import type { MatomeLevel } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { yogoHref, yogoOf, yogoSets } from "@/lib/yogo";

// /learn/yogo：用語集の一覧（2026-12-19 流入づくり 第2便 G2）。
const SITE = "https://app.bluespring.co.jp";
const SETS = yogoSets();
const TOTAL = SETS.reduce((a, s) => a + yogoOf(s).length, 0);

export const metadata: Metadata = {
  title: `学年・科目ごとの用語集｜小学校・中学校・高校の重要語 ${TOTAL}語（無料）｜アオハルラーン`,
  description: `小学校・中学校・高校の授業に出てくる重要語${TOTAL}語の意味を、学年・科目ごとにまとめました。説明は図解の授業のページにある文で、それぞれ授業のページへ進めます。登録なし・無料。`,
  alternates: { canonical: `${SITE}/learn/yogo` },
  robots: seasonRobots(SEASON_PUBLIC),
};

const LEVELS: { key: MatomeLevel; name: string }[] = [
  { key: "sho", name: "小学校" },
  { key: "chu", name: "中学校" },
  { key: "ko", name: "高校" },
];

export default function Page() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "用語集" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">用語集</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">学年・科目ごとの用語集</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        授業に出てくる重要語 {TOTAL}語の意味を、学年・科目ごとにまとめました。説明は、図解の授業のページにある文です。
      </p>
      {LEVELS.map((l) => {
        const sets = SETS.filter((s) => s.level === l.key);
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
                      <li key={s.id}>
                        <Link href={yogoHref(s.id)} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[14.5px] font-black text-[#15172B] no-underline">
                          <span>
                            {s.name}の用語集<span className="ml-1.5 text-[12px] font-bold text-[#3A3D55]">{yogoOf(s).length}語</span>
                          </span>
                          <span aria-hidden="true" className="text-[#1533B8]">→</span>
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
