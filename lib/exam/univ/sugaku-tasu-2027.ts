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
  // 2つめ (2027-01-02)。1つめを足しても、数学Ⅰ・A・Ⅱ だけの大学（題が5つ）で、6回のうちに小問が1つ重なっていたので、もう1題足す
  {
    unit: "h-math-1-saidai",
    tag: "tasu-sugaku:1",
    section: {
      id: "tasu-sho-b",
      title: "小問集合（2次関数の最小値・集合の要素の個数・2倍角・対数方程式・面積）",
      lead: "次の各問の空欄にあてはまる数を答えよ。",
      questions: [
        sq({
          id: "saisho",
          u: "h-math-1-saidai",
          d: 1,
          p: "2次関数 y＝x²−4x＋7 の最小値は □ である。",
          a: { answerKind: "num", answer: ["3"], calc: "4-8+7" },
          pt: "平方完成して、頂点の y 座標を読む",
          st: [["平方完成", "y＝(x−2)²＋3。x＝2 のとき最小値 {{3}}。"]],
        }),
        sq({
          id: "baisu-kosu",
          u: "h-math-1-shugo",
          d: 1,
          p: "1 から 100 までの整数のうち、3 の倍数または 5 の倍数であるものは □ 個ある。",
          a: { answerKind: "num", answer: ["47"], unit: "個", calc: "33+20-6" },
          pt: "n(A∪B)＝n(A)＋n(B)−n(A∩B)",
          st: [
            ["数える", "3 の倍数は 33 個、5 の倍数は 20 個、15 の倍数は 6 個。"],
            ["合わせる", "33＋20−6＝{{47}} 個。", "15 の倍数を2回数えているので、1回ぶん引く。"],
          ],
        }),
        sq({
          id: "baikaku",
          u: "h-math-2-kahou",
          d: 2,
          p: "sinθ＝3/5 のとき、cos2θ＝□ である。",
          a: { answerKind: "num", answer: ["7/25"], calc: "1-2*9/25" },
          pt: "cos2θ＝1−2sin²θ",
          st: [["2倍角", "cos2θ＝1−2sin²θ＝1−2×9/25＝{{7/25}}。", "cosθ の符号がわからなくても、sin だけの式を使えば求められる。"]],
        }),
        sq({
          id: "taisu-hoteishiki",
          u: "h-math-2-taisu",
          d: 2,
          p: "方程式 log₂(x−1)＋log₂(x−3)＝3 の解は x＝□ である。",
          a: { answerKind: "num", answer: ["5"], calc: "(4+6)/2" },
          pt: "真数の条件 x＞3 を先に書く",
          st: [
            ["真数の条件", "x−1＞0 かつ x−3＞0 より x＞3。"],
            ["まとめる", "log₂(x−1)(x−3)＝3 より (x−1)(x−3)＝8。x²−4x−5＝0、(x−5)(x＋1)＝0。", "x＝−1 は x＞3 をみたさない。"],
            ["答え", "x＝{{5}}。"],
          ],
        }),
        sq({
          id: "menseki",
          u: "h-math-2-sekibun",
          d: 3,
          p: "放物線 y＝x² と直線 y＝x＋2 で囲まれた図形の面積は □ である。",
          a: { answerKind: "num", answer: ["9/2"], calc: "27/6" },
          pt: "交点の x 座標を求め、(上の式)−(下の式) を積分する",
          st: [
            ["交点", "x²＝x＋2 より (x−2)(x＋1)＝0。x＝−1, 2。"],
            ["積分", "∫₋₁²(x＋2−x²)dx＝(1/6)(2−(−1))³＝{{9/2}}。", "−1≦x≦2 では、直線のほうが上にある。"],
          ],
        }),
      ],
    },
  },
];
