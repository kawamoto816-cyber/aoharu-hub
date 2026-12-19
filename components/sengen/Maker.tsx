"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { SENGEN_GOALS, SENGEN_LEVELS, SENGEN_PACES, SENGEN_SUBJECTS, SENGEN_YEAR, sengenHref, sengenText } from "@/lib/sengen";

// 宣言カードを作る（4つをえらぶだけ。名前や自由な文は入れない）。2026-12-19 流入づくり 第2便 G7。
const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black";

function Pick({ legend, items, value, onPick }: { legend: string; items: readonly string[]; value: number | null; onPick: (i: number) => void }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="text-[15px] font-black">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((x, i) => (
          <button key={x} type="button" aria-pressed={value === i} onClick={() => onPick(i)} className={`${btn} ${value === i ? "bg-[#15172B] text-white" : "bg-white"}`}>
            {x}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function SengenMaker() {
  const router = useRouter();
  const [level, setLevel] = useState<number | null>(null);
  const [goal, setGoal] = useState<number | null>(null);
  const [subject, setSubject] = useState<number | null>(null);
  const [pace, setPace] = useState<number | null>(null);
  const ready = level !== null && goal !== null && subject !== null && pace !== null;
  const s = ready ? { level, goal, subject, pace } : null;
  return (
    <div className="mt-6 grid gap-6">
      <Pick legend="① いまは？" items={SENGEN_LEVELS} value={level} onPick={setLevel} />
      <Pick legend={`② ${SENGEN_YEAR}年の目標`} items={SENGEN_GOALS.map((g) => g.label)} value={goal} onPick={setGoal} />
      <Pick legend="③ 力を入れる教科" items={SENGEN_SUBJECTS} value={subject} onPick={setSubject} />
      <Pick legend="④ ペース" items={SENGEN_PACES} value={pace} onPick={setPace} />
      {s && (
        <div>
          <p className="m-0 rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-4 py-3 text-[15px] font-bold leading-relaxed">{sengenText(s)}</p>
          <button
            type="button"
            onClick={() => {
              trackEvent("sengen_make", { level: s.level, goal: s.goal, subject: s.subject, pace: s.pace });
              router.push(`${sengenHref(s)}?from=me`);
            }}
            className={`${btn} mt-3 w-full bg-[#FFE45C]`}
          >
            この宣言でカードを作る
          </button>
        </div>
      )}
    </div>
  );
}
