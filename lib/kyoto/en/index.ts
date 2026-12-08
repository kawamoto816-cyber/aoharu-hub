import type { KyotoKata, KyotoSpot, KyotoValueKey } from "../types";
import { BYODOIN_EN } from "./byodoin";
import { DAIGOJI_EN } from "./daigoji";
import { ENRYAKUJI_EN } from "./enryakuji";
import { FUSHIMIINARI_EN } from "./fushimiinari";
import { GINKAKUJI_EN } from "./ginkakuji";
import { KAMIGAMO_EN } from "./kamigamo";
import { KINKAKUJI_EN } from "./kinkakuji";
import { KIYOMIZUDERA_EN } from "./kiyomizudera";
import { KOZANJI_EN } from "./kozanji";
import { NIJOJO_EN } from "./nijojo";
import { NINNAJI_EN } from "./ninnaji";
import { NISHIHONGANJI_EN } from "./nishihonganji";
import { RYOANJI_EN } from "./ryoanji";
import { SAIHOJI_EN } from "./saihoji";
import { SHIMOGAMO_EN } from "./shimogamo";
import { TENRYUJI_EN } from "./tenryuji";
import { TOJI_EN } from "./toji";
import type { KyotoEn } from "./types";
import { UJIGAMI_EN } from "./ujigami";

// 京都観光の技法の英語版。英語の文がある寺社だけ、/en/learn/kyoto/spots/<id> ができる。

export const KYOTO_EN: Record<string, KyotoEn> = {
  byodoin: BYODOIN_EN,
  daigoji: DAIGOJI_EN,
  enryakuji: ENRYAKUJI_EN,
  fushimiinari: FUSHIMIINARI_EN,
  ginkakuji: GINKAKUJI_EN,
  kamigamo: KAMIGAMO_EN,
  kinkakuji: KINKAKUJI_EN,
  kiyomizudera: KIYOMIZUDERA_EN,
  kozanji: KOZANJI_EN,
  nijojo: NIJOJO_EN,
  ninnaji: NINNAJI_EN,
  nishihonganji: NISHIHONGANJI_EN,
  ryoanji: RYOANJI_EN,
  saihoji: SAIHOJI_EN,
  shimogamo: SHIMOGAMO_EN,
  tenryuji: TENRYUJI_EN,
  toji: TOJI_EN,
  ujigami: UJIGAMI_EN,
};

export const KYOTO_EN_HOME = "/en/learn/kyoto";
export const kyotoEnHref = (id: string) => `${KYOTO_EN_HOME}/spots/${id}`;
export const getKyotoEn = (id: string): KyotoEn | undefined => KYOTO_EN[id];

export const KIND_LABEL_EN: Record<KyotoSpot["kind"], string> = {
  tera: "Temple",
  jinja: "Shrine",
  shiro: "Castle",
  rikyu: "Imperial palace or villa",
  iseki: "Historic site",
};

/** 6つの見方の型（英語版では lens とよぶ） */
export const KATA_LABEL_EN: Record<KyotoKata, string> = {
  ricchi: "Setting",
  tatemono: "Buildings",
  butsuzo: "Buddhas and deities",
  niwa: "Gardens",
  sakuhin: "Art",
  kurashi: "Daily life",
};

export const VALUE_LABEL_EN: Record<KyotoValueKey, string> = {
  古さ: "Age",
  文化財: "Cultural properties",
  歴史の舞台: "Stage of history",
  技: "Craft",
  影響: "Influence",
};
