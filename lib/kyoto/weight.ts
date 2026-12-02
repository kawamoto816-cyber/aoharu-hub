import type { WeightInput } from "./types";

// 歴史の重み指数（遊びの指標）。12/2 じゅんさん OK「歴史の重み指数、でよいです」。
// 寺社に金額はつけない。式はページにそのまま表示する。
// 4つ目の材料「教科書に出てくるか」は、試作ではまだ数えていない（確かめ方を決めてから足す）。

export const WEIGHT_NOW = 2026;
export const WEIGHT_MAX = { age: 15, bunkazai: 10, heritage: 5 };

export interface WeightResult {
  age: number;
  ageYears: number;
  bunkazai: number;
  bunkazaiRaw: number;
  heritage: number;
  total: number;
  max: number;
}

export function weightIndex(w: WeightInput): WeightResult {
  const ageYears = WEIGHT_NOW - w.oldestYear;
  const age = Math.min(WEIGHT_MAX.age, Math.round((ageYears / 100) * 10) / 10);
  const bunkazaiRaw = w.kokuho * 3 + w.jubun * 0.5;
  const bunkazai = Math.min(WEIGHT_MAX.bunkazai, bunkazaiRaw);
  const heritage = w.worldHeritage ? WEIGHT_MAX.heritage : 0;
  const total = Math.round((age + bunkazai + heritage) * 10) / 10;
  return {
    age,
    ageYears,
    bunkazai,
    bunkazaiRaw,
    heritage,
    total,
    max: WEIGHT_MAX.age + WEIGHT_MAX.bunkazai + WEIGHT_MAX.heritage,
  };
}
