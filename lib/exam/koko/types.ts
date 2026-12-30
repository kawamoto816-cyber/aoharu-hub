import type { Row } from "./parts";

export type KokoSubjectKey = "kokugo" | "math" | "eigo" | "rika" | "shakai";
/** [検査時間(分), 大問の並び] */
export type KokoSubject = [number, Row[]];

/** 県別の入試型。1県＝5教科 */
export interface KokoPref {
  slug: string;
  /** 都道府県の正式な名前 (lib/learn/japan-tiles の name) */
  pref: string;
  /** 1教科の満点 (公式) */
  total: number;
  /** 時間と満点の出どころ */
  source: string;
  /** 大問の構成の出どころ。official＝公式に公開されている問題・正答表・分析で確かめた／meyasu＝目安 */
  kosei: "official" | "meyasu";
  koseiNote: string;
  /** マークシート式 (選択と数値だけにする) */
  mark?: boolean;
  /** 県の入試のしくみの注意 (問題の種類が分かれる など) */
  note?: string;
  subjects: Record<KokoSubjectKey, KokoSubject>;
}
