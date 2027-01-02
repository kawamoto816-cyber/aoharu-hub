"use client";

import { dayLabel, daysBetween } from "@/lib/juku/course-plan";
import { useCoursePlanInfo } from "./CourseCheck";

// 共通テスト対策コース：生徒のページの上に出す「共通テストまであと何日」（2027-01-02。公立高校の KokoMine と同じ考え方）。
// 出るのは、先生が共通テストの日を入れた生徒にだけ（コースの名簿に入っている人。GET /api/juku/course?c=kyotsu）。
// 入れていなければ、何も出さない。日にちは、先生が入れたもの（生徒も、受験票と大学入試センターの発表で確かめる、と書く）。

const today = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);

export function KyotsuMine() {
  const { ready, exam } = useCoursePlanInfo("kyotsu");
  if (!ready || !exam) return null;
  const left = daysBetween(today(), exam);
  return (
    <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 print:hidden">
      <p className="m-0 text-[14px] font-black">
        共通テストの日（1日め）：{dayLabel(exam)}
        <span className="ml-2 text-[13px] font-bold text-[#1533B8]">{left > 0 ? `あと${left}日` : left === 0 ? "きょう" : "共通テストの日を過ぎています"}</span>
      </p>
      <p className="m-0 text-[12px] leading-relaxed text-[#5A5D75]">先生が入れた日です。日にちと時間割は、受験票と、大学入試センターの発表でも確かめてください。</p>
    </div>
  );
}
