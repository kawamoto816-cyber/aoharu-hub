"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** 単元idから学年の段階（小学校=sho・中学校=chu・高校=ko） */
export const unitLevel = (unit: string) => (unit.startsWith("e-") ? "sho" : unit.startsWith("j-") ? "chu" : "ko");

/**
 * 単元ページ（図解レクチャー）を開いたことを、1回だけ数える（2026-12-16 戦略キュー S02）。
 * 見た目は何も出さない。管理ダッシュボードの「アオハルラーンの流れ」で、着いた人あたりの割合の分母になる。
 * v は見た目の版（1＝いまのページ、2＝新しい1本道のページ）。
 */
export function UnitLand({ unit, v = 1 }: { unit: string; v?: 1 | 2 }) {
  useEffect(() => {
    trackEvent("unit_land", { unit, level: unitLevel(unit), v });
  }, [unit, v]);
  return null;
}
