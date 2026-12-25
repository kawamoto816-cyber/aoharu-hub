"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { MATSU_BAND_FROM, MATSU_BAND_UNTIL, TOKI_BAND_UNTIL } from "@/lib/course/toki";
import { useToki } from "@/lib/course/tokiStore";
import { todayJst } from "@/lib/report/card";
import { GAKUNENMATSU_PUBLIC } from "@/lib/season/flags";

const noop = () => () => {};
/** きょう（日本時間）。サーバーで描くときは空 */
export const useToday = () => useSyncExternalStore(noop, () => todayJst(), () => "");

/** 冬休みのあいだ（1月7日まで）だけ出すもの。サーバーでは出しておき、期間を過ぎた端末でだけ消す */
export function UntilWinter({ children }: { children: ReactNode }) {
  const today = useToday();
  return today && today > TOKI_BAND_UNTIL ? null : <>{children}</>;
}

/** 3学期の案内を出す日か（1月8日〜2月28日。学年末テスト対策の公開スイッチがオンのときだけ） */
export const inMatsuSeason = (today: string) => GAKUNENMATSU_PUBLIC && !!today && today >= MATSU_BAND_FROM && today <= MATSU_BAND_UNTIL;

/** 冬休みのあと（1月8日〜2月28日）だけ出すもの。サーバーでは出さず、期間に入った端末でだけ出す */
export function AfterWinter({ children }: { children: ReactNode }) {
  return inMatsuSeason(useToday()) ? <>{children}</> : null;
}

/** 1月8日に3学期の案内へ切りかわるまで出すもの（公開スイッチがオフのあいだは、ずっと出す） */
export function BeforeSangakki({ children }: { children: ReactNode }) {
  const today = useToday();
  return GAKUNENMATSU_PUBLIC && today && today >= MATSU_BAND_FROM ? null : <>{children}</>;
}

/** 1月8日から、ことばを入れかえる（before＝1月7日まで、after＝1月8日から。終わりの日はない） */
export function SangakkiSwap({ before, after }: { before: ReactNode; after: ReactNode }) {
  const today = useToday();
  return <>{GAKUNENMATSU_PUBLIC && today && today >= MATSU_BAND_FROM ? after : before}</>;
}

/** 時間割がまだない人にだけ出すもの（計画メーカーの説明やリンク集）。時間割ができた人の画面をすっきりさせる */
export function NoPlan({ children }: { children: ReactNode }) {
  return useToki() ? null : <>{children}</>;
}
