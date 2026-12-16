import { getOshieru, plain } from "./index";

// えらんで教える（AIなし）（2026-12-16 戦略キュー S15）。
// 単元ページの1本道の「教える」。AIは呼ばない。オシエルの誤解セットと、図解レクチャーの「よくあるまちがい」だけから組む。
//   1) ハルの思いこみ（誤解セットの最初の一言）
//   2) 教え方を3つからえらぶ：
//        best  … 「ちがうよ」＋正しい内容＋わけ
//        noWhy … 「ちがうよ」＋正しい内容（わけを言わない）
//        agree … 「そのとおり」（ハルの思いこみに賛成してしまう）
//      3つとも、レクチャーの mistakes の wrong・right・why をそのまま使う。新しい事実は足さない。
//   3) ハルの言い直し（誤解セットの restatements から1つ）が、合っているかどうかを見ぬく
// 並び順と、どの言い直しを出すかは、単元idから決まった形にする（毎回同じ・単元ごとにばらける）。

export type TeachOptionKind = "best" | "noWhy" | "agree";

export interface TeachPickData {
  /** 小1〜小3（ひらがな中心の言い方にする） */
  low: boolean;
  /** ハルの最初の一言 */
  opener: string;
  /** ハルの思いこみ（そのまま） */
  wrong: string;
  /** 正しい内容 */
  right: string;
  /** わけ */
  why: string;
  /** えらぶ順（3つ） */
  order: TeachOptionKind[];
  /** ハルが納得したときの一言 */
  ack: string;
  restatement: { text: string; flawed: boolean; flaw?: string; fix?: string };
}

/** 文字列から決まった数を作る（単元ごとにばらける。暗号には使わない） */
function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

const ORDERS: TeachOptionKind[][] = [
  ["best", "noWhy", "agree"],
  ["best", "agree", "noWhy"],
  ["noWhy", "best", "agree"],
  ["noWhy", "agree", "best"],
  ["agree", "best", "noWhy"],
  ["agree", "noWhy", "best"],
];

/** この単元の「えらんで教える」。誤解セットがない単元、わけが書かれていない単元では null（何も出さない） */
export function teachPickOf(unit: string): TeachPickData | null {
  const u = getOshieru(unit);
  if (!u) return null;
  const m = u.set.misconceptions[0];
  if (!m) return null;
  const fromLecture = m.mistake !== null ? u.lecture.mistakes[m.mistake] : undefined;
  // 理由型（mistake が null）は、誤解セットの「わかった条件」を正しい内容とわけに分けて使う
  const wrong = fromLecture ? fromLecture.wrong : m.belief;
  const right = fromLecture ? fromLecture.right : (m.understoodWhen[0] ?? "");
  const why = fromLecture ? fromLecture.why : m.understoodWhen.slice(1).join("。");
  if (!plain(wrong).trim() || !plain(right).trim() || !plain(why).trim()) return null;
  const rs = u.set.restatements;
  if (rs.length === 0) return null;
  const r = rs[hash(`${unit}:restatement`) % rs.length];
  return {
    low: u.set.grade === "low",
    opener: m.opener,
    wrong,
    right,
    why,
    order: ORDERS[hash(`${unit}:order`) % ORDERS.length],
    ack: m.ack,
    restatement: { text: r.text, flawed: r.flawed, flaw: r.flaw, fix: r.fix },
  };
}
