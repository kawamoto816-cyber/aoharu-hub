import { plain } from "@/components/lecture/Rich";
import { E_MATH_5_WARIAI } from "@/lib/lecture/data/e-math-5-wariai";
import { H_MATH_1_NIJIKANSU } from "@/lib/lecture/data/h-math-1-nijikansu";
import { J_MATH_1_SEIFU } from "@/lib/lecture/data/j-math-1-seifu";
import type { Lecture } from "@/lib/lecture/types";
import { LEVELS } from "@/lib/school";
import type { Grade } from "./scenes";

// 画面の見本（components/toc/Minis.tsx）に出す単元。本物の単元の、確認の問いの1問めを使う（ここに問題を書かない）。
// 3つの単元のデータだけを読む（lib/lecture の一覧から引くと、全部の単元のデータが、保護者の方のページにまで入ってしまうため）。
// サーバー側（ページを作るとき）だけで使う。

/** /learn/hajime の体験と同じ小・中。高校は数学Ⅰ */
const SAMPLE: Record<Grade, Lecture> = { sho: E_MATH_5_WARIAI, chu: J_MATH_1_SEIFU, ko: H_MATH_1_NIJIKANSU };
export const SAMPLE_UNIT: Record<Grade, string> = { sho: SAMPLE.sho.unit, chu: SAMPLE.chu.unit, ko: SAMPLE.ko.unit };

export interface UnitSample {
  unit: string;
  /** 学年の書き方は、本物の成果カード（app/report/[data]/page.tsx）と同じ */
  level: string;
  name: string;
  q: string;
}

/** 学校の地図から、単元の名前・学年や科目・教科・学校段階を引く（lib/lecture の lectureUnitInfo と同じ引き方） */
function infoOf(unit: string) {
  for (const l of LEVELS) for (const s of l.subjects) for (const g of s.groups) for (const u of g.units) if (u.id === unit) return { name: u.name, group: g.title, subject: s.name, level: l.name };
  return undefined;
}

export function sampleOf(grade: Grade): UnitSample {
  const lec = SAMPLE[grade];
  const info = infoOf(lec.unit);
  const q = lec.check[0]?.q;
  if (!info || !q) throw new Error(`見本の単元が見つかりません（${lec.unit}）`);
  return { unit: lec.unit, level: `${info.level}・${info.subject}・${info.group}`, name: plain(info.name), q: plain(q) };
}
