import type { ArtGroup, ValueKey, ViewKata } from "../types";
import { ASHURA_EN } from "./ashura";
import { CHOJUGIGA_EN } from "./chojugiga";
import { FUJIN_EN } from "./fujin";
import { GENJI_EN } from "./genji";
import { HIKONE_EN } from "./hikone";
import { HINOKI_EN } from "./hinoki";
import { KAEN_EN } from "./kaen";
import { KAKITSUBATA_EN } from "./kakitsubata";
import { KOHAKUBAI_EN } from "./kohakubai";
import { NACHI_EN } from "./nachi";
import { SHORIN_EN } from "./shorin";
import type { ArtEn } from "./types";
import { YATSUHASHI_EN } from "./yatsuhashi";
import { YOHEN_EN } from "./yohen";
import { YORITOMO_EN } from "./yoritomo";

// アート鑑賞の技法の英語版。英語の文がある作品だけ、/en/learn/art/works/<id> ができる。

export const ART_EN: Record<string, ArtEn> = {
  ashura: ASHURA_EN,
  chojugiga: CHOJUGIGA_EN,
  fujin: FUJIN_EN,
  genji: GENJI_EN,
  hikone: HIKONE_EN,
  hinoki: HINOKI_EN,
  kaen: KAEN_EN,
  kakitsubata: KAKITSUBATA_EN,
  kohakubai: KOHAKUBAI_EN,
  nachi: NACHI_EN,
  shorin: SHORIN_EN,
  yatsuhashi: YATSUHASHI_EN,
  yohen: YOHEN_EN,
  yoritomo: YORITOMO_EN,
};

export const ART_EN_HOME = "/en/learn/art";
export const artEnHref = (id: string) => `${ART_EN_HOME}/works/${id}`;
export const getArtEn = (id: string): ArtEn | undefined => ART_EN[id];

export const GROUP_LABEL_EN: Record<ArtGroup, string> = {
  kokuho: "National Treasures of Japan",
  seiyo: "Western masterpieces",
  sekai: "Asia and the world",
};

/** 見方の型（英語版では lens とよぶ） */
export const ART_KATA_LABEL_EN: Record<ViewKata, string> = {
  order: "Order of looking",
  comp: "Composition",
  color: "Colour",
  light: "Light",
  icon: "Iconography",
  sym: "Symbol and allegory",
  style: "Style and period",
  mat: "Materials and technique",
  place: "Patron, place and use",
  compare: "Comparing",
  butsuzo: "Buddhist statues",
  byobu: "Screens, hanging scrolls and handscrolls",
  sho: "Calligraphy",
  kogei: "Craft",
  kenchiku: "Architecture",
  words: "In your own words",
};

export const ART_VALUE_LABEL_EN: Record<ValueKey, string> = {
  革新性: "Innovation",
  技術: "Technique",
  希少性: "Rarity",
  物語: "Story",
  影響: "Influence",
};
