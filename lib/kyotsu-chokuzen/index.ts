import { getMatomeSet, type MatomeSet } from "@/lib/matome/sets";

// 共通テストの直前チェック（2026-12-19 流入づくり 第4便 I2）。/learn/kyotsu-chokuzen/<科目>。
// 科目の名前は、大学入試センター「令和9年度 大学入学共通テスト 受験上の注意」の出題教科・科目の表のとおり（12/19 確認）。
// それぞれに、同じ名前の高校の科目（まとめのセット）を当てる。名前がそのまま対応するものだけ。
// 『国語』『英語』は、どの科目のどの単元が範囲かをこの資料で確かめていないので、ここには入れない。

export interface KyotsuSubject {
  key: string;
  /** 共通テストの科目名（資料の表記） */
  name: string;
  kyoka: string;
  /** えらび方などの注意（資料に書いてあること） */
  note?: string;
  sets: MatomeSet[];
}

const DEF: { key: string; name: string; kyoka: string; note?: string; ids: string[] }[] = [
  { key: "chiri", name: "地理総合，地理探究", kyoka: "地理歴史", ids: ["ko-chiri-sogo", "ko-chiri-tankyu"] },
  { key: "nihonshi", name: "歴史総合，日本史探究", kyoka: "地理歴史", ids: ["ko-rekishi-sogo", "ko-nihonshi-tankyu"] },
  { key: "sekaishi", name: "歴史総合，世界史探究", kyoka: "地理歴史", ids: ["ko-rekishi-sogo", "ko-sekaishi-tankyu"] },
  { key: "rinri", name: "公共，倫理", kyoka: "公民", ids: ["ko-kokyo", "ko-rinri"] },
  { key: "seikei", name: "公共，政治・経済", kyoka: "公民", ids: ["ko-kokyo", "ko-seikei"] },
  { key: "sogo", name: "地理総合/歴史総合/公共", kyoka: "地理歴史・公民", note: "「地理総合」「歴史総合」「公共」の3つの出題範囲から、2つをえらんで解答します。", ids: ["ko-chiri-sogo", "ko-rekishi-sogo", "ko-kokyo"] },
  { key: "sugaku-1a", name: "数学Ⅰ，数学A", kyoka: "数学①", ids: ["ko-sugaku-1", "ko-sugaku-a"] },
  { key: "sugaku-1", name: "数学Ⅰ", kyoka: "数学①", ids: ["ko-sugaku-1"] },
  { key: "sugaku-2bc", name: "数学Ⅱ，数学B，数学C", kyoka: "数学②", ids: ["ko-sugaku-2", "ko-sugaku-b", "ko-sugaku-c"] },
  { key: "kiso", name: "物理基礎/化学基礎/生物基礎/地学基礎", kyoka: "理科", note: "4つの出題範囲から、2つをえらんで解答します。", ids: ["ko-butsuri-kiso", "ko-kagaku-kiso", "ko-seibutsu-kiso", "ko-chigaku-kiso"] },
  { key: "butsuri", name: "物理", kyoka: "理科", ids: ["ko-butsuri"] },
  { key: "kagaku", name: "化学", kyoka: "理科", ids: ["ko-kagaku"] },
  { key: "seibutsu", name: "生物", kyoka: "理科", ids: ["ko-seibutsu"] },
  { key: "chigaku", name: "地学", kyoka: "理科", ids: ["ko-chigaku"] },
  { key: "joho", name: "情報Ⅰ", kyoka: "情報", ids: ["ko-joho-1"] },
];

export const KYOTSU_SUBJECTS: KyotsuSubject[] = DEF.map((d) => ({ key: d.key, name: d.name, kyoka: d.kyoka, note: d.note, sets: d.ids.map((id) => getMatomeSet(id)).filter((s): s is MatomeSet => !!s) })).filter((s) => s.sets.length > 0);
export const getKyotsuSubject = (key: string) => KYOTSU_SUBJECTS.find((s) => s.key === key);
export const kyotsuChokuzenHref = (key: string) => `/learn/kyotsu-chokuzen/${key}`;
export const kyotsuUnits = (s: KyotsuSubject) => s.sets.reduce((a, x) => a + x.units.length, 0);
/** 資料の出典（ページに出す） */
export const KYOTSU_SOURCE = { label: "大学入試センター「令和9年度大学入学者選抜に係る大学入学共通テスト 受験上の注意」（2026年12月19日に確認）", url: "https://www.dnc.ac.jp/albums/abm.php?d=753&amp=&f=abm00017931.pdf" };
