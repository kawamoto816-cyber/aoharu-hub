"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Rich } from "@/components/lecture/Rich";
import { TOKI_BAND_UNTIL, TOKI_PLAN, tokiHref } from "@/lib/course/toki";
import { saveToki, useToki } from "@/lib/course/tokiStore";
import { useUnitFlow } from "@/lib/lecture/unitFlow";
import { todayJst } from "@/lib/report/card";
import { trackEvent } from "@/lib/analytics";
import { useToday } from "./UntilWinter";

// 単元ページの「ためす」のすぐ下：この単元を1日目にして、その場で冬期講習を始める（2026-12-25 じゅんさんOK）。
// 塾でいう「体験授業のあと、そのまま受講」。おしてもページは変わらない。読み終えると、ページの下でスタンプ1こ目がおせる。
// 出すのは、3問をためし終えた人で、まだ時間割がない人だけ。1月7日のあとは出さない。有料の案内は入れない。
export interface TokiHereStart {
  grade: string;
  sets: string[];
  from: Record<string, number>;
  upto: Record<string, number>;
  first: string;
  days: string[][];
}

export function TokiHere({ unit, kids, gradeKey, label, kyoka, start }: { unit: string; kids: boolean; gradeKey: string; label: string; kyoka: string; start: TokiHereStart }) {
  const plan = useToki();
  const flow = useUnitFlow(unit);
  const today = useToday();
  const mine = plan?.first === unit && !plan.stamps?.[1];
  const offer = !plan && !!flow.pre && !!today && today <= TOKI_BAND_UNTIL;
  useEffect(() => {
    if (offer) trackEvent("toki_here_view", { unit });
  }, [offer, unit]);
  const r = (kid: string, std: string) => <Rich text={kids ? kid : std} />;
  const box = "mt-4 rounded-[18px] border-[1.5px] border-[#15172B] p-4";

  if (mine)
    return (
      <section aria-label="冬期講習" className={`${box} bg-[#15172B] text-white`}>
        <p className="m-0 text-[12.5px] font-black text-[#FFE45C]">{r("冬期講習《とうきこうしゅう》　1日目《にちめ》", "冬期講習　1日目")}</p>
        <p className="m-0 mt-1 text-[15.5px] font-black leading-relaxed">
          {r("時間割《じかんわり》が できました。この ページを さいごまで やると、下《した》で 出席《しゅっせき》スタンプが おせます。", "時間割ができました。このページを最後までやると、下で出席スタンプがおせます。")}
        </p>
        <Link href={TOKI_PLAN} className="mt-2 inline-flex min-h-[44px] items-center text-[13.5px] font-bold text-white underline underline-offset-2">
          {r("時間割《じかんわり》を 見《み》る →", "時間割を見る →")}
        </Link>
      </section>
    );
  if (!offer) return null;
  return (
    <section aria-labelledby="toki-here-h" className={`${box} bg-[#FFFBE6]`}>
      <p className="m-0 text-[12.5px] font-black text-[#1533B8]">{r("アオハル冬期講習《とうきこうしゅう》（0円《えん》・申込《もうしこみ》なし）", "アオハル冬期講習（0円・申込なし）")}</p>
      <h2 id="toki-here-h" className="m-0 mt-1 text-[17px] font-black leading-snug">
        {r("この 単元《たんげん》を 1日目《にちめ》にして、始《はじ》めよう", "この単元を1日目にして、始める")}
      </h2>
      <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
        {r(
          `${label}・${kyoka}の 14日《か》の 時間割《じかんわり》が できます。この ページを さいごまで やると、出席《しゅっせき》スタンプ 1こ目《め》。`,
          `${label}・${kyoka}の14日の時間割ができます。このページを最後までやると、出席スタンプ1こ目です。`,
        )}
      </p>
      <button
        type="button"
        onClick={() => {
          trackEvent("toki_start", { grade: gradeKey, course: "unit", len: 14 });
          saveToki({ ...start, start: todayJst() });
        }}
        className="mt-3 min-h-[52px] w-full rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[16px] font-black text-[#15172B] shadow-[3px_3px_0_#15172B] active:translate-y-0.5 active:shadow-none"
      >
        {r("ここから 始《はじ》める", "ここから始める")}
      </button>
      <Link href={tokiHref(gradeKey)} className="mt-1 inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
        {r("ほかの 教科《きょうか》も えらぶ・くわしく 見《み》る →", "ほかの教科もえらぶ・くわしく見る →")}
      </Link>
    </section>
  );
}
