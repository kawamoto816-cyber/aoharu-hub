// 「1投稿＝1単元」の画像づくりに使うデータを書き出す（アプリのデータそのまま。書きかえない）。
//   npx tsx scripts/sns-tangen/export-units.ts <出力先の units.json>
// 入るもの：単元id・単元名・学校段階・教科・学年や科目・教科書の順での位置・図のある節（ぱっと見てわかる型を先にならべたもの）。
import { writeFileSync } from "node:fs";
import { LECTURES, hasLecture, lectureUnitInfo } from "@/lib/lecture";
import { LEVELS } from "@/lib/school";
import { plain } from "@/components/lecture/Rich";
import { tangenLabel, tangenUnit } from "@/lib/social/tangen";

// ぱっと見てわかる型を先に（流れ・循環・原因と結果・くらべる表・分類・数直線・面積図・年表 → 式の変形 → 色見本など）。
// じゅんさんの指示（2027-01-01）：「図解を中心に、パッと見てわかるものを、トップ画面に」。
const FIG_PREF = ["flow", "cycle", "cause", "compare", "tree", "numberline", "area", "timeline", "formula", "swatches", "composition", "colorwheel"];
const rank = (t: string) => {
  const i = FIG_PREF.indexOf(t);
  return i < 0 ? FIG_PREF.length : i;
};

// 教科書の順（学校の地図＝lib/school の並び）での位置：seq＝その学年・科目の中で何番め（0から）、gn＝その中の単元の数。
// 順番の表を作り直すとき（scripts/sns-tangen/order.py）に使う。
const SEQ = new Map<string, { seq: number; gn: number }>();
for (const l of LEVELS)
  for (const s of l.subjects)
    for (const g of s.groups) {
      const us = g.units.filter((u) => hasLecture(u.id));
      us.forEach((u, k) => SEQ.set(u.id, { seq: k, gn: us.length }));
    }

const out = LECTURES.map((l) => {
  const i = lectureUnitInfo(l.unit);
  const u = tangenUnit(l.unit);
  // 図のある節ぜんぶ（写真の資料は、投稿に使わない）。k＝節の番号（1から）
  const figs = l.sections
    .map((s, k) => (s.figure ? { k: k + 1, type: s.figure.type as string } : null))
    .filter((x): x is { k: number; type: string } => x !== null)
    .sort((a, b) => rank(a.type) - rank(b.type) || a.k - b.k);
  return {
    unit: l.unit,
    name: plain(i?.name ?? l.unit),
    level: i?.level ?? "",
    subject: i?.subject ?? "",
    group: i?.group ?? "",
    label: u ? tangenLabel(u) : "",
    seq: SEQ.get(l.unit)?.seq ?? 0,
    gn: SEQ.get(l.unit)?.gn ?? 1,
    figs,
  };
});
const file = process.argv[2];
if (!file) throw new Error("出力先を指定してください: npx tsx scripts/sns-tangen/export-units.ts <units.json>");
writeFileSync(file, JSON.stringify(out));
console.log("units", out.length, "図なし", out.filter((u) => !u.figs.length).length);
