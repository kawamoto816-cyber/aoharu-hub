import { plain } from "@/components/lecture/Rich";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import type { Grade } from "./scenes";

// 画面の見本（components/toc/Minis.tsx）に出す単元。本物の単元の、確認の問いの1問めを使う（ここに問題を書かない）。
// 単元のデータを読むので、サーバー側（ページを作るとき）だけで使う。

/** /learn/hajime の体験と同じ小・中。高校は数学Ⅰ */
export const SAMPLE_UNIT: Record<Grade, string> = { sho: "e-math-5-wariai", chu: "j-math-1-seifu", ko: "h-math-1-nijikansu" };

export interface UnitSample {
  unit: string;
  /** 学年の書き方は、本物の成果カード（app/report/[data]/page.tsx）と同じ */
  level: string;
  name: string;
  q: string;
}

export function sampleOf(grade: Grade): UnitSample {
  const unit = SAMPLE_UNIT[grade];
  const info = lectureUnitInfo(unit);
  const q = getLecture(unit)?.check[0]?.q;
  if (!info || !q) throw new Error(`見本の単元が見つかりません（${unit}）`);
  return { unit, level: `${info.level}・${info.subject}・${info.group}`, name: plain(info.name), q: plain(q) };
}
