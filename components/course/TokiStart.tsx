"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Rich } from "@/components/lecture/Rich";
import { nextDay, saveToki, stampCount, useToki } from "@/lib/course/tokiStore";
import { TOKI_PLAN, type TokiCourse } from "@/lib/course/toki";
import { todayJst } from "@/lib/report/card";
import { trackEvent } from "@/lib/analytics";

// コースを1回おすだけで、きょうから14日の時間割を始める（2026-12-24）。えらんだ内容はこの端末だけに保存する。
export function TokiStart({ courses, gradeKey, kids }: { courses: TokiCourse[]; gradeKey: string; kids: boolean }) {
  const router = useRouter();
  const plan = useToki();
  const [ask, setAsk] = useState<TokiCourse | null>(null);
  const start = (c: TokiCourse) => {
    trackEvent("toki_start", { grade: gradeKey, course: c.key, len: c.len ?? 14, kind: c.kind ?? "toki" });
    saveToki({ grade: c.grade, sets: c.sets, from: c.from, upto: c.upto, start: todayJst(), days: c.days, ...(c.len ? { len: c.len } : {}), ...(c.kind ? { kind: c.kind } : {}) });
    router.push(`${TOKI_PLAN}#kyou`);
  };
  const busy = plan !== null && stampCount(plan) > 0 && nextDay(plan) !== null;
  return (
    <div className="mt-3 grid gap-2.5">
      {courses.map((c) => (
        <button
          key={c.key}
          type="button"
          onClick={() => (busy ? setAsk(c) : start(c))}
          className="flex min-h-[64px] w-full items-center justify-between gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2.5 text-left text-[#15172B] shadow-[3px_3px_0_#15172B] active:translate-y-0.5 active:shadow-none"
        >
          <span>
            <b className="block text-[17px] font-black leading-snug">{c.name}</b>
            <span className="text-[12.5px] font-bold text-[#3A3D55]">
              <Rich text={kids ? `1日《にち》 ${c.perDay}コマ・ぜんぶで ${c.units}単元《たんげん》` : `1日${c.perDay}コマ・ぜんぶで${c.units}単元`} />
            </span>
          </span>
          <span className="shrink-0 text-[14px] font-black">
            <Rich text={kids ? "始《はじ》める →" : "始める →"} />
          </span>
        </button>
      ))}
      {ask && plan && (
        <div role="alert" className="rounded-[14px] border-[1.5px] border-[#B42318] bg-white p-3.5">
          <p className="m-0 text-[14px] font-bold leading-relaxed">
            いまの時間割（スタンプ{stampCount(plan)}こ）があります。「{ask.name}」を新しく始めると、いまのスタンプは消えます。
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button type="button" onClick={() => router.push(`${TOKI_PLAN}#kyou`)} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black">
              いまのつづきをする
            </button>
            <button type="button" onClick={() => start(ask)} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black">
              新しく始める
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
