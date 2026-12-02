import { KIYOMIZUDERA } from "./spots/kiyomizudera";
import { SHIMOGAMO } from "./spots/shimogamo";
import type { KyotoSpot } from "./types";
import { weightIndex } from "./weight";

// 京都観光の技法：寺社のページの一覧。試作（2026-12-02）は清水寺と下鴨神社。

export const KYOTO_HOME = "/learn/kyoto";
export const KYOTO_SPOTS: KyotoSpot[] = [KIYOMIZUDERA, SHIMOGAMO];

export function kyotoSpotHref(id: string): string {
  return `${KYOTO_HOME}/spots/${id}`;
}
export function kyotoKataHref(key: string): string {
  return `${KYOTO_HOME}/kata/${key}`;
}
export function getKyotoSpot(id: string): KyotoSpot | undefined {
  return KYOTO_SPOTS.find((s) => s.id === id);
}
export function kyotoValueTotal(s: KyotoSpot): number {
  return s.values.reduce((a, v) => a + v.score, 0);
}
/** 歴史の重み指数の高い順 */
export function kyotoRanking() {
  return KYOTO_SPOTS.map((s) => ({ spot: s, w: weightIndex(s.weight) })).sort(
    (a, b) => b.w.total - a.w.total,
  );
}
