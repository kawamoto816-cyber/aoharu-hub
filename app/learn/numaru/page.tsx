import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { numaruCourses } from "@/lib/numaru";

// /learn/numaru: 沼るシリーズの入口。コースの一覧は lib/numaru.ts。
// 京都観光の技法とノーベル賞（理科）は試作なので、この入口も検索にはのせない（じゅんさんの OK まで）。

export const metadata: Metadata = {
  title: "沼るシリーズ｜面白くて、人に語りたくなる教養｜アオハルラーン",
  description:
    "学校の単元は「わかる・できる」。沼るシリーズは「面白い・語れる」。アート、京都、ノーベル賞を、見方の型と出典つきの事実で深く読む。",
  robots: { index: false, follow: false },
};

export default function Page() {
  const courses = numaruCourses();
  return (
    <LearnShell
      narrow
      crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "沼るシリーズ" }]}
    >
      <div className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#B42318]">
          大人の教養にも
        </p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-snug sm:text-[32px]">
          沼るシリーズ
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B42318] py-0.5 pl-3.5 text-[16px] font-bold leading-relaxed">
          学校の単元は「わかる・できる」。沼るシリーズは「面白い・語れる」。見方の型をおぼえて、事実は出典で確かめながら、ひとつのテーマを深く読みます。
        </p>
        <ul className="m-0 mt-7 grid list-none gap-4 p-0">
          {courses.map((c) => (
            <li key={c.key}>
              <Link
                href={c.href}
                className="flex flex-col gap-2 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-[18px] text-[#15172B] no-underline shadow-[4px_4px_0_#B42318]"
              >
                <span className="flex flex-wrap items-center gap-2 text-[12px] font-black tracking-[0.1em] text-[#B42318]">
                  {c.tag}
                  {c.draft && (
                    <span className="rounded bg-[#B8892E] px-1.5 py-0.5 text-[11px] tracking-normal text-white">
                      試作
                    </span>
                  )}
                </span>
                <span className="text-[19px] font-black leading-[1.4]">
                  {c.title} →
                </span>
                <span className="text-[13px] leading-[1.75] text-[#3A3D55]">
                  {c.desc}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-6 text-[13px] text-[#5A5D73]">
          ほかのテーマも、少しずつ足していきます。
        </p>
      </div>
    </LearnShell>
  );
}
