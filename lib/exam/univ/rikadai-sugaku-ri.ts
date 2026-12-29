import { RIKADAI_SUGAKU_TASU } from "./rikadai-tasu";
import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { Difficulty, NumQ, QuestionC } from "@/lib/moshi/types";

// 東京理科大学型 数学（理系）。一般選抜 B方式の傾向を参考にした練習用の形式。
// 確かめたこと（公式）:
//   https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf  （2027年度 一般選抜要項 14〜16ページ。理系の学部のB方式：数学は1時限目 10:00〜11:40＝100分・100点。範囲は 数学Ⅰ・Ⅱ・Ⅲ・A（図形の性質、場合の数と確率）・B（数列、統計的な推測）・C（ベクトル、平面上の曲線と複素数平面）。解答方法は学部・科目により マークシート式のみ／マークシート式＋記述式／記述式のみ）
//   学科によって配点の換算がある（創域理工学部 数理科学科は200点など）。理学部第一部の数学科・応用数学科は、3時限目にも数学がある（この模試にはふくめていない）。
// 確かめられなかったこと（目安として書く）: 大問の数、大問ごとの配点、学科ごとの解答方式。
// この模試は 大問3題（小問集合・空所補充・記述）。問題と数はすべて書き下ろし。答えの数値は sympy で検算した。

const KEY = "rikadai-sugaku-ri";
const TAG = (i: number) => `${KEY}:${i}`;
const LEAD1 = "次の空欄にあてはまる数を答えよ。答えのみを記入せよ。";
const LEAD2 = "次の問いに答えよ。解答は答えだけでなく、途中の過程や証明も記述せよ。";

type St = ([string, string] | [string, string, string])[];
type Rub = { label: string; points: number; keywords?: string[] }[];
const steps = (st: St) => st.map(([title, body, trap]) => (trap ? { title, body, trap } : { title, body }));
const PTS: Record<Difficulty, number> = { 1: 6, 2: 8, 3: 10 };

interface N {
  id: string;
  u: string;
  d: Difficulty;
  p: string;
  a: Omit<NumQ, "kind">;
  dep?: string;
  pt: string;
  st: St;
}
/** 空所補充の1問 (答えのみ・自動採点) */
function nm(q: N): QuestionC {
  return {
    id: q.id,
    type: "C",
    difficulty: q.d,
    points: PTS[q.d],
    seconds: q.d === 3 ? 720 : q.d === 2 ? 540 : 360,
    skill: "知識・技能",
    unit: q.u,
    ...(q.dep ? { dependsOn: q.dep } : {}),
    prompt: q.p,
    answer: { kind: "num", ...q.a },
    point: q.pt,
    steps: steps(q.st),
  };
}

interface W {
  id: string;
  u: string;
  d: Difficulty;
  p: string;
  model: string;
  rub: Rub;
  auto?: Omit<NumQ, "kind">;
  dep?: string;
  pt: string;
  st: St;
}
/** 記述の1問 (模範解答と採点基準で自己採点。最後の数値は autoPart) */
function wr(q: W): QuestionC {
  const points = q.rub.reduce((x, r) => x + r.points, 0);
  return {
    id: q.id,
    type: "C",
    difficulty: q.d,
    points,
    seconds: q.d === 3 ? 900 : q.d === 2 ? 720 : 540,
    skill: "思考・判断・表現",
    unit: q.u,
    ...(q.dep ? { dependsOn: q.dep } : {}),
    prompt: q.p,
    answer: { kind: "written", model: q.model, rubric: q.rub, ...(q.auto ? { autoPart: { kind: "num", ...q.auto } } : {}) },
    point: q.pt,
    steps: steps(q.st),
  };
}

function sec(tag: number, id: string, unit: string, title: string, lead: string, body: string, qs: QuestionC[]): ExamPoolSection {
  return {
    unit,
    tag: TAG(tag),
    section: {
      id: `rikadai-sugaku-ri-${tag}-${id}`,
      title,
      lead,
      material: [{ kind: "text" as const, body }],
      questions: qs,
    },
  };
}

// =====================================================================
// 第1問　小問集合
// =====================================================================

const S1: ExamPoolSection[] = [
  sec(1, "shomon-a", "h-math-a-kakuritsu", "小問集合（1）", LEAD1, "次の6つの問いは、それぞれ独立している。", [
    nm({
      id: "sai", u: "h-math-a-kakuritsu", d: 2,
      p: "1個のさいころを3回投げるとき、出た目の積が4の倍数となる確率は □ である。",
      a: { answerKind: "num", answer: ["5/8"], calc: "1-1/8-3*(2/6)*(1/2)^2" },
      pt: "余事象：積が奇数、または、2で1回しか割り切れない",
      st: [
        ["余事象", "積が4の倍数でないのは、①3回とも奇数、②1回だけ 2 か 6 で、残り2回が奇数。"],
        ["確率", "①は (1/2)³＝1/8。②は 3×(2/6)×(1/2)²＝1/4。よって 1−1/8−1/4＝{{5/8}}。", "4 は1つで積が4の倍数になるので、②にふくめない。"],
      ],
    }),
    nm({
      id: "amari", u: "h-math-a-yakusu", d: 2,
      p: "7¹⁰⁰ を 13 で割った余りは □ である。",
      a: { answerKind: "num", answer: ["9"], calc: "2401-13*184" },
      pt: "7¹² を 13 で割った余りは 1",
      st: [
        ["くり返し", "13を法として 7²≡10、7³≡5、7⁶≡25≡12≡−1。よって {{7¹²≡1}}。"],
        ["計算", "100＝12×8＋4 なので 7¹⁰⁰≡7⁴。7⁴≡10²＝100≡{{9}}。"],
      ],
    }),
    nm({
      id: "sankaku", u: "h-math-2-kahou", d: 2,
      p: "0≦x＜2π のとき、方程式 sin x＋√3 cos x＝1 のすべての解の和は □π である。空欄の数を答えよ。",
      a: { answerKind: "num", answer: ["7/3"], calc: "1/2+11/6" },
      pt: "三角関数の合成と、角の範囲",
      st: [
        ["合成", "2 sin(x＋π/3)＝1 より {{sin(x＋π/3)＝1/2}}。"],
        ["範囲", "π/3≦x＋π/3＜7π/3 なので x＋π/3＝5π/6, 13π/6。x＝π/2, 11π/6。和は {{7π/3}}。", "x＋π/3＝π/6 は範囲の外。13π/6 を忘れない。"],
      ],
    }),
    nm({
      id: "log", u: "h-math-2-taisu", d: 1,
      p: "方程式 log₂(x−1)＋log₂(x＋5)＝4 の解は x＝□ である。",
      a: { answerKind: "num", answer: ["3"], labels: ["x ="], equations: ["(x-1)*(x+5)=16"] },
      pt: "真数の条件を先に確かめる",
      st: [
        ["真数の条件", "x−1＞0 かつ x＋5＞0 より {{x＞1}}。"],
        ["方程式", "(x−1)(x＋5)＝16 より x²＋4x−21＝0、(x−3)(x＋7)＝0。x＞1 なので {{x＝3}}。", "x＝−7 は真数の条件に合わない。"],
      ],
    }),
    nm({
      id: "vec", u: "h-math-c-heimen", d: 2,
      p: "ベクトル a, b が |a|＝2、|b|＝3、|a−2b|＝2√7 を満たすとき、a と b のなす角は □° である。",
      a: { answerKind: "num", answer: ["60"], unit: "°", calc: "60" },
      pt: "|a−2b|² を展開して内積を求める",
      st: [
        ["2乗する", "|a−2b|²＝4−4a·b＋36＝28 より {{a·b＝3}}。"],
        ["角", "cos θ＝3/(2·3)＝1/2。0°≦θ≦180° なので {{60°}}。"],
      ],
    }),
    nm({
      id: "kyoku", u: "h-math-3-suretsu", d: 1,
      p: "lim[n→∞] n(√(n²＋3)−n)＝□ である。",
      a: { answerKind: "num", answer: ["3/2"], calc: "3/2" },
      pt: "分子を有理化する",
      st: [
        ["有理化", "n(√(n²＋3)−n)＝{{3n/(√(n²＋3)＋n)}}。"],
        ["極限", "分母と分子を n で割ると 3/(√(1＋3/n²)＋1) → {{3/2}}。", "∞−∞＝0 としない。"],
      ],
    }),
  ]),
  sec(1, "shomon-b", "h-math-a-baai", "小問集合（2）", LEAD1, "次の6つの問いは、それぞれ独立している。", [
    nm({
      id: "card", u: "h-math-a-kakuritsu", d: 1,
      p: "1 から 10 までの数が1つずつ書かれた10枚のカードから、同時に3枚を取り出す。書かれた数の最大が 7 である確率は □ である。",
      a: { answerKind: "num", answer: ["1/8"], calc: "15/120" },
      pt: "7 を1枚、残り2枚を 1〜6 から",
      st: [
        ["場合の数", "7 を取り、残り2枚を 1〜6 から選ぶので ₆C₂＝15 通り。"],
        ["確率", "全体は ₁₀C₃＝120 通り。15/120＝{{1/8}}。"],
      ],
    }),
    nm({
      id: "heiho", u: "h-math-a-yakusu", d: 2,
      p: "√(n²＋45) が整数となる正の整数 n は3つある。それらの和は □ である。",
      a: { answerKind: "num", answer: ["30"], calc: "22+6+2" },
      pt: "m²−n²＝45 を (m−n)(m＋n)＝45 と因数分解する",
      st: [
        ["因数分解", "√(n²＋45)＝m とおくと {{(m−n)(m＋n)＝45}}、0＜m−n＜m＋n。"],
        ["組", "(1, 45), (3, 15), (5, 9) から n＝22, 6, 2。和は {{30}}。", "n＝(差)/2 で求める。"],
      ],
    }),
    nm({
      id: "zenka", u: "h-math-b-zenka", d: 1,
      p: "a₁＝2、aₙ₊₁＝3aₙ−2（n＝1, 2, 3, …）で定められる数列 {aₙ} について、a₆＝□ である。",
      a: { answerKind: "num", answer: ["244"], calc: "3^5+1" },
      pt: "aₙ₊₁−1＝3(aₙ−1)",
      st: [
        ["変形", "α＝3α−2 より α＝1。{{aₙ₊₁−1＝3(aₙ−1)}}。"],
        ["一般項", "a₁−1＝1 なので aₙ＝3ⁿ⁻¹＋1。a₆＝243＋1＝{{244}}。"],
      ],
    }),
    nm({
      id: "nitobun", u: "h-math-1-teiri", d: 3,
      p: "AB＝5、BC＝7、CA＝3 である三角形 ABC において、∠A の二等分線と辺 BC との交点を D とする。線分 AD の長さは □ である。",
      a: { answerKind: "num", answer: ["15/8"], labels: ["AD ="], calc: "15/(5+3)" },
      pt: "∠A＝120° を求め、面積を2つに分ける",
      st: [
        ["角", "cos A＝(25＋9−49)/(2·5·3)＝−1/2 より {{A＝120°}}。"],
        ["面積", "△ABC＝△ABD＋△ACD で、sin 120°＝sin 60° なので 5·3＝5·AD＋3·AD。"],
        ["答え", "8·AD＝15 より AD＝{{15/8}}。", "BD : DC＝5 : 3 からも求められる。"],
      ],
    }),
    nm({
      id: "teisekibun", u: "h-math-3-sekibun", d: 2,
      p: "∫[0→1] x/(1＋x²)² dx＝□ である。",
      a: { answerKind: "num", answer: ["1/4"], calc: "(1-1/2)/2" },
      pt: "t＝1＋x² と置く",
      st: [
        ["置換", "t＝1＋x² とおくと x dx＝(1/2)dt、t は 1→2。"],
        ["計算", "(1/2)∫[1→2] t⁻² dt＝(1/2)(1−1/2)＝{{1/4}}。", "積分する範囲を 1→2 に直すのを忘れない。"],
      ],
    }),
    nm({
      id: "fukuso", u: "h-math-c-fukuso", d: 2,
      p: "i を虚数単位とする。(1＋√3 i)ⁿ が正の実数となる最小の正の整数 n をとるとき、(1＋√3 i)ⁿ の値は □ である。",
      a: { answerKind: "num", answer: ["64"], calc: "2^6" },
      pt: "極形式とド・モアブルの定理",
      st: [
        ["極形式", "1＋√3 i＝2(cos 60°＋i sin 60°)。n乗すると {{2ⁿ(cos 60n°＋i sin 60n°)}}。"],
        ["正の実数", "60n° が 360° の倍数となる最小の n は 6。2⁶＝{{64}}。", "n＝3 のときは −8 で、負の実数。"],
      ],
    }),
  ]),
];

// =====================================================================
// 第2問　微分積分・数列（空所補充）
// =====================================================================

const S2: ExamPoolSection[] = [
  sec(2, "x2ex", "h-math-3-bibun-oyo", "f(x)＝x²e^(−x) のグラフと面積", LEAD1, "e は自然対数の底とする。関数 f(x)＝x²e^(−x)（x≧0）を考える。必要ならば、すべての正の整数 k に対して lim[x→∞] xᵏe^(−x)＝0 であることを用いてよい。", [
    nm({
      id: "saidai", u: "h-math-3-bibun-oyo", d: 1,
      p: "f(x) は x＝□ で最大となる。",
      a: { answerKind: "num", answer: ["2"], labels: ["x ="], calc: "2" },
      pt: "f′(x)＝x(2−x)e^(−x)",
      st: [["微分", "f′(x)＝(2x−x²)e^(−x)＝{{x(2−x)e^(−x)}}。0＜x＜2 で増加、x＞2 で減少するので x＝{{2}}。"]],
    }),
    nm({
      id: "henkyoku", u: "h-math-3-bibun-oyo", d: 2, dep: "saidai",
      p: "曲線 y＝f(x)（x＞0）は2つの変曲点をもつ。その2つの x 座標の和は □ である。",
      a: { answerKind: "num", answer: ["4"], calc: "4" },
      pt: "f″(x)＝(x²−4x＋2)e^(−x)",
      st: [
        ["2回微分", "f″(x)＝(2−2x−2x＋x²)e^(−x)＝{{(x²−4x＋2)e^(−x)}}。"],
        ["和", "x²−4x＋2＝0 の解 2±√2 はどちらも正で、前後で f″ の符号が変わる。和は解と係数の関係から {{4}}。"],
      ],
    }),
    nm({
      id: "menseki", u: "h-math-3-sekibun-oyo", d: 3, dep: "henkyoku",
      p: "a＞0 とする。曲線 y＝f(x)、x 軸および直線 x＝a で囲まれた部分の面積を S(a) とするとき、lim[a→∞] S(a)＝□ である。",
      a: { answerKind: "num", answer: ["2"], calc: "2" },
      pt: "部分積分を2回",
      st: [
        ["部分積分", "∫x²e^(−x)dx＝−x²e^(−x)＋2∫xe^(−x)dx＝{{−(x²＋2x＋2)e^(−x)}}＋C。"],
        ["面積", "x≧0 で f(x)≧0 なので S(a)＝2−(a²＋2a＋2)e^(−a)。"],
        ["極限", "a²e^(−a)、ae^(−a)、e^(−a) はすべて 0 に近づくので {{2}}。", "下端 x＝0 を代入した −(−2)＝2 を落とさない。"],
      ],
    }),
  ]),
  sec(2, "gyakusu", "h-math-b-zenka", "逆数をとる漸化式と無限級数", LEAD1, "数列 {aₙ} を a₁＝1、aₙ₊₁＝aₙ/(3aₙ＋1)（n＝1, 2, 3, …）で定める。", [
    nm({
      id: "a10", u: "h-math-b-zenka", d: 1,
      p: "a₁₀＝□ である。",
      a: { answerKind: "num", answer: ["1/28"], calc: "1/(3*10-2)" },
      pt: "両辺の逆数をとる",
      st: [
        ["逆数", "aₙ＞0 なので逆数をとると {{1/aₙ₊₁＝1/aₙ＋3}}。"],
        ["一般項", "1/aₙ＝1＋3(n−1)＝3n−2。a₁₀＝{{1/28}}。"],
      ],
    }),
    nm({
      id: "wa10", u: "h-math-b-sigma", d: 2, dep: "a10",
      p: "Σ[k=1→10] aₖaₖ₊₁＝□ である。",
      a: { answerKind: "num", answer: ["10/31"], calc: "(1-1/31)/3" },
      pt: "部分分数に分けて、途中を打ち消す",
      st: [
        ["部分分数", "1/{(3k−2)(3k＋1)}＝{{(1/3){1/(3k−2)−1/(3k＋1)}}}。"],
        ["和", "(1/3)(1−1/31)＝{{10/31}}。", "1/3 をかけ忘れない。"],
      ],
    }),
    nm({
      id: "mugen", u: "h-math-3-suretsu", d: 3, dep: "wa10",
      p: "無限級数 Σ[k=1→∞] aₖaₖ₊₁aₖ₊₂ の和は □ である。",
      a: { answerKind: "num", answer: ["1/24"], calc: "(1/6)*(1/4)" },
      pt: "3つの積は、2つの積の差に分ける",
      st: [
        ["分け方", "1/{(3k−2)(3k＋1)}−1/{(3k＋1)(3k＋4)}＝6/{(3k−2)(3k＋1)(3k＋4)}。"],
        ["部分和", "Sₙ＝{{(1/6){1/4−1/((3n＋1)(3n＋4))}}}。"],
        ["極限", "n→∞ で Sₙ → (1/6)(1/4)＝{{1/24}}。"],
      ],
    }),
  ]),
];

// =====================================================================
// 第3問　曲線・定積分と不等式（記述）
// =====================================================================

const S3: ExamPoolSection[] = [
  sec(3, "daen", "h-math-c-nijikyokusen", "楕円の接線と、軸で切り取られる線分", LEAD2, "楕円 C: x²/4＋y²＝1 上の点 P(2cos θ, sin θ)（0＜θ＜π/2）における C の接線を ℓ とする。ℓ と x 軸、y 軸との交点をそれぞれ Q、R とし、O を原点とする。", [
    wr({
      id: "sessen", u: "h-math-c-nijikyokusen", d: 1,
      p: "接線 ℓ の方程式を求め、Q、R の座標を θ を用いて表せ。",
      model: "楕円 x²/4＋y²＝1 上の点 (x₀, y₀) における接線は x₀x/4＋y₀y＝1。x₀＝2cos θ、y₀＝sin θ を代入して ℓ: (cos θ/2)x＋(sin θ)y＝1。0＜θ＜π/2 より cos θ＞0、sin θ＞0。y＝0 として Q(2/cos θ, 0)、x＝0 として R(0, 1/sin θ)。",
      rub: [
        { label: "接線の式 (cos θ/2)x＋(sin θ)y＝1 を求めている", points: 4, keywords: ["cos θ/2", "＝1"] },
        { label: "Q(2/cos θ, 0)、R(0, 1/sin θ) を求めている", points: 4, keywords: ["2/cos θ", "1/sin θ"] },
      ],
      pt: "楕円の接線の公式 x₀x/a²＋y₀y/b²＝1",
      st: [
        ["接線", "x₀x/4＋y₀y＝1 に代入して {{(cos θ/2)x＋(sin θ)y＝1}}。"],
        ["交点", "Q{{(2/cos θ, 0)}}、R{{(0, 1/sin θ)}}。"],
      ],
    }),
    wr({
      id: "menseki", u: "h-math-2-kahou", d: 2, dep: "sessen",
      p: "三角形 OQR の面積の最小値を求めよ。",
      model: "面積を S とすると S＝(1/2)·(2/cos θ)·(1/sin θ)＝1/(sin θ cos θ)＝2/sin 2θ。0＜2θ＜π より 0＜sin 2θ≦1 なので S≧2。等号は 2θ＝π/2、すなわち θ＝π/4 のとき成り立つ。よって最小値は 2。",
      rub: [
        { label: "S＝1/(sin θ cos θ)＝2/sin 2θ と表している", points: 4, keywords: ["sin 2θ"] },
        { label: "0＜sin 2θ≦1 から S≧2 を導いている", points: 3, keywords: ["≧2"] },
        { label: "等号が θ＝π/4 で成り立つことを述べている", points: 3, keywords: ["π/4"] },
      ],
      auto: { answerKind: "num", answer: ["2"], calc: "2/1" },
      pt: "sin θ cos θ＝(1/2)sin 2θ",
      st: [
        ["面積", "S＝1/(sin θ cos θ)＝{{2/sin 2θ}}。"],
        ["最小", "sin 2θ が最大の1になる θ＝π/4 のとき、S＝{{2}}。", "等号が成り立つ θ をかならず書く。"],
      ],
    }),
    wr({
      id: "nagasa", u: "h-math-2-shomei", d: 3, dep: "sessen",
      p: "線分 QR の長さの最小値を求めよ。また、そのときの tan θ の値を求めよ。",
      model: "QR²＝4/cos²θ＋1/sin²θ。t＝tan θ（t＞0）とおくと 1/cos²θ＝1＋t²、1/sin²θ＝1＋1/t² より QR²＝4(1＋t²)＋1＋1/t²＝5＋4t²＋1/t²。4t²＞0、1/t²＞0 なので、相加平均と相乗平均の大小関係より 4t²＋1/t²≧2√4＝4。よって QR²≧9、QR≧3。等号は 4t²＝1/t²、すなわち t²＝1/2、t＝1/√2 のとき成り立つ。最小値は 3、そのとき tan θ＝1/√2。",
      rub: [
        { label: "QR²＝4/cos²θ＋1/sin²θ を tan θ などの1つの変数で表している", points: 4, keywords: ["4t²", "1/t²"] },
        { label: "相加平均と相乗平均の関係（または微分）で QR²≧9 を導いている", points: 4, keywords: ["相加", "9"] },
        { label: "等号が tan θ＝1/√2 で成り立ち、最小値が 3 であると述べている", points: 4, keywords: ["1/√2", "3"] },
      ],
      auto: { answerKind: "num", answer: ["3"], labels: ["最小値"], calc: "3" },
      pt: "1/cos²θ＝1＋tan²θ、1/sin²θ＝1＋1/tan²θ",
      st: [
        ["置きかえ", "t＝tan θ とおくと QR²＝{{5＋4t²＋1/t²}}。"],
        ["最小", "4t²＋1/t²≧4 より QR²≧9。最小値は {{3}}。"],
        ["等号", "4t²＝1/t² より t＝{{1/√2}}。", "面積が最小になる θ＝π/4 とは、ちがう θ である。"],
      ],
    }),
  ]),
  sec(3, "in", "h-math-3-sekibun", "定積分 Iₙ と不等式・極限", LEAD2, "0 以上の整数 n に対して Iₙ＝∫[0→1] xⁿ/(1＋x) dx とおく。ただし x⁰＝1 とする。", [
    wr({
      id: "zenkashiki", u: "h-math-3-sekibun", d: 1,
      p: "0 以上の整数 n に対して、Iₙ＋Iₙ₊₁＝1/(n＋1) が成り立つことを示せ。",
      model: "Iₙ＋Iₙ₊₁＝∫[0→1] (xⁿ＋xⁿ⁺¹)/(1＋x) dx＝∫[0→1] xⁿ(1＋x)/(1＋x) dx＝∫[0→1] xⁿ dx＝[xⁿ⁺¹/(n＋1)][0→1]＝1/(n＋1)。",
      rub: [
        { label: "2つの積分を1つにまとめ、xⁿ(1＋x) とくくっている", points: 4, keywords: ["xⁿ(1＋x)"] },
        { label: "∫[0→1] xⁿ dx＝1/(n＋1) を導いている", points: 4, keywords: ["1/(n＋1)"] },
      ],
      pt: "分子を xⁿ(1＋x) とくくって約分する",
      st: [["まとめる", "(xⁿ＋xⁿ⁺¹)/(1＋x)＝{{xⁿ}} なので、積分すると {{1/(n＋1)}}。"]],
    }),
    wr({
      id: "hasami", u: "h-math-3-sekibun-oyo", d: 2, dep: "zenkashiki",
      p: "0 以上の整数 n に対して 1/{2(n＋1)}≦Iₙ≦1/(n＋1) が成り立つことを示し、lim[n→∞] Iₙ を求めよ。",
      model: "0≦x≦1 のとき 1≦1＋x≦2 なので 1/2≦1/(1＋x)≦1。xⁿ≧0 をかけて xⁿ/2≦xⁿ/(1＋x)≦xⁿ。0 から 1 まで積分すると 1/{2(n＋1)}≦Iₙ≦1/(n＋1)。n→∞ のとき両端は 0 に収束するので、はさみうちの原理より lim Iₙ＝0。",
      rub: [
        { label: "0≦x≦1 で 1/2≦1/(1＋x)≦1 を示している", points: 4, keywords: ["1/2"] },
        { label: "xⁿ をかけて積分し、不等式を導いている", points: 3, keywords: ["積分"] },
        { label: "はさみうちの原理で極限 0 を求めている", points: 3, keywords: ["はさみうち", "0"] },
      ],
      auto: { answerKind: "num", answer: ["0"], labels: ["極限"], calc: "0" },
      pt: "被積分関数を、積分しやすい関数ではさむ",
      st: [
        ["はさむ", "1≦1＋x≦2 より {{xⁿ/2≦xⁿ/(1＋x)≦xⁿ}}。"],
        ["極限", "両端が 0 に近づくので {{0}}。"],
      ],
    }),
    wr({
      id: "nin", u: "h-math-3-suretsu", d: 3, dep: "hasami",
      p: "lim[n→∞] nIₙ を求めよ。",
      model: "0≦x≦1 で xⁿ⁺¹≦xⁿ なので Iₙ₊₁≦Iₙ。よって、(1) より 2Iₙ≧Iₙ＋Iₙ₊₁＝1/(n＋1)。また n≧1 のとき Iₙ≦Iₙ₋₁ なので 2Iₙ≦Iₙ₋₁＋Iₙ＝1/n。したがって n/{2(n＋1)}≦nIₙ≦1/2。n→∞ のとき左端は 1/2 に収束するので、はさみうちの原理より lim nIₙ＝1/2。",
      rub: [
        { label: "Iₙ₊₁≦Iₙ（単調に減少すること）を示している", points: 4, keywords: ["Iₙ₊₁≦Iₙ"] },
        { label: "(1) と合わせて 1/(n＋1)≦2Iₙ≦1/n を導いている", points: 4, keywords: ["1/n", "1/(n＋1)"] },
        { label: "はさみうちの原理で 1/2 を求めている", points: 4, keywords: ["1/2"] },
      ],
      auto: { answerKind: "num", answer: ["1/2"], labels: ["極限"], calc: "1/2" },
      pt: "Iₙ₊₁≦Iₙ≦Iₙ₋₁ と (1) の式を組み合わせる",
      st: [
        ["(2) では足りない", "(2) からは 1/2 以上 1 以下とまでしか言えない。より細かくはさむ。"],
        ["単調性", "{{Iₙ₊₁≦Iₙ≦Iₙ₋₁}} より 1/(n＋1)≦2Iₙ≦1/n。"],
        ["極限", "n/{2(n＋1)}≦nIₙ≦1/2 なので {{1/2}}。"],
      ],
    }),
  ]),
];

export const U_RIKADAI_SUGAKU_RI: UnivExam = {
  key: KEY,
  univ: "東京理科大学",
  kamoku: "数学（理系）",
  tier: "学習院・東京理科",
  order: 152,
  basis: "一般選抜 B方式（理系の学部）の傾向を参考（100分・100点は2027年度の一般選抜要項で確認。学科により配点の換算がある。大問の数・大問ごとの配点・解答方式は目安）",
  format: "大問3題・100分・100点。小問集合（6問）と空所補充は答えだけ、第3問は途中の過程や証明も書く記述式。",
  minutes: 100,
  groups: ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学Ⅲ", "数学C"],
  sections: [
    { title: "第1問　小問集合", lead: LEAD1, count: [6, 6], mix: [0.3, 0.5, 0.2], points: 40, prefer: "material", poolTag: TAG(1) },
    { title: "第2問　微分積分・数列（空所補充）", lead: LEAD1, count: [3, 3], mix: [0.3, 0.35, 0.35], points: 30, prefer: "material", poolTag: TAG(2) },
    { title: "第3問　曲線・定積分（記述）", lead: LEAD2, count: [3, 3], mix: [0.3, 0.35, 0.35], points: 30, prefer: "material", poolTag: TAG(3) },
  ],
  pool: [...S1, ...S2, ...S3, ...RIKADAI_SUGAKU_TASU],
};
