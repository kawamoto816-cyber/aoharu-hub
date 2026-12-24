"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { TOKI_BAND_UNTIL } from "@/lib/course/toki";
import { useToki } from "@/lib/course/tokiStore";
import { todayJst } from "@/lib/report/card";

const noop = () => () => {};
/** きょう（日本時間）。サーバーで描くときは空 */
export const useToday = () => useSyncExternalStore(noop, () => todayJst(), () => "");

/** 冬休みのあいだ（1月7日まで）だけ出すもの。サーバーでは出しておき、期間を過ぎた端末でだけ消す */
export function UntilWinter({ children }: { children: ReactNode }) {
  const today = useToday();
  return today && today > TOKI_BAND_UNTIL ? null : <>{children}</>;
}

/** 時間割がまだない人にだけ出すもの（計画メーカーの説明やリンク集）。時間割ができた人の画面をすっきりさせる */
export function NoPlan({ children }: { children: ReactNode }) {
  return useToki() ? null : <>{children}</>;
}
