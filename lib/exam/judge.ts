import type { UnivKamoku } from "./univ/types";
import { DEFAULT_RATIOS, judgeRow } from "./judge-data";

// 大学別模試の判定（A〜E）。
// 合格可能性の％は出さない。出すのは「得点率が、その大学の2次試験でどのあたりか」という目安だけ。
// 大学が合格者最低点を公表していて、その原文を確認できたときだけ、judge-data.ts の minPoints を使って
// 「公表された合格最低点にもとづく目安」と書く。確認できていないあいだは「得点率の目安」と書く。

export type JudgeRank = "A" | "B" | "C" | "D" | "E";

export interface JudgeResult {
  rank: JudgeRank;
  /** 「合格ラインを十分に超えています」など */
  label: string;
  /** 0〜1 */
  ratio: number;
  /** 0〜100 の整数 */
  percent: number;
  /** 画面に必ず出す断り書き */
  note: string;
  /** 大学が公表した合格最低点を使えたか（いまはどの大学も false） */
  official: boolean;
  /** 大学が公表した数字の参考（しきい値には使っていない）。無いときは undefined */
  reference?: string;
}

const LABELS: Record<JudgeRank, string> = {
  A: "この型では十分に得点できています",
  B: "合格ラインの目安に届いています",
  C: "あと少しで目安に届きます",
  D: "目安までまだ開きがあります",
  E: "まずは単元の基礎から立て直しましょう",
};

const NOTE_RATIO =
  "A〜E は、この型（出題形式を参考にした練習問題）での得点率の目安です。大学が公表した合格最低点にもとづくものではなく、合格の可能性を示すものでもありません。";
const NOTE_OFFICIAL =
  "A〜E は、大学が公表した合格者最低点と見くらべた目安です。この型は練習問題なので、実際の試験の得点とは異なります。合格の可能性を示すものではありません。";

export function judge({
  univ,
  kamoku,
  score,
  total,
}: {
  univ: string;
  kamoku?: UnivKamoku;
  score: number;
  total: number;
}): JudgeResult {
  const ratio = total > 0 ? Math.max(0, Math.min(1, score / total)) : 0;
  const row = judgeRow(univ, kamoku);
  const r = row?.ratios ?? DEFAULT_RATIOS;
  // 大学が公表した合格最低点を確認できていれば、それを基準にする（いまはどの大学も未設定）
  const official = typeof row?.minPoints === "number" && total > 0;
  const base = official ? row!.minPoints! / total : r.b;
  const rank: JudgeRank = official
    ? ratio >= base * 1.1
      ? "A"
      : ratio >= base
        ? "B"
        : ratio >= base * 0.9
          ? "C"
          : ratio >= base * 0.75
            ? "D"
            : "E"
    : ratio >= r.a
      ? "A"
      : ratio >= r.b
        ? "B"
        : ratio >= r.c
          ? "C"
          : ratio >= r.d
            ? "D"
            : "E";
  const note = [official ? NOTE_OFFICIAL : NOTE_RATIO, row?.note].filter(Boolean).join(" ");
  return { rank, label: LABELS[rank], ratio, percent: Math.round(ratio * 100), note, official, reference: row?.reference };
}
