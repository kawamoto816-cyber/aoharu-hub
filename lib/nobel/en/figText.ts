import type { NobelFigKey } from "../types";

// 図解（components/nobel/figures.tsx）の中の文字の英語。図ごとに「日本語 → 英語」の表をもつ。
// 日本語のページの図の訳だけ。新しい事実は足さない。図の中は場所がせまいので、短く書く。
// 表にない日本語が1つでもある図は、英語版には出ない。

export const FIG_TEXT_EN: Partial<Record<NobelFigKey, Record<string, string>>> =
  {
    "einstein-puzzle": {
      "振動数の低い赤い光は、どんなに強くしても電子が飛び出さない。振動数の高い紫の光は、弱くても電子が飛び出す、という図":
        "Red light of low frequency does not knock out electrons however strong it is. Violet light of high frequency knocks out electrons even when it is weak.",
      強い赤い光: "Strong red light",
      金属: "Metal",
      電子は出ない: "No electrons",
      弱い紫の光: "Weak violet light",
      電子: "electron",
      電子が飛び出す: "Electrons fly out",
      "決め手は、光の強さではなく振動数（色）":
        "What decides it is the frequency (colour), not the strength",
    },
    "einstein-quanta": {
      "光はエネルギーのつぶ。電子はつぶを1つまるごと受けとり、エネルギーの一部を金属の外へ出るために使い、残りが運動のエネルギーになる、という図":
        "Light comes in packets of energy. An electron takes in one whole packet, uses part of the energy to get out of the metal, and the rest becomes energy of motion.",
      光のつぶ1つ: "One packet of light",
      金属: "Metal",
      電子: "electron",
      つぶ1つのエネルギー: "Energy of one packet",
      外へ出る: "used to",
      ために使う: "get out",
      電子の運動の: "electron’s energy",
      エネルギー: "of motion",
      "つぶが小さすぎる（振動数が低い）と、外へ出る分に足りない":
        "If the packet is too small (low frequency), it is not enough to get out",
    },
    "einstein-timeline": {
      "1887年にヘルツが気づき、1899年にレーナルトが電子とつきとめ、1900年にプランクが量子の考えを出し、アインシュタインが光のつぶで説明し、1922年にノーベル賞、1923年にミリカンがノーベル賞、という年表":
        "A timeline: Hertz noticed the effect in 1887, Lenard identified the electrons in 1899, Planck proposed the quantum idea in 1900, Einstein explained it with packets of light and received the Nobel Prize in 1922, and Millikan received the Nobel Prize in 1923.",
      ヘルツ: "Hertz",
      が気づく: "notices it",
      レーナルト: "Lenard",
      電子と判明: "electrons",
      プランク: "Planck",
      の量子: "quantum",
      アインシュ: "Einstein",
      タイン受賞: "awarded",
      ミリカン: "Millikan",
      受賞: "awarded",
      "1922年に受けたのは「1921年の賞」":
        "What he received in 1922 was the prize for 1921",
    },
    "yukawa-question": {
      "原子核の中で、プラスの電気をもつ陽子どうしは反発する。それでも原子核がばらばらにならないのはなぜか、という図":
        "Inside the nucleus, protons with positive charge repel each other. Why does the nucleus still not fly apart?",
      "原子核（陽子と中性子）": "Nucleus (protons, neutrons)",
      "陽子（＋）どうしは": "Protons (+)",
      反発する: "repel each other",
      "それなのに、なぜ": "So why does it",
      "ばらばらにならない？": "not fly apart?",
      "？ 核力の正体": "? Nuclear force",
    },
    "yukawa-meson": {
      "陽子と中性子が、中間子という粒子をやりとりして結びつくという湯川の考えと、中間子の重さが電子の約200倍と予言されたことの図":
        "Yukawa’s idea that protons and neutrons are bound by exchanging a particle called the meson, and his prediction that the meson is about 200 times as heavy as the electron.",
      陽子: "proton",
      中性子: "neutron",
      中間子をやりとり: "Exchanging mesons",
      "→ たがいに引き合う（核力）": "→ attraction (nuclear force)",
      "重さをくらべると（電子を1として）": "Comparing mass (electron = 1)",
      "電子　1": "Electron: 1",
      "湯川が予言した中間子　約200": "Meson predicted by Yukawa: about 200",
    },
    "yukawa-cosmic": {
      "宇宙から降ってくる宇宙線の観測で、1937年に予言に近い重さの粒子の手がかりが見つかり、その後、中間子に2種類あることがわかったという図":
        "In observations of cosmic rays falling from space, signs of a particle with a mass close to the prediction were found in 1937; later it turned out that there are two kinds of meson.",
      宇宙: "Space",
      地球の大気: "Earth’s atmosphere",
      地上の観測: "On the ground",
      "宇宙線（宇宙から降る粒子）": "Cosmic rays (particles from space)",
      "1937年": "1937",
      予言に近い重さの: "Signs of a particle",
      粒子の手がかり: "near the predicted mass",
      "のちに：中間子は2種類": "Later: two kinds of meson",
    },
    "tomonaga-infinity": {
      "電子と光の理論で電子の質量や電気の量を計算すると、答えが無限大になってしまう、という図":
        "When the theory of electrons and light is used to calculate the electron’s mass and charge, the answer comes out infinite.",
      電子: "e",
      電子と光: "Electron, light",
      "質量・電気の量": "Calculate mass",
      を計算する: "and charge",
      "答えが「無限大」になり、使えない": "The answer is “infinity” — unusable",
      量子電磁力学の行きづまり: "The deadlock of quantum electrodynamics",
    },
    "tomonaga-renorm": {
      "計算の中の質量や電気の量を、実験で測った値に置きかえると、無限大どうしが打ち消しあって意味のある答えが残る、という「くりこみ」の図":
        "“Renormalization”: when the mass and charge in the calculation are replaced by the values measured in experiments, the infinities cancel and a meaningful answer remains.",
      計算の中の: "Calculated:",
      "質量・電気の量（∞）": "mass and charge (∞)",
      実験で測った: "Measured:",
      "質量・電気の量": "mass and charge",
      "置きかえる ＝「くりこみ」": "Replace = “renormalization”",
      "∞ と ∞ が打ち消しあう": "∞ and ∞ cancel",
      意味のある答えが残る: "A meaningful answer remains",
    },
    "tomonaga-three": {
      "1947年にラムシフトが実験で見つかり、1948年に朝永がくりこみで計算して測定と合った。朝永とシュウィンガーはくりこみで数を出し、ファインマンは図を使う方法をつくり、3人が1965年に受賞した、という図":
        "The Lamb shift was found by experiment in 1947; in 1948 Tomonaga calculated it with renormalization and it matched the measurement. Tomonaga and Schwinger got numbers by renormalization, Feynman created a method using diagrams, and the three shared the prize in 1965.",
      "1947年 実験": "1947: experiment",
      ラムシフトが見つかる: "Lamb shift found",
      "1948年 朝永が計算": "1948: Tomonaga calculates",
      測定とよく合う: "Matches the measurement",
      "別々の道から、同じ問題を解いた3人":
        "Three who solved the same problem by different paths",
      朝永: "Tomonaga",
      くりこみで数を出す: "Renormalization",
      シュウィンガー: "Schwinger",
      ファインマン: "Feynman",
      図で計算する方法: "Diagram method",
      "1965年 3人で受賞": "1965: prize shared by three",
    },
  };
