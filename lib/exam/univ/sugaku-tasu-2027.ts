import type { ExamPoolSection } from "../pool/types";
import type { Difficulty, NumQ, QuestionC } from "@/lib/moshi/types";

// 数学に足す題（2027-01-02〜）。6回のうちに同じ題がもう一度出る大問のための、書き下ろし（過去問の文・数値・設定は使っていない）。
// TASU_SHO … 中堅私大の型（chuken-sugaku.ts）の第1問「小問集合」に、最後の候補として足す。
//   数学Ⅰ・A・Ⅱ だけで作った（数学B・C を出さない大学でも使えるように）。答えの数値は Python で検算した。

type St = ([string, string] | [string, string, string])[];
/** 小問集合の1問（6点・4分。答えの数だけを書く） */
const sq = (q: { id: string; u: string; d: Difficulty; p: string; a: Omit<NumQ, "kind">; pt: string; st: St }): QuestionC => ({
  id: q.id,
  type: "C",
  difficulty: q.d,
  points: 6,
  seconds: 240,
  skill: "知識・技能",
  unit: q.u,
  prompt: q.p,
  answer: { kind: "num", ...q.a },
  point: q.pt,
  steps: q.st.map(([title, body, trap]) => (trap ? { title, body, trap } : { title, body })),
});

export const TASU_SHO: ExamPoolSection[] = [
  {
    unit: "h-math-1-jissu",
    tag: "tasu-sugaku:1",
    section: {
      id: "tasu-sho-a",
      title: "小問集合（絶対値・確率・正弦定理・点と直線の距離・3次方程式）",
      lead: "次の各問の空欄にあてはまる数を答えよ。",
      questions: [
        sq({
          id: "zettaichi",
          u: "h-math-1-jissu",
          d: 1,
          p: "方程式 |2x−3|＝7 の2つの解のうち、大きいほうは x＝□ である。",
          a: { answerKind: "num", answer: ["5"], calc: "(7+3)/2" },
          pt: "2x−3＝±7 に分ける",
          st: [["分ける", "2x−3＝7 より x＝{{5}}、2x−3＝−7 より x＝−2。"]],
        }),
        sq({
          id: "seki-kisu",
          u: "h-math-a-kakuritsu",
          d: 1,
          p: "2個のさいころを同時に投げるとき、出る目の積が奇数になる確率は □ である。",
          a: { answerKind: "num", answer: ["1/4"], calc: "3*3/36" },
          pt: "積が奇数になるのは、どちらも奇数のときだけ",
          st: [["数える", "どちらも奇数（1, 3, 5）のとき 3×3＝9 通り。全部で 36 通り。{{9/36＝1/4}}。"]],
        }),
        sq({
          id: "seigen",
          u: "h-math-1-teiri",
          d: 2,
          p: "△ABC において、∠A＝45°、∠B＝60°、BC＝6 のとき、CA＝□ である。",
          a: { answerKind: "surd", answer: ["3√6"], equations: ["x^2=54"] },
          pt: "正弦定理 BC/sinA＝CA/sinB",
          st: [
            ["正弦定理", "6/sin45°＝CA/sin60°。"],
            ["計算", "CA＝6×(√3/2)÷(√2/2)＝6√3/√2＝{{3√6}}。", "CA は ∠B の向かいの辺。sin45° と sin60° を入れちがえない。"],
          ],
        }),
        sq({
          id: "kyori",
          u: "h-math-2-chokusen",
          d: 2,
          p: "点 (1, 2) と直線 3x＋4y−1＝0 の距離は □ である。",
          a: { answerKind: "num", answer: ["2"], calc: "(3+8-1)/5" },
          pt: "|ax₀＋by₀＋c|/√(a²＋b²)",
          st: [["公式", "|3·1＋4·2−1|/√(3²＋4²)＝10/5＝{{2}}。"]],
        }),
        sq({
          id: "kai-kosu",
          u: "h-math-2-bibun",
          d: 3,
          p: "a を整数とする。x の方程式 x³−3x−a＝0 が異なる3つの実数解をもつような a は □ 個ある。",
          a: { answerKind: "num", answer: ["3"], unit: "個", calc: "3" },
          pt: "y＝x³−3x と y＝a のグラフで考える",
          st: [
            ["極値", "f(x)＝x³−3x とおくと f′(x)＝3(x＋1)(x−1)。極大値 f(−1)＝{{2}}、極小値 f(1)＝{{−2}}。"],
            ["条件", "y＝f(x) と y＝a が3点で交わるのは −2＜a＜2。整数は −1, 0, 1 の {{3}} 個。", "a＝±2 のときは、グラフが接するので、実数解は2つになる。"],
          ],
        }),
      ],
    },
  },
];
