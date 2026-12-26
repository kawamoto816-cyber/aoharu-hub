import { getLecture } from "@/lib/lecture";
import { LEVELS } from "@/lib/school";
import type { PickerEntry } from "@/components/learn/UnitPicker";

// 「学年 → 教科 → 単元」をえらぶ部品（components/learn/UnitPicker）に渡す一覧。
// /learn の表紙と、塾の生徒の入口（/juku/home）で同じものを使う。

export const PICKER_GRADES = ["小1", "小2", "小3", "小4", "小5", "小6", "中1", "中2", "中3", "高校"];

/** 学校の地図を、学年ごとに並べ直す（図解レクチャーのある単元だけ） */
export function pickerData(): PickerEntry[] {
  const out: PickerEntry[] = [];
  for (const l of LEVELS)
    for (const s of l.subjects)
      for (const g of s.groups) {
        const units = g.units.filter((u) => getLecture(u.id)).map((u) => ({ id: u.id, name: u.name }));
        if (!units.length) continue;
        let grades: string[];
        if (l.name === "高校") grades = ["高校"];
        else if (PICKER_GRADES.includes(g.title)) grades = [g.title];
        else if (l.name === "中学校") grades = ["中1", "中2", "中3"];
        else grades = (g.title.match(/[1-6]/g) ?? []).map((n) => `小${n}`);
        for (const grade of grades) out.push({ grade, subject: s.name, group: g.title, units });
      }
  return out;
}
