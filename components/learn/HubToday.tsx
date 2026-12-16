"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useAllFlow } from "@/lib/lecture/unitFlow";
import { lectureV2Href } from "@/lib/lecture/v2";
import { todayJst } from "@/lib/report/card";

// 表紙 v2 の上の2枚（2026-12-16 戦略キュー S52）：きょうの1単元（さいごに進めた単元のつづき）と、定期テストまであと何日。
// どちらもこの端末の記録（localStorage）だけを読む。記録がなければ、はじめかた・計画づくりへ案内する。

const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener("aoharu-teiki", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("aoharu-teiki", cb);
  };
};
const readTeiki = () => {
  try {
    return localStorage.getItem("aoharu_teiki_v1") ?? "";
  } catch {
    return "";
  }
};
const day = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 86_400_000;
const card = "flex min-h-[88px] flex-col justify-between rounded-[18px] border-[1.5px] border-[#15172B] p-4 text-[#15172B] no-underline";

export function HubToday({ names }: { names: Record<string, string> }) {
  const flows = useAllFlow();
  const rawTeiki = useSyncExternalStore(subscribe, readTeiki, () => "");
  const today = useSyncExternalStore(subscribe, () => todayJst(), () => "");
  const last = Object.entries(flows)
    .filter(([u, f]) => f.at && names[u])
    .sort((a, b) => (b[1].at ?? 0) - (a[1].at ?? 0))[0];
  let test: string | null = null;
  try {
    const t = rawTeiki ? (JSON.parse(rawTeiki) as { test?: string }).test : undefined;
    test = typeof t === "string" ? t : null;
  } catch {
    test = null;
  }
  const left = test && today ? day(test) - day(today) : null;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {last ? (
        <Link href={lectureV2Href(last[0])} className={`${card} bg-[#FFE45C]`}>
          <span className="text-[12px] font-black text-[#1533B8]">きょうの1単元（つづき）</span>
          <span className="text-[18px] font-black">{names[last[0]]} →</span>
        </Link>
      ) : (
        <Link href="/learn/hajime" className={`${card} bg-[#FFE45C]`}>
          <span className="text-[12px] font-black text-[#1533B8]">きょうの1単元</span>
          <span className="text-[18px] font-black">60秒で学び方をためして、始める →</span>
        </Link>
      )}
      <Link href="/learn/teiki" className={`${card} bg-white`}>
        <span className="text-[12px] font-black text-[#1533B8]">定期テスト</span>
        <span className="text-[18px] font-black">{left !== null && left >= 0 ? `テストまで あと${left}日 →` : "テストの日から計画を作る →"}</span>
      </Link>
    </div>
  );
}
