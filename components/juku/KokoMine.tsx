"use client";

import Link from "next/link";
import { dayLabel, daysBetween } from "@/lib/juku/course-plan";
import { useCoursePlanInfo } from "./CourseCheck";

// 公立高校対策コース：生徒のページの上に出す「入試まであと何日」と、受ける都道府県への道（2027-01-02）。
// 出るのは、先生が入試の日（と都道府県）を入れた生徒にだけ（コースの名簿に入っている人。GET /api/juku/course?c=koko）。
// 入れていなければ、何も出さない。日にちは、先生が入れたもの（生徒も、学校の資料で確かめる、と書く）。

const today = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);

export function KokoMine({ prefs }: { /** 47都道府県（県の型の模試がある県）。guide＝県別ガイドがある県 */ prefs: { slug: string; name: string; guide: boolean }[] }) {
  const { ready, exam, pref } = useCoursePlanInfo("koko");
  if (!ready || (!exam && !pref)) return null;
  const p = pref ? prefs.find((x) => x.slug === pref) : undefined;
  const left = exam ? daysBetween(today(), exam) : null;
  return (
    <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 print:hidden">
      {exam && left !== null && (
        <p className="m-0 text-[14px] font-black">
          入試の日：{dayLabel(exam)}
          <span className="ml-2 text-[13px] font-bold text-[#1533B8]">{left > 0 ? `あと${left}日` : left === 0 ? "きょう" : "入試の日を過ぎています"}</span>
        </p>
      )}
      {exam && <p className="m-0 text-[12px] leading-relaxed text-[#5A5D75]">先生が入れた日です。日にちは、学校や教育委員会の資料でも確かめてください。</p>}
      {p && (
        <p className="m-0 mt-1 flex flex-wrap gap-x-5">
          <Link href={`/learn/koko-moshi/${p.slug}`} className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
            {p.name}の型の模試
          </Link>
          {p.guide && (
            <Link href={`/learn/koko-guide/${p.slug}`} className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
              {p.name}の県別ガイド（日程と教科・時間）
            </Link>
          )}
        </p>
      )}
    </div>
  );
}
