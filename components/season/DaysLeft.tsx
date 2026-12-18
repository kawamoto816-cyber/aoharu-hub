"use client";

import { useSyncExternalStore } from "react";
import { todayJst } from "@/lib/report/card";

// 「あと◯日」を、開いた日の日本時間で数えて出す（2026-12-19 流入づくり F6）。サーバーでは数えない（作りおきのページが古くならないように）。
const DAY = 86_400_000;
const num = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / DAY;
const noop = () => () => {};

export function DaysLeft({ date, className }: { date: string; className?: string }) {
  const today = useSyncExternalStore(noop, () => todayJst(), () => "");
  if (!today) return <span className={className}>　</span>;
  const n = num(date) - num(today);
  return <span className={className}>{n > 0 ? `あと${n}日` : n === 0 ? "きょう" : "終了"}</span>;
}
