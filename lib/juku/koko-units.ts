// 公立高校対策コース：土台の回（第4〜13回）に出す、単元の一覧（2027-01-02）。
// 単元のまとまりは、模試と同じもの（lib/exam/chu.ts の UNIT_GROUPS）。名前は、学校の地図（lib/school）から引く。
// 学校の地図を読みこむので、サーバーのページ（生徒の回のページ・先生のしおり・点検）だけで使う。

import { UNIT_GROUPS } from "@/lib/exam/chu";
import { LEVELS } from "@/lib/school";

/** まとまりの呼び方 */
export const KOKO_GROUP_LABEL: Record<string, string> = {
  M_KAZU: "数と式・方程式",
  M_KANSU: "関数",
  M_ZUKEI: "図形",
  M_DATA: "データの活用・確率",
  S_BUTSURI: "物理",
  S_KAGAKU: "化学",
  S_SEIBUTSU: "生物",
  S_CHIGAKU: "地学",
  E_GOI: "語い",
  E_BUNPO: "文法",
  E_DOKKAI: "長文・リスニング",
  E_SAKUBUN: "英作文",
  J_KANJI: "漢字・語句",
  J_BUNPO: "文法・敬語",
  J_SETSUMEI: "説明的な文章・書く・話す",
  J_BUNGAKU: "文学的な文章",
  J_KOTEN: "古文・漢文",
  SO_SEKAI: "世界の地理",
  SO_NIHON: "日本の地理",
  SO_KODAI: "歴史（古代〜江戸時代）",
  SO_KINDAI: "歴史（開国〜現代）",
  CIVICS: "公民",
};

const CHU = LEVELS.find((l) => l.key === "chu");
const NAME = new Map<string, string>();
for (const s of CHU?.subjects ?? []) for (const g of s.groups) for (const u of g.units) NAME.set(u.id, u.name);
/** 公民的分野の単元（UNIT_GROUPS には無いので、地図から引く） */
const CIVICS = (CHU?.subjects ?? []).flatMap((s) => s.groups.filter((g) => g.title === "公民的分野").flatMap((g) => g.units.map((u) => u.id)));

export interface KokoUnit {
  id: string;
  name: string;
  /** 単元のページ（授業 → 練習 → 単元模試） */
  href: string;
}

/** まとまりの鍵 → 単元の一覧（地図に無い単元は出さない） */
export function kokoUnits(group: string): KokoUnit[] {
  const ids = group === "CIVICS" ? CIVICS : (UNIT_GROUPS[group] ?? []);
  return ids.filter((id) => NAME.has(id)).map((id) => ({ id, name: NAME.get(id) ?? id, href: `/learn/lecture/${id}` }));
}
