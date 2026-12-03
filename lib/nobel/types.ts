// 沼るシリーズ「ノーベル賞（理科）」のデータの形。設計は作業メモ numaru-plan.md の「ノーベル賞（理科）の設計」。
// 事実は nobelprize.org と大学・研究所の公式ページで確かめたものだけ。存命の人は公表された業績だけを書く。

export type NobelField = "physics" | "chemistry" | "medicine";

export const FIELD_LABEL: Record<NobelField, string> = {
  physics: "物理学賞",
  chemistry: "化学賞",
  medicine: "生理学・医学賞",
};

export interface NobelLaureate {
  id: string;
  name: string;
  /** よみ */
  reading: string;
  /** 英語の表記（nobelprize.org のとおり） */
  nameEn: string;
  year: number;
  field: NobelField;
  /** 受賞の割合（1＝単独、1/2 なら 0.5） */
  share: number;
  /** 受賞理由（nobelprize.org の英文） */
  motivationEn: string;
  /** 受賞理由のアオハル訳 */
  motivationJa: string;
  /** 存命か（存命の人は収入・私生活を書かない） */
  living: boolean;
  hitokoto: string;
  /** 基本データ（ラベル、値）。出典で確かめたものだけ */
  data: [string, string][];
  /** 発見を3段で：何がわからなかったか → どう考えたか → どう確かめられたか */
  steps: { title: string; body: string }[];
  /** 語りたくなる話 */
  stories: { title: string; body: string }[];
  /** 学校の単元・関連ページ */
  related: { label: string; href: string }[];
  sources: { label: string; url: string }[];
  checkedAt: string;
}
