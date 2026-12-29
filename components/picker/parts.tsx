"use client";

import { useEffect, useState } from "react";
import { PREF_STORE_KEY, prefTile } from "@/lib/learn/japan-tiles";

// 「えらぶ」画面（公立高校入試・2次試験の過去問チャレンジ、大学別模試）で共通の部品。

/** 教科の色と、丸の中の1文字 */
const KYOKA: [RegExp, string, string, string][] = [
  [/国語/, "国", "#E8412C", "国語"],
  [/数学/, "数", "#1533B8", "数学"],
  [/英語/, "英", "#7B2FBE", "英語"],
  [/物理|化学|生物|地学|理科/, "理", "#11643A", "理科"],
  [/日本史|世界史|地理|社会|公民|倫理|政治/, "社", "#B26A00", "地歴・社会"],
];
export function kyokaOf(subject: string): { ch: string; color: string; group: string } {
  for (const [re, ch, color, group] of KYOKA) if (re.test(subject)) return { ch, color, group };
  return { ch: subject.slice(0, 1), color: "#15172B", group: "そのほか" };
}
export const KYOKA_ORDER = ["国語", "数学", "英語", "理科", "地歴・社会", "そのほか"];

export function SubjectMark({ subject, size = 40 }: { subject: string; size?: number }) {
  const k = kyokaOf(subject);
  return (
    <span aria-hidden="true" className="flex flex-none items-center justify-center rounded-full font-black text-white" style={{ width: size, height: size, background: k.color, fontSize: size * 0.45 }}>
      {k.ch}
    </span>
  );
}

/** 「① 都道府県をえらぶ」のような、手順の見出し */
export function StepHead({ n, children, done = false }: { n: number; children: React.ReactNode; done?: boolean }) {
  return (
    <h2 className="m-0 flex items-center gap-2 text-[17px] font-black">
      <span aria-hidden="true" className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border-[1.5px] border-[#15172B] text-[14px] font-black ${done ? "bg-[#15172B] text-white" : "bg-[#FFE45C] text-[#15172B]"}`}>
        {done ? "✓" : n}
      </span>
      {children}
    </h2>
  );
}

/** 年度などの、2〜3個から1つえらぶ切りかえ */
export function Segments({ items, value, onPick, label }: { items: string[]; value: string; onPick: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1.5">
      {items.map((x) => (
        <button key={x} type="button" aria-pressed={x === value} onClick={() => onPick(x)} className={`min-h-[44px] cursor-pointer rounded-full border-[1.5px] border-[#15172B] px-4 text-[14.5px] font-black ${x === value ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}>
          {x}
        </button>
      ))}
    </div>
  );
}

/**
 * えらんだ都道府県（この端末におぼえておく。サーバーには送らない）。
 * allowed：そのページでえらべる県。おぼえていた県がえらべないときは、えらんでいない状態で始める。
 */
export function usePref(allowed: Set<string>): [string | null, (p: string | null) => void] {
  const [pref, setPref] = useState<string | null>(null);
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const v = window.localStorage.getItem(PREF_STORE_KEY);
        if (v && prefTile(v) && allowed.has(v)) setPref(v);
      } catch {
        // おぼえられない環境では、毎回えらんでもらう
      }
    }, 0);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pick = (p: string | null) => {
    setPref(p);
    try {
      if (p) window.localStorage.setItem(PREF_STORE_KEY, p);
    } catch {
      // 何もしない
    }
  };
  return [pref, pick];
}

export const pickCard = "flex min-h-[64px] items-center gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-3 text-[#15172B] no-underline shadow-[3px_3px_0_#15172B] transition-transform hover:-translate-y-0.5 hover:bg-[#FFFBE6] active:translate-y-0 active:shadow-none";
export const panel = "rounded-[20px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:p-5";
