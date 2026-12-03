import { BYODOIN } from "./spots/byodoin";
import { DAIGOJI } from "./spots/daigoji";
import { GINKAKUJI } from "./spots/ginkakuji";
import { KAMIGAMO } from "./spots/kamigamo";
import { KINKAKUJI } from "./spots/kinkakuji";
import { KIYOMIZUDERA } from "./spots/kiyomizudera";
import { KOZANJI } from "./spots/kozanji";
import { NIJOJO } from "./spots/nijojo";
import { NINNAJI } from "./spots/ninnaji";
import { NISHIHONGANJI } from "./spots/nishihonganji";
import { RYOANJI } from "./spots/ryoanji";
import { SHIMOGAMO } from "./spots/shimogamo";
import { UJIGAMI } from "./spots/ujigami";
import { SAIHOJI } from "./spots/saihoji";
import { TENRYUJI } from "./spots/tenryuji";
import { TOJI } from "./spots/toji";
import type { KyotoSpot } from "./types";

// 京都観光の技法：寺社のページの一覧。試作（2026-12-02）は清水寺と下鴨神社。

export const KYOTO_HOME = "/learn/kyoto";
export const KYOTO_SPOTS: KyotoSpot[] = [
  KIYOMIZUDERA,
  SHIMOGAMO,
  KINKAKUJI,
  GINKAKUJI,
  NIJOJO,
  DAIGOJI,
  NINNAJI,
  BYODOIN,
  UJIGAMI,
  KOZANJI,
  SAIHOJI,
  TENRYUJI,
  RYOANJI,
  NISHIHONGANJI,
  KAMIGAMO,
  TOJI,
];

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
