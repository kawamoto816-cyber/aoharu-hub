import { UNIV_LIST } from "@/lib/exam/univ/area";
import { hasJugyo } from "@/lib/jugyo";
import { getLecture } from "@/lib/lecture";
import { hasUnitMoshi } from "@/lib/moshi/unit";
import { LEVELS } from "@/lib/school";

// 導入のご案内（/donyu）に出す数。手で書かずに、教材のデータから数える（単元をふやしても、ページの数字がずれないように）。
// 授業・単元模試の全データを読むので、サーバー側（ページを作るとき）だけで使う。

export interface StageNumbers {
  /** 小学校・中学校・高校 */
  name: string;
  subjects: string;
  /** 図解の授業がある単元 */
  lecture: number;
  /** 単元模試がある単元 */
  moshi: number;
  /** 止まる授業（音声と図で進む授業）がある単元 */
  jugyo: number;
}

export function donyuNumbers() {
  const stages: StageNumbers[] = LEVELS.map((l) => {
    const ids = [...new Set(l.subjects.flatMap((s) => s.groups.flatMap((g) => g.units.map((u) => u.id))))].filter((id) => getLecture(id));
    return {
      name: l.name,
      subjects: l.subjects.map((s) => s.name).join("・"),
      lecture: ids.length,
      moshi: ids.filter(hasUnitMoshi).length,
      jugyo: ids.filter(hasJugyo).length,
    };
  });
  const sum = (k: "lecture" | "moshi" | "jugyo") => stages.reduce((a, s) => a + s[k], 0);
  return { stages, lecture: sum("lecture"), moshi: sum("moshi"), jugyo: sum("jugyo"), univ: UNIV_LIST.length };
}
export type DonyuNumbers = ReturnType<typeof donyuNumbers>;
