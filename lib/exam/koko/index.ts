import type { DaimonSpec } from "../types";
import { KOKO_R8 } from "./data-r8";
import { KOKO_SEITO } from "./data-seito";
import { KOKO_MEYASU } from "./data-meyasu";
import { PREF_TILES } from "@/lib/learn/japan-tiles";
import { build } from "./parts";
import type { KokoPref, KokoSubjectKey } from "./types";

// 公立高校入試の「県別の型」(2026-12-30)。47都道府県×5教科を、県の時間・満点・大問の並びに寄せて組む。
// 問題は単元模試と、試験モードだけの問題 (pool の k-…) から。実在の入試問題ではない。
// サーバー側で読む (画面の部品には、必要な数字だけを props で渡す)。

export type { KokoPref, KokoSubjectKey } from "./types";

const ORDER = PREF_TILES.map((p) => p.name);
/** 地図の並び (北から) */
export const KOKO_PREFS: KokoPref[] = [...KOKO_R8, ...KOKO_SEITO, ...KOKO_MEYASU].sort((a, b) => ORDER.indexOf(a.pref) - ORDER.indexOf(b.pref));
export const getKokoPref = (slug: string) => KOKO_PREFS.find((x) => x.slug === slug);

export const KOKO_SUBJECTS: [KokoSubjectKey, string][] = [["kokugo", "国語"], ["math", "数学"], ["eigo", "英語"], ["rika", "理科"], ["shakai", "社会"]];

export interface KokoSpec {
  key: string;
  pref: KokoPref;
  subject: KokoSubjectKey;
  name: string;
  minutes: number;
  sections: DaimonSpec[];
}

/** key は「tokyo-math」。sections は同じ参照を返す (回をまたいだ重なりの記録 SERIES_CACHE が、sections を鍵にするため) */
const SPECS = new Map<string, KokoSpec>();
for (const pref of KOKO_PREFS)
  for (const [subject, name] of KOKO_SUBJECTS) {
    const [minutes, rows] = pref.subjects[subject];
    const key = `${pref.slug}-${subject}`;
    SPECS.set(key, { key, pref, subject, name, minutes, sections: build(rows, pref.mark) });
  }
export const getKokoSpec = (key: string) => SPECS.get(key);
export const kokoSpecKeys = () => [...SPECS.keys()];
