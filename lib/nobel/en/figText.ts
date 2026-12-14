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
    "esaki-wall": {
      "ボールはかべをこえられずにはね返るが、波としてふるまう電子は、うすいかべならすりぬけることがある、という図":
        "A ball cannot get over a wall and bounces back, but an electron, which behaves as a wave, can sometimes pass through a thin wall.",
      ふつうのボール: "An ordinary ball",
      こえられない: "Cannot get over",
      "（はね返る）": "(bounces back)",
      "電子（波としてふるまう）": "Electron (acts as a wave)",
      すりぬける: "Passes through",
      うすいかべ: "Thin wall",
    },
    "esaki-diode": {
      "江崎が半導体の中でトンネル効果を確かめ、それを使った部品「トンネルダイオード（エサキダイオード）」が生まれた、という図":
        "Esaki confirmed the tunnel effect in a semiconductor, and a component using it, the “tunnel diode (Esaki diode),” was born.",
      半導体で: "A very thin",
      ごくうすい: "wall in a",
      かべをつくる: "semiconductor",
      電子が: "Electrons",
      すりぬける: "pass through",
      "（トンネル効果）": "(tunnel effect)",
      トンネル: "Tunnel",
      ダイオード: "diode",
      回路図でのダイオードの記号: "The symbol for a diode in circuit diagrams",
    },
    "esaki-three": {
      "1973年のノーベル物理学賞は、半分を江崎とジェーバーが分け（4分の1ずつ）、のこり半分をジョセフソンが受けた、という図":
        "Half of the 1973 Nobel Prize in Physics was divided between Esaki and Giaever (one quarter each), and the other half went to Josephson.",
      江崎玲於奈: "Leo Esaki",
      半導体の: "Semiconductor",
      トンネル効果: "tunnel effect",
      ジェーバー: "Giaever",
      超伝導体の: "Superconductor",
      ジョセフソン: "Josephson",
      超伝導体を流れる: "Theory of currents",
      電流の理論: "in superconductors",
      "4分の1": "1/4",
      "2分の1": "1/2",
      "1973年 ノーベル物理学賞の分け方":
        "How the 1973 Nobel Prize in Physics was shared",
    },
    "fukui-question": {
      "2つの分子が近づいたとき、分子のどの場所で反応が起きるのかを前もって知る物差しがなかった、という図":
        "When two molecules approach, there was no yardstick for knowing in advance where on the molecules the reaction would happen.",
      分子A: "Molecule A",
      分子B: "Molecule B",
      "どの場所で反応する？": "Where does it react?",
      前もって見通す物差しがなかった: "There was no yardstick to predict it",
    },
    "fukui-frontier": {
      "分子の電子の軌道のうち、電子が入っているいちばん外側の軌道と、いちばん入りやすい空いた軌道の2つ（フロンティア軌道）が反応を決める、という図":
        "Of a molecule’s electron orbitals, two decide the reaction: the outermost orbital holding electrons and the empty orbital that is easiest to enter (the frontier orbitals).",
      "↑ エネルギーが高い": "↑ Higher energy",
      分子A: "Molecule A",
      分子B: "Molecule B",
      電子がうつる: "Electrons move",
      いちばん外側の: "Outermost orbital",
      電子がいる軌道: "with electrons",
      いちばん入りやすい: "Empty orbital",
      空いた軌道: "easiest to enter",
      "この2つ（赤い線）＝フロンティア軌道":
        "These two (red lines) = frontier orbitals",
    },
    "fukui-timeline": {
      "1952年に最初の論文、1960年代の半ばに福井とホフマンが別々に軌道の対称性で反応の進み方を説明、1981年に2人で受賞、という年表の図":
        "A timeline: the first paper in 1952; in the mid-1960s Fukui and Hoffmann separately explained how reactions proceed by the symmetry of orbitals; in 1981 the two shared the prize.",
      "1952年": "1952",
      最初の論文: "First paper",
      "（あまり注目されず）": "(little noticed)",
      "1960年代半ば": "Mid-1960s",
      福井とホフマンが別々に: "Fukui and Hoffmann, separately,",
      軌道の対称性で説明: "explain by orbital symmetry",
      "1981年": "1981",
      "2人で": "Two share the",
      ノーベル化学賞: "Chemistry Prize",
      最初の論文から受賞まで29年: "29 years from the first paper to the prize",
    },
    "tonegawa-question": {
      "抗体は何億種類もあるのに、遺伝子の数はそれよりずっと少ない。少ない遺伝子からどうやって多くの抗体を作るのかがなぞだった、という図":
        "There are hundreds of millions of kinds of antibody, yet far fewer genes. How so many antibodies are made from so few genes was a mystery.",
      遺伝子の数: "Number of genes",
      ずっと少ない: "Far fewer",
      抗体は何億種類: "Hundreds of millions of antibodies",
      "少ない遺伝子から、どうやって？": "From so few genes — how?",
      "Y の形は抗体を表す": "The Y shapes stand for antibodies",
    },
    "tonegawa-parts": {
      "抗体の遺伝子はいくつかの部品に分かれていて、細胞が育つあいだに部品を選んで組み合わせるので、少ない部品から多くの種類ができる、という図":
        "Antibody genes are divided into several parts; as the cell develops, parts are chosen and combined, so many kinds arise from few parts.",
      "遺伝子の部品（グループごとに、いくつかずつある）":
        "Gene parts (several in each group)",
      "1つずつ選んで、つなぐ": "Choose one of each and join",
      抗体その1: "Antibody 1",
      抗体その2: "Antibody 2",
      "抗体その3 …": "Antibody 3 …",
      "部品は少なくても、組み合わせで種類が増える":
        "Few parts, but combinations multiply the kinds",
    },
    "tonegawa-compare": {
      "1976年の研究で、ネズミの胎児の細胞と、抗体を作る細胞とで、抗体の遺伝子の並び方がちがうことを示した、という図":
        "The 1976 study showed that the arrangement of the antibody genes differs between cells of a mouse embryo and cells that make antibodies.",
      胎児の細胞: "Embryo cell",
      もとの並び方: "Original arrangement",
      抗体を作る細胞: "Antibody-making cell",
      "並び方が変わっている（組みかえ）": "Arrangement changed (recombination)",
      "1976年の研究": "The 1976 study",
    },
    "shirakawa-common": {
      "電線は、電気を通す銅線のまわりを、電気を通さないプラスチックでおおっている。プラスチックは電気を通さないと教えられてきた、という図":
        "An electric wire is a copper wire, which conducts electricity, covered in plastic, which does not. People were taught that plastics do not conduct electricity.",
      銅線: "Copper wire",
      "まわりはプラスチック（電気を通さない）":
        "Plastic around it (does not conduct)",
      銅は電気を通す: "Copper conducts electricity",
      "「プラスチックは電気を通さない」":
        "“Plastics do not conduct electricity”",
      そう教えられてきた: "That is what people were taught",
    },
    "shirakawa-chain": {
      "電気を通すポリマーの2つの条件。炭素のあいだの結合が、1本と2本で交互に並んでいること。そしてドーピングで電子を取りのぞくか、加えること、という図":
        "The two conditions for a polymer to conduct electricity: the bonds between the carbons alternate single and double, and electrons are removed or added by doping.",
      "条件1　結合が、1本・2本・1本・2本…と交互":
        "Condition 1: bonds alternate single, double, single, double…",
      "丸は炭素の原子。長い鎖の一部":
        "Circles are carbon atoms. Part of a long chain",
      "条件2　ドーピング（電子を取りのぞく、または加える）":
        "Condition 2: doping (removing or adding electrons)",
      "電子がぬけた「穴」ができる": "A “hole” is left where an electron was",
    },
    "shirakawa-move": {
      "ドーピングでできた穴や余分な電子が、分子の鎖にそって動けるので、電気が流れる。帯電防止、電磁波のシールド、スマート窓、発光ダイオード、太陽電池、表示画面などに使われる、という図":
        "The holes or extra electrons made by doping can move along the molecular chain, so electricity flows. Uses include antistatic coatings, shielding from electromagnetic radiation, smart windows, light-emitting diodes, solar cells and displays.",
      "穴が鎖にそって動く ＝ 電気が流れる":
        "The hole moves along the chain = current flows",
      "使われているところ（ノーベル財団の発表より）":
        "Where it is used (from the Nobel Foundation’s announcement)",
      フィルムの帯電防止: "Antistatic film",
      画面の電磁波シールド: "Screen shielding",
      スマート窓: "Smart windows",
      発光ダイオード: "LEDs",
      太陽電池: "Solar cells",
      表示画面: "Displays",
    },
    "noyori-mirror": {
      "右手と左手のように、鏡にうつした形どうしで、重ねあわせることができない2つの分子がある、という図":
        "Like a right and a left hand, some pairs of molecules are mirror images of each other and cannot be laid on top of each other.",
      鏡: "Mirror",
      左手の形: "Left-handed form",
      右手の形: "Right-handed form",
      "部品は同じでも、重ねあわせられない":
        "Same parts, but they cannot be superimposed",
    },
    "noyori-catalyst": {
      "ふつうに作ると2つの形がまざってできるが、片方の形をした触媒を使うと、ほしい形だけを作ることができる、という図":
        "Made in the ordinary way, the two forms come out mixed; with a catalyst that itself has one of the forms, only the wanted form can be made.",
      ふつうに: "Usual",
      作ると: "method",
      左手の形と右手の形が: "Left- and right-handed forms",
      まざってできる: "come out mixed",
      片方の形の: "With a",
      触媒を: "one-form",
      使うと: "catalyst",
      ほしい形だけができる: "Only the wanted form",
      "触媒1個で、数百万個": "One catalyst molecule: millions",
    },
    "noyori-share": {
      "2001年のノーベル化学賞は、半分をノールズと野依が分け（4分の1ずつ）、のこり半分をシャープレスが受けた、という図":
        "Half of the 2001 Nobel Prize in Chemistry was divided between Knowles and Noyori (one quarter each), and the other half went to Sharpless.",
      ノールズ: "Knowles",
      水素を足す反応: "Hydrogenation",
      野依良治: "Ryoji Noyori",
      シャープレス: "Sharpless",
      酸化の反応: "Oxidation",
      "4分の1": "1/4",
      "2分の1": "1/2",
      "2001年 ノーベル化学賞の分け方":
        "How the 2001 Nobel Prize in Chemistry was shared",
    },
    "koshiba-neutrino": {
      "太陽の核融合で生まれたニュートリノは、物質とほとんど反応せず、地球も人の体も通りぬけてしまうので、つかまえるのがむずかしい、という図":
        "Neutrinos born in the Sun’s nuclear fusion hardly react with matter and pass straight through the Earth and our bodies, so they are hard to catch.",
      太陽: "Sun",
      核融合で生まれる: "Born in fusion",
      地球: "Earth",
      ニュートリノ: "Neutrinos",
      "ほとんど何とも反応せず、通りぬける":
        "React with almost nothing; pass through",
      "毎秒、何兆個もが私たちの体を通りぬけている":
        "Trillions pass through our bodies every second",
    },
    "koshiba-tank": {
      "カミオカンデは鉱山の中の大きな水のタンクで、内がわは光電子増倍管でおおわれている。ニュートリノがまれに水の中で反応して出す光を、光電子増倍管がとらえる、という図":
        "Kamiokande is a large water tank in a mine, lined with photomultiplier tubes. On rare occasions a neutrino reacts in the water and gives off light, which the photomultiplier tubes catch.",
      "鉱山の中（地下）": "In a mine (underground)",
      水のタンク: "Water tank",
      ニュートリノ: "Neutrino",
      光: "Light",
      光電子: "Photo-",
      増倍管が: "multipliers",
      光を記録: "record light",
      "光の向きから、どこから来たかがわかる":
        "The direction of the light shows where it came from",
    },
    "koshiba-sn": {
      "1987年2月23日、約17万光年はなれた超新星 SN 1987A からのニュートリノが地球に届き、検出器を通りぬけた約1京個のうち12個をカミオカンデがつかまえた、という図":
        "On 23 February 1987, neutrinos from supernova SN 1987A, about 170,000 light-years away, reached the Earth; of the roughly 10 quadrillion that passed through the detector, Kamiokande caught 12.",
      "超新星 SN 1987A": "Supernova SN 1987A",
      約17万光年: "About 170,000 light-years",
      地球: "Earth",
      "1987年2月23日に届く": "Arrive 23 February 1987",
      検出器を通りぬけた数: "Passed through the detector",
      "約1京個（10の16乗）": "About 10 quadrillion (10^16)",
      つかまえた数: "Caught",
      "12個": "12",
    },
    "tanaka-problem": {
      "質量分析は、分子をイオンにして飛ばし、届くまでの時間で重さを調べる。たんぱく質のような大きな分子は、イオンにしようとするとこわれてしまった、という図":
        "Mass spectrometry turns molecules into ions, lets them fly, and finds their mass from the time they take to arrive. Large molecules such as proteins broke apart when people tried to turn them into ions.",
      質量分析のしくみ: "How mass spectrometry works",
      検: "D",
      出: "",
      軽いイオンは早く届く: "Light ions arrive sooner",
      重いイオンはおそく届く: "Heavy ions arrive later",
      たんぱく質: "Protein",
      イオンに: "Ionize",
      "✕ こわれてしまう": "✕ Breaks apart",
      重さが測れなかった: "Its mass could not be measured",
    },
    "tanaka-matrix": {
      "試料にコバルトの細かい粉とグリセリンを混ぜ、そこにレーザーを当てると、混ぜものがエネルギーを受け止めて、大きな分子がこわれずにイオンになる、という図":
        "When fine cobalt powder and glycerol are mixed into the sample and a laser is fired at it, the additive takes up the energy and large molecules become ions without breaking.",
      "試料＋混ぜもの": "Sample + additive",
      "（コバルトの粉とグリセリン）": "(cobalt powder and glycerol)",
      レーザー: "Laser",
      こわれずに: "Flies off as an ion",
      イオンになって飛ぶ: "without breaking",
      "混ぜものが、レーザーの": "The additive takes up",
      エネルギーを受け止める: "the laser’s energy",
    },
    "tanaka-timeline": {
      "1984年10月に開発をはじめ、1985年2月に成功、1987年に学会で発表、1988年に論文と製品、2002年にノーベル化学賞、という年表の図":
        "A timeline: development began in October 1984, success in February 1985, a conference presentation in 1987, a paper and a product in 1988, and the Nobel Prize in Chemistry in 2002.",
      "1984年10月": "Oct 1984",
      開発を: "Work",
      はじめる: "begins",
      "1985年2月": "Feb 1985",
      こわさずに: "Ionized",
      イオンに成功: "without breaking",
      "1987〜88年": "1987–88",
      学会で発表: "Conference talk,",
      "論文・製品に": "paper, product",
      "2002年": "2002",
      ノーベル: "Nobel Prize",
      化学賞: "in Chemistry",
      "5人のチームの発見から、受賞まで17年":
        "17 years from the five-person team’s discovery to the prize",
    },
    "maskawa-balance": {
      "宇宙のはじまりに、反物質100億個につき物質が1個だけ多かった。そのわずかな差が、いまの世界をつくる物質としてのこった、という図":
        "At the beginning of the universe there was just one more particle of matter for every ten billion of antimatter. That tiny difference remained as the matter that makes up today’s world.",
      反物質: "Antimatter",
      "100億個": "10 billion",
      物質: "Matter",
      "100億個 ＋ 1個": "10 billion + 1",
      打ち消しあう: "Cancel out",
      のこった: "Left over",
      "このわずかな差が、いまの世界に":
        "This tiny difference became today’s world",
    },
    "maskawa-six": {
      "クォークが3つの家族（世代）、あわせて6種類あれば、対称性の破れを説明できる、という図":
        "If quarks come in three families (generations), six kinds in all, the broken symmetry can be explained.",
      "1つめの家族": "First family",
      "2つめの家族": "Second family",
      "3つめの家族": "Third family",
      "クォークが6種類あれば、説明できる":
        "With six kinds of quark, it can be explained",
    },
    "maskawa-check": {
      "1972年の小林と益川の予言が、2001年にアメリカの BaBar と日本の Belle という2つの検出器で、べつべつに確かめられた、という図":
        "The 1972 prediction by Kobayashi and Maskawa was confirmed separately in 2001 by two detectors: BaBar in the United States and Belle in Japan.",
      "1972年": "1972",
      "小林・益川の": "Kobayashi–Maskawa",
      理論: "theory",
      "2001年 BaBar": "2001: BaBar",
      "（アメリカ・スタンフォード）": "(Stanford, USA)",
      "2001年 Belle": "2001: Belle",
      "（日本・つくば）": "(Tsukuba, Japan)",
    },
    "nambu-pencil": {
      "たとえ：先を下にして立てたえんぴつは、どの向きにもたおれることができるが、たおれると1つの向きだけがえらばれる、という図":
        "An analogy: a pencil stood on its point can fall in any direction, but once it falls, just one direction has been chosen.",
      立っているとき: "While standing",
      "どの向きも同じ（対称）": "All directions alike (symmetric)",
      たおれたあと: "After it falls",
      "1つの向きがえらばれる": "One direction is chosen",
    },
    "nambu-super": {
      "1957年の超伝導の理論を手がかりに、南部が1960年から1961年に、対称性の自発的な破れの考えを素粒子の世界にあてはめた、という図":
        "Taking the 1957 theory of superconductivity as a clue, Nambu applied the idea of spontaneous symmetry breaking to the world of elementary particles in 1960–1961.",
      "1957年": "1957",
      超伝導の理論: "Superconductivity",
      "（BCS理論）": "(BCS theory)",
      手がかり: "A clue",
      "1960〜1961年 南部": "1960–1961: Nambu",
      素粒子の世界に: "applies it to",
      あてはめる: "particles",
      "金属の中の電子の話から、素粒子の話へ":
        "From electrons in a metal to elementary particles",
    },
    "nambu-share": {
      "2008年のノーベル物理学賞は、半分を南部が、のこり半分を小林と益川が4分の1ずつ受けた、という図":
        "Half of the 2008 Nobel Prize in Physics went to Nambu, and the other half to Kobayashi and Maskawa, one quarter each.",
      南部陽一郎: "Yoichiro Nambu",
      対称性の自発的な破れ: "Spontaneous symmetry breaking",
      "小林誠・益川敏英": "M. Kobayashi, T. Maskawa",
      クォークは3世代以上と予言: "Predicted 3+ quark generations",
      "2分の1": "1/2",
      "4分の1": "1/4",
      "2008年 ノーベル物理学賞の分け方":
        "How the 2008 Nobel Prize in Physics was shared",
    },
    "shimomura-jelly": {
      "オワンクラゲの光る器官から、青く光るたんぱく質と、紫外線をあてると緑に光るたんぱく質（GFP）の2つが見つかった、という図":
        "Two proteins were found in the light organs of the jellyfish Aequorea victoria: one that glows blue, and one that glows green under ultraviolet light (GFP).",
      オワンクラゲ: "Aequorea victoria",
      光る器官をもつ: "Has light organs",
      "1つめのたんぱく質": "First protein",
      青く光る: "Glows blue",
      "2つめのたんぱく質（GFP）": "Second protein (GFP)",
      "自分では光らないが、": "Does not glow by itself, but",
      紫外線をあてると緑に光る: "glows green under ultraviolet light",
    },
    "shimomura-tag": {
      "調べたいたんぱく質に GFP を目印としてつなぐと、細胞の中でそのたんぱく質がある場所が緑に光って見える、という図":
        "When GFP is attached as a tag to a protein you want to study, the place where that protein is in the cell shows up glowing green.",
      調べたいもの: "Protein of interest",
      "GFP（目印）": "GFP (tag)",
      "細胞の中で、どこにあるかが緑に光って見える":
        "Where it is in the cell shows up glowing green",
    },
    "coupling-meet": {
      "ふだんは反応しにくい2つの炭素原子が、パラジウム原子の上で出会い、近づくことでつながる、という図":
        "Two carbon atoms that do not normally react readily meet on a palladium atom, come close, and join.",
      はなれたまま: "Apart",
      反応しにくい: "Slow to react",
      パラジウムの上で出会う: "Meet on palladium",
      つながる: "Joined",
      "パラジウム（Pd）は反応を助けるが、できあがったものには入らない":
        "Palladium (Pd) helps the reaction but is not part of the product",
    },
    "coupling-three": {
      "ヘックが1960年代の末にパラジウムの研究を始め、根岸が1977年に亜鉛を、鈴木が1979年にホウ素を使いはじめた。3人が3分の1ずつ受賞した、という図":
        "Heck began research on palladium at the end of the 1960s; Negishi began using zinc in 1977 and Suzuki boron in 1979. The three received one third each.",
      ヘック: "Heck",
      "1960年代の末": "Late 1960s",
      パラジウムの: "Begins work",
      研究を始める: "on palladium",
      根岸英一: "Ei-ichi Negishi",
      "1977年": "1977",
      亜鉛を使う: "Uses zinc",
      鈴木章: "Akira Suzuki",
      "1979年": "1979",
      ホウ素を使う: "Uses boron",
      "3分の1": "1/3",
      "2010年 ノーベル化学賞の分け方":
        "How the 2010 Nobel Prize in Chemistry was shared",
    },
    "coupling-use": {
      "炭素をつなぐ反応が、薬、農作物を守る薬、うすいディスプレイの材料などに使われている、という図":
        "Reactions that join carbons are used for medicines, chemicals that protect crops, materials for thin displays and more.",
      炭素をつなぐ反応: "Carbon-joining reactions",
      薬: "Medicines",
      作物をカビから: "Protecting crops",
      守る薬: "from fungi",
      光る材料: "Glowing materials",
      "（うすい画面）": "(thin screens)",
    },
    "yamanaka-clock": {
      "受精卵の細胞は、成長とともにいろいろな細胞に分かれていく。いちど分かれた細胞は、もとにはもどらないと考えられていた、という図":
        "The cells of a fertilized egg divide into many kinds of cell as it grows. It was thought that a cell, once specialized, could not go back.",
      受精卵: "Fertilized egg",
      皮ふの細胞: "Skin cell",
      神経の細胞: "Nerve cell",
      筋肉の細胞: "Muscle cell",
      "もどれない？": "No way back?",
    },
    "yamanaka-four": {
      "マウスの皮ふの細胞に4つの遺伝子を入れると、いろいろな細胞になれる iPS細胞ができた、という図":
        "Putting four genes into a mouse skin cell produced an iPS cell, which can become many kinds of cell.",
      皮ふの細胞: "Skin cell",
      "（マウス）": "(mouse)",
      "4つの遺伝子": "Four genes",
      iPS細胞: "iPS cell",
      いろいろな細胞に: "Can become many",
      なれる: "kinds of cell",
      "2006年に発表（翌年、ヒトの細胞でも成功）":
        "Published in 2006 (human cells the next year)",
    },
    "yamanaka-use": {
      "患者の細胞からiPS細胞をつくり、病気の原因をさぐったり、薬をさがしたり、再生医療に使ったりする、という図":
        "iPS cells are made from a patient’s cells and used to look for the causes of disease, to search for medicines, and for regenerative medicine.",
      患者の: "Patient’s",
      細胞: "cells",
      iPS細胞: "iPS cells",
      病気の原因をさぐる: "Finding causes of disease",
      薬をさがす: "Searching for medicines",
      再生医療: "Regenerative medicine",
    },
    "led-rgb": {
      "赤・緑・青の3色の光がそろうと白い光になる。赤と緑のLEDは早くからあったが、青だけが30年ものあいだ作れなかった、という図":
        "Red, green and blue light together make white light. Red and green LEDs existed early on, but blue alone could not be made for 30 years.",
      "赤＋緑＋青＝白": "Red + green + blue = white",
      "赤・緑のLED：早くからあった": "Red and green LEDs: existed early",
      青のLED: "Blue LED",
      "30年ものあいだ作れなかった": "Could not be made for 30 years",
      "青がないと、白い光が作れない": "Without blue, no white light",
    },
    "led-layers": {
      "LEDは、電子が多いn型の層と、電子が足りない（穴が多い）p型の層を重ねたもの。電子と穴がまん中で出会うと光が出る、という図":
        "An LED is an n-type layer, with many electrons, stacked with a p-type layer, short of electrons (many holes). Light comes out when electrons and holes meet in the middle.",
      "p型の層（電子が足りない＝穴が多い）":
        "p-type layer (short of electrons = many holes)",
      ここで出会って光が出る: "They meet here and give off light",
      "n型の層（電子が多い）": "n-type layer (many electrons)",
      "青い光には「窒化ガリウム」が必要。": "Blue light needs gallium nitride.",
      "きれいな結晶も、p型の層も、作るのがむずかしかった":
        "Both clean crystals and p-type layers were hard to make",
    },
    "led-compare": {
      "明るさの効率は、白熱電球が16、蛍光灯が70近く、LEDの最高記録が300あまり（ルーメン毎ワット）。寿命は白熱電球が1000時間、蛍光灯が約1万時間、LEDが10万時間、というグラフ":
        "A chart: efficiency is 16 for an incandescent bulb, nearly 70 for a fluorescent lamp and just over 300 for the LED record (lumens per watt). Lifetime is 1,000 hours for an incandescent bulb, about 10,000 hours for a fluorescent lamp and 100,000 hours for an LED.",
      "同じ電気でどれだけ明るいか（ルーメン／ワット）":
        "Brightness from the same electricity (lumens per watt)",
      白熱電球: "Incandescent",
      蛍光灯: "Fluorescent",
      "70近く": "nearly 70",
      "LED（記録）": "LED (record)",
      "300あまり": "over 300",
      "どれだけ長く使えるか（時間）": "How long it lasts (hours)",
      "約10,000": "about 10,000",
    },
    "kajita-three": {
      "ニュートリノには電子型・ミュー型・タウ型の3種類があり、飛んでいるあいだに別の型に変わることがある、という図":
        "There are three types of neutrino — electron, muon and tau — and a neutrino can change into another type while it is flying.",
      電子型: "Electron",
      ミュー型: "Muon",
      タウ型: "Tau",
      "飛んでいるあいだに、別の型に変わる（ニュートリノ振動）":
        "Changes type in flight (neutrino oscillation)",
    },
    "kajita-earth": {
      "上の空から来るニュートリノは短い距離で届き、地球の裏側から来るニュートリノは1万キロ以上を飛んでくる。裏側から来たミュー型の半分近くが別の型に変わっていた、という図":
        "Neutrinos from the sky above arrive after a short distance; those from the other side of the Earth fly more than 10,000 km. Nearly half of the muon type coming from the other side had changed into another type.",
      地球: "Earth",
      検出器: "Detector",
      "上の空から（短い距離）": "From the sky above (short distance)",
      地球の裏側から: "From the other side",
      "（1万キロ以上）": "(over 10,000 km)",
      半分近くが別の型に: "Nearly half changed type",
    },
    "kajita-mass": {
      "ニュートリノの型が変わるということは、ニュートリノに質量があるということで、質量ゼロと考えていた理論の見直しが必要になった、という図":
        "If neutrinos change type, they have mass, so the theory that had assumed zero mass needed to be revised.",
      型が変わる: "Type changes",
      質量がある: "Has mass",
      理論の: "Theory must",
      見直しへ: "be revised",
    },
    "omura-worm": {
      "イベルメクチンは、目が見えなくなるオンコセルカ症と、手足がはれるリンパ系フィラリア症という、寄生虫による2つの病気にきく、という図":
        "Ivermectin works against two diseases caused by parasites: onchocerciasis, which can cause blindness, and lymphatic filariasis, which makes limbs swell.",
      イベルメクチン: "Ivermectin",
      "オンコセルカ症（河川盲目症）": "Onchocerciasis (river blindness)",
      目が見えなくなることがある: "Can cause loss of sight",
      "リンパ系フィラリア症（象皮病）": "Lymphatic filariasis (elephantiasis)",
      手足などがはれる: "Limbs and other parts swell",
    },
    "omura-soil": {
      "土の中から見つけた新しい菌がつくる物質エバーメクチンをもとに、製薬会社との共同研究で薬イベルメクチンができた、という図":
        "From avermectin, a substance made by a new microbe found in soil, the medicine ivermectin was created through joint research with a pharmaceutical company.",
      土: "Soil",
      新種の菌: "New microbe",
      "（放線菌）": "(actinomycete)",
      エバー: "Aver-",
      メクチン: "mectin",
      イベル: "Iver-",
      "静岡県・川奈": "Kawana, Shizuoka",
      大村が発見: "Found by Omura",
      菌がつくる物質: "Made by the microbe",
      薬: "Medicine",
      アメリカのメルク社との共同研究で薬になった:
        "Became a medicine through joint research with Merck (USA)",
    },
    "omura-timeline": {
      "1981年に動物の薬として発売、1987年に人の薬として承認、1988年から無償でくばりはじめ、2012年には世界で3億人以上に使われた、という年表":
        "A timeline: sold as a medicine for animals in 1981, approved as a medicine for people in 1987, given free of charge from 1988, and used by more than 300 million people worldwide in 2012.",
      "1981年": "1981",
      動物の薬: "Sold for",
      として発売: "animals",
      "1987年": "1987",
      人の薬: "Approved",
      として承認: "for people",
      "1988年": "1988",
      無償で: "Free supply",
      くばりはじめる: "begins",
      "2012年": "2012",
      "3億人以上に": "Used by over",
      使われる: "300 million",
      イベルメクチンのあゆみ: "The path of ivermectin",
    },
    "ohsumi-recycle": {
      "細胞は、自分の中のたんぱく質を分解してアミノ酸にもどし、それを材料に新しいたんぱく質をつくる。細胞の中のリサイクル、という図":
        "A cell breaks down its own proteins back into amino acids and uses them as material to make new proteins: recycling inside the cell.",
      細胞の中の: "Proteins in",
      たんぱく質: "the cell",
      分解する: "Break down",
      アミノ酸: "Amino acids",
      "（材料）": "(material)",
      新しいたんぱく質をつくる: "Make new proteins",
    },
    "ohsumi-vacuole": {
      "栄養がなくなった酵母の細胞では、細胞質の一部が膜に包まれて液胞に運ばれる。分解する酵素がない酵母では、液胞の中に粒がたまって動き回るのが見えた、という図":
        "In a yeast cell that has run out of nutrients, part of the cytoplasm is wrapped in a membrane and carried to the vacuole. In yeast lacking the degrading enzymes, grains could be seen piling up and moving about inside the vacuole.",
      ふつうのとき: "Normally",
      液胞: "Vacuole",
      酵母の細胞: "Yeast cell",
      栄養がなくなると: "Without nutrients",
      粒が液胞の中で動き回る: "Grains move about inside the vacuole",
    },
    "ohsumi-genes": {
      "1993年からオートファジーにかかわる遺伝子をさがし、おもな14個を見つけた。のちに全部で18個とされ、同じなかまの遺伝子はヒトや植物にもある、という図":
        "From 1993 he searched for the genes involved in autophagy and found the 14 main ones. The total was later put at 18, and related genes also exist in humans and plants.",
      "1993年から": "From 1993",
      遺伝子をさがす: "Searching for genes",
      ATG遺伝子: "ATG genes",
      おもな14個: "The 14 main ones",
      のちに: "Later",
      全部で18個: "18 in all",
      "酵母だけでなく、ヒトや植物にもある":
        "Not only in yeast: in humans and plants too",
    },
    "honjo-brake": {
      "免疫の細胞（T細胞）の表面にはPD-1というブレーキがある。ブレーキがおされると、がん細胞への攻撃が止まってしまう、という図":
        "On the surface of immune cells (T cells) there is a brake called PD-1. When the brake is pressed, the attack on cancer cells stops.",
      免疫の細胞: "Immune cell",
      "（T細胞）": "(T cell)",
      がん細胞: "Cancer cell",
      "ブレーキがおされる → 攻撃が止まる": "Brake pressed → attack stops",
    },
    "honjo-release": {
      "PD-1に薬（抗体）がくっつくと、ブレーキがおされなくなり、免疫の細胞ががん細胞を攻撃できるようになる、という図":
        "When a medicine (an antibody) sticks to PD-1, the brake can no longer be pressed, and the immune cell can attack the cancer cell.",
      免疫の細胞: "Immune cell",
      "（T細胞）": "(T cell)",
      "薬（抗体）がふたをする": "Medicine (antibody) covers it",
      がん細胞: "Cancer cell",
      "ブレーキがはずれる → 攻撃できる": "Brake released → it can attack",
    },
    "honjo-timeline": {
      "1992年にPD-1を発見、1998年にブレーキのはたらきがわかり、2002年にがんで証明、2012年に薬の臨床試験の結果が発表され、2018年にノーベル賞、という年表":
        "A timeline: PD-1 discovered in 1992, its role as a brake understood in 1998, shown in cancer in 2002, results of clinical trials of the medicine published in 2012, and the Nobel Prize in 2018.",
      "PD-1を": "PD-1",
      発見: "found",
      ブレーキと: "Known as",
      わかる: "a brake",
      がんで: "Shown",
      証明: "in cancer",
      薬の試験の: "Drug trial",
      結果: "results",
      ノーベル: "Nobel",
      賞: "Prize",
      "発見から薬になるまで、約20年":
        "About 20 years from discovery to medicine",
    },
    "yoshino-relay": {
      "1970年代にウィッティンガムが2ボルトあまりの電池を、1980年にグッドイナフが4ボルトを出せる正極を、1985年に吉野が世の中で使える電池をつくった、という図":
        "In the 1970s Whittingham made a battery of just over 2 volts; in 1980 Goodenough made a cathode that can give 4 volts; in 1985 Yoshino made a battery that could be used in the real world.",
      ウィッティンガム: "Whittingham",
      "1970年代": "1970s",
      "2ボルトあまり": "Just over 2 volts",
      爆発しやすい: "Prone to explode",
      グッドイナフ: "Goodenough",
      "1980年": "1980",
      "4ボルトを出せる": "A cathode that",
      正極: "gives 4 volts",
      吉野彰: "Akira Yoshino",
      "1985年": "1985",
      世の中で使える: "A battery for",
      電池: "real-world use",
      "1991年、リチウムイオン電池が発売される":
        "1991: lithium-ion batteries go on sale",
      "3人が3分の1ずつ受賞（2019年）":
        "The three received one third each (2019)",
    },
    "yoshino-cell": {
      "リチウムイオン電池は、コバルトの酸化物の正極と、石油コークス（炭素の材料）の負極のあいだを、リチウムイオンが行ったり来たりする、という図":
        "In a lithium-ion battery, lithium ions go back and forth between a cathode of cobalt oxide and an anode of petroleum coke (a carbon material).",
      負極: "Anode",
      石油コークス: "Petroleum coke",
      "（炭素の材料）": "(carbon material)",
      正極: "Cathode",
      コバルトの: "Cobalt",
      酸化物: "oxide",
      リチウムイオンが行ったり来たり: "Lithium ions go back and forth",
      "はげしく反応する金属のリチウムを、負極に使わない":
        "No highly reactive lithium metal in the anode",
    },
    "yoshino-use": {
      "リチウムイオン電池は、けいたい電話、ノートパソコン、電気自動車に使われ、太陽光や風力でつくった電気をためることもできる、という図":
        "Lithium-ion batteries are used in mobile phones, laptop computers and electric cars, and can also store electricity made from solar and wind power.",
      けいたい: "Mobile",
      電話: "phones",
      ノート: "Laptop",
      パソコン: "computers",
      電気: "Electric",
      自動車: "cars",
      "太陽光・風力": "Storing solar",
      の電気をためる: "and wind power",
      "軽くて、じょうぶで、何百回も充電できる":
        "Light, hard-wearing, rechargeable hundreds of times",
      化石燃料にたよらない社会への道:
        "A path to a society that does not rely on fossil fuels",
    },
    "manabe-co2": {
      "大気の中の二酸化炭素がふえると、地球の表面の気温が上がる、という図":
        "When carbon dioxide in the atmosphere increases, the temperature at the Earth’s surface rises.",
      大気の中の: "More carbon dioxide",
      二酸化炭素がふえる: "in the atmosphere",
      地球の表面の: "Earth’s surface",
      気温が上がる: "gets warmer",
      "真鍋が、物理のモデルで示したこと":
        "What Manabe showed with a physical model",
    },
    "manabe-column": {
      "太陽から入るエネルギーと地球から出ていくエネルギーのつりあいと、空気が上下に動いて熱を運ぶこと。この2つのかかわりを、真鍋ははじめて調べた、という図":
        "The balance between energy coming in from the Sun and energy leaving the Earth, and the up-and-down movement of air that carries heat: Manabe was the first to study how the two interact.",
      地球の表面: "Earth’s surface",
      入るエネルギー: "Energy in",
      出ていくエネルギー: "Energy out",
      空気の上下の動き: "Air moving up and down",
      "エネルギーのつりあい × 空気の動き": "Energy balance × movement of air",
    },
    "manabe-share": {
      "2021年のノーベル物理学賞は、半分を真鍋とハッセルマンが分け（4分の1ずつ）、のこり半分をパリージが受けた、という図":
        "Half of the 2021 Nobel Prize in Physics was divided between Manabe and Hasselmann (one quarter each), and the other half went to Parisi.",
      真鍋淑郎: "Syukuro Manabe",
      気候のモデル: "Climate models",
      ハッセルマン: "Hasselmann",
      天気と気候をつなぐ: "Linking weather and climate",
      パリージ: "Parisi",
      乱れた物質の規則: "Rules in disordered matter",
      "4分の1": "1/4",
      "2分の1": "1/2",
      "2021年 ノーベル物理学賞の分け方":
        "How the 2021 Nobel Prize in Physics was shared",
    },
    "kitagawa-frame": {
      "金属のイオンをつなぎ目に、有機分子を棒にして組み立てると、中にすきまのある骨組みができる、という図":
        "With metal ions as joints and organic molecules as rods, a framework with spaces inside can be built.",
      "金属のイオン（つなぎ目）": "Metal ion (joint)",
      "有機分子（棒）": "Organic molecule (rod)",
      "すきま（穴）": "Space (hole)",
      "ジャングルジムのような骨組みが、規則正しくくり返す":
        "A framework like a jungle gym, repeating regularly",
    },
    "kitagawa-gas": {
      "骨組みの穴に気体の分子が入り、また出ていく。出し入れしても骨組みの形は変わらない、という図":
        "Gas molecules go into the holes of the framework and come out again. The shape of the framework does not change.",
      吸いこむ: "Take in",
      出す: "Release",
      空の骨組み: "Empty framework",
      気体が入った骨組み: "Framework with gas",
      "メタン・窒素・酸素を出し入れしても、形は変わらない":
        "Methane, nitrogen, oxygen go in and out; the shape stays",
    },
    "kitagawa-area": {
      "1グラムあたりの表面の広さをくらべた図。活性炭はサッカー場のおよそ半分、ゼオライトはバスケットボールのコート1面ほど、北川たちの材料はサッカー場1面以上":
        "A comparison of surface area per gram: activated carbon is about half a football pitch, zeolite about one basketball court, and the materials of Kitagawa and his colleagues more than a whole football pitch.",
      "1グラムあたりの表面の広さ（北川の講演から）":
        "Surface area per gram (from Kitagawa’s lecture)",
      活性炭: "Activated carbon",
      サッカー場の約半分: "About half a football pitch",
      ゼオライト: "Zeolite",
      バスケのコート1面: "One basketball court",
      "＋それ以上": "+ more",
      北川たちの材料: "Kitagawa’s materials",
      サッカー場1面以上: "Over one football pitch",
    },
    "sakaguchi-puzzle": {
      "マウスから胸腺を取りのぞくと、免疫が弱まると予想されたのに、じっさいには自分の組織を攻撃する炎症が起きた、という図":
        "When the thymus was removed from mice, immunity was expected to weaken, but in fact inflammation that attacked their own tissues broke out.",
      "胸腺（T細胞が育つ場所）": "Thymus (where T cells mature)",
      を取りのぞく: "is removed",
      予想: "Expected",
      免疫が弱まるはず: "Immunity should weaken",
      じっさい: "In fact",
      自分の組織を攻撃する炎症: "Inflammation attacking own tissues",
    },
    "sakaguchi-treg": {
      "攻撃するT細胞が自分の組織を攻撃しようとするのを、制御性T細胞がおさえている、という図":
        "Regulatory T cells hold back the attacking T cells that would attack the body’s own tissues.",
      攻撃する: "Attacking",
      T細胞: "T cell",
      制御性: "Regulatory",
      自分の体の: "The body’s",
      組織: "own tissue",
      "「おさえる役」が攻撃を止める":
        "The “holding-back” cells stop the attack",
    },
    "sakaguchi-timeline": {
      "1977年に愛知県がんセンターへ、1979年に研究を始め、1995年に制御性T細胞を見分け、2003年にFoxp3とのつながりを示し、2025年にノーベル賞、という年表":
        "A timeline: to the Aichi Cancer Center in 1977, research begun in 1979, regulatory T cells identified in 1995, the link with Foxp3 shown in 2003, and the Nobel Prize in 2025.",
      がん: "To Cancer",
      センターへ: "Center",
      研究を: "Research",
      始める: "begins",
      細胞を: "Cells",
      見分ける: "identified",
      Foxp3と: "Link to",
      つながる: "Foxp3",
      ノーベル: "Nobel",
      賞: "Prize",
      "研究を始めてから受賞まで、46年":
        "46 years from starting the research to the prize",
    },
    "soai-mirror": {
      "鏡うつしの2種類の分子。ふつうの反応では同じ数だけできるが、生き物は片方だけを使っている、という図":
        "Two mirror-image forms of a molecule. An ordinary reaction makes them in equal numbers, but living things use only one.",
      鏡: "Mirror",
      左手型: "Left-handed",
      右手型: "Right-handed",
      "生き物が使うのは片方だけ。なぜ？": "Living things use only one. Why?",
    },
    "soai-auto": {
      "自己触媒のしくみ。できた分子が触媒になって、自分と同じ型の分子をつくるのを助ける。くり返すうちに同じ型がふえていく、という図":
        "How autocatalysis works: the molecule that is formed acts as a catalyst and helps make molecules of its own form. As this repeats, that form increases.",
      材料: "Materials",
      反応: "Reaction",
      "できた分子（同じ型）": "Product (same form)",
      できた分子が触媒になる: "The product becomes the catalyst",
      "同じ型が、自分と同じ型をふやしていく":
        "One form makes more of its own form",
    },
    "soai-amplify": {
      "片寄りがふえるようす。1995年の実験では、片方が2%多い状態から87%多い状態になった。2003年の反応では、生成物の99.99%が片方になりうる、という図":
        "How the imbalance grows: in the 1995 experiment an excess of 2% of one form became an excess of 87%. In the 2003 reaction, 99.99% of the product can be of one form.",
      "2つの型の割合（黄＝片方の型、青＝もう片方の型）":
        "Share of the two forms (yellow = one form, blue = the other)",
      はじめ: "Start",
      "2%多い": "2% excess",
      "1995年": "1995",
      "87%多い": "87% excess",
      "2003年": "2003",
      "「2%多い」は51：49、「87%多い」は93.5：6.5の割合":
        "“2% excess” is a ratio of 51:49; “87% excess” is 93.5:6.5",
    },
    "herzberg-radical": {
      "分子がこわれて、すぐに結びつく小さな部分（フリーラジカル）ができる":
        "A molecule breaks, making small pieces (free radicals) that quickly combine again.",
      分子: "Molecule",
      フリーラジカル: "Free radicals",
      すぐに: "Quickly",
      新しい分子に: "New molecule",
    },
    "herzberg-spectrum": {
      "分子は決まった波長の光を吸収する（スペクトル）":
        "A molecule absorbs light of particular wavelengths (its spectrum).",
      "黒い線＝分子が吸収した光": "Black lines = light the molecule absorbed",
      "線のならびから、分子の形がわかる":
        "The pattern of lines reveals the molecule’s shape",
    },
    "herzberg-radicalmap": {
      "1950〜1960年代に、多くのフリーラジカルの形を明らかにした":
        "In the 1950s and 1960s he revealed the shapes of many free radicals.",
      メチル: "Methyl",
      メチレン: "Methylene",
      ほか多数: "Many more",
      "フリーラジカルの形を地図のように明らかにした（1950〜1960年代）":
        "He mapped out the shapes of free radicals (1950s–1960s)",
    },
    "sutherland-signal": {
      "体の中の知らせは、電気の信号とホルモンで伝わる":
        "Messages in the body travel as electrical signals and as hormones.",
      電気の信号: "Electrical signals",
      ホルモン: "Hormones",
      "細胞にとどいたあとは？ ← ここがなぞだった":
        "After reaching the cell? ← This was the mystery",
    },
    "sutherland-relay": {
      "細胞から細胞へはホルモン、細胞の中では別の伝え役":
        "Hormones carry the message from cell to cell; inside the cell, another messenger does.",
      アドレナリン: "Adrenaline",
      細胞: "Cell",
      中で伝える: "Relayed inside",
      "1番目の伝え役＝ホルモン、2番目の伝え役＝？":
        "First messenger = hormone; second messenger = ?",
    },
    "sutherland-camp": {
      "サイクリックAMP（cAMP）が細胞の中で2番目の伝え役になる":
        "Cyclic AMP (cAMP) acts as the second messenger inside the cell.",
      ホルモン: "Hormone",
      はたらき: "Response",
      "1960年ごろ、cAMP が「2番目の伝え役」だと示した":
        "Around 1960 he showed that cAMP is the “second messenger”",
    },
    "cooper-zero": {
      "とても冷やすと、電気抵抗がゼロになる":
        "When cooled to a very low temperature, electrical resistance becomes zero.",
      "温度（右ほど高い）": "Temperature (higher to the right)",
      電気抵抗: "Resistance",
      ゼロ: "Zero",
    },
    "cooper-pair": {
      "電子と結晶の原子が作用しあい、電子が2つずつ対になる":
        "Electrons interact with the atoms of the crystal, and the electrons form pairs.",
      "電子（青）が2つずつ「対」になる": "Electrons (blue) form “pairs”",
    },
    "cooper-bcs": {
      "3人の頭文字をとって BCS理論（1957年）":
        "The BCS theory (1957), named after the initials of the three.",
      バーディーン: "Bardeen",
      クーパー: "Cooper",
      シュリーファー: "Schrieffer",
      "1957年 BCS理論": "1957: BCS theory",
    },
    "bardeen-tube": {
      "大きな電子管から、小さな半導体の増幅器へ":
        "From the large vacuum tube to a small semiconductor amplifier.",
      電子管: "Vacuum tube",
      "半導体で小さく？": "Smaller, with a semiconductor?",
    },
    "bardeen-semi": {
      "小さな信号を、大きな信号にする増幅器":
        "An amplifier turns a small signal into a large one.",
      小さな信号: "Small signal",
      半導体: "Semiconductor",
      大きな信号: "Large signal",
    },
    "bardeen-twice": {
      "1956年はトランジスタ、1972年は超伝導で受賞":
        "He received the prize in 1956 for the transistor and in 1972 for superconductivity.",
      "1956年": "1956",
      トランジスタ: "Transistor",
      "1972年": "1972",
      "超伝導（BCS理論）": "Superconductivity (BCS theory)",
      物理学賞を2回: "Physics Prize twice",
    },
    "behring-toxin": {
      "細菌が毒を出す。抗毒素は、その毒を打ち消す":
        "Bacteria release toxin. Antitoxin neutralizes that toxin.",
      細菌: "Bacteria",
      毒: "Toxin",
      抗毒素が毒を打ち消す: "Antitoxin neutralizes the toxin",
      "細菌を殺すのではなく、毒にはたらく、という考え":
        "The idea: act on the toxin, not kill the bacteria",
    },
    "behring-serum": {
      "弱めた毒を少しずつ動物にあたえると、血に抗毒素ができ、その血清をべつの動物にうつすと効く":
        "When weakened toxin is given to an animal little by little, antitoxin forms in the blood, and the serum works when transferred to another animal.",
      弱めた毒を: "Weakened toxin",
      少しずつあたえる: "given little by little",
      血の中に: "Antitoxin forms",
      抗毒素ができる: "in the blood",
      その血清を: "The serum goes",
      べつの動物へ: "to another animal",
      "1890年 ベーリングと北里柴三郎が発表":
        "1890: announced by Behring and Kitasato Shibasaburō",
    },
    "behring-timeline": {
      ベーリングの年表: "A timeline of Behring",
      "1888年": "1888",
      ベルリンでコッホの助手に: "Assistant to Koch in Berlin",
      "1890年": "1890",
      北里とともに抗毒素を発表: "Announces antitoxin with Kitasato",
      "1900年": "1900",
      馬の血清がジフテリアの治療と予防に:
        "Horse serum used to treat and prevent diphtheria",
      "1901年": "1901",
      "ノーベル生理学・医学賞": "Nobel Prize in Physiology or Medicine",
      "1913年": "1913",
      毒と抗毒素をまぜたものを発表: "Announces the toxin–antitoxin mixture",
    },
    "rontgen-setup": {
      "ガラスの管の中を流れる陰極線は、管のすぐ近くまでしかとどかない、と考えられていた、という図":
        "The cathode rays flowing in the glass tube were thought to reach only a very short distance from the tube.",
      陰極線: "Cathode rays",
      空気をほとんどぬいたガラスの管:
        "Glass tube with almost all the air removed",
      陰極線は: "Cathode rays",
      ここまでしか: "should reach",
      とどかないはず: "only this far",
      "陰極線の性質は、すでによく知られていた":
        "The properties of cathode rays were already well known",
    },
    "rontgen-through": {
      "黒い紙でおおった管から、2メートルはなれた蛍光の板が光った。光ももれず、陰極線もとどかないのに、未知の線がとどいている、という図":
        "A fluorescent screen two metres from the tube covered in black paper glowed. No light was leaking and cathode rays could not reach it, yet unknown rays were arriving.",
      厚い黒い紙でおおった管: "Tube covered in thick black paper",
      "X線（正体不明の線）": "X-rays (rays of unknown nature)",
      "2メートル": "2 metres",
      板が光る: "Screen glows",
      蛍光の: "Fluorescent",
      板: "screen",
    },
    "rontgen-spread": {
      "1895年11月8日に発見、12月28日に論文が受理、1896年1月1日に90通を発送、1月6日に新聞が報道、1896年の終わりまでに1,000点以上の本と論文、1901年にノーベル賞、という年表":
        "A timeline: discovered on 8 November 1895; paper accepted on 28 December; ninety letters sent on 1 January 1896; newspapers report on 6 January; more than 1,000 books and papers by the end of 1896; Nobel Prize in 1901.",
      発見: "Discovery",
      論文が: "Paper",
      受理: "accepted",
      "90通を": "90 letters",
      "発送(1896)": "sent (1896)",
      新聞が: "Newspapers",
      報道: "report",
      "1896末": "End 1896",
      "1,000点": "over 1,000",
      以上: "works",
      ノーベル: "Nobel",
      賞: "Prize",
      "発見から2か月で、世界じゅうに広まった":
        "Within two months of the discovery, it had spread around the world",
    },
    "vanthoff-flat": {
      "紙の上の平らな構造式では、同じ原子でできているのに性質がちがう物質を説明しきれなかった":
        "Flat structural formulas on paper could not fully explain substances made of the same atoms with different properties.",
      "紙の上だと、つながり方は同じに見える。なのに性質がちがう？":
        "On paper the bonding looks the same. Yet the properties differ?",
    },
    "vanthoff-3d": {
      "炭素原子の手は空間の決まった向きにのびる。立体で考えると、平らな図では同じに見えた2つがちがう形だとわかる":
        "The bonds of a carbon atom reach out in fixed directions in space. Thinking in three dimensions shows that two things that looked the same in a flat diagram have different shapes.",
      "立体で考えると、平らな図では同じに見えた2つが、ちがう形だとわかる":
        "In 3D, two that looked the same when flat turn out to be different shapes",
      "図はイメージです（太い線は手前、点線はおく）":
        "Schematic (thick lines are in front, dotted lines behind)",
    },
    "vanthoff-osmotic": {
      "うすい溶液の浸透圧は、濃さと温度に比例し、気体の圧力と同じ形の式で表せる":
        "The osmotic pressure of a dilute solution is proportional to concentration and temperature, and can be expressed by an equation of the same form as the pressure of a gas.",
      気体の圧力: "Pressure of a gas",
      量と温度に比例: "∝ amount and temperature",
      うすい溶液の浸透圧: "Osmotic pressure (dilute)",
      濃さと温度に比例: "∝ concentration, temperature",
      "同じ形の式で表せる（1885年）": "An equation of the same form (1885)",
      "アボガドロの法則が溶液にもあてはまる（授賞式のスピーチ）":
        "Avogadro’s law also applies to solutions (award ceremony speech)",
    },
    "efischer-sugars": {
      "ブドウ糖、果糖、マンノースなど、よく似た糖がたくさんあった":
        "There were many very similar sugars, such as glucose, fructose and mannose.",
      ブドウ糖: "Glucose",
      果糖: "Fructose",
      マンノース: "Mannose",
      "よく似ているけれど、つくりはどうちがう？":
        "Very alike, but how do their structures differ?",
    },
    "efischer-make": {
      "1890年、グリセロールからブドウ糖・果糖・マンノースを人工的につくった":
        "In 1890 he made glucose, fructose and mannose artificially from glycerol.",
      グリセロール: "Glycerol",
      "1890年": "1890",
      ブドウ糖: "Glucose",
      果糖: "Fructose",
      マンノース: "Mannose",
      "図はイメージです（とちゅうの反応は省いています）":
        "Schematic (the reactions in between are omitted)",
    },
    "efischer-purine": {
      "尿酸やカフェインなどは、プリンという同じ骨組みをもつ":
        "Uric acid, caffeine and others share the same skeleton, purine.",
      プリン: "Purine",
      尿酸: "Uric acid",
      カフェイン: "Caffeine",
      キサンチン: "Xanthine",
      アデニン: "Adenine",
      "同じ骨組みをもつなかま。プリンは1898年に合成":
        "A family with the same skeleton. Purine was synthesized in 1898",
    },
    "ross-question": {
      "マラリアの原虫は血の中にいるとわかっていた。どうやって体に入るのかがわからなかった":
        "It was known that the malaria parasite is in the blood. How it gets into the body was not known.",
      わかっていた: "Known",
      "血の中に原虫（ラヴラン）": "Parasites in the blood (Laveran)",
      わからなかった: "Not known",
      "どうやって体に入る？": "How does it get into the body?",
      "マンソンの考え：蚊が運ぶのでは？":
        "Manson’s idea: might mosquitoes carry it?",
    },
    "ross-cycle": {
      "蚊が血をすう。原虫は蚊の体の中で育つ。その蚊がまたさすと、原虫がうつる":
        "A mosquito sucks blood. The parasite develops inside the mosquito. When that mosquito bites again, the parasite is passed on.",
      "鳥・人": "Bird / human",
      蚊: "Mosquito",
      原虫が育つ: "Parasite develops",
      血をすうと原虫が蚊へ:
        "Sucking blood takes the parasite into the mosquito",
      "その蚊がさすと、原虫がうつる":
        "When that mosquito bites, the parasite is passed on",
      "ロスは鳥のマラリアで確かめた。人ではグラッシらが確かめた":
        "Ross confirmed it with bird malaria; Grassi and others confirmed it in humans",
    },
    "ross-timeline": {
      ロスの年表: "A timeline of Ross",
      "1881年": "1881",
      インド医務局に入る: "Joins the Indian Medical Service",
      "1894年": "1894",
      インドで実験を始める: "Begins experiments in India",
      "1897年": "1897",
      "蚊の胃のかべに原虫を見つける（8月）":
        "Finds the parasite in a mosquito’s stomach wall (August)",
      "1899年": "1899",
      リバプール熱帯医学校へ: "To the Liverpool School of Tropical Medicine",
      "1902年": "1902",
      "ノーベル生理学・医学賞": "Nobel Prize in Physiology or Medicine",
    },
    "zeeman-question": {
      "ファラデー、マクスウェルから、ゼーマンの問いへ":
        "From Faraday and Maxwell to Zeeman’s question.",
      ファラデー: "Faraday",
      磁気が光の偏光の向きを回す: "Magnetism rotates the polarization of light",
      マクスウェル: "Maxwell",
      光は電磁波と考えた: "Regarded light as an electromagnetic wave",
      ゼーマン: "Zeeman",
      "光を出すもとに磁気は効く？":
        "Does magnetism affect the source of light?",
    },
    "zeeman-split": {
      "磁場がないと1本の線。磁場の中では、何本かの線に分かれる":
        "With no magnetic field, one line. In a magnetic field, it splits into several lines.",
      "磁場なし：1本": "No field: one line",
      "磁場の中：何本かに分かれる": "In a field: splits into several",
      "図はイメージです（分かれる本数や間かくは、条件でかわります）":
        "Schematic (the number and spacing of the lines vary with conditions)",
    },
    "zeeman-pair": {
      "ローレンツの電子論（理論）が、ゼーマンの発見（実験）を説明し、細かい点まで予想した":
        "Lorentz’s electron theory (theory) explained Zeeman’s discovery (experiment) and predicted even the fine points.",
      "ローレンツ（理論）": "Lorentz (theory)",
      "1892年 電子論": "1892: electron theory",
      分かれ方を説明し: "Explains the splitting,",
      細かい点まで予想: "predicts fine points",
      "ゼーマン（実験）": "Zeeman (experiment)",
      "1896年 線が分かれる": "1896: lines split",
      予想された点も: "Later confirms",
      あとで確かめた: "the predictions",
      "1902年 先生と教え子が2人で受賞":
        "1902: teacher and pupil share the prize",
      授賞式のスピーチの説明をもとにした図:
        "Based on the account in the award ceremony speech",
    },
    "arrhenius-question": {
      "真水にはほとんど電気が流れないが、塩をとかした水には流れる。なぜか":
        "Hardly any electricity flows through pure water, but it flows through water with salt dissolved in it. Why?",
      真水: "Pure water",
      ほとんど流れない: "Hardly flows",
      塩をとかした水: "Water with salt",
      電気が流れる: "Electricity flows",
    },
    "arrhenius-ions": {
      "塩は水にとけると、プラスのイオンとマイナスのイオンに分かれる":
        "When salt dissolves in water, it splits into positive ions and negative ions.",
      塩: "Salt",
      水にとかす: "Dissolve in water",
      "＋と－のイオンに分かれる（電離）":
        "Splits into + and − ions (dissociation)",
    },
    "arrhenius-timeline": {
      アレニウスの年表: "A timeline of Arrhenius",
      "1884年": "1884",
      "博士論文で電離を結論（はじめは認められず）":
        "Concludes dissociation in his thesis (not accepted at first)",
      "1886年": "1886",
      オストワルトらのもとで研究: "Works with Ostwald and others",
      "1895年": "1895",
      ストックホルムで物理学の教授に: "Professor of physics in Stockholm",
      "1903年": "1903",
      ノーベル化学賞: "Nobel Prize in Chemistry",
      "1905年": "1905",
      ノーベル物理化学研究所の所長に:
        "Director, Nobel Institute for Physical Chemistry",
    },
    "becquerel-question": {
      "X線が出るとき管が光っていたので、光る物（りん光を出す物）もX線を出すのではないか、と考えた、という図":
        "Because the tube glowed when X-rays were given off, he wondered whether things that glow (phosphorescent substances) might also give off X-rays.",
      X線の管: "X-ray tube",
      ぼんやり光っていた: "It glowed faintly",
      "光る物（ウランの塩など）も": "Do glowing things (uranium salts",
      "X線を出すのでは？": "etc.) also give off X-rays?",
      "ポアンカレとX線の話をしたあと、確かめることにした":
        "After talking about X-rays with Poincaré, he decided to test it",
    },
    "becquerel-plate": {
      "黒い紙でつつんだ写真の板の上にウランの塩をおくと、光を当てなくても、板が黒くなった、という図":
        "When uranium salts were placed on a photographic plate wrapped in black paper, the plate darkened even without light shining on them.",
      黒い紙でつつんだ写真の板: "Photographic plate wrapped in black paper",
      ウランの塩: "Uranium salts",
      "光を当てなくても…": "Even without light…",
      板が黒くなった: "The plate darkened",
      "1896年、ウランは自分で、見えない放射線を出していた":
        "1896: uranium was giving off invisible radiation by itself",
    },
    "becquerel-timeline": {
      放射能の発見からノーベル賞までの年表:
        "A timeline from the discovery of radioactivity to the Nobel Prize.",
      "1896年": "1896",
      "ベクレルが、ウランの出す放射線を見つける":
        "Becquerel finds the radiation given off by uranium",
      その後: "After that",
      "キュリー夫妻が、ほかの元素を調べる": "The Curies examine other elements",
      "ポロニウム・ラジウムを見つける": "and find polonium and radium",
      "1903年": "1903",
      "3人でノーベル物理学賞": "Nobel Prize in Physics for the three",
    },
    "curie-rays": {
      "ウランの塩を、光を当てずに写真の乾板の上に置いておくだけで、乾板に跡がつく。目に見えない線が出ている、という図":
        "Uranium salts merely left on a photographic plate, without any light shining on them, leave a mark on the plate. Invisible rays are coming out.",
      "写真の乾板（引き出しの中）": "Photographic plate (in a drawer)",
      ウランの塩: "Uranium salts",
      乾板に跡がつく: "A mark on the plate",
      "光を当てていないのに、なぜ？": "No light was shone on it. Why?",
    },
    "curie-ore": {
      "線の強さをくらべた図。ウランをふくむ鉱石ピッチブレンドは、ウランそのものよりずっと強い線を出す。鉱石の中に、まだ知られていない元素がかくれているはずだ、という考え":
        "A comparison of the strength of the rays. Pitchblende, an ore containing uranium, gives off far stronger rays than uranium itself. The idea: an element not yet known must be hidden in the ore.",
      "線の強さをくらべる（長さはイメージ）":
        "Comparing the strength of the rays (lengths are schematic)",
      ウラン: "Uranium",
      ピッチブレンド: "Pitchblende",
      "この分は、どこから？": "Where does this part come from?",
      "まだ知られていない元素が、鉱石の中にかくれているはず":
        "An unknown element must be hidden in the ore",
    },
    "curie-timeline": {
      "1896年にベクレルが発見、1898年7月にポロニウム、1898年12月にラジウムを発表、1903年に物理学賞、1910年に金属のラジウム、1911年に化学賞、という年表":
        "A timeline: Becquerel’s discovery in 1896; polonium announced in July 1898 and radium in December 1898; the Physics Prize in 1903; metallic radium in 1910; the Chemistry Prize in 1911.",
      ベクレル: "Becquerel’s",
      の発見: "discovery",
      ポロ: "Polo-",
      ニウム: "nium",
      ラジ: "Radi-",
      ウム: "um",
      物理: "Physics",
      学賞: "Prize",
      金属の: "Metallic",
      ラジウム: "radium",
      化学: "Chemistry",
      賞: "Prize",
      "赤い丸がノーベル賞（2つの分野で受賞）":
        "Red dots are Nobel Prizes (in two fields)",
    },
    "pavlov-question": {
      "食べものが胃に入ると消化の液が出る。その液は、いつ、どれだけ、何の合図で出るのか、わかっていなかった、という図":
        "When food enters the stomach, digestive juice is released. When, how much, and on what signal it is released was not understood.",
      食べもの: "Food",
      胃: "Stomach",
      消化の液: "Digestive juice",
      "液が出る合図は？": "What is the signal?",
      "・神経は関係ない？": "· Nothing to do with nerves?",
      "・何かがふれれば出る？": "· Released by any touch?",
      "・食べものでちがう？": "· Differs with the food?",
      "体の中は、外から見えない":
        "The inside of the body cannot be seen from outside",
    },
    "pavlov-nerve": {
      "食べものを口に入れると、合図が神経を通って胃にとどき、胃の液が出る。神経を切ると液は出ない、という図":
        "When food is put in the mouth, a signal travels through the nerve to the stomach and gastric juice flows. When the nerve is cut, no juice flows.",
      神経がつながっている: "Nerve intact",
      口: "Mouth",
      脳: "Brain",
      神経: "Nerve",
      胃: "Stomach",
      液が出る: "Juice flows",
      神経を切ると: "Nerve cut",
      液が出ない: "No juice",
      "合図は、神経を通っていた": "The signal was travelling through the nerve",
    },
    "pavlov-foods": {
      "食べものの種類によって、出る胃の液の性質がちがう。パンは消化の成分がいちばん多く酸がいちばん少ない。肉は酸がいちばん多い。牛乳は消化の成分がいちばん少ない、という図":
        "The character of the gastric juice differs with the kind of food. For bread the digestive component is highest and the acid lowest. For meat the acid is highest. For milk the digestive component is lowest.",
      "食べものによって、出る液がちがう": "The juice differs with the food",
      パン: "Bread",
      消化の成分が: "Digestive part",
      いちばん多い: "highest",
      酸はいちばん少ない: "Acid lowest",
      肉: "Meat",
      酸が: "Acid",
      牛乳: "Milk",
      いちばん少ない: "lowest",
      "胃は、食べものに合わせて液を出し分けている":
        "The stomach matches its juice to the food",
    },
    "ramsay-question": {
      "空気からとった窒素は、化合物からとった窒素より、ほんの少し重い":
        "Nitrogen taken from the air is very slightly heavier than nitrogen taken from compounds.",
      化合物から: "From compounds:",
      とった窒素: "nitrogen",
      空気から: "From the air:",
      "ほんの少しちがう。空気に何かまじっている？":
        "A very slight difference. Is something mixed into the air?",
      "図はイメージです（てんびんのかたむきは、ちがいを大きく見せています）":
        "Schematic (the tilt of the balance exaggerates the difference)",
    },
    "ramsay-gases": {
      "ラムゼーが見つけた5つの気体と、その年":
        "The five gases Ramsay found, and the years.",
      アルゴン: "Argon",
      "1894年": "1894",
      ヘリウム: "Helium",
      "1895年": "1895",
      ネオン: "Neon",
      "1898年": "1898",
      クリプトン: "Krypton",
      キセノン: "Xenon",
      アルゴンはレイリーとともに発表:
        "Argon was announced together with Rayleigh",
    },
    "ramsay-table": {
      "5つの気体は、ハロゲンとアルカリ金属のあいだをうめる新しい族になった":
        "The five gases became a new group filling the gap between the halogens and the alkali metals.",
      ハロゲン: "Halogens",
      新しい族: "New group",
      アルカリ金属: "Alkali metals",
      "図はイメージです（列のならびは、スピーチの説明をもとに簡単にしています）":
        "Schematic (the columns are simplified from the account in the speech)",
    },
    "rayleigh-weigh": {
      "空気からとった窒素は、化合物からつくった窒素より重かった":
        "Nitrogen taken from the air was heavier than nitrogen made from compounds.",
      空気からとった: "Nitrogen",
      窒素: "from the air",
      化合物から: "Nitrogen made",
      つくった窒素: "from compounds",
      "同じ体積で、いつも少しだけ重い":
        "For the same volume, always slightly heavier",
    },
    "rayleigh-mix": {
      "空気の窒素の中に、重い気体（アルゴン）がまじっていた":
        "A heavy gas (argon) was mixed into the nitrogen of the air.",
      "空気からとった「窒素」": "“Nitrogen” taken from the air",
      窒素: "Nitrogen",
      "重い気体（アルゴン）": "Heavy gas (argon)",
      "図はイメージです（つぶの数や大きさは実際とちがいます）":
        "Schematic (the number and size of particles are not to scale)",
    },
    "rayleigh-timeline": {
      レイリーの年表: "A timeline of Rayleigh",
      "1877年": "1877",
      "『音の理論』を出しはじめる": "Begins publishing The Theory of Sound",
      "1879年": "1879",
      キャベンディッシュ研究所の所長に: "Head of the Cavendish Laboratory",
      "1894年": "1894",
      ラムゼーとアルゴンをとり出す: "Isolates argon with Ramsay",
      "1904年": "1904",
      "ノーベル物理学賞（ラムゼーは化学賞）":
        "Nobel Prize in Physics (Ramsay: Chemistry)",
      "1905年": "1905",
      王立協会の会長に: "President of the Royal Society",
    },
    "koch-culture": {
      "まざった細菌を、かためた栄養（寒天など）の上にうすくぬると、1つずつがはなれて育って「集落」になり、1種類だけを取り出せる、という図":
        "When mixed bacteria are spread thinly on a solidified nutrient (such as agar), each one grows apart into a “colony,” and a single kind can be picked out.",
      まざった細菌: "Mixed bacteria",
      かためた栄養の上で: "On a solid nutrient they",
      "はなれて育つ（集落）": "grow apart (colonies)",
      "1種類だけ": "One kind only",
      "（純粋培養）": "(pure culture)",
    },
    "koch-steps": {
      "結核の菌を、見つける、染めて見る、1種類だけ育てる、動物で確かめる、の順に調べた、という図":
        "He investigated the tuberculosis bacterium in this order: find it, stain it to see it, grow just the one kind, confirm it in animals.",
      見つける: "Find",
      病気の体から: "in the sick body",
      染めて見る: "Stain",
      顕微鏡で: "under a microscope",
      育てる: "Grow",
      "1種類だけ": "one kind only",
      うつす: "Transfer",
      動物で確かめる: "confirm in animals",
      "1882年3月24日、ベルリンの学会で発表した内容":
        "What he presented to a society in Berlin on 24 March 1882",
    },
    "koch-timeline": {
      コッホの研究の年表: "A timeline of Koch’s research",
      "1876年": "1876",
      "炭疽（たんそ）の菌の研究": "Research on the anthrax bacterium",
      "1880年": "1880",
      ベルリンの帝国保健局へ: "To the Imperial Health Office, Berlin",
      "1882年": "1882",
      結核の菌を発表: "Announces the tuberculosis bacterium",
      "1883年": "1883",
      エジプトでコレラの菌: "The cholera bacterium, in Egypt",
      "1890年": "1890",
      ツベルクリンを発表: "Announces tuberculin",
      "1905年": "1905",
      ノーベル賞: "Nobel Prize",
    },
    "cajal-question": {
      "脳の細胞はこまかく入りくんでいて、1つひとつの形を見分けにくかった":
        "The cells of the brain are finely intertwined, and their individual shapes were hard to make out.",
      "染めないと…": "Without staining…",
      "1つひとつの形が": "Individual shapes",
      見分けられない: "cannot be made out",
    },
    "cajal-stain": {
      "硝酸銀で染めると、神経細胞の体と突起、細い枝まで黒く見える":
        "Stained with silver nitrate, the body of the nerve cell, its processes and even its fine branches show black.",
      "硝酸銀で染めると、突起や細い枝まで黒くたどれる":
        "With silver nitrate, even processes and fine branches can be traced in black",
      図はイメージ: "Schematic",
    },
    "cajal-two": {
      "ゴルジは神経がつながった網と考え、カハールは1つひとつ独立した細胞がシナプスで信号を伝えると考えた":
        "Golgi thought the nerves were a connected network; Cajal thought that independent cells pass signals at synapses.",
      ゴルジの考え: "Golgi’s view",
      切れ目なくつながった網: "A seamlessly connected network",
      カハールの考え: "Cajal’s view",
      "1つひとつ独立した細胞": "Independent cells",
      "すきま（シナプス）で信号を伝える": "Signals pass at the gap (synapse)",
      "長い議論のすえ、カハールの考えが認められた":
        "After a long debate, Cajal’s view was accepted",
      図はイメージです: "Schematic",
    },
    "jjthomson-tube": {
      "空気をぬいたガラス管に電気を流すと出る「陰極線」の正体は何か、という問いの図":
        "The question: what are the “cathode rays” that appear when electricity is passed through a glass tube with the air removed?",
      "陰極（−）": "Cathode (−)",
      空気をぬいたガラス管: "Glass tube with the air removed",
      "この「陰極線」の正体は？": "What are these “cathode rays”?",
    },
    "jjthomson-mass": {
      "陰極線のつぶ（電子）は、いちばん軽い水素の原子より、およそ1000分の1しか重さがない、という図":
        "The particles of the cathode rays (electrons) have only about one thousandth of the mass of the atom of hydrogen, the lightest atom.",
      水素の原子: "Hydrogen atom",
      いちばん軽い原子: "The lightest atom",
      "電子（−）": "Electron (−)",
      "重さは、水素の原子のおよそ1000分の1（授賞式のスピーチ）":
        "Mass about 1/1000 of the hydrogen atom (award ceremony speech)",
    },
    "jjthomson-timeline": {
      "J.J.トムソンの年表": "A timeline of J.J. Thomson",
      "1884年": "1884",
      ケンブリッジのキャベンディッシュ教授に:
        "Cavendish Professor at Cambridge",
      "1897年": "1897",
      "王立研究所の講演で発表（4月30日）":
        "Announced at the Royal Institution (30 April)",
      "1906年": "1906",
      ノーベル物理学賞: "Nobel Prize in Physics",
      "1908年": "1908",
      ナイトの称号: "Knighted",
      "1937年": "1937",
      息子のジョージもノーベル物理学賞:
        "His son George also wins the Physics Prize",
    },
    "moissan-hard": {
      "フッ素は激しく反応し、水のないフッ化水素は電気を通さないので、取り出せなかった":
        "Fluorine reacts violently, and hydrogen fluoride without water does not conduct electricity, so it could not be isolated.",
      すぐに激しく反応: "Reacts at once, violently",
      冷たい水とも反応する: "Reacts even with cold water",
      水のないフッ化水素: "Water-free hydrogen fluoride",
      電気を通さない: "Does not conduct electricity",
      電気分解ができない: "Electrolysis impossible",
    },
    "moissan-electrolysis": {
      "フッ化カリウムをとかしたフッ化水素を、0度より低い温度で電気分解する":
        "Hydrogen fluoride with potassium fluoride dissolved in it is electrolysed below 0 °C.",
      フッ化水素: "Hydrogen fluoride",
      "＋フッ化カリウム": "+ potassium fluoride",
      "＋極に": "At the + pole:",
      フッ素の気体: "fluorine gas",
      "0度より低い温度でも液体のまま電気分解できた（1885年）":
        "It stayed liquid below 0 °C and could be electrolysed (1885)",
    },
    "moissan-gas": {
      "1886年、フッ素を初めて取り出し、何時間もつづけて気体を得られるようになった":
        "In 1886 he isolated fluorine for the first time and became able to obtain the gas continuously for hours.",
      "1886年": "1886",
      フッ素を取り出す: "Fluorine isolated",
      炭素: "Carbon",
      ケイ素: "Silicon",
      水素: "Hydrogen",
      "炭素・ケイ素とはふつうの温度で、水素とは約－230度でも反応する":
        "Reacts with carbon and silicon at ordinary temperature, and with hydrogen even at about −230 °C",
    },
    "buchner-before": {
      "それまでの考え：糖からアルコールをつくるには、生きた酵母が必要":
        "The view until then: living yeast is needed to make alcohol from sugar.",
      糖: "Sugar",
      生きた: "Living",
      酵母: "yeast",
      アルコール: "Alcohol",
      "発酵は「生きていることのあらわれ」と考えられていた":
        "Fermentation was thought to be “an expression of life”",
    },
    "buchner-juice": {
      "酵母の細胞をすりつぶして、生きた酵母のいない汁をしぼり出す":
        "Yeast cells are ground up and a juice with no living yeast is pressed out.",
      酵母の細胞: "Yeast cells",
      "すりつぶす・しぼる": "Grind and press",
      汁: "Juice",
      生きた酵母はいない: "No living yeast",
      "1893年に最初の実験 → 中断 → 1896年に再開":
        "First experiment 1893 → broken off → resumed 1896",
    },
    "buchner-enzyme": {
      "1897年：汁だけでもアルコールができた。発酵を起こすのは酵素":
        "1897: alcohol formed with the juice alone. What causes fermentation is an enzyme.",
      糖: "Sugar",
      酵母の汁: "Yeast juice",
      "（酵素）": "(enzyme)",
      アルコール: "Alcohol",
      "生きた細胞がなくても、発酵は起こる":
        "Fermentation happens even without living cells",
      "起こしているのは、細胞がつくる物質（酵素）":
        "It is caused by a substance the cell makes (an enzyme)",
    },
    "laveran-blood": {
      "マラリアの患者の血液には黒い色素のつぶが見られたが、原因はわかっていなかった":
        "Grains of black pigment were seen in the blood of malaria patients, but the cause was not known.",
      黒い色素のつぶ: "Grains of black pigment",
      "原因は何？": "What is the cause?",
    },
    "laveran-protozoa": {
      "染めずに新鮮な血液を顕微鏡で見て、細菌ではなく原虫を見つけた":
        "Looking at fresh, unstained blood under the microscope, he found not a bacterium but a protozoan.",
      顕微鏡: "Microscope",
      とったばかりの血液: "Freshly drawn blood",
      細菌: "Bacterium",
      原虫: "Protozoan",
      赤血球をおそう: "Attacks red blood cells",
      単細胞の生き物だった: "It was a single-celled living thing",
    },
    "laveran-mosquito": {
      "ラヴランは蚊が原虫を運ぶと考え、のちにロスが確かめた":
        "Laveran supposed that mosquitoes carry the protozoan, and Ross later confirmed it.",
      "1882年": "1882",
      イタリアでも発見: "Found in Italy too",
      考え: "Idea",
      "蚊の体で育つ？": "Develops in the mosquito?",
      "1898年": "1898",
      ロスが確かめる: "Ross confirms it",
      "1884年の本：患者480人をもとに書いた":
        "The book of 1884: based on 480 patients",
    },
    "michelson-interfere": {
      "光の波は、山と山が重なると強め合い、山と谷が重なると弱め合う":
        "Light waves strengthen each other when crest meets crest, and weaken each other when crest meets trough.",
      "山と山 → 強め合う": "Crest + crest → stronger",
      明るくなる: "Brighter",
      "山と谷 → 弱め合う": "Crest + trough → weaker",
      暗くなる: "Darker",
    },
    "michelson-device": {
      "干渉計：半分だけ光を通す鏡で光を2つに分け、鏡ではね返して、また重ねる":
        "The interferometer: light is split in two by a mirror that lets only half through, reflected by mirrors, and brought together again.",
      光: "Light",
      半分だけ通す鏡: "Half-transmitting mirror",
      鏡A: "Mirror A",
      鏡B: "Mirror B",
      しま模様: "Fringes",
      "2つの道の長さが": "If the two paths differ",
      "少しちがうと…": "slightly in length…",
    },
    "michelson-meter": {
      "1メートルは、カドミウムの光の波長の1,553,164.03個分":
        "One metre is 1,553,164.03 wavelengths of cadmium light.",
      "1メートル": "1 metre",
      "＝ カドミウムの光の波長": "= wavelengths of cadmium light:",
      "1,553,164.03 個分": "1,553,164.03",
      "別の方法の値との差は 0.1波長（0.00006mm）":
        "Difference from the value by another method: 0.1 wavelength (0.00006 mm)",
    },
    "ehrlich-stain": {
      "染める前は見分けにくいものも、色素で染めると色で見分けられる":
        "Things hard to tell apart before staining can be told apart by colour once stained with dyes.",
      染める前: "Before staining",
      色素: "Dye",
      "染めると、色で見分けられる": "Stained, they can be told apart by colour",
    },
    "ehrlich-unit": {
      "強さのわからない血清を、基準とくらべて単位で表す":
        "A serum of unknown strength is compared with a standard and expressed in units.",
      強さがわからない血清: "Serum of unknown strength",
      基準とくらべて: "Against a standard,",
      "「単位」で表す": "in “units”",
      同じものさしで: "With the same yardstick",
    },
    "ehrlich-two": {
      "細胞が病原菌を食べる免疫（メチニコフ）と、毒にはたらく抗体の免疫（エールリヒ）":
        "Immunity in which cells eat germs (Metchnikoff), and immunity by antibodies that act on toxins (Ehrlich).",
      メチニコフ: "Metchnikoff",
      細胞が病原菌を食べる: "Cells eat germs",
      エールリヒ: "Ehrlich",
      抗体が毒にはたらく: "Antibodies act on toxins",
      "1908年 2人で 免疫の研究に ノーベル賞":
        "1908: the two share the Nobel Prize for research on immunity",
    },
    "lippmann-wave": {
      "ふつうは色素で色をのこす。リップマンは光の波そのもので色をのこそうとした":
        "Normally colour is kept with dyes. Lippmann set out to keep colour with the light waves themselves.",
      色素で色をつける: "Colouring with dyes",
      光の波で色をのこす: "Keeping colour with light waves",
      "色の材料を使わずに、写真に色をのこせないか？":
        "Can colour be kept in a photograph without colouring materials?",
    },
    "lippmann-plate": {
      "感光膜のうしろの水銀の鏡で光がはね返り、入ってきた光と重なって定在波ができる":
        "Light is reflected by the mercury mirror behind the light-sensitive film and overlaps with the incoming light, forming a standing wave.",
      ガラス: "Glass",
      感光膜: "Sensitive film",
      水銀の鏡: "Mercury mirror",
      "入る光 →": "Incoming light →",
      "← はね返る光": "← Reflected light",
      重なって: "They overlap:",
      定在波ができる: "a standing wave",
      "山と谷の間かくは、光の波長の半分":
        "The crests and troughs are half a wavelength apart",
    },
    "lippmann-color": {
      "膜の中に、光の色に合わせた間かくで銀のうすい面がならび、もとの色が見える":
        "Thin layers of silver are lined up in the film at a spacing matching the colour of the light, and the original colour is seen.",
      赤い光: "Red light",
      緑の光: "Green light",
      青い光: "Blue light",
      "銀の面の間かくが、光の色をおぼえている（1891年に発表）":
        "The spacing of the silver layers remembers the colour (presented 1891)",
    },
    "rutherford-rays": {
      "ウランから出る線には、性質のちがうアルファ線とベータ線の2種類がある、という図":
        "The rays from uranium are of two kinds with different properties: alpha rays and beta rays.",
      ウラン: "Uranium",
      アルファ線: "Alpha rays",
      ベータ線: "Beta rays",
      "性質のちがう2種類の線がある（1890年代の終わり）":
        "Two kinds of ray with different properties (end of the 1890s)",
    },
    "rutherford-change": {
      "放射性の元素は、線を出しながらこわれて、別の元素に変わっていく、という図":
        "A radioactive element breaks down as it gives off rays and turns into another element.",
      元素A: "Element A",
      "（放射性）": "(radioactive)",
      こわれる: "Breaks down",
      線が出る: "Rays come out",
      元素B: "Element B",
      "ラザフォードとソディの「崩壊説」（1902年）":
        "The “disintegration theory” of Rutherford and Soddy (1902)",
    },
    "rutherford-chain": {
      "ラジウムは、少なくとも7つの段階をへて、つぎつぎと別の物質に変わっていく、という図":
        "Radium turns into one substance after another by way of at least seven stages.",
      "ラジウムは、少なくとも7つの段階をへて変わっていく":
        "Radium changes by way of at least seven stages",
      ラジウム: "Radium",
      "それぞれの段階に、決まった「平均の寿命」がある":
        "Each stage has a fixed “mean life”",
    },
    "kocher-neck": {
      "甲状腺は首にあり、はれて大きくなると息がしにくくなることがある":
        "The thyroid is in the neck; when it swells and grows large it can become hard to breathe",
      甲状腺: "Thyroid",
      気管: "Windpipe",
      はれて大きくなると: "When it swells,",
      息がしにくくなる: "breathing gets hard",
      "手術でとるのは、危険だった": "Removing it by surgery was dangerous",
    },
    "kocher-total": {
      "甲状腺を全部とると、しばらくして重い障害が出ることがあった":
        "When the whole thyroid was removed, serious disorders could appear some time later",
      甲状腺を: "Whole thyroid",
      全部とる: "removed",
      しばらくして: "Some time later",
      筋力が弱くなる: "Weakened muscles",
      手足や顔のむくみ: "Swollen limbs and face",
      貧血: "Anaemia",
      "甲状腺は、体に欠かせないはたらきをしている":
        "The thyroid does work the body cannot do without",
    },
    "kocher-keep": {
      "手術では、はたらける甲状腺の一部を必ずのこす":
        "In surgery, always leave a part of the thyroid that can function",
      とる: "Remove",
      のこす: "Leave",
      "1883年": "1883",
      全部とらない: "Do not remove it all",
      "この原則で、何千人もの人が健康をとりもどした":
        "With this principle, thousands regained their health",
    },
    "marconi-wire": {
      "有線の電信は電線で結ぶ。無線電信は電波で、電線なしに海もこえる":
        "Wired telegraphy links places by wire. Wireless telegraphy uses radio waves and crosses the sea without wires",
      有線の電信: "Wired telegraphy",
      "電線をはらないと、とどかない": "Does not reach unless wires are strung",
      無線電信: "Wireless telegraphy",
      "電波で送る。海の上の船にもとどく":
        "Sent by radio waves. Reaches ships at sea too",
    },
    "marconi-distance": {
      "マルコーニの無線がとどいた距離の記録。1895年の約2.4kmから、1901年の大西洋横断へ":
        "Record of the distances Marconi’s wireless reached: from about 2.4 km in 1895 to the Atlantic crossing in 1901",
      "1895年": "1895",
      "父の家の実験　約2.4km": "At his father’s house: about 2.4 km",
      "1897年": "1897",
      "スペツィア　約19km": "Spezia: about 19 km",
      "1899年": "1899",
      イギリス海峡をこえる: "Across the English Channel",
      "1901年": "1901",
      "大西洋をこえる　約3400km": "Across the Atlantic: about 3,400 km",
      "棒の長さは順番を示すだけで、実際の距離の比ではありません":
        "The bar lengths show only the order, not the ratio of the actual distances",
    },
    "marconi-braun": {
      "マルコーニは無線電信を使えるしくみに仕上げ、ブラウンは送信機の回路を改良した":
        "Marconi made wireless telegraphy into a usable system; Braun improved the transmitter circuit",
      マルコーニ: "Marconi",
      無線電信を: "Made wireless",
      使えるしくみに仕上げた: "telegraphy usable",
      "最初の実験・特許・会社": "First experiments, patent, company",
      ブラウン: "Braun",
      送信機の回路を改良: "Improved the transmitter circuit",
      "弱まる・まざるを減らした": "Less weakening and mixing",
      "ドイツ・シュトラスブルク大学": "University of Strasbourg, Germany",
      "1909年 2人で ノーベル物理学賞": "1909: shared Nobel Prize in Physics",
      授賞式のスピーチの説明をもとにした図:
        "Based on the award ceremony speech",
    },
    "ostwald-question": {
      "1835年に触媒という言葉ができたが、しくみははっきりしなかった":
        "The word catalysis was coined in 1835, but how it worked was not clear",
      "1835年": "1835",
      ベルツェリウスが: "Berzelius coins",
      "「触媒」と名づける": "“catalysis”",
      しくみがわからない: "How it works: unknown",
      "少しの物質が、自分は変わらずに反応を進めるように見えた":
        "A little of a substance seemed to drive a reaction while itself unchanged",
    },
    "ostwald-speed": {
      "反応の速さをはかり、くらべる。速い反応ほど、決まった時間に多く進む":
        "Measuring and comparing rates of reaction. A faster reaction goes further in a given time",
      "時間 →": "Time →",
      進んだ量: "Amount reacted",
      速い反応: "Fast reaction",
      おそい反応: "Slow reaction",
      "図はイメージです（線の形は説明のためのもの）":
        "Illustration only (the shapes of the lines are for explanation)",
    },
    "ostwald-catalyst": {
      "触媒は、反応の速さを変えるが、最後にできるものの一部にはならない":
        "A catalyst changes the rate of a reaction but does not become part of the final products",
      もとの物質: "Reactants",
      触媒: "Cat.",
      速さを変える: "Changes the rate",
      できたもの: "Products",
      "触媒は、できたものの一部にならない":
        "The catalyst does not become part of the products",
      "速さを上げることも、下げることもある（授賞式のスピーチ）":
        "It may raise the rate or lower it (award ceremony speech)",
    },
    "waals-gap": {
      "強くおすと気体は法則からずれる。臨界温度より上では液体と気体がつながる":
        "Strongly compressed, a gas departs from the laws. Above the critical temperature, liquid and gas are continuous",
      気体: "Gas",
      液体: "Liquid",
      "気体と液体は、どんな関係なのか":
        "What is the relation between gas and liquid?",
    },
    "waals-molecule": {
      "分子には大きさがあり、分子どうしは引き合う":
        "Molecules have size, and molecules attract one another",
      引き合う: "Attract",
      大きさがある: "Have size",
      この2つを: "Put these two",
      式に入れた: "into the equation",
      "引き合う力は、いま「ファン・デル・ワールス力」とよばれる":
        "The attracting force is now called the “van der Waals force”",
    },
    "waals-critical": {
      "1873年：気体と液体は1つの式でつながる。1880年：対応状態の法則":
        "1873: gas and liquid are joined by one equation. 1880: the law of corresponding states",
      液体: "Liquid",
      気体: "Gas",
      "1つの式（1873年）": "One equation (1873)",
      "対応状態の法則（1880年）": "Law of corresponding states (1880)",
      "臨界点の値から、ほかの物質も計算できる":
        "From critical-point values, other substances can be calculated",
    },
    "wien-glow": {
      "熱い物は光を出す。温度で、どの波長がどれだけ強く出るのか":
        "A hot body gives off light. With temperature, which wavelengths come out, and how strongly?",
      低い温度: "Low temperature",
      高い温度: "High temperature",
      "温度で、どの波長の光がどれだけ強く出るのか？":
        "With temperature, which wavelengths come out, and how strongly?",
    },
    "wien-shift": {
      "温度が上がると、いちばん強い放射の波長は短いほうへうつる（変位則）":
        "As the temperature rises, the wavelength of the strongest radiation shifts to the shorter side (displacement law)",
      高い温度: "High temperature",
      低い温度: "Low temperature",
      "波長（左ほど短い）": "Wavelength (shorter to the left)",
      "山のいちばん高い所が、短い波長のほうへうつる（1893年）":
        "The peak shifts towards shorter wavelengths (1893)",
    },
    "wien-planck": {
      "ヴィーンの式は短い波長で合い、長い波長では合わなかった。1900年にプランクの式":
        "Wien’s formula agreed at short wavelengths but not at long ones. In 1900, Planck’s formula",
      ヴィーンの式: "Wien’s formula",
      "短い波長 ○ ／ 長い波長 ×": "Short: agrees / Long: does not",
      "プランクの式（1900年）": "Planck’s formula (1900)",
      長い波長でもよく合う: "Agrees at long wavelengths too",
      "ここから、量子の物理が始まった": "From here, quantum physics began",
    },
    "carrel-vessel": {
      "切れた血管の端と端を、どうぬい合わせるか":
        "How to sew together the two ends of a cut blood vessel",
      "細くてやわらかい血管を、どうつなぐ？":
        "How to join a thin, soft blood vessel?",
    },
    "carrel-triangle": {
      "3本の支えの糸で、丸い切り口を三角形に広げてぬう":
        "With three stay threads, the round cut end is opened into a triangle and sewn",
      丸い切り口: "Round cut end",
      "3本の糸で三角形に": "Triangle with 3 threads",
      "細い絹糸で、端と端をぬい合わせる":
        "The ends are sewn together with fine silk thread",
    },
    "carrel-cold": {
      "1910年、冷やして保存した血管を、長い時間のあとでも移植に使えると示した":
        "In 1910 he showed that blood vessels preserved by cooling could be used for transplantation even after a long time",
      冷やして保存: "Preserved cold",
      長い時間: "A long time",
      移植に使える: "Usable for transplant",
      "（1910年）": "(1910)",
      "血管の一部を取りかえたり、臓器を移植したりする研究へ":
        "Towards research on replacing parts of vessels and transplanting organs",
    },
    "grignard-carbon": {
      "かんたんな有機化合物から複雑なものをつくるには、炭素と炭素をつなぐ方法が必要":
        "To make complex organic compounds from simple ones, a way of joining carbon to carbon is needed",
      かんたん: "Simple",
      複雑: "Complex",
      "炭素と炭素を、どうつなぐ？": "How to join carbon to carbon?",
    },
    "grignard-reagent": {
      "エーテルの中で、マグネシウムとハロゲンをふくむ有機化合物を反応させる":
        "In ether, magnesium is made to react with an organic compound containing a halogen",
      エーテルの中: "In ether",
      "X は塩素・臭素・": "X is chlorine, bromine",
      ヨウ素: "or iodine",
      エーテルにとけるマグネシウムの有機化合物ができる:
        "An organic magnesium compound that dissolves in ether is formed",
    },
    "grignard-join": {
      "グリニャール試薬で炭素と炭素をつなげる。スピーチがあげた4つのよいところ":
        "Carbon is joined to carbon with the Grignard reagent. The four good points named in the speech",
      "炭素と炭素がつながる（1900年に発表）":
        "Carbon joins to carbon (presented in 1900)",
      手順がかんたん: "Simple procedure",
      材料が安い: "Cheap materials",
      たくさんとれる: "High yields",
      使い道が広い: "Wide uses",
    },
    "onnes-cold": {
      "絶対零度の近くまで冷やすと、物質はどうなるのか":
        "What happens to matter when it is cooled to near absolute zero?",
      ふつうの温度: "Ordinary temperature",
      絶対零度の近く: "Near absolute zero",
      "物質はどうなる？": "What happens to matter?",
      "まず、とても低い温度をつくる必要があった":
        "First, very low temperatures had to be produced",
    },
    "onnes-helium": {
      "1908年、ヘリウムを初めて液体にした。のちに約0.9Kまで冷やした":
        "In 1908 helium was turned into a liquid for the first time. Later it was cooled to about 0.9 K",
      ヘリウム: "Helium",
      "（気体）": "(gas)",
      "1908年": "1908",
      液体: "Liquid",
      "のちに約0.9K（絶対零度のすぐ近く）まで冷やした":
        "Later cooled to about 0.9 K (very near absolute zero)",
    },
    "onnes-super": {
      "1911年、水銀の電気抵抗が、絶対零度の数度上で完全になくなった（超伝導）":
        "In 1911 the electrical resistance of mercury disappeared completely a few degrees above absolute zero (superconductivity)",
      電気: "Electrical",
      抵抗: "resistance",
      "温度（右ほど高い）": "Temperature (higher to the right)",
      ここで0に: "Falls to 0 here",
      "水銀（1911年）→「超伝導」とよばれる":
        "Mercury (1911) → called “superconductivity”",
    },
    "richet-question": {
      "同じものが2回入ると、体はいつも守られるのか":
        "When the same thing enters twice, is the body always protected?",
      "1回目": "1st time",
      "守る力（免疫）がつく？": "Gains protection (immunity)?",
      "2回目": "2nd time",
      "2回目も、体はいつも守られるのだろうか":
        "Is the body always protected the 2nd time too?",
    },
    "richet-second": {
      "1回目の少しの毒ではほとんど反応しないが、2〜3週間後の2回目ではげしい反応":
        "Hardly any reaction to a little poison the 1st time, but a violent reaction to the 2nd, 2 to 3 weeks later",
      "1回目（少し）": "1st (a little)",
      ほぼ反応なし: "Almost no reaction",
      "2〜3週間": "2–3 weeks",
      "2回目（少し）": "2nd (a little)",
      はげしい反応: "Violent reaction",
      "2回を同時か数日以内にすると、反応は起きなかった":
        "Given together or within a few days, no reaction occurred",
    },
    "richet-allergy": {
      "守るプロフィラキシーの反対で、アナフィラキシーと名づけた":
        "Named anaphylaxis, the opposite of protective prophylaxis",
      プロフィラキシー: "Prophylaxis",
      体を守る: "Protects the body",
      アナフィラキシー: "Anaphylaxis",
      体が敏感になる: "Body becomes sensitive",
      "アレルギーの理解に、大切な意味をもった":
        "Important for understanding allergy",
    },
    "werner-puzzle": {
      "原子価は決まった手の数か、中心から一様にはたらく力か":
        "Is valence a fixed number of hands, or a force acting evenly from the centre?",
      "決まった数の「手」": "A fixed number of “hands”",
      中心から一様にはたらく力: "A force acting evenly from the centre",
    },
    "werner-octahedron": {
      "配位数6：中心の原子のまわりに6つが八面体の頂点にならぶ":
        "Coordination number 6: six around the central atom, at the corners of an octahedron",
      中心の金属: "Central metal",
      "＋まわりに6つ": "+ six around it",
      "配位数6 → 八面体の頂点にならぶ（1893年）":
        "Coordination number 6 → corners of an octahedron (1893)",
    },
    "werner-mirror": {
      鏡にうつしたように左右が逆の2つの形を取り出した:
        "He isolated two forms reversed left to right, as in a mirror",
      鏡: "Mirror",
      "左右が逆の2つの形を、40以上の系列で取り出した":
        "Mirror-image pairs isolated in over 40 series",
    },
    "laue-unknown": {
      "X線の正体と、結晶の中の原子のならび方は、まだ確かめられていなかった":
        "What X-rays are, and how atoms are arranged in a crystal, had not been confirmed",
      X線の正体: "What X-rays are",
      結晶の原子のならび: "Atoms in a crystal",
      "どちらも、直接は確かめられていなかった":
        "Neither had been confirmed directly",
    },
    "laue-grating": {
      "結晶の原子のならびを格子と考え、X線を当てれば回折するはずだと思いついた（1912年）":
        "Treating the atoms of a crystal as a lattice, he reasoned X-rays should be diffracted (1912)",
      X線: "X-rays",
      "結晶の原子（格子）": "Crystal atoms (lattice)",
      回折するはず: "Should diffract",
    },
    "laue-pattern": {
      "X線は波（電磁波）で、結晶の原子は規則正しくならんでいるとわかった":
        "X-rays are waves (electromagnetic), and crystal atoms are regularly arranged",
      "回折の模様（イメージ）": "Diffraction pattern (illustration)",
      "X線は波（電磁波）": "X-rays are waves",
      原子は規則正しくならぶ: "Atoms are regularly arranged",
    },
    "richards-scale": {
      "原子量は化学のものさし。ずれていると計算がすべてずれる":
        "Atomic weight is chemistry’s yardstick; if it is off, every calculation is off",
      元素A: "Element A",
      元素B: "Element B",
      "原子量＝原子の重さをくらべる、化学のものさし":
        "Atomic weight = chemistry’s yardstick for comparing atoms’ weights",
    },
    "richards-water": {
      "試料にふくまれる水分が、はかった重さをくるわせる":
        "Water contained in a sample throws off the measured weight",
      試料: "Sample",
      とじこめられた水分: "Trapped water",
      重さがくるう: "Weight is off",
      まちがいのもと: "Source of error",
      まちがいのもとを1つずつへらした:
        "He reduced the sources of error one by one",
    },
    "richards-elements": {
      "1912年までに、30をこえる大切な元素の原子量をはかり直した":
        "By 1912 he had remeasured the atomic weights of over 30 important elements",
      "…など30をこえる元素（1912年まで）": "…over 30 elements (by 1912)",
      "元素記号はイメージ（はかった元素の一覧ではありません）":
        "Symbols are illustrative (not the list of elements measured)",
    },
    "bragg-question": {
      "回折の模様から、原子のならびをどう読みとるか":
        "How can the arrangement of atoms be read from a diffraction pattern?",
      "ラウエの回折の模様（1912年）": "Laue’s diffraction pattern (1912)",
      原子のならび: "Arrangement of atoms",
    },
    "bragg-layers": {
      "X線の波長・当たる角度・原子の層の間かくには、決まった関係がある":
        "There is a fixed relation between X-ray wavelength, angle and layer spacing",
      X線: "X-rays",
      層の間かく: "Layer spacing",
      "波長・当たる角度・層の間かくに、決まった関係":
        "A fixed relation: wavelength, angle, layer spacing",
    },
    "bragg-structure": {
      "父と子の共同研究（1913〜1914年）が、X線で結晶を調べる新しい分野をつくった":
        "Father and son’s joint work (1913–1914) created a new field of studying crystals with X-rays",
      "父 ヘンリー": "Father, Henry",
      "子 ローレンス": "Son, Lawrence",
      X線で結晶のつくりを調べる分野: "Studying crystal structure with X-rays",
    },
    "willstatter-leaf": {
      "葉っぱを緑に見せる葉緑素は、どんな物質か":
        "What substance is chlorophyll, which makes leaves look green?",
      緑の葉: "Green leaf",
      葉緑素: "Chlorophyll",
    },
    "willstatter-two": {
      "葉緑素は2種類のまざりもの。それぞれを純粋な形で取り出した":
        "Chlorophyll is a mixture of two kinds; he isolated each in pure form",
      葉緑素: "Chlorophyll",
      "1種類め": "Kind 1",
      "2種類め": "Kind 2",
      "どの植物でも同じ。2種類のまざりもの（1906〜1914年）":
        "The same in every plant: a mixture of two (1906–1914)",
    },
    "willstatter-mg": {
      "葉緑素にはマグネシウムが欠かせない。ヘモグロビンとの関係も指摘した":
        "Magnesium is essential to chlorophyll; he also noted its relation to haemoglobin",
      葉緑素: "Chlorophyll",
      ヘモグロビン: "Haemoglobin",
      血液の赤血球: "Red blood cells",
      葉緑素にはマグネシウムが欠かせない:
        "Magnesium is essential to chlorophyll",
    },
    "barkla-secondary": {
      "物にX線を当てると、物からもX線が出てくる。それは何か":
        "When X-rays strike an object, X-rays also come out of it. What are they?",
      当てるX線: "X-rays in",
      物: "Object",
    },
    "barkla-two": {
      "出てくるX線は2種類。そのまま散らばったものと、物によって決まったもの":
        "The X-rays coming out are of two kinds: scattered ones, and ones fixed by the object",
      物: "Object",
      "① 散らばったX線": "① Scattered X-rays",
      当てたX線がそのまま: "The incoming X-rays as they are",
      "② その物ならではのX線": "② X-rays of that object",
      物によって決まっている: "Fixed by the object",
    },
    "barkla-elements": {
      "元素ごとに、出てくる特性X線はちがう":
        "The characteristic X-rays differ for each element",
      元素A: "Element A",
      元素B: "Element B",
      元素C: "Element C",
      "X線の種類（元素ごとに決まった位置）":
        "Kind of X-ray (a fixed position for each element)",
    },
    "planck-curve": {
      "熱い物が出す光の強さは、実際には山の形になるのに、古い物理の計算では、波長の短い光ほど強くなり、どこまでも大きくなってしまう、という図":
        "The light from a hot body really forms a peak, but old calculations made shorter wavelengths ever stronger, without limit",
      "↑ 古い計算：どこまでも大きく": "↑ Old calculation: grows without limit",
      "実際の光：山の形": "Actual light: a peak",
      "光の振動数（右ほど、波長が短い）→":
        "Frequency of light (shorter wavelength to the right) →",
      "熱い物（黒体）が出す光の強さ。図は形のイメージ":
        "Strength of light from a hot (black) body. Shape is illustrative",
    },
    "planck-steps": {
      "エネルギーは、なめらかな坂ではなく、hνという決まった大きさの階段のように、とびとびの値しかとれない、という図":
        "Energy is not a smooth slope but takes only stepped values, like stairs of fixed size hν",
      それまでの考え: "Earlier idea",
      "なめらかな坂（どんな値も）": "A smooth slope (any value)",
      プランクの考え: "Planck’s idea",
      "hνずつの階段（とびとび）": "Stairs of hν (in steps)",
    },
    "planck-timeline": {
      プランクと量子の考えの年表: "Timeline of Planck and the quantum idea",
      "1879年": "1879",
      ミュンヘンで博士に: "Doctorate in Munich",
      "1889年": "1889",
      "ベルリン大学へ（キルヒホフのあと）": "To Berlin (after Kirchhoff)",
      "1900年": "1900",
      エネルギー量子の考えを発表: "Publishes energy quanta",
      その後: "Later",
      "アインシュタイン・ボーアが発展": "Developed by Einstein, Bohr",
      "1919年": "1919",
      "1918年のノーベル賞を受ける": "Receives the 1918 prize",
    },
    "bordet-blood": {
      "血液は細菌をこわす。でも、血液の中の何がこわしているのか":
        "Blood destroys bacteria. But what in the blood does it?",
      血液: "Blood",
      細菌: "Bacteria",
    },
    "bordet-two": {
      "細菌をこわすには、抗体と補体の2つの協力がいる":
        "Destroying bacteria needs antibody and complement working together",
      抗体: "Antibody",
      その細菌用につくられる: "Made for that bacterium",
      補体: "Complement",
      もともと血液にある: "In the blood from the start",
      細菌がこわれる: "Bacteria destroyed",
      "2つで": "Together",
    },
    "bordet-test": {
      "抗体と補体がむすびつくことを、病気を見つける検査に使う":
        "The binding of antibody and complement is used in tests to detect disease",
      抗体: "Ab",
      補体: "C'",
      むすびつく: "Ab + C' (complement) bind",
      病気を見つける検査: "Test to detect disease",
      "（梅毒など）": "(e.g. syphilis)",
    },
    "guillaume-expand": {
      "ふつうの金属は、あたたまるとのびる":
        "Ordinary metals expand when they warm up",
      つめたい: "Cold",
      あたたかい: "Warm",
      のびる: "Expands",
      ものさしや時計のふりこがずれる: "Rods and clock pendulums go off",
    },
    "guillaume-series": {
      "ニッケルの量を変えた合金を、次々に調べた":
        "He studied one alloy after another with different amounts of nickel",
      のび方: "Expansion",
      "ニッケルの量を変える →": "Changing the nickel →",
      "ほとんどのびない！": "Hardly expands!",
    },
    "guillaume-invar": {
      "インバーは、温度が変わっても長さがほとんど変わらない。精密な道具に使われた":
        "Invar hardly changes length with temperature; used in precision instruments",
      インバー: "Invar",
      "つめたくても、あたたかくても同じ長さ": "Same length, cold or warm",
      "時計のふりこ など": "Clock pendulums, etc.",
    },
    "krogh-muscle": {
      "運動すると、筋肉にたくさんの酸素がいる。どうやってとどくのか":
        "Working muscles need lots of oxygen. How does it get there?",
      筋肉: "Muscle",
      運動すると酸素がたくさんいる: "Exercise needs lots of oxygen",
    },
    "krogh-capillary": {
      "考えられていたこと：流れが速くなる。クローグの考え：毛細血管が開いたり閉じたりする":
        "Old view: blood flows faster. Krogh: capillaries open and close",
      それまでの考え: "Earlier view",
      血液の流れが速くなる: "Blood flows faster",
      クローグの考え: "Krogh’s idea",
      毛細血管が開いたり閉じたり: "Capillaries open and close",
    },
    "krogh-open": {
      "休んでいるときは開いている毛細血管が少なく、運動すると多くが開く":
        "At rest few capillaries are open; during exercise many open",
      休んでいるとき: "At rest",
      運動しているとき: "During exercise",
      開いているのは少し: "Only a few open",
      閉じていたものも開く: "Closed ones open too",
    },
    "nernst-equilibrium": {
      "化学反応は、どこまで進んで止まるのか":
        "How far does a chemical reaction go before it stops?",
      もとの物質: "Starting substances",
      できる物質: "Products",
      "どこでつりあう？ 計算で知りたい":
        "Where is the balance? Find it by calculation",
    },
    "nernst-cold": {
      "絶対零度に近い、とても低い温度でのふるまいに注目した":
        "He focused on behaviour at very low temperatures, near absolute zero",
      高い温度: "High temperature",
      絶対零度の近く: "Near absolute zero",
      出入りする熱: "Heat in and out",
      "→ 取り出せる仕事を計算": "→ Calculate obtainable work",
    },
    "nernst-third": {
      "熱定理で、たくさんの反応の平衡が計算でき、工業にも使われた":
        "The heat theorem let many equilibria be calculated, and was used in industry",
      熱定理: "Heat theorem",
      "（熱力学の第三法則）": "(Third law of thermodynamics)",
      反応の平衡を計算: "Calculate equilibria",
      アンモニア合成など: "e.g. ammonia synthesis",
    },
    "soddy-puzzle": {
      "知られている元素とそっくりなのに、放射能がちがう物質がたくさん見つかった":
        "Many substances were found that looked just like known elements but had different radioactivity",
      元素X: "Element X",
      "化学的にはそっくり。でも放射能がちがう":
        "Chemically alike, but different radioactivity",
    },
    "soddy-shift": {
      "アルファ線を出すと、元素は周期表で2つ前の場所にうつる（変位則）":
        "Giving off alpha rays moves an element two places back in the periodic table (displacement law)",
      もと: "Before",
      あと: "After",
      アルファ線を出すと2つ前へ: "Alpha rays: two places back",
      周期表のならび: "Order in the periodic table",
    },
    "soddy-isotope": {
      "同位体：化学的には同じで、重さがちがう原子":
        "Isotopes: atoms that are chemically the same but differ in weight",
      "同じ元素（化学的な性質は同じ）":
        "Same element (same chemical properties)",
      軽い: "Lighter",
      重い: "Heavier",
      "＝ 同位体（1913年）": "= isotopes (1913)",
    },
    "aston-question": {
      "放射能を出さないふつうの元素にも、同位体はあるのか":
        "Do ordinary, non-radioactive elements have isotopes too?",
      放射能を出す元素: "Radioactive elements",
      同位体がある: "Have isotopes",
      ふつうの元素: "Ordinary elements",
    },
    "aston-spectrograph": {
      "原子のビームを電気と磁石の力で曲げると、軽いものほど大きく曲がる":
        "When a beam of atoms is bent by electric and magnetic forces, lighter ones bend more",
      原子のビーム: "Beam of atoms",
      電気と磁石の力: "Electric and magnetic forces",
      軽い: "Lighter",
      重い: "Heavier",
    },
    "aston-whole": {
      "同位体の重さは、ほとんど整数になる（整数則）":
        "The weights of isotopes are almost whole numbers (whole-number rule)",
      "重さは、ほとんど整数の目もりにのる":
        "Weights fall almost exactly on whole-number marks",
      "（図はイメージ）": "(Illustration)",
    },
    "bohr-collapse": {
      "それまでの理論では、原子核のまわりを回る電子は光を出しながらエネルギーを失い、うずをまいて原子核に落ちてしまうはずだった、という図":
        "In the earlier theory, an electron orbiting the nucleus should give off light, lose energy and spiral into the nucleus",
      うずをまいて落ちるはず: "Should spiral in",
      それまでの理論だと: "In the earlier theory",
      "・原子はつぶれてしまう": "・Atoms would collapse",
      "・光はなめらかな色の帯になる": "・Light would be a smooth band",
      じっさいは: "In reality",
      "・原子はつぶれない": "・Atoms do not collapse",
      "・光は決まった色の線だけ": "・Only lines of fixed colours",
    },
    "bohr-orbits": {
      "電子は決まった軌道だけを回る。外がわの軌道から内がわの軌道へとびうつるとき、差のエネルギーが光として出る、という図":
        "Electrons move only in fixed orbits. When one jumps from an outer orbit to an inner one, the energy difference leaves as light",
      光が出る: "Light is given off",
      光のエネルギー: "Energy of the light",
      "＝2つの軌道の": "= difference in energy",
      エネルギーの差: "of the two orbits",
      "ゆるされた軌道は、とびとび": "Allowed orbits are separate",
    },
    "bohr-lines": {
      "水素の出す光は、赤、青緑、青、紫の決まった色の線になる。ボーアの考えで計算すると、この線の位置が説明できた、という図":
        "The light from hydrogen forms lines of fixed colours: red, blue-green, blue and violet. Bohr’s idea explained where the lines fall",
      "水素が出す光（目に見える線。位置はイメージ）":
        "Light from hydrogen (visible lines; positions illustrative)",
      赤: "Red",
      青緑: "Blue-green",
      青: "Blue",
      紫: "Violet",
      "軌道のとびうつりで、線の色が計算どおりに出る":
        "Jumps between orbits give the line colours as calculated",
      "計算した定数と、実験の値とのちがいは1%":
        "Calculated constant and measured value differ by 1%",
    },
    "hill-question": {
      "それまでの考え：筋肉の動きと化学反応は同時に起こる":
        "The earlier view: muscle movement and chemical reactions happen at the same time",
      動き: "Movement",
      化学反応: "Chemical reactions",
      "同時にならんで起こる？": "Side by side at the same time?",
    },
    "hill-heat": {
      "筋肉が動くときの、とてもわずかな熱（約0.003℃）をはかった":
        "He measured the very small heat (about 0.003°C) given off when a muscle works",
      カエルの筋肉: "Frog muscle",
      "約0.003℃": "About 0.003°C",
      "100分の数秒で": "In hundredths of a second",
      ほんのわずかな熱の変化: "A very small change in heat",
    },
    "hill-phases": {
      "筋肉の化学反応は、はたらく段階と回復する段階にわかれる":
        "The chemical reactions of muscle divide into a working phase and a recovery phase",
      "時間 →": "Time →",
      はたらく段階: "Working phase",
      酸素はいらない: "No oxygen needed",
      回復する段階: "Recovery phase",
      酸素が必要: "Oxygen needed",
    },
    "meyerhof-question": {
      "筋肉が動くとき、糖・乳酸・酸素はどうかかわるのか":
        "How are sugar, lactic acid and oxygen involved when a muscle moves?",
      筋肉: "Muscle",
      糖: "Sugar",
      乳酸: "Lactic acid",
      酸素: "Oxygen",
    },
    "meyerhof-measure": {
      "カエルの筋肉で、出る熱とつかわれる酸素の量をはかった":
        "In frog muscle he measured the heat given off and the oxygen used",
      カエルの筋肉: "Frog muscle",
      出る熱: "Heat given off",
      つかわれる酸素の量: "Oxygen used",
    },
    "meyerhof-cycle": {
      "はたらくと糖から乳酸ができ、回復するときに一部が燃やされ、残りは糖にもどる":
        "Working turns sugar into lactic acid; in recovery part is burned and the rest turns back into sugar",
      糖: "Sugar",
      乳酸: "Lactic acid",
      はたらく: "Working",
      "回復（酸素をつかう）": "Recovery (uses oxygen)",
      "乳酸の一部は燃やされ、残りは糖にもどる":
        "Part of the lactic acid is burned; the rest returns to sugar",
    },
    "siegbahn-question": {
      "元素ごとの特性X線の波長は、正確にはどれくらいか":
        "Exactly how long are the wavelengths of each element’s characteristic X-rays?",
      元素: "Element",
      特性X線: "Characteristic X-rays",
      波長は: "Wavelength",
    },
    "siegbahn-spectrograph": {
      "分光器でX線を分け、角度をとても細かく読みとる":
        "A spectrograph separates the X-rays, and the angles are read very finely",
      X線: "X-rays",
      結晶: "Crystal",
      角度を細かく読む: "Read the angle finely",
    },
    "siegbahn-levels": {
      "原子の中の電子のエネルギーのようすがわかった":
        "The energies of the electrons in the atom became known",
      高い: "High",
      低い: "Low",
      "電子のエネルギーの段（図はイメージ）":
        "Energy levels of electrons (illustration)",
      新しい系列を: "Many new series",
      たくさん発見: "were found",
    },
    "pregl-little": {
      "調べたい物質が、ほんの少ししか手に入らない":
        "Only a very small amount of the substance to be studied could be obtained",
      ほんの少し: "Very little",
      分析には: "Not enough",
      足りない: "for analysis",
    },
    "pregl-balance": {
      "とても感度のよいてんびん（微量てんびん）などの器具を考えた":
        "He devised instruments such as a very sensitive balance (a microbalance)",
      微量てんびん: "Microbalance",
    },
    "pregl-mg": {
      "1912年までに5〜13mg、のちには3〜5mgで分析できるようになった":
        "By 1912 analysis was possible with 5–13 mg, and later with 3–5 mg",
      "1912年まで": "By 1912",
      のちには: "Later",
      "炭素・水素・窒素・硫黄などの量をはかる":
        "Measuring carbon, hydrogen, nitrogen, sulphur and more",
    },
    "insulin-sugar": {
      "すい臓の中の「ランゲルハンス島」が、血液の中の糖をととのえる物質を出していると考えられていた、という図":
        "The islets of Langerhans in the pancreas were thought to release a substance that regulates sugar in the blood",
      すい臓: "Pancreas",
      "黄色の点：ランゲルハンス島（1869年に見つかる）":
        "Yellow dots: islets of Langerhans (described 1869)",
      血液の: "Blood",
      糖: "sugar",
      "すい臓をとった犬は糖尿病になる（1889年）":
        "A dog without its pancreas develops diabetes (1889)",
    },
    "insulin-duct": {
      "すい臓の管をしばると、消化液トリプシンをつくる細胞はこわれるが、島はのこる。そこからインスリンを取り出す、という図":
        "Tying off the duct of the pancreas breaks down the cells that make trypsin, but the islets remain. Insulin is extracted from there",
      管をしばる: "Tie off the duct",
      すい臓の管: "Pancreatic duct",
      トリプシンの: "Trypsin cells",
      細胞がこわれる: "break down",
      島がのこる: "Islets remain",
      "→ とり出す": "→ extract",
      "トリプシンがインスリンをこわしてしまうのを、さけるくふう":
        "A way to keep trypsin from destroying the insulin",
    },
    "insulin-timeline": {
      インスリンの発見までの年表: "Timeline to the discovery of insulin",
      "1869年": "1869",
      ランゲルハンスが島を記す: "Langerhans describes the islets",
      "1889年": "1889",
      すい臓をとると糖尿病に: "No pancreas → diabetes",
      "1921年5月": "May 1921",
      トロントで実験開始: "Experiments begin in Toronto",
      "1922年1月": "Jan 1922",
      はじめて患者に注射: "First injection in a patient",
      "1923年": "1923",
      ノーベル賞: "Nobel Prize",
    },
    "einthoven-weak": {
      "心臓が動くと、体の表面にとても弱い電気が流れる":
        "When the heart beats, very weak electricity flows on the surface of the body",
      心臓: "Heart",
      とても弱い電気: "Very weak electricity",
      正確にはかれない: "Cannot be measured accurately",
    },
    "einthoven-string": {
      "とても弱い電気を正確にはかる「弦線検流計」（1903年）":
        "The string galvanometer (1903) measures very weak electricity accurately",
      弱い電気: "Weak electricity",
      弦線検流計: "String galvanometer",
      "1903年": "1903",
      正確に記録: "Accurate record",
    },
    "einthoven-ecg": {
      "心臓の電気の変化を記録したものが心電図":
        "The record of the changes in the heart’s electricity is the electrocardiogram",
      "心電図（図はイメージ）": "Electrocardiogram (illustration)",
    },
    "franck-bohr": {
      "原子の中の電子は、決まったエネルギーしかもてないのか":
        "Can the electrons in an atom have only certain fixed energies?",
      ボーアの原子のモデル: "Bohr’s model of the atom",
      実験で: "Can experiment",
      "たしかめられる？": "confirm it?",
    },
    "franck-tube": {
      "うすい気体の入った管で、電子を原子にぶつける":
        "In a tube of thin gas, electrons are fired at atoms",
      電子: "Electron",
      気体の原子: "Gas atom",
    },
    "franck-drop": {
      "電流はある電圧までふえ、そこで急にへった":
        "The current rose up to a certain voltage and then dropped suddenly",
      "電圧 →": "Voltage →",
      電流: "Current",
      急にへる: "Sudden drop",
      "（図はイメージ）": "(Illustration)",
    },
    "zsigmondy-colloid": {
      "コロイドのつぶは小さすぎて、ふつうの顕微鏡では見えない":
        "Colloid particles are too small to be seen with an ordinary microscope",
      コロイドの液: "Colloid solution",
      ふつうの顕微鏡: "Ordinary microscope",
      見えない: "Cannot be seen",
    },
    "zsigmondy-ultra": {
      "見る向きと直角の方向から光を当てる（限外顕微鏡）":
        "Light is shone at right angles to the direction of viewing (ultramicroscope)",
      コロイドの液: "Colloid solution",
      横から光: "Light from the side",
      上から見る: "View from above",
    },
    "zsigmondy-particles": {
      "コロイドの液の中に、光るつぶが見えた":
        "Shining particles were seen in the colloid solution",
      つぶがまざった: "Heterogeneous:",
      不均一なもの: "contains particles",
    },
    "perrin-question": {
      "物質は、目に見えない小さなつぶでできているのか":
        "Is matter made of particles too small to see?",
      水: "Water",
      "本当にある？": "Do they really exist?",
    },
    "perrin-brown": {
      "水の中のつぶは、水の分子がぶつかってふらふらゆれる（ブラウン運動）":
        "A particle in water jiggles because water molecules strike it (Brownian motion)",
      "つぶ（赤）が、水の分子（青）にぶつかってゆれる":
        "The particle (red) jiggles as water molecules (blue) strike it",
    },
    "perrin-sediment": {
      "つぶは全部しずまず、高さによって決まったわりあいで分かれる（沈降平衡）":
        "The particles do not all sink; they are distributed in a fixed proportion by height (sedimentation equilibrium)",
      上ほど少ない: "Fewer higher up",
      下ほど多い: "More lower down",
      沈降平衡: "Sedimentation equilibrium",
    },
    "svedberg-question": {
      "大きな分子の重さや大きさは、どうはかるのか":
        "How can the weight and size of large molecules be measured?",
      たんぱく質など: "Proteins and other",
      大きな分子: "large molecules",
      "重さ・大きさは": "Weight? Size?",
    },
    "svedberg-spin": {
      "超遠心機でものすごい速さで回すと、重い分子ほど外がわへ":
        "Spun at tremendous speed in the ultracentrifuge, heavier molecules move further outwards",
      ものすごい速さで回す: "Spin at tremendous speed",
      重い分子ほど: "Heavier molecules",
      外がわへ: "move outwards",
    },
    "svedberg-sediment": {
      "しずみ方から、分子の重さ・大きさ・形がわかる":
        "How molecules settle reveals their weight, size and shape",
      重い: "Heavy",
      軽い: "Light",
      "分子の重さ・大きさ・形": "Weight, size and shape of molecules",
      まじりものもわかる: "Impurities show too",
    },
    "compton-question": {
      "光は波なのか、つぶなのか": "Is light a wave or a particle?",
      "波？": "Wave?",
      "つぶ？": "Particle?",
      "X線（目に見えない光のなかま）": "X-rays (a kind of invisible light)",
    },
    "compton-hit": {
      X線を電子にあてる: "X-rays strike an electron",
      X線: "X-rays",
      電子: "Electron",
      はねかえったX線: "Scattered X-rays",
      電子もとび出す: "The electron recoils too",
    },
    "compton-wave": {
      "はねかえったX線は、波長が長くなる":
        "The scattered X-rays have a longer wavelength",
      あてる前: "Before",
      はねかえり: "Scattered",
      "波長がのびた ＝ エネルギーの一部が電子にわたった":
        "Longer wavelength = part of the energy went to the electron",
    },
    "ctrwilson-question": {
      "電気をもった小さなつぶの通り道は、目に見えない":
        "The paths of small charged particles cannot be seen",
      "つぶが通っても、何も見えない":
        "A particle passes, but nothing can be seen",
    },
    "ctrwilson-drop": {
      "空気をふくらませると、イオンのまわりに水のつぶができる":
        "When the air is expanded, drops of water form around ions",
      イオン: "Ion",
      水のつぶがつく: "Water drops form",
      "空気と水蒸気をふくらませる（体積をふやす）":
        "Expand the air and water vapour (increase the volume)",
    },
    "ctrwilson-track": {
      "水のつぶがならんで、通り道が雲のすじとして見える":
        "Drops of water line up, and the path appears as a trail of cloud",
      "通り道が「雲のすじ」になって、写真にとれる":
        "The path becomes a “trail of cloud” and can be photographed",
    },
    "wieland-bile": {
      "胆汁の中の胆汁酸は、どんなつくりの物質か":
        "What is the structure of the bile acids in bile?",
      胆汁: "Bile",
      胆汁酸のつくりは: "Structure of bile acids?",
    },
    "wieland-study": {
      "原子がどうつながっているかを、長い年月をかけて調べた":
        "Over many years he worked out how the atoms are joined together",
      原子のつながり方: "How the atoms are joined",
      "1912年ごろから": "From around 1912",
      長い年月をかけて調べる: "Studied over many years",
    },
    "wieland-steroid": {
      "胆汁酸の研究が、ステロイドの炭素の骨組みの解明につながった":
        "Research on the bile acids led to revealing the carbon framework of the steroids",
      胆汁酸のつくり: "Structure of bile acids",
      "1920年代はじめ": "Early 1920s",
      ステロイドの骨組み: "Steroid framework",
      "1932年": "1932",
    },
    "windaus-sterol": {
      "体の細胞にあるコレステロールは、どんなつくりか":
        "What is the structure of the cholesterol in the body’s cells?",
      コレステロール: "Cholesterol",
      つくりは: "Structure?",
      体の細胞の大切な材料: "An important material of the body’s cells",
    },
    "windaus-family": {
      "コレステロールと胆汁酸は、なかまの物質だった":
        "Cholesterol and the bile acids turned out to be related substances",
      ステロール: "Sterols",
      コレステロールなど: "Cholesterol etc.",
      なかま: "Related",
      胆汁酸: "Bile acids",
      "1919年、コレステロールを胆汁酸のなかまの物質にかえて示した":
        "Shown in 1919 by converting cholesterol into a bile-acid-type substance",
    },
    "windaus-uv": {
      "エルゴステロールに紫外線があたると、ビタミンDができる":
        "When ultraviolet light falls on ergosterol, vitamin D is formed",
      エルゴステロール: "Ergosterol",
      紫外線: "Ultraviolet light",
      ビタミンD: "Vitamin D",
      "ビタミンDが足りないと、骨が弱くなる病気（くる病）になる":
        "A lack of vitamin D causes rickets, a disease that weakens the bones",
    },
    "richardson-glow": {
      "熱くて光る金属線のまわりの空気は、電気をおびる":
        "The air around a hot, glowing metal wire becomes electrically charged",
      熱くなって光る金属の線: "A hot, glowing metal wire",
      "まわりが電気をおびるのは、なぜ？":
        "Why does the air around it become charged?",
    },
    "richardson-out": {
      "熱で元気になった電子が、金属の外へ飛び出す":
        "Electrons that gain energy from heat fly out of the metal",
      熱い金属: "Hot metal",
      "電子が飛び出して、空気が電気をおびる":
        "Electrons fly out and the air becomes charged",
    },
    "richardson-law": {
      "温度が高いほど、飛び出す電子はぐんとふえる":
        "The higher the temperature, the more sharply the escaping electrons increase",
      "温度 →": "Temperature →",
      飛び出す電子の量: "Electrons escaping",
      リチャードソンの法則: "Richardson’s law",
    },
    "nicolle-question": {
      "発疹チフスは、何によってうつるのか": "What passes on typhus?",
      病人: "Patient",
      ほかの人: "Other people",
      "昆虫がうつす病気もある。発疹チフスも？":
        "Some diseases are passed on by insects. Typhus too?",
    },
    "nicolle-clean": {
      "体を清潔にできた病人は、ほかの人にうつさなくなった":
        "Patients who could keep their bodies clean no longer passed on the disease",
      病人: "Patient",
      体を清潔にする: "Keep the body clean",
      うつらない: "Not passed on",
    },
    "nicolle-louse": {
      "コロモジラミが、かむことで発疹チフスをうつす":
        "The body louse passes on typhus by biting",
      感染したサル: "Infected monkey",
      コロモジラミ: "Body louse",
      感染していないサル: "Uninfected monkey",
      "1909年、シラミがかむとうつることを示した":
        "In 1909 he showed that a louse’s bite passes it on",
    },
    "broglie-question": {
      "光は波でもつぶでもある。では電子は？":
        "Light is both a wave and a particle. What about the electron?",
      光: "Light",
      "波でも、つぶでもある": "Both a wave and a particle",
      電子: "Electron",
      "つぶ。でも波でもある？": "A particle. But also a wave?",
    },
    "broglie-wave": {
      "電子のようなつぶも、波としてあらわせる":
        "Particles such as electrons can also be described as waves",
      "1924年、電子も「波」としてあらわせると考えた":
        "In 1924 he proposed that the electron too can be described as a “wave”",
    },
    "broglie-crystal": {
      "電子を結晶にあてると、波のように広がった":
        "When electrons struck a crystal, they spread out like a wave",
      結晶: "Crystal",
      電子の流れ: "Stream of electrons",
      "波のように広がる（1927年）": "Spreads like a wave (1927)",
    },
    "eijkman-question": {
      脚気の原因は何か: "What causes beriberi?",
      脚気: "Beriberi",
      "筋肉がやせ、まひ": "Muscles waste, paralysis",
      "原因は？": "Cause?",
      "アジアのオランダ領で、原因を調べる仕事をまかされた":
        "In the Dutch territories in Asia he was given the task of finding the cause",
    },
    "eijkman-hen": {
      "精米した米を食べたニワトリに、脚気ににた症状が出た":
        "Chickens fed on polished rice developed symptoms resembling beriberi",
      精米した米: "Polished rice",
      ニワトリ: "Chicken",
      脚気ににた症状: "Beriberi-like symptoms",
      "たまたま気づいたことが、手がかりになった":
        "Something noticed by chance became the clue",
    },
    "eijkman-husk": {
      "米の外がわに、病気をふせぐ物質があった":
        "The outer part of rice contained a substance that prevents the disease",
      米の中身: "Inside of the rice",
      外がわに大切な物質: "Important substance in the outer part",
      "＝ のちの「ビタミンB1」": "= later “vitamin B1”",
      "1897年、米の外がわに病気をふせぐ物質があると考えた":
        "In 1897 he concluded that the outer part of rice holds a protective substance",
    },
    "hopkins-question": {
      "炭水化物・たんぱく質・脂肪だけで、体はそだつのか":
        "Does the body grow on carbohydrates, proteins and fats alone?",
      炭水化物: "Carbohydrates",
      たんぱく質: "Proteins",
      脂肪: "Fats",
      "ほかにも必要な物質があるのでは？":
        "Are other substances needed too?",
    },
    "hopkins-rats": {
      "純粋な栄養素だけをあたえた若いネズミは、そだたなくなった":
        "Young rats fed on pure nutrients only stopped growing",
      純粋な栄養素だけ: "Pure nutrients only",
      若いネズミ: "Young rat",
      成長が止まる: "Growth stops",
    },
    "hopkins-milk": {
      "少しの牛乳をくわえると、また成長した":
        "When a little milk was added, they grew again",
      純粋な栄養素: "Pure nutrients",
      "＋ 少しの牛乳": "+ a little milk",
      若いネズミ: "Young rat",
      また成長する: "Grows again",
      "少しで足りる、ふしぎな物質 ＝ ビタミン":
        "Mysterious substances, enough in tiny amounts = vitamins",
    },
    "harden-question": {
      "酵母は、どうやって砂糖をアルコールにかえるのか":
        "How does yeast turn sugar into alcohol?",
      砂糖: "Sugar",
      酵母: "Yeast",
      アルコール: "Alcohol",
      "パンやビール、ワインのもとになるしくみ":
        "The process behind bread, beer and wine",
    },
    "harden-filter": {
      "酵母のしぼり汁をこすと、2つの物質に分かれた":
        "Filtering yeast juice separated it into two substances",
      酵母のしぼり汁: "Yeast juice",
      こまかいフィルター: "Fine filter",
      本当の酵素: "Enzyme proper",
      補酵素: "Coenzyme",
      どちらも発酵に欠かせない: "Both are essential for fermentation",
    },
    "harden-phosphate": {
      "発酵には、リン酸も大切なはたらきをしていた":
        "Phosphate also plays an important part in fermentation",
      酵素: "Enzyme",
      補酵素: "Coenzyme",
      リン酸: "Phosphate",
      "いくつもの物質がはたらいて、発酵が進む":
        "Several substances work together to drive fermentation",
    },
    "raman-scatter": {
      "1つの色にしぼった光を物質に当てると、散らばった光の中に、ほんの少しだけ、ちがう色の光がまじっている、という図":
        "When light of a single colour is shone on a substance, the scattered light contains a very small amount of light of a different colour",
      水銀灯: "Mercury lamp",
      "1つの色": "One colour",
      物質: "Substance",
      "同じ色（多い）": "Same colour (most)",
      ちがう色: "Different colour",
      "（ほんの少し）": "(very little)",
      "散らばった光を分光器で調べた（1928年）":
        "The scattered light was examined with a spectrograph (1928)",
    },
    "raman-lines": {
      "分光器で見ると、もとの光の線の両がわに、同じ間かくで新しい線があらわれる、という図":
        "Seen through a spectrograph, new lines appear at equal spacing on both sides of the line of the original light",
      もとの光: "Original light",
      新しい線: "New lines",
      "間かくは物質ごとに決まっている → 分子を知る手がかり":
        "The spacing is fixed for each substance → a clue to its molecules",
    },
    "raman-energy": {
      "光と分子のあいだでエネルギーがやりとりされるので、出てくる光の色が少し変わる、という図":
        "Energy is exchanged between the light and the molecule, so the colour of the outgoing light changes slightly",
      入る光: "Incoming light",
      ふるえる分子: "Vibrating molecule",
      "出る光（色が少し変わる）": "Outgoing light (colour slightly changed)",
      "光と分子のあいだで、エネルギーがやりとりされる":
        "Energy is exchanged between the light and the molecule",
    },
    "landsteiner-clump": {
      "ある人の血清に、別の人の赤血球をまぜると、かたまる組み合わせと、かたまらない組み合わせがある、という図":
        "When one person’s serum is mixed with another person’s red blood cells, some combinations clump and some do not",
      かたまらない: "No clumping",
      "かたまる（凝集）": "Clumping (agglutination)",
      "黄色：ある人の血清　赤：別の人の赤血球（1900年）":
        "Yellow: one person’s serum. Red: another person’s red cells (1900)",
    },
    "landsteiner-groups": {
      "赤血球の表面にある2種類の目じるしAとBの、あるなしで、血液はA型・B型・AB型・O型の4つに分かれる、という図":
        "Depending on whether the two markers A and B are present on the surface of the red cells, blood falls into four groups: A, B, AB and O",
      A型: "Group A",
      B型: "Group B",
      AB型: "Group AB",
      O型: "Group O",
      "Oは「AやBの目じるしがない」ことをあらわす":
        "O means “neither the A nor the B marker”",
    },
    "landsteiner-timeline": {
      血液型の発見の年表: "Timeline of the discovery of blood groups",
      "1900年": "1900",
      血液がかたまる組み合わせに気づく: "Notices combinations that clump",
      "1901年": "1901",
      血液を3つのグループに分ける: "Divides blood into three groups",
      その翌年: "The next year",
      "別の研究者がもう1つ（AB）を見つける": "Others find one more (AB)",
      "1909年": "1909",
      "A・B・AB・Oの4つの分け方": "Four groups: A, B, AB, O",
      "1930年": "1930",
      ノーベル賞: "Nobel Prize",
    },
    "hfischer-question": {
      "血の赤い色素と、葉の緑の色素は、どんなつくりか":
        "What is the structure of the red pigment of blood and the green pigment of leaves?",
      ヘミン: "Haemin",
      血の色素: "Blood pigment",
      葉緑素: "Chlorophyll",
      葉の色素: "Leaf pigment",
      どちらも生き物に欠かせない色素: "Both are pigments essential to life",
    },
    "hfischer-map": {
      "ピロールという物質の化学を調べ、色素のつくりを明らかにした":
        "He studied the chemistry of pyrrole and made clear the structure of the pigments",
      小さな輪: "Small ring",
      "（ピロール）": "(pyrrole)",
      "ピロールの化学から、天然の色素のつくりにせまった":
        "From the chemistry of pyrrole to the structure of natural pigments",
    },
    "hfischer-synth": {
      "1929年、ヘミンを人の手で合成した":
        "In 1929 he synthesised haemin artificially",
      小さな材料: "Small building blocks",
      ヘミン: "Haemin",
      "1929年、人の手でつくることに成功": "Made artificially in 1929",
    },
    "warburg-question": {
      "細胞の呼吸を進めているのは、どんな酵素か":
        "Which enzyme drives the respiration of cells?",
      細胞: "Cell",
      "栄養 → エネルギー": "Nutrients → energy",
      "呼吸には酵素が必要。どんな酵素だろう":
        "Respiration needs an enzyme. Which one?",
    },
    "warburg-oxygen": {
      生きた細胞が使う酸素の量をはかる:
        "Measuring the oxygen used by living cells",
      生きた細胞: "Living cells",
      "酸素 →": "Oxygen →",
      "どれだけ酸素を使うかをはかって、はたらく酵素をさがした":
        "He measured oxygen use to find the enzyme at work",
    },
    "warburg-iron": {
      "呼吸酵素は、血の色素ににた赤い鉄の色素だった":
        "The respiratory enzyme was a red iron pigment similar to the pigment of blood",
      呼吸酵素: "Respiratory enzyme",
      ヘモグロビン: "Haemoglobin",
      血の色素: "Blood pigment",
      "1928年、鉄をふくむ赤い色素だとつきとめた":
        "In 1928 he established that it is a red pigment containing iron",
    },
    "bosch-question": {
      "実験室の方法を、大きな工場でつかえるか":
        "Can a laboratory method be used in a large factory?",
      実験室: "Laboratory",
      ハーバーの方法: "Haber’s method",
      大きな工場: "Large factory",
      "窒素と水素からアンモニア（肥料のもと）をつくる":
        "Making ammonia (the basis of fertiliser) from nitrogen and hydrogen",
    },
    "bosch-pressure": {
      "高い圧力と高い温度にたえる装置をつくる":
        "Building equipment that withstands high pressure and high temperature",
      "窒素 ＋ 水素": "Nitrogen + hydrogen",
      "（鉄の触媒）": "(iron catalyst)",
      高い圧力: "High pressure",
      高い温度: "High temperature",
      "性質のちがう何種類もの鋼をつかい分けた":
        "Several kinds of steel with different properties were used",
    },
    "bosch-factory": {
      "1913年、アンモニアの工場が動き出した":
        "In 1913 the ammonia plant began operating",
      オッパウの工場: "Oppau plant",
      肥料: "Fertiliser",
      "1913年、大きな工場でアンモニアをつくり始めた":
        "From 1913 ammonia was made in a large factory",
    },
    "bergius-question": {
      "かたい石炭から、液体の油をつくれるか":
        "Can liquid oil be made from hard coal?",
      "褐炭（石炭）": "Lignite (coal)",
      液体の油: "Liquid oil",
    },
    "bergius-hydrogen": {
      "石炭に、高い圧力で水素をくわえる":
        "Hydrogen is added to coal under high pressure",
      "石炭 ＋ 水素": "Coal + hydrogen",
      高い圧力: "High pressure",
      "水素 →": "Hydrogen →",
      "→ 炭化水素": "→ hydrocarbons",
      "1913年、褐炭を液体の油にかえる方法を開発":
        "1913: a method of turning lignite into liquid oil",
    },
    "bergius-fuel": {
      "できた油は、おもに車の燃料に使われた":
        "The oil produced was used mainly as fuel for cars",
      燃料: "Fuel",
      おもに車の燃料をつくるのに使われた: "Used mainly to make fuel for cars",
    },
    "heisenberg-question": {
      "電子は、本当に決まった軌道を回っているのか":
        "Do electrons really move in fixed orbits?",
      "ボーアの原子：電子は惑星のような軌道を回る？":
        "Bohr’s atom: do electrons orbit like planets?",
    },
    "heisenberg-matrix": {
      "見える量だけで、行列を使って原子をあらわす":
        "Describing the atom with matrices, using only observable quantities",
      原子が出す光: "Light from atoms",
      "（観測できる量）": "(observable quantity)",
      "1925年、行列を使う量子力学": "1925: quantum mechanics with matrices",
    },
    "heisenberg-uncertainty": {
      "位置と速さを、同時にいくらでも正確に決めることはできない":
        "Position and speed cannot both be determined with unlimited accuracy at the same time",
      位置: "Position",
      と: "and",
      "速さ（運動量）": "speed (momentum)",
      "両方を同時に、かぎりなく正確には決められない":
        "Both cannot be fixed with unlimited accuracy at once",
      "1927年 不確定性関係": "1927: uncertainty relation",
    },
    "langmuir-question": {
      "化学反応は、なぜ物の表面でおこりやすいのか":
        "Why do chemical reactions take place readily at surfaces?",
      固体の表面: "Surface of a solid",
      気体: "Gas",
      "表面では反応がおこりやすい。なぜ？":
        "Reactions happen readily at surfaces. Why?",
    },
    "langmuir-layer": {
      "表面に、原子1つ分の厚さの層ができる":
        "A layer one atom thick forms on the surface",
      原子1つ分の厚さの層: "Layer one atom thick",
      "電球の中や、水の上の油の膜で調べた":
        "Studied inside lamps and in oil films on water",
    },
    "langmuir-chess": {
      "表面はチェス盤のよう。1マスに1つだけ入る":
        "A surface is like a chessboard: only one fits in each square",
      "1917年、表面は「チェス盤」のようだと考えた":
        "In 1917 he proposed that a surface is like a “chessboard”",
    },
    "sherrington-question": {
      "考えなくても体が動く「反射」は、どうおこるのか":
        "How do “reflexes,” in which the body moves without thought, take place?",
      しげき: "Stimulus",
      筋肉が: "The muscle",
      かってに動く: "moves by itself",
      "意識しないで動く「反射」のしくみは？":
        "How do reflexes, movements without awareness, work?",
    },
    "sherrington-pair": {
      "片方の筋肉がちぢむと、反対がわの筋肉はゆるむ":
        "When one muscle contracts, the muscle on the opposite side relaxes",
      ちぢむ: "Contracts",
      ゆるむ: "Relaxes",
      "ゆるめる合図（抑制）も、反射の大切な役目":
        "The signal to relax (inhibition) is also an important part of reflexes",
    },
    "sherrington-integrate": {
      "脳とせきずいが、たくさんの反射をまとめてはたらかせる":
        "The brain and spinal cord make many reflexes work together",
      脳: "Brain",
      せきずい: "Spinal cord",
      "1906年『神経系の統合作用』にまとめた":
        "Set out in 1906 in “The Integrative Action of the Nervous System”",
    },
    "adrian-question": {
      "強いしげきのとき、神経の信号はどう変わる？":
        "How does the nerve signal change with a strong stimulus?",
      しげき: "Stimulus",
      脳へ: "To the brain",
      "1本の神経の信号は、とても小さい":
        "The signal of a single nerve is very small",
      "強いしげきでは、どう変わる？": "How does it change with a strong stimulus?",
    },
    "adrian-amp": {
      "小さな信号を5,000倍に大きくして、1本の神経せんいを調べる":
        "Amplifying the small signal 5,000 times to study a single nerve fibre",
      小さな信号: "Small signal",
      "5,000倍に": "Amplifier:",
      大きくする装置: "5,000 times",
      はかれる大きさ: "Measurable size",
      "1本の神経せんいの信号を調べた":
        "He examined the signals of a single nerve fibre",
    },
    "adrian-count": {
      "信号の大きさは同じ。強いしげきでは回数がふえる":
        "The size of the signal is the same. With a strong stimulus the number increases",
      弱い: "Weak",
      強い: "Strong",
      "高さは同じ。強いと、回数がふえる（1928年）":
        "Same height. Stronger means more signals (1928)",
    },
    "schrodinger-question": {
      "水素はうまく説明できたが、複雑な原子には広げられなかった":
        "Hydrogen was explained well, but the theory could not be extended to complicated atoms",
      "水素：説明できた": "Hydrogen: explained",
      "複雑な原子：広げられない": "Complicated atoms: not extended",
    },
    "schrodinger-wave": {
      "電子を、つぶとしても波としても考える":
        "Thinking of the electron both as a particle and as a wave",
      つぶ: "Particle",
      波: "Wave",
      "電子を波として考えて、計算する":
        "Calculate by treating the electron as a wave",
    },
    "schrodinger-levels": {
      "波動方程式で、電子のエネルギーの段を計算できた":
        "The wave equation calculated the energy levels of electrons",
      いちばん低い段: "Lowest level",
      高い段: "Higher levels",
      エネルギー: "Energy",
      "1926年 波動方程式で、段を正しく計算できた":
        "1926: the wave equation gave the levels correctly",
    },
    "dirac-question": {
      "量子論の式を、相対性理論に合うように作りかえたい":
        "The equations of quantum theory needed recasting to agree with relativity",
      量子論の式: "Equations of quantum theory",
      相対性理論: "Theory of relativity",
      "2つは、まだ合っていなかった": "The two did not yet agree",
    },
    "dirac-merge": {
      "1928年、2つを1つにまとめた式をつくった":
        "In 1928 he created an equation uniting the two",
      量子論: "Quantum theory",
      相対性理論: "Theory of relativity",
      "ディラックの式（1928年）": "Dirac’s equation (1928)",
    },
    "dirac-positron": {
      "電子と同じで電気がプラスのつぶ「陽電子」":
        "The “positron”: a particle like the electron but with positive charge",
      電子: "Electron",
      陽電子: "Positron",
      電気だけ反対: "Only the charge is opposite",
      "1932年 アンダーソンが実験で見つけた":
        "1932: found by Anderson in an experiment",
    },
    "morgan-fly": {
      "ショウジョウバエは世代が短く、たくさん卵を産み、染色体が少ないので、遺伝の研究に向いている、という図":
        "The fruit fly has short generations, lays many eggs and has few chromosomes, so it suits research on heredity",
      ショウジョウバエ: "Fruit fly",
      新しい世代: "New generation",
      およそ12日ごと: "About every 12 days",
      "1年で": "In one year",
      "30世代ほど": "About 30 generations",
      メスが産む卵: "Eggs per female",
      およそ1000こ: "About 1,000",
      染色体の数: "Chromosomes",
      "4つ": "4",
      "数は授賞式のスピーチ（1933年）による":
        "Figures from the award ceremony speech (1933)",
    },
    "morgan-white": {
      "白い目のハエが見つかり、白い目の遺伝子は、性を決める染色体といっしょに伝わることがわかった、という図":
        "A white-eyed fly was found, and the white-eye gene turned out to be inherited together with the sex-determining chromosome",
      ふつうは赤い目: "Normally red eyes",
      "白い目（変異）": "White eyes (mutation)",
      性を決める染色体に: "Carried on the sex-",
      のっている: "determining chromosome",
      "オスとメスで、白い目の伝わり方がちがう（伴性遺伝）":
        "White eyes are inherited differently in males and females (sex-linked inheritance)",
    },
    "morgan-map": {
      "遺伝子は染色体の上に首かざりの玉のように一列にならび、染色体どうしが一部を交換する（乗換え）ので、ならび順と距離の地図が作れる、という図":
        "Genes lie in a line on the chromosome like beads on a necklace, and chromosomes exchange parts (crossing-over), so a map of their order and distances can be drawn",
      "遺伝子は、染色体の上に一列にならぶ":
        "Genes are arranged in a line on the chromosome",
      "乗換え：2本の染色体が、一部を入れかえる":
        "Crossing-over: two chromosomes exchange parts",
      "1本目": "First",
      "2本目": "Second",
      "入れかわる割合から、遺伝子のならび順の「地図」を作った":
        "From the rate of exchange, a “map” of the order of the genes was drawn",
      "地図は、かけ合わせの結果を数えて計算で求めた":
        "The map was calculated by counting the results of crosses",
    },
    "urey-question": {
      "水素にも、重い仲間（同位体）はあるのだろうか":
        "Does hydrogen also have a heavy relative (isotope)?",
      ふつうの水素: "Ordinary hydrogen",
      "重い仲間はある？": "A heavy relative?",
    },
    "urey-distill": {
      "液体の水素を少しずつ蒸発させて、重い水素を濃くする":
        "Evaporating liquid hydrogen little by little to concentrate heavy hydrogen",
      液体の水素: "Liquid hydrogen",
      蒸発させる: "Evaporate",
      "少しずつ分けて、重い水素を濃くする（1931年）":
        "Separate little by little to concentrate heavy hydrogen (1931)",
    },
    "urey-deuterium": {
      "ふつうの水素の2倍の重さの「重水素」":
        "“Deuterium,” twice as heavy as ordinary hydrogen",
      "水素（1）": "Hydrogen (1)",
      "重水素（2倍）": "Deuterium (×2)",
      "1932年 重水素をとり出した": "1932: deuterium obtained",
    },
    "whipple-question": {
      "貧血は、血液の中の赤血球が少なすぎること":
        "Anaemia means too few red blood cells in the blood",
      ふつう: "Normal",
      "貧血（赤血球が少ない）": "Anaemia (few red cells)",
      "赤い丸＝赤血球": "Red circles = red blood cells",
    },
    "whipple-food": {
      "肝臓、腎臓、肉、杏の多い食事で赤血球がよく作られた":
        "Red blood cells formed well on a diet rich in liver, kidney, meat and apricots",
      肝臓: "Liver",
      腎臓: "Kidney",
      肉: "Meat",
      杏: "Apricots",
      "赤血球がよく作られた（1920年代のはじめ）":
        "Red blood cells formed well (early 1920s)",
    },
    "whipple-liver": {
      "生の肝臓がいちばん効いた。重い貧血の治療へ":
        "Raw liver worked best, leading to treatment of severe anaemia",
      生の肝臓: "Raw liver",
      重い貧血の: "Treatment of",
      治療へ: "severe anaemia",
      毎日たくさんの肝臓を食べてもらう治療:
        "A treatment of eating a large amount of liver every day",
    },
    "chadwick-question": {
      "ベリリウムにアルファ粒子をあてると、正体のわからない放射線が出た":
        "When alpha particles struck beryllium, an unidentified radiation came out",
      アルファ粒子: "Alpha particles",
      ベリリウム: "Beryllium",
      "物を通りぬける力の強い放射線（1930年）":
        "A strongly penetrating radiation (1930)",
    },
    "chadwick-idea": {
      "電磁波か、電気をもたないつぶか":
        "Electromagnetic waves, or particles without charge?",
      "考え1": "Idea 1",
      エネルギーの大きい電磁波: "High-energy electromagnetic waves",
      "考え2（ラザフォード）": "Idea 2 (Rutherford)",
      電気をもたないつぶ: "Particles without charge",
      "どちらだろう？": "Which is it?",
    },
    "chadwick-neutron": {
      "陽子とほぼ同じ重さで、電気をもたない「中性子」":
        "The “neutron”: almost the same mass as the proton, with no charge",
      陽子: "Proton",
      中性子: "Neutron",
      重さはほぼ同じ: "Almost the same mass",
      "1932年 電気をもたないつぶを証明":
        "1932: a particle without charge proved",
    },
    "joliotcurie-question": {
      "放射性元素を、人の手で作れるか":
        "Can radioactive elements be made artificially?",
      自然の放射性元素: "Natural radioactive elements",
      "人が作る？": "Made by people?",
      人の手で作ることはできるか: "Can they be made artificially?",
    },
    "joliotcurie-alpha": {
      アルミニウムのうすい板にアルファ粒子をあてる:
        "Alpha particles are directed at a thin sheet of aluminium",
      アルファ粒子: "Alpha particles",
      アルミニウム: "Aluminium",
      新しい放射線のあと: "Traces of a new radiation",
      "1934年 霧箱の中に見えた": "1934: seen in the cloud chamber",
    },
    "joliotcurie-phosphorus": {
      "アルミニウムが、放射線を出すリンに変わった":
        "Aluminium turned into phosphorus that gives off radiation",
      アルミニウム: "Aluminium",
      放射線を出す: "Radioactive",
      リン: "phosphorus",
      はじめて人工的に作られた放射性元素:
        "The first radioactive element created artificially",
    },
    "spemann-question": {
      "1つの細胞が分裂して胚になる。体の部分の場所はどう決まる？":
        "One cell divides to become an embryo. How is the place of each body part decided?",
      "1つの細胞 → 分裂 → 胚": "One cell → division → embryo",
      "脳や口や骨は、どこにできる？":
        "Where will the brain, mouth and bones form?",
    },
    "spemann-tools": {
      "細いガラス管や髪の毛の輪で、胚の部分を動かして調べた":
        "He moved parts of embryos with fine glass tubes and loops of hair",
      胚: "Embryo",
      細いガラス管: "Fine glass tube",
      髪の毛の輪: "Loop of hair",
      "1920年ごろ 胚の部分を動かして調べた":
        "Around 1920: moving parts of embryos",
    },
    "spemann-organizer": {
      "まわりの細胞をまとめる場所「形成体」":
        "The “organizer,” a region that directs the surrounding cells",
      形成体: "Organizer",
      "1924年 まわりをまとめる場所を発見":
        "1924: the region that organises its surroundings found",
    },
    "hess-question": {
      "空の高いところでは、空気のイオンの量はどうなっている？":
        "How does the amount of ions in the air change high in the sky?",
      地面: "Ground",
      空の高いところ: "High in the sky",
      "● イオン": "● Ion",
    },
    "hess-balloon": {
      "高さとイオンの量：はじめへり、高くなると多くなった":
        "Height and amount of ions: first fewer, then more higher up",
      高さ: "Height",
      イオンの量: "Amount of ions",
      はじめはへる: "Fewer at first",
      高いと多くなる: "More higher up",
    },
    "hess-cosmic": {
      "宇宙からやってくる放射線「宇宙線」":
        "“Cosmic rays,” radiation arriving from space",
      宇宙から: "From space",
      "空気（上の方）": "Air (upper part)",
      "夜や日食のときも同じ → 太陽からではない":
        "The same at night and during an eclipse → not from the Sun",
    },
    "canderson-question": {
      "すべての物質には、鏡にうつしたような相手がある？":
        "Does all matter have a mirror-image counterpart?",
      かがみ: "Mirror",
      電子: "Electron",
      "鏡の相手は？": "Its mirror partner?",
      ディラックの予言: "Dirac’s prediction",
    },
    "canderson-chamber": {
      "霧箱で、宇宙線のつぶが通ったあとが「すじ」になって見える":
        "In a cloud chamber, the path of a cosmic ray particle shows up as a “track”",
      "霧箱の中のすじ（1930年から研究）":
        "Tracks in the cloud chamber (studied from 1930)",
    },
    "canderson-positron": {
      "電子と同じ重さで、電気がプラスのつぶ「陽電子」":
        "The “positron”: same mass as the electron, positive charge",
      "電子（−）": "Electron (−)",
      "陽電子（＋）": "Positron (+)",
      "1932年 実験で見つかった、はじめての反粒子":
        "1932: the first antiparticle found by experiment",
    },
    "debye-question": {
      "目に見えない分子の形を、どう調べる？":
        "How can the shape of invisible molecules be studied?",
      "分子の形は、どうなっている？": "What shape does a molecule have?",
    },
    "debye-dipole": {
      "分子の中の電気のかたより（双極子モーメント）":
        "The uneven distribution of charge in a molecule (dipole moment)",
      "電気のかたより＝双極子モーメント（1912年）":
        "Uneven charge = dipole moment (1912)",
    },
    "debye-diffraction": {
      "X線や電子線を気体の分子にあて、広がり方から形を調べる":
        "X-rays or electron beams are directed at gas molecules, and the shape is found from how they spread",
      "X線・電子線": "X-rays / electron beam",
      気体の分子: "Gas molecule",
      "広がり方（回折）": "Spreading (diffraction)",
      "広がり方から、分子の形がわかる":
        "The spreading reveals the shape of the molecule",
    },
    "dale-question": {
      "神経の信号は電気で伝わる。化学物質でも伝わる？":
        "Nerve signals travel by electricity. By chemical substances too?",
      電気の信号: "Electrical signal",
      "化学物質でも？": "Chemical substances too?",
      "20世紀のはじめの問い": "A question of the early 20th century",
    },
    "dale-ach": {
      "アセチルコリンが副交感神経ではたらき、心臓のはたらきなどをおさえる":
        "Acetylcholine acts in the parasympathetic nerves, slowing the action of the heart and other organs",
      副交感神経: "Parasympathetic nerve",
      アセチルコリン: "Acetylcholine",
      心臓など: "Heart etc.",
      "1914年 はたらきをおさえる刺激を生み出す":
        "1914: produces stimulation that slows the organ",
    },
    "dale-messenger": {
      "神経と器官のあいだで、化学物質が「伝令」としてはたらく":
        "Between nerve and organ, a chemical substance works as a “messenger”",
      神経: "Nerve",
      器官: "Organ",
      "化学物質（アセチルコリン）が伝令":
        "Chemical substance (acetylcholine) as messenger",
      "レーヴィが示し、デールたちがくわしく調べた":
        "Shown by Loewi; studied in detail by Dale and colleagues",
    },
    "davisson-question": {
      "電子は、つぶだけでなく波としてもふるまう？":
        "Do electrons behave not only as particles but also as waves?",
      "電子（つぶ）": "Electron (particle)",
      "波としても？": "Also a wave?",
    },
    "davisson-beam": {
      電子の流れをニッケルの結晶にあてる:
        "A stream of electrons is directed at a crystal of nickel",
      電子を出す: "Electron source",
      ニッケルの結晶: "Nickel crystal",
      "1919年から研究、1924年からジャーマーと":
        "Research from 1919; with Germer from 1924",
    },
    "davisson-pattern": {
      "結晶から、波のような回折のもようがあらわれた":
        "A wave-like diffraction pattern appeared from the crystal",
      もよう: "Pattern",
      "1927年 電子が波のように回折した":
        "1927: electrons were diffracted like waves",
    },
    "gpthomson-question": {
      "電子は、つぶなのに波のようにふるまう？":
        "Do electrons, though particles, behave like waves?",
      "電子（つぶ）": "Electron (particle)",
      "波のようにも？": "Like a wave too?",
    },
    "gpthomson-film": {
      "電子の流れを、とてもうすい金属の膜に通す":
        "A stream of electrons is passed through a very thin metal film",
      電子を出す: "Electron source",
      うすい金属の膜: "Thin metal film",
      もようを見る: "View the pattern",
    },
    "gpthomson-rings": {
      "膜を通った電子が、回折のもようを作った":
        "Electrons that passed through the film formed a diffraction pattern",
      "波として説明できるもよう（回折）":
        "A pattern explained by waves (diffraction)",
    },
    "haworth-question": {
      "炭水化物やビタミンCは、どんな分子の形？":
        "What molecular structure do carbohydrates and vitamin C have?",
      砂糖: "Sugar",
      でんぷん: "Starch",
      セルロース: "Cellulose",
      ビタミンC: "Vitamin C",
      "分子の形は？": "Molecular structure?",
    },
    "haworth-ring": {
      "糖は、環（わ）の形の分子がつながってできている":
        "Sugars are made of ring-shaped molecules joined together",
      "糖の環がつながって、でんぷんやセルロースに":
        "Sugar rings join to form starch and cellulose",
    },
    "haworth-vitaminc": {
      "ビタミンCの形がわかり、人の手で作れるように":
        "The structure of vitamin C became known, and it could be made artificially",
      ビタミンCの: "Structure of vitamin C",
      "形がわかる（1933年）": "determined (1933)",
      人の手で: "Can be made",
      作れるように: "artificially",
    },
    "karrer-question": {
      "ビタミンは、どんな分子の形？":
        "What molecular structure do vitamins have?",
      "ビタミンの形は、まだ一つもわからない":
        "The structure of not a single vitamin is yet known",
    },
    "karrer-carotene": {
      "植物の黄色い色素カロテノイドが、体の中でビタミンAに変わる":
        "Carotenoids, the yellow pigments of plants, are turned into vitamin A in the body",
      植物の黄色い色素: "Yellow plant pigments",
      "（カロテノイド）": "(carotenoids)",
      体の中で: "In the body",
      ビタミンA: "Vitamin A",
    },
    "karrer-vitamins": {
      "ビタミンAとB2の構造を決めた":
        "He determined the structures of vitamins A and B2",
      ビタミンA: "Vitamin A",
      "1931年・タラの肝油から": "1931, from cod liver oil",
      ビタミンB2: "Vitamin B2",
      "1933年・構造を決める": "1933, structure determined",
      "構造がわかり、人の手で作る道が開けた":
        "With the structures known, the way to artificial production opened",
    },
    "szentgyorgyi-question": {
      "体の中で食べ物を少しずつ「燃やして」エネルギーをとり出す":
        "In the body, food is “burned” little by little to extract energy",
      食べ物: "Food",
      エネルギー: "Energy",
      "少しずつ酸化する。そのしくみは？":
        "Oxidised little by little. How does it work?",
    },
    "szentgyorgyi-catalyst": {
      "自分は変わらずに反応を助ける「触媒」":
        "A “catalyst” helps a reaction without being changed itself",
      触媒: "Catalyst",
      "反応の順番を助ける（フマル酸など）":
        "Helps the sequence of reactions (fumaric acid etc.)",
    },
    "szentgyorgyi-paprika": {
      "ビタミンCをとり出し、パプリカに多いことを見つけた":
        "He isolated vitamin C and found that paprika is rich in it",
      パプリカ: "Paprika",
      ビタミンC: "Vitamin C",
      "（アスコルビン酸）": "(ascorbic acid)",
      壊血病をふせぐ: "Prevents scurvy",
    },
    "heymans-question": {
      "呼吸中枢は、体の状態をどうやって知る？":
        "How does the respiratory centre know the state of the body?",
      延髄の: "Respiratory centre",
      呼吸中枢: "in the medulla",
      呼吸の筋肉: "Breathing muscles",
      "体の状態をどう知る？": "How does it know the body’s state?",
    },
    "heymans-sensor": {
      "首の頸動脈洞と、心臓の近くの大動脈に注目":
        "Attention to the carotid sinus in the neck and the aorta near the heart",
      頸動脈洞のあたり: "Region of the carotid sinus",
      大動脈のあたり: "Region of the aorta",
    },
    "heymans-reflex": {
      "化学受容器が血液の成分をはかり、呼吸中枢へ知らせる":
        "Chemoreceptors measure the composition of the blood and inform the respiratory centre",
      化学受容器: "Chemoreceptor",
      呼吸中枢: "Respiratory centre",
      呼吸: "Breathing",
      血液の成分をはかる: "Measures the composition of the blood",
    },
    "kuhn-question": {
      "カロテンには、いくつかの種類があるらしい":
        "There seem to be several kinds of carotene",
      カロテン: "Carotene",
      ビタミンAのもと: "Precursor of vitamin A",
      "何種類ある？": "How many kinds?",
    },
    "kuhn-chromatography": {
      "まざった物質を、分けてとり出す（クロマトグラフィー）":
        "Separating and isolating mixed substances (chromatography)",
      まざった物質: "Mixed substances",
      分かれて出てくる: "Come out separated",
    },
    "kuhn-carotenes": {
      "3種類めのカロテンと、8種類の新しいカロテノイド":
        "A third carotene, and eight new carotenoids",
      "3種類めのカロテン（1933年）": "The third carotene (1933)",
      "新しいカロテノイド8種類": "Eight new carotenoids",
    },
    "lawrence-question": {
      "つぶを速くするには、とても高い電圧が必要だった":
        "Making particles fast required a very high voltage",
      原子核: "Nucleus",
      速いつぶほど入りこみやすい: "Faster particles enter more easily",
      "でも、とても高い電圧が必要": "But a very high voltage is needed",
    },
    "lawrence-spiral": {
      "電気と磁石の力で、渦まきのように回しながら速くする":
        "Electric and magnetic forces speed up particles while sending them round in a spiral",
      磁石の力で: "Magnetic force:",
      回る: "goes round",
      電気の力で: "Electric force:",
      速くなる: "speeds up",
    },
    "lawrence-isotopes": {
      "速いつぶを原子にぶつけて、放射性同位体が見つかった":
        "Radioactive isotopes were found by making fast particles strike atoms",
      原子: "Atom",
      放射性同位体が数百種類: "Hundreds of radioactive isotopes",
    },
    "butenandt-question": {
      "ホルモンは、体の中で信号を伝える物質":
        "Hormones are substances that carry signals in the body",
      器官: "Organ",
      細胞: "Cell",
      "ホルモン（信号）": "Hormone (signal)",
      "どんな物質？": "What substance?",
    },
    "butenandt-crystal": {
      ホルモンを純粋な結晶としてとり出す: "Isolating hormones as pure crystals",
      "エストロン（1929年）": "Oestrone (1929)",
      "アンドロステロン（1931年）": "Androsterone (1931)",
    },
    "butenandt-hormones": {
      アンドロステロンからテストステロンを作る:
        "Making testosterone from androsterone",
      アンドロステロン: "Androsterone",
      テストステロン: "Testosterone",
      "1939年、ルジチカも別に同じことをなしとげた":
        "In 1939 Ruzicka independently achieved the same",
    },
    "ruzicka-question": {
      "ゴム、テレビン油、コレステロール。テルペンのなかまは何でできている？":
        "Rubber, turpentine, cholesterol: what is the terpene family built from?",
      ゴム: "Rubber",
      テレビン油: "Turpentine",
      コレステロール: "Cholesterol",
      "どんな部品でできている？": "What units are they built from?",
    },
    "ruzicka-isoprene": {
      "同じ部品「イソプレン」がつながってできている":
        "They are built from the same unit, “isoprene,” joined together",
      "部品「イソプレン」がつながる": "“Isoprene” units join together",
    },
    "ruzicka-ring": {
      "炭素が9個から30個以上つながった大きな環":
        "Large rings of nine to more than thirty carbon atoms",
      炭素9個の環: "Ring of 9 carbons",
      "30個以上の大きな環も": "Rings of more than 30 too",
    },
    "domagk-question": {
      "体の中の細菌をおさえる薬は作れる？":
        "Can a medicine be made that acts against bacteria inside the body?",
      病気を起こす細菌: "Disease-causing bacteria",
      "おさえる薬は？": "A medicine against them?",
    },
    "domagk-dye": {
      赤い染料プロントジルが細菌をおさえた:
        "The red dye prontosil acted against bacteria",
      赤い染料: "Red dye",
      プロントジル: "Prontosil",
      "細菌をおさえる（1932年）": "Acts against bacteria (1932)",
    },
    "domagk-sulfa": {
      プロントジルからサルファ剤のなかまへ:
        "From prontosil to the family of sulfa drugs",
      プロントジル: "Prontosil",
      サルファ剤: "Sulfa drugs",
      多くのサルファ剤の土台になった: "The basis of many sulfa drugs",
    },
    "hevesy-question": {
      "元素は体や植物の中をどう動く？":
        "How do elements move through the body and through plants?",
      "どう動く？": "How do they move?",
    },
    "hevesy-mark": {
      "放射線を出す同位体で、目じるしをつける":
        "Adding a marker with a radioactive isotope",
      ふつうの鉛: "Ordinary lead",
      目じるしの入った鉛: "Lead with a marker",
    },
    "hevesy-trace": {
      "目じるしを追って、物質の動きがわかる":
        "Following the marker reveals how a substance moves",
      目じるしを追いかけると: "Follow the marker and",
      "物質の動きがわかる（1923年〜）": "the movement is revealed (from 1923)",
    },
    "stern-question": {
      "原子はとびとびの状態しかとれない？":
        "Can atoms take only certain separate states?",
      とびとびの状態: "Separate states",
      "実験で確かめられる？": "Can experiment confirm it?",
    },
    "stern-beam": {
      "原子を細い流れ（分子線）にして飛ばす":
        "Atoms are sent out as a narrow stream (a molecular ray)",
      原子を出す: "Source of atoms",
      細いすき間: "Narrow slit",
      "細い流れ（分子線）": "Narrow stream (molecular ray)",
    },
    "stern-split": {
      "銀の原子の流れが、磁場の中で2本に分かれた":
        "The stream of silver atoms split in two in the magnetic field",
      磁石: "Magnet",
      "2本に分かれた（1922年）": "Split in two (1922)",
    },
    "dam-question": {
      "出血がなかなか止まらない。何が足りない？":
        "The bleeding does not readily stop. What is lacking?",
      血がなかなか止まらない: "Bleeding does not readily stop",
      "何が足りない？": "What is lacking?",
    },
    "dam-seed": {
      "麻の実に、血が固まるのに必要な物質がある":
        "Hemp seeds contain a substance needed for blood to clot",
      麻の実: "Hemp seeds",
      ビタミンK: "Vitamin K",
      血が固まるのに必要: "Needed for blood to clot",
    },
    "dam-clot": {
      "ビタミンKがあると、血が固まって出血が止まる":
        "With vitamin K, blood clots and the bleeding stops",
      ビタミンKが足りない: "Too little vitamin K",
      "ビタミンKがある（固まる）": "With vitamin K (clots)",
    },
    "doisy-question": {
      "ビタミンKは、どんな化学物質？": "What chemical substance is vitamin K?",
      ビタミンK: "Vitamin K",
      "どんな形？": "What structure?",
    },
    "doisy-k1k2": {
      "アルファルファのK1と、魚粉のK2":
        "K1 from alfalfa and K2 from fish meal",
      アルファルファから: "From alfalfa",
      魚粉から: "From fish meal",
      "同じようにはたらくが、構造が少しちがう":
        "They act alike but differ slightly in structure",
    },
    "doisy-synthesis": {
      "構造がわかり、人の手で作れるように":
        "With the structure known, it could be made artificially",
      純粋にとり出して: "Isolate it pure and",
      構造を決める: "determine the structure",
      人の手で: "It can be made",
      作れるように: "artificially",
    },
    "erlanger-question": {
      "神経は細い線維のたば。1本1本は同じ？":
        "A nerve is a bundle of fine fibres. Is every fibre the same?",
      "神経の線維のたば（断面）": "Bundle of nerve fibres (cross-section)",
      "みな同じ？": "All the same?",
    },
    "erlanger-scope": {
      オシログラフで神経の電気の信号を見る:
        "Viewing the electrical signals of a nerve with an oscillograph",
      オシログラフの画面: "Oscillograph screen",
      神経: "Nerve",
    },
    "erlanger-speed": {
      太い線維ほど信号を速く伝える: "Thicker fibres carry signals faster",
      速い: "Fast",
      おそい: "Slow",
      太い線維: "Thick fibre",
      細い線維: "Thin fibre",
    },
    "gasser-question": {
      "神経の電気の記録は、なぜ複雑な形になる？":
        "Why does the electrical record of a nerve have a complicated shape?",
      神経の電気の記録: "Electrical record of a nerve",
      "なぜ複雑？": "Why so complicated?",
    },
    "gasser-groups": {
      太さのちがう線維のグループ: "Groups of fibres of different thickness",
      "太い・中くらい・細い線維が、いっしょにたばになっている":
        "Thick, medium and thin fibres are bundled together",
    },
    "gasser-arrive": {
      グループごとに信号のとどく時間がずれる:
        "Signals arrive at different times for each group",
      "時間 →": "Time →",
      "太い（速い）": "Thick (fast)",
      中くらい: "Medium",
      "細い（おそい）": "Thin (slow)",
    },
    "pauli-question": {
      "たくさんの電子は、どう軌道に入っている？":
        "How are many electrons arranged in the orbits?",
      "どう入っている？": "How are they arranged?",
    },
    "pauli-seats": {
      "同じ状態（同じ組の量子数）に、2つの電子は入れない":
        "Two electrons cannot be in the same state (the same set of quantum numbers)",
      "1つの状態に入れる電子は1つだけ（排他原理）":
        "Only one electron per state (exclusion principle)",
    },
    "pauli-nucleus": {
      陽子や中性子にもあてはまる: "It applies to protons and neutrons too",
      "原子核の中の陽子・中性子にもあてはまる":
        "It also applies to the protons and neutrons in the nucleus",
    },
    "virtanen-question": {
      "夏の牧草の栄養を、冬までどう守る？":
        "How can the nutrients of summer grass be kept until winter?",
      夏の牧草: "Summer grass",
      冬: "Winter",
      "栄養は守れる？": "Can the nutrients be kept?",
    },
    "virtanen-acid": {
      "酸を加えて、牧草の中の変化をおさえる":
        "Adding acid checks the changes in the fodder grass",
      "塩酸・硫酸": "Hydrochloric / sulphuric acid",
      タンパク質: "Proteins",
      ビタミン: "Vitamins",
      のこる: "are kept",
      "AIV法（1932年）": "AIV method (1932)",
    },
    "virtanen-milk": {
      "保存した牧草で、一年じゅう栄養のある牛乳":
        "With preserved fodder, nutritious milk all year round",
      春: "Spring",
      夏: "Summer",
      秋: "Autumn",
      冬: "Winter",
      冬でも栄養のある牛乳: "Nutritious milk even in winter",
    },
    "fleming-plate": {
      "細菌を育てている丸い皿にカビが生え、カビのまわりだけ細菌が消えている、という図":
        "A mould has grown on a round dish of bacteria, and the bacteria have vanished only around the mould",
      たまたま生えたカビ: "A mould that grew by chance",
      まわりだけ: "Only around it",
      細菌が消えている: "the bacteria are gone",
      細菌のかたまり: "Colonies of bacteria",
      細菌を育てている皿: "Dish for growing bacteria",
    },
    "fleming-dilute": {
      "カビを育てた液を500倍から800倍にうすめても、細菌がふえるのをおさえた、という図":
        "Even diluted 500 to 800 times, the liquid in which the mould was grown stopped bacteria from multiplying",
      カビを育てた液: "Mould culture liquid",
      うすめる: "Dilute",
      "500〜800倍": "500–800 times",
      細菌が: "Bacteria do",
      ふえない: "not multiply",
      "それほどうすめても、ブドウ球菌がふえるのをおさえた":
        "Even so diluted, it stopped staphylococci from multiplying",
    },
    "fleming-timeline": {
      "1922年にリゾチーム、1928年にカビに気づく、1929年に論文、1938年にオックスフォードで研究が決まる、1941年に人への使用の結果、1945年にノーベル賞、という年表":
        "Timeline: lysozyme in 1922, the mould noticed in 1928, the paper in 1929, research decided at Oxford in 1938, results of use in humans in 1941, Nobel Prize in 1945",
      リゾ: "Lyso-",
      チーム: "zyme",
      カビに: "Mould",
      気づく: "noticed",
      論文: "Paper",
      オックス: "Oxford",
      フォード: "research",
      人への: "Use in",
      使用の結果: "humans",
      ノーベル: "Nobel",
      賞: "Prize",
      "カビに気づいてから、薬になるまで10年あまり":
        "A little over ten years from noticing the mould to a medicine",
    },
    "florey-question": {
      "ペニシリンは本当にくすりになる？":
        "Can penicillin really become a medicine?",
      ペニシリン: "Penicillin",
      くすり: "Medicine",
      "こわれやすく、純粋につくるのがむずかしい":
        "Breaks down easily; hard to produce pure",
    },
    "florey-team": {
      "フローリーとチェインが、科学者のチームをひきいる":
        "Florey and Chain lead a team of scientists",
      フローリー: "Florey",
      チェイン: "Chain",
      "1939年 チームをひきいる": "1939: leading the team",
    },
    "florey-medicine": {
      "ペニシリンが、体の中で細菌をたおす":
        "Penicillin defeats bacteria inside the body",
      "1940年の報告：体の中で細菌をたおすくすり":
        "1940 report: a medicine that defeats bacteria in the body",
    },
    "chain-question": {
      "ペニシリンはこわれやすく、純粋にとり出せなかった":
        "Penicillin breaks down easily and could not be isolated pure",
      ほかの物質とまざったまま: "Still mixed with other substances",
      こわれやすい: "Breaks down easily",
    },
    "chain-purify": {
      "まざった液から、ペニシリンだけをとり出す":
        "Isolating penicillin alone from the mixed liquid",
      "調べなおす（1939年〜）": "Re-investigated (from 1939)",
      純粋なペニシリン: "Pure penicillin",
    },
    "chain-medicine": {
      "くすりとして、多くの量をつくれるように":
        "It could be produced in large quantities as a medicine",
      少し: "A little",
      多くの量をつくれるように: "Produced in large quantities",
      感染症をなおすはたらき: "The power to cure infectious diseases",
    },
    "bridgman-question": {
      "高い圧力をかけると、装置がこわれてしまう":
        "When high pressure is applied, the apparatus breaks",
      "すき間から、もれる・こわれる": "It leaks or breaks at the gap",
      "どうすれば高い圧力に？": "How to reach high pressure?",
    },
    "bridgman-seal": {
      "すき間をふさぐしかけと、外からのささえ":
        "A device that seals the gap, and support from outside",
      ふた: "Plug",
      すき間をふさぐ: "Seals the gap",
      外からささえる: "Supported from outside",
      "もれをなくして、もっと高い圧力へ":
        "No leaks, so still higher pressures",
    },
    "bridgman-pressure": {
      "大気の10万倍までの圧力で、100をこえる物質を調べた":
        "He studied more than 100 substances at pressures up to 100,000 atmospheres",
      大気: "Atmosphere",
      "10万気圧": "100,000 atmospheres",
      "100をこえる": "More than 100",
      物質を調べた: "substances studied",
      "（棒の長さは目安）": "(Bar lengths are a guide only)",
    },
    "muller-question": {
      "突然変異は、何によって起こる？": "What causes mutations?",
      黄色が突然変異: "Yellow = mutation",
      "何で起こる？": "What causes it?",
    },
    "muller-xray": {
      ショウジョウバエにX線をあてる: "Fruit flies are exposed to X-rays",
      X線: "X-rays",
      ショウジョウバエ: "Fruit fly",
    },
    "muller-dose": {
      "X線の量が多いほど、突然変異も多い":
        "The larger the dose of X-rays, the more mutations",
      少ない: "Low",
      中くらい: "Medium",
      多い: "High",
      "X線の量と、突然変異の数（棒の長さは目安）":
        "Dose of X-rays and number of mutations (bar lengths are a guide only)",
    },
    "sumner-question": {
      "酵素だけを、純粋にとり出せるか？":
        "Can an enzyme alone be obtained in pure form?",
      "細胞の中（赤が酵素）": "Inside a cell (red = enzyme)",
      酵素だけを: "The enzyme alone:",
      "とり出せる？": "can it be isolated?",
    },
    "sumner-urease": {
      "ウレアーゼは、尿素をアンモニアと二酸化炭素に分ける":
        "Urease splits urea into ammonia and carbon dioxide",
      尿素: "Urea",
      ウレアーゼ: "Urease",
      アンモニア: "Ammonia",
      二酸化炭素: "Carbon dioxide",
    },
    "sumner-crystal": {
      "豆から酵素の結晶をとり出した（1926年）":
        "He obtained crystals of the enzyme from beans (1926)",
      ある種類の豆: "A kind of bean",
      "結晶＝タンパク質": "Crystals = protein",
      "1926年": "1926",
    },
    "northrop-question": {
      "ウレアーゼのほかの酵素も、結晶にできる？":
        "Can enzymes other than urease be crystallised too?",
      "ウレアーゼ（サムナー）": "Urease (Sumner)",
      "ほかの酵素は？": "Other enzymes?",
    },
    "northrop-pepsin": {
      "消化の酵素ペプシンを結晶にした（1929年）":
        "He crystallised the digestive enzyme pepsin (1929)",
      とり出す前: "Before isolation",
      ペプシンの結晶: "Crystals of pepsin",
      "1929年": "1929",
    },
    "northrop-enzymes": {
      "同じ方法で、ほかの消化の酵素も結晶に。どれもタンパク質":
        "By the same method, other digestive enzymes were crystallised too. All are proteins",
      ペプシン: "Pepsin",
      トリプシン: "Trypsin",
      キモトリプシン: "Chymotrypsin",
      どれもタンパク質: "All are proteins",
    },
    "stanley-question": {
      "ウイルスは、けんび鏡でも見えないほど小さい":
        "Viruses are too small to be seen even under a microscope",
      "見えない…": "Cannot be seen…",
      ウイルスは: "What are viruses",
      "何でできている？": "made of?",
    },
    "stanley-leaves": {
      病気になったタバコの葉をたくさん集める:
        "Collecting a large quantity of diseased tobacco leaves",
      病気になったタバコの葉: "Diseased tobacco leaves",
    },
    "stanley-crystal": {
      "ウイルスを結晶にした。中身はタンパク質とRNA":
        "He crystallised the virus. It is made of protein and RNA",
      "結晶（1935年）": "Crystals (1935)",
      タンパク質: "Protein",
    },
    "appleton-question": {
      "電波が、地球の丸みにそって遠くまで届く？":
        "Do radio waves follow the curve of the Earth and reach far?",
      "なぜ届く？": "Why do they arrive?",
      送る: "Send",
      受ける: "Receive",
    },
    "appleton-reflect": {
      "空の高いところの層で、電波がはね返る":
        "Radio waves are reflected by a layer high in the sky",
      "電子がはなれた層（電離層）": "Layer of freed electrons (ionosphere)",
      地面ぞいの電波: "Wave along the ground",
      空ではね返る電波: "Wave reflected from the sky",
    },
    "appleton-layers": {
      "2つの層の高さ（60マイルと150マイル）":
        "Heights of the two layers (60 miles and 150 miles)",
      地上: "Ground",
      "電離層 約97km（1924年）": "Ionosphere, about 97 km (1924)",
      "アップルトン層 約241km": "Appleton layer, about 241 km",
    },
    "robinson-question": {
      "植物は、どうやってアルカロイドをつくる？":
        "How do plants make alkaloids?",
      植物: "Plant",
      アルカロイド: "Alkaloid",
    },
    "robinson-amino": {
      "アミノ酸が、アルカロイドづくりに大切な役わり":
        "Amino acids play an important part in making alkaloids",
      アミノ酸: "Amino acids",
      アルカロイド: "Alkaloid",
      植物の中で: "Inside the plant",
    },
    "robinson-synthesis": {
      "3つのかんたんな分子から、アルカロイドを組み立てる（1917年）":
        "Building an alkaloid from three simple molecules (1917)",
      "かんたんな分子 3つ": "Three simple molecules",
      アルカロイド: "Alkaloid",
      "1917年": "1917",
    },
    "ccori-question": {
      "糖を使う？たくわえる？": "Use the sugar, or store it?",
      糖: "Sugar",
      使う: "Use",
      たくわえる: "Store",
      "（グリコーゲン）": "(glycogen)",
      "どんな道すじ？": "By what course?",
    },
    "ccori-cycle": {
      "コリ回路：筋肉と肝臓のあいだを糖がめぐる":
        "The Cori cycle: sugar circulates between muscle and liver",
      筋肉: "Muscle",
      肝臓: "Liver",
      "（グリコーゲン）": "(glycogen)",
      乳酸: "Lactic acid",
      ブドウ糖: "Glucose",
    },
    "ccori-testtube": {
      "試験管の中でグリコーゲンをつくる（1938〜1939年）":
        "Making glycogen in a test tube (1938–1939)",
      酵素: "Enzyme",
      グリコーゲン: "Glycogen",
      "1938〜1939年": "1938–1939",
    },
    "houssay-question": {
      "下垂体も、糖の使われ方にかかわる？":
        "Is the pituitary also involved in how sugar is used?",
      脳: "Brain",
      下垂体: "Pituitary",
      糖を使う: "Use of sugar",
    },
    "houssay-pituitary": {
      "下垂体の前の部分（前葉）からホルモンが出る":
        "A hormone is released from the front part of the pituitary (anterior lobe)",
      前葉: "Anterior lobe",
      後葉: "Posterior lobe",
      ホルモン: "Hormone",
    },
    "houssay-balance": {
      "下垂体のホルモンとインスリンが、つりあいをとる":
        "The pituitary hormone and insulin balance each other",
      インスリン: "Insulin",
      前葉のホルモン: "Anterior lobe hormone",
      つりあいで糖を調節: "The balance regulates sugar",
    },
    "blackett-question": {
      宇宙線はいつ霧箱を通るかわからない:
        "Nobody knows when a cosmic ray will pass through the cloud chamber",
      霧箱: "Cloud chamber",
      宇宙線: "Cosmic ray",
      "いつ？": "When?",
    },
    "blackett-counter": {
      "2本の計数管が同時に反応したときだけ写真をとる":
        "A photograph is taken only when two counters respond at the same time",
      計数管: "Counter",
      霧箱: "Cloud chamber",
      "パシャ！": "Click!",
    },
    "blackett-pair": {
      光から電子と陽電子のペアが生まれる:
        "A pair of an electron and a positron is born from light",
      "ガンマ線（光）": "Gamma ray (light)",
      "陽電子（＋）": "Positron (+)",
      "電子（−）": "Electron (−)",
    },
    "tiselius-question": {
      "電気をかけると、電気をおびた粒が動きだす":
        "When electricity is applied, charged particles begin to move",
      "分けられる？": "Can they be separated?",
    },
    "tiselius-move": {
      "電気の強さによって、動く速さがちがう":
        "The speed of movement differs with the strength of the charge",
      速い: "Fast",
      おそい: "Slow",
      "電気泳動（1930年代）": "Electrophoresis (1930s)",
    },
    "tiselius-serum": {
      "血清のタンパク質は、いくつもの種類に分かれた":
        "The proteins of serum separated into several kinds",
      血清のタンパク質はいくつもの種類: "Serum proteins are of several kinds",
      "（色の帯は種類のちがいの目安）":
        "(Coloured bands are a guide to the different kinds)",
    },
    "pmuller-question": {
      虫が病気を広める: "Insects spread disease",
      蚊: "Mosquito",
      シラミ: "Louse",
      マラリア: "Malaria",
      発疹チフス: "Typhus",
      虫がうつす病気: "Diseases passed on by insects",
    },
    "pmuller-search": {
      "4年間ためして DDT にたどりついた":
        "After four years of testing he arrived at DDT",
      虫にふれるだけできく薬をさがす:
        "Searching for an agent that acts on insects by contact",
      "4年間の研究（1935年〜）": "Four years of research (from 1935)",
    },
    "pmuller-effect": {
      "虫によくきいたが、のちに食物連鎖で濃くなる問題もわかった":
        "It worked well against insects, but later it was found to concentrate in the food chain",
      よくきいた: "Worked well",
      "ハエ・シラミ・蚊": "Flies, lice, mosquitoes",
      マラリアをおさえる: "Checks malaria",
      のちの問題: "Later problems",
      食物連鎖で濃くなる: "Concentrates in the food chain",
    },
    "whess-question": {
      "内臓のはたらきは、脳のどこで調整されている？":
        "Where in the brain are the activities of the internal organs regulated?",
      脳: "Brain",
      心臓: "Heart",
      胃: "Stomach",
      肺: "Lungs",
      "どこでまとめている？": "Where are they coordinated?",
    },
    "whess-brain": {
      脳の奥にある間脳: "The interbrain, deep inside the brain",
      間脳: "Interbrain",
      脳の奥: "Deep in the brain",
      "（位置は目安）": "(Position is a guide only)",
    },
    "whess-map": {
      "刺激する場所によって、起きる行動がちがう":
        "Different behaviour results depending on the place stimulated",
      場所A: "Place A",
      身を守る動き: "Defensive movement",
      場所B: "Place B",
      丸くなって眠る: "Curls up to sleep",
      間脳の場所ごとにちがう行動:
        "Different behaviour for each place in the interbrain",
    },
    "giauque-question": {
      "絶対温度0度で、完全な結晶のエントロピーは0になる？":
        "At absolute zero, does the entropy of a perfect crystal become zero?",
      完全な結晶: "Perfect crystal",
      "0度で": "At zero:",
      "ばらばらさ＝0？": "disorder = 0?",
    },
    "giauque-magnet": {
      "磁場をかけてから外すと、温度が下がる":
        "Applying a magnetic field and then removing it lowers the temperature",
      磁場で向きをそろえる: "The field lines them up",
      磁場を外すと温度が下がる: "Remove the field: temperature falls",
    },
    "giauque-cold": {
      "絶対温度1度よりかなり低い温度をつくれた":
        "Temperatures well below one degree absolute were produced",
      "氷がとける（約273度）": "Ice melts (about 273 degrees)",
      "1度": "1 degree",
      "1度よりかなり低い": "Well below 1 degree",
      絶対温度: "Absolute temperature",
      "（目もりは目安）": "(Scale is a guide only)",
    },
    "powell-question": {
      "陽子と中性子を結びつける力を伝える粒はある？":
        "Is there a particle that carries the force binding protons and neutrons?",
      陽子: "Proton",
      中性子: "Neutron",
      "中間子は本当にある？": "Does the meson really exist?",
      湯川の予言: "Yukawa’s prediction",
    },
    "powell-emulsion": {
      "乳剤の中を通った粒が、すじを残す":
        "A particle passing through the emulsion leaves a track",
      写真の乳剤: "Photographic emulsion",
      "すじの長さ＝粒が進んだ道のり":
        "Length of track = distance the particle travelled",
    },
    "powell-pion": {
      "宇宙線が原子核にぶつかって、パイ中間子ができる":
        "A cosmic ray collides with a nucleus and a pi-meson is produced",
      宇宙線: "Cosmic ray",
      原子核: "Nucleus",
      "パイ中間子（1947年）": "Pi-meson (1947)",
    },
    "diels-question": {
      二重結合を2つもつジエン: "A diene, with two double bonds",
      "ジエン（二重結合が2つ）": "Diene (two double bonds)",
      "輪にできる？": "Can it form a ring?",
    },
    "diels-ring": {
      "ジエンともう1つの物質から、炭素6つの輪ができる":
        "A diene and another substance form a ring of six carbons",
      ジエン: "Diene",
      もう1つの物質: "Another substance",
      "炭素6つの輪（1928年）": "Ring of six carbons (1928)",
    },
    "diels-industry": {
      ジエン合成が使われたもの: "Where the diene synthesis was used",
      ジエン合成: "Diene synthesis",
      プラスチック: "Plastics",
      合成ゴム: "Synthetic rubber",
      自然の複雑な物質: "Complicated natural substances",
    },
    "kendall-question": {
      腎臓の上にある副腎: "The adrenal glands, above the kidneys",
      副腎: "Adrenal gland",
      腎臓: "Kidney",
      "何を出している？": "What does it release?",
    },
    "kendall-isolate": {
      "2つの場所で、別々に同じ研究":
        "The same research, independently, in two places",
      ケンダル: "Kendall",
      ロチェスター: "Rochester",
      ライヒシュタイン: "Reichstein",
      チューリッヒ: "Zurich",
      "副腎皮質のホルモンをとり出す（1930年代の半ば）":
        "Isolating the hormones of the adrenal cortex (mid-1930s)",
    },
    "kendall-cortisone": {
      コルチゾンが炎症の治療に使われた:
        "Cortisone was used to treat inflammation",
      コルチゾン: "Cortisone",
      炎症をおさえる: "Suppresses inflammation",
      関節リウマチなど: "Rheumatoid arthritis etc.",
      "1940年代の終わり（ヘンチとともに）": "End of the 1940s (with Hench)",
    },
    "cockcroft-question": {
      "アルファ粒子では、起こせる反応が少なかった":
        "With alpha particles, few reactions could be brought about",
      アルファ粒子: "Alpha particle",
      原子核: "Nucleus",
      起こせる反応はわずか: "Only a few reactions possible",
    },
    "cockcroft-accel": {
      強い電気で陽子を速くする加速器:
        "An accelerator that speeds up protons with strong electricity",
      強い電気の力: "Strong electric force",
      加速器で陽子をどんどん速く:
        "The accelerator makes protons faster and faster",
    },
    "cockcroft-split": {
      "リチウムの原子核が、2つのアルファ粒子に分かれた":
        "The lithium nucleus split into two alpha particles",
      陽子: "Proton",
      リチウム: "Lithium",
      "アルファ粒子×2": "Alpha particles ×2",
    },
    "theiler-question": {
      "黄熱の原因は何？": "What causes yellow fever?",
      黄熱: "Yellow fever",
      "原因は何？": "What is the cause?",
      "どう防ぐ？": "How to prevent it?",
      熱帯で多くの命をうばってきた: "It has taken many lives in the tropics",
    },
    "theiler-virus": {
      "原因は細菌ではなく、とても小さなウイルス":
        "The cause is not a bacterium but a very small virus",
      "細菌？": "Bacterium?",
      ウイルス: "Virus",
      "1927年までにわかった": "Known by 1927",
    },
    "theiler-vaccine": {
      "ウイルスを弱くして、ワクチン17Dに":
        "Weakening the virus to make the vaccine 17D",
      ウイルス: "Virus",
      弱いウイルス: "Weakened virus",
      "17D（もっと弱い）": "17D (still weaker)",
      "1937年、人のワクチンへ": "1937: a vaccine for people",
    },
    "bloch-question": {
      "原子核は小さな磁石。磁場の中で向きがそろう":
        "A nucleus is a tiny magnet; in a magnetic field it lines up",
      磁場の中: "In a magnetic field",
      小さな磁石の向きがそろう: "The tiny magnets line up",
    },
    "bloch-radio": {
      "電波で向きを変え、もどるときに出る電波をとらえる":
        "Radio waves change the orientation; the waves emitted on return are picked up",
      電波をあてる: "Apply radio waves",
      もどるとき電波が出る: "Radio waves emitted on return",
      元素ごとに決まった周波数: "A frequency fixed for each element",
    },
    "bloch-measure": {
      "固体・液体・気体の中の原子核を調べられる":
        "Nuclei in solids, liquids and gases can be examined",
      固体: "Solid",
      液体: "Liquid",
      気体: "Gas",
      "1946年、原子核の磁気を正確に測る方法":
        "1946: a precise method for measuring nuclear magnetism",
    },
    "amartin-question": {
      "紙にしずくを落とすと、物質ごとに広がり方がちがう":
        "A drop on paper: each substance spreads differently",
      "しずくの模様（色は目安）": "Pattern of the drop (colours are a guide)",
    },
    "amartin-separate": {
      "進む速さのちがいで、まざった物質が分かれる":
        "Mixed substances separate by their different speeds of travel",
      はじめ: "Start",
      進む向き: "Direction of travel",
    },
    "amartin-gas": {
      "クロマトグラフィーは、気体を使う方法にも広がった":
        "Chromatography was extended to a method using gas",
      紙や液体で分ける: "Separating with paper or liquid",
      気体を使って分ける: "Separating with gas",
      "1940年代 → のちに気体の方法も": "1940s → later, a gas method too",
    },
    "waksman-question": {
      "土の中の微生物に、結核菌をおさえるものはいる？":
        "Is there a soil microorganism that checks the tuberculosis bacterium?",
      土の中の微生物: "Microorganisms in the soil",
      "結核菌をおさえるものは？": "One that checks the TB bacterium?",
    },
    "waksman-soil": {
      "ストレプトマイセスが、結核菌がふえるのをおさえた":
        "Streptomyces held back the growth of the tuberculosis bacterium",
      ストレプトマイセス: "Streptomyces",
      結核菌: "Tuberculosis bacterium",
      "1939年から、土の微生物を順に調べた":
        "From 1939: soil microorganisms examined one by one",
    },
    "waksman-medicine": {
      ストレプトマイシンが結核のくすりに:
        "Streptomycin becomes a medicine for tuberculosis",
      ストレプトマイシン: "Streptomycin",
      "1943年、結核にきく最初の抗生物質":
        "1943: the first antibiotic effective against tuberculosis",
    },
    "zernike-question": {
      "すき通ったものを通ると、光の波が少しずれる":
        "Passing through a transparent object shifts the light wave slightly",
      すき通ったもの: "Transparent object",
      波がずれる: "The wave shifts",
    },
    "zernike-phase": {
      "2つの光を重ねると、強めあったり打ち消しあったりする":
        "Combining the two beams makes them reinforce or cancel",
      "2つの光を重ねる": "Combine the two beams",
      明るく: "Brighter",
      暗く: "Darker",
    },
    "zernike-cell": {
      "すき通った細胞が、くっきり見える": "A transparent cell is seen clearly",
      ふつうの顕微鏡: "Ordinary microscope",
      位相差顕微鏡: "Phase contrast microscope",
    },
    "staudinger-question": {
      "分子はどこまで大きくなれる？": "How large can a molecule become?",
    },
    "staudinger-chain": {
      小さな分子が長い鎖のようにつながる:
        "Small molecules link together like a long chain",
      "長い鎖＝高分子（ポリマー）": "Long chain = macromolecule (polymer)",
    },
    "staudinger-plastic": {
      "高分子の考えが、合成素材の土台になった":
        "The idea of macromolecules became the foundation for synthetic materials",
      プラスチック: "Plastics",
      ゴム: "Rubber",
      セルロース: "Cellulose",
      どれも高分子の研究につながる: "All connected with research on macromolecules",
    },
    "krebs-question": {
      "栄養は細胞の中で、どうやってエネルギーになる？":
        "How do nutrients become energy inside the cell?",
      栄養: "Nutrients",
      エネルギー: "Energy",
    },
    "krebs-cycle": {
      "いくつもの段階をへて、ぐるっと回る回路":
        "A cycle that goes round through a number of stages",
      クエン酸回路: "Citric acid cycle",
    },
    "krebs-atp": {
      "回路でできた物質は、最後にATPになる":
        "Substances formed in the cycle finally become ATP",
      回路: "Cycle",
      "細胞の中のエネルギーのもと（1937年）":
        "The source of energy inside the cell (1937)",
    },
    "lipmann-question": {
      "回路の大切な一歩を進める物質が、まだ見つかっていない":
        "The substance that carries forward a key step of the cycle is not yet found",
      クエン酸回路: "Citric acid cycle",
      足りない物質: "Missing substance",
    },
    "lipmann-coa": {
      "補酵素Aとタンパク質がいっしょになって、酵素としてはたらく":
        "Coenzyme A and a protein join to act as an enzyme",
      補酵素A: "Coenzyme A",
      タンパク質: "Protein",
      酵素: "Enzyme",
      反応の大切な一歩を進める: "Carries forward a key step of the reaction",
    },
    "born-question": {
      "水素の原子は説明できたが、複雑な原子はまだ説明できない":
        "The hydrogen atom was explained, but complex atoms were not yet",
      "水素：説明できた": "Hydrogen: explained",
      "複雑な原子：まだ": "Complex atoms: not yet",
    },
    "born-matrix": {
      "数をたてと横にならべた「行列」で、原子の中のようすを表す":
        "A “matrix” of numbers in rows and columns describes what happens in the atom",
      "行列力学（ハイゼンベルク・ボルン・ヨルダン）":
        "Matrix mechanics (Heisenberg, Born, Jordan)",
    },
    "born-probability": {
      "電子がどこにいるかは、確率（見こみ）で予測する":
        "Where the electron is, is predicted as a probability",
      点が多いところ: "Where the dots are dense",
      "＝見つかる確率が高い": "= high probability of finding it",
      "「確実に」ではなく": "Not “with certainty”",
      "「確率で」予測する": "but “as a probability”",
    },
    "bothe-counter": {
      "計数管は、粒子が通ると電気の信号を出す":
        "A counter tube gives an electrical signal when a particle passes",
      "パルス（信号）": "Pulse (signal)",
      粒子: "Particle",
    },
    "bothe-coincidence": {
      "2本の計数管が同時に反応したときだけ記録する":
        "A record is made only when both counter tubes respond together",
      "同時？": "Together?",
      "1つ記録": "One count",
    },
    "bothe-cosmic": {
      "計数管をならべると、決まった向きに進む粒子だけを数えられる":
        "Lined-up counter tubes count only particles travelling in a given direction",
      まっすぐ通った粒子: "Particle passing straight through",
      "→ 3本とも同時に反応": "→ all three respond together",
      ななめの粒子: "Slanting particle",
      "→ 数えない": "→ not counted",
    },
    "pauling-question": {
      "原子どうしは、どうやって結びついて分子になる？":
        "How do atoms bond together to form molecules?",
      原子: "Atom",
      "どうやって結びつく？": "How do they bond?",
    },
    "pauling-bond": {
      "2つの原子が電子を2個分けあって結びつく":
        "Two atoms bond by sharing two electrons",
      "電子2個を分けあう（化学結合）": "Sharing two electrons (chemical bond)",
    },
    "pauling-helix": {
      "タンパク質の基本の部品「αヘリックス（らせん）」":
        "The “alpha helix,” a basic building block of proteins",
      "αヘリックス（らせん）・1951年に発表": "Alpha helix; published in 1951",
    },
    "enders-question": {
      "ウイルスは生きた細胞の中でしかふえない。実験室でふやせる？":
        "Viruses multiply only in living cells. Can they be grown in the laboratory?",
      ウイルス: "Virus",
      実験室: "Laboratory",
      ふやせないと考えられていた: "Thought impossible to grow",
    },
    "enders-culture": {
      "人の組織を育てた培養の中で、ウイルスをふやす":
        "Growing the virus in cultures of human tissue",
      "組織の培養（細胞）の中でふえる": "It multiplies in the tissue culture (cells)",
    },
    "enders-vaccine": {
      "1949年の成功が、ポリオのワクチンへの一歩になった":
        "The success of 1949 was a step towards a polio vaccine",
      "1949年 培養に成功": "1949: successful culture",
      ポリオのワクチンへ: "Towards a polio vaccine",
    },
    "lamb-question": {
      "スペクトルの線をよく見ると、何本かに分かれていた":
        "Looked at closely, the spectral lines were split into several",
      "1本に見える線が、近くの何本かに分かれている":
        "A line that looks single is split into several close lines",
    },
    "lamb-levels": {
      "ディラックの理論では、2つの段はぴったり同じ高さ":
        "In Dirac’s theory the two levels are at exactly the same height",
      "2つの段が同じ高さ（1つに見える）":
        "Two levels at the same height (they look like one)",
      ディラックの理論: "Dirac’s theory",
    },
    "lamb-shift": {
      "測ってみると、2つの段はほんの少しずれていた（ラムシフト）":
        "When measured, the two levels were very slightly apart (the Lamb shift)",
      ずれ: "Shift",
      "ラムシフト（1947年）": "Lamb shift (1947)",
      "1つのはずの段が、ほんの少しちがう2つだった":
        "The level that should be one was two, very slightly different",
    },
    "theorell-question": {
      "酵素は反応を速める。酸化を助ける酵素のつくりは？":
        "Enzymes speed up reactions. How are the oxidation enzymes built?",
      物質: "Substance",
      "酵素（反応を速める）": "Enzyme (speeds up the reaction)",
      酸化: "Oxidation",
    },
    "theorell-split": {
      "黄色い酵素を、補酵素とタンパク質の2つに分け、また元にもどせた":
        "The yellow enzyme was split into coenzyme and protein, and put back together",
      黄色い酵素: "Yellow enzyme",
      補酵素: "Coenzyme",
      色のないタンパク質: "Colourless protein",
    },
    "theorell-iron": {
      "酵素の中の鉄の原子が、電子を運ぶ":
        "Iron atoms in enzymes carry electrons",
      "鉄（Fe）が電子を受けわたす": "Iron (Fe) passes electrons on",
    },
    "vigneaud-question": {
      "硫黄（S）は、生き物の体の物質の中で大切な役わりをしている":
        "Sulphur (S) plays an important role in the substances of living bodies",
      "硫黄：体をつくる物質や、体の中の変化に大切":
        "Sulphur: important in the body’s substances and its chemical changes",
    },
    "vigneaud-chain": {
      "ホルモンは、アミノ酸がつながった鎖。どんな順にならんでいる？":
        "A hormone is a chain of amino acids. In what order are they arranged?",
      "アミノ酸の鎖（黄色は硫黄をふくむもの・イメージ）":
        "Chain of amino acids (yellow = containing sulphur; illustrative)",
    },
    "vigneaud-synth": {
      "ならび方を明らかにして、人工でつくることに成功した":
        "He worked out the sequence and succeeded in making it artificially",
      "1953年": "1953",
      ならび方がわかる: "Sequence known",
      人工でつくる: "Made artificially",
      オキシトシン: "Oxytocin",
    },
    "cournand-question": {
      "心臓の中を、体の外から直接測ることはできなかった":
        "The inside of the heart could not be measured directly from outside the body",
      "心臓の中の圧力や酸素の量は？":
        "Pressure and oxygen content inside the heart?",
    },
    "cournand-catheter": {
      "細い管（カテーテル）を血管から心臓まで入れる":
        "A thin tube (catheter) is passed through a blood vessel into the heart",
      "カテーテル（細い管）": "Catheter (thin tube)",
    },
    "cournand-measure": {
      "心臓から肺へ向かう血の、圧力と酸素の量を測る":
        "Measuring the pressure and oxygen content of blood going from heart to lungs",
      肺: "Lungs",
      "とちゅうで、血の圧力・酸素の量を測る":
        "On the way: measure blood pressure and oxygen content",
    },
    "hinshelwood-question": {
      "化学反応では、原子や分子が組みかわって新しい組み合わせができる":
        "In a chemical reaction, atoms and molecules rearrange into new combinations",
      "組みかわって、新しい分子ができる": "They rearrange to form new molecules",
    },
    "hinshelwood-chain": {
      "反応でできた分子が次の反応を起こし、つぎつぎにつながる（連鎖反応）":
        "Molecules formed in one reaction set off the next, on and on (chain reaction)",
      "連鎖反応：反応がつぎつぎにつながる":
        "Chain reaction: one reaction leads on to the next",
    },
    "hinshelwood-h2o": {
      "理論の結果が、水素と酸素の反応の観察と合っていた":
        "The theoretical results agreed with observations of the hydrogen–oxygen reaction",
      理論: "Theory",
      観察: "Observation",
      水素と酸素の反応: "Reaction of hydrogen and oxygen",
    },
    "shockley-question": {
      "小さな信号を大きくする（増幅）。真空管のかわりに半導体は使える？":
        "Making a small signal larger (amplification). Can semiconductors replace vacuum tubes?",
      増幅する部品: "Amplifying component",
      "真空管 → 半導体？": "Vacuum tube → semiconductor?",
      小さな信号: "Small signal",
      大きな信号: "Large signal",
    },
    "shockley-semi": {
      "半導体は、電気を通す物質と通さない物質の中間の性質をもつ":
        "A semiconductor lies midway between conductors and non-conductors",
      "電気を通す（導体）": "Conducts (conductor)",
      "中間（半導体）": "Midway (semiconductor)",
      "通さない（絶縁体）": "Does not conduct (insulator)",
    },
    "shockley-transistor": {
      "1947年、半導体の増幅器ができ、トランジスタと名づけられた":
        "1947: a semiconductor amplifier was built and named the transistor",
      トランジスタ: "Transistor",
      "1947年・半導体の増幅器": "1947: semiconductor amplifier",
    },
    "bovet-question": {
      "ヒスタミンが受け手にとりつくと、アレルギーの反応が起こる":
        "When histamine attaches to its receptor, an allergic reaction occurs",
      ヒスタミン: "Histamine",
      "とりつくと、アレルギーの反応": "Attaches → allergic reaction",
    },
    "bovet-block": {
      "抗ヒスタミン薬が受け手をふさぎ、ヒスタミンがとりつけない":
        "The antihistamine blocks the receptor so histamine cannot attach",
      抗ヒスタミン薬がふさぐ: "Blocked by the antihistamine",
      "1937年・はじめての抗ヒスタミン薬": "1937: the first antihistamine",
    },
    "bovet-more": {
      "ほかにも、信号を伝える物質のはたらきをふさぐ物質をつくった":
        "He also made other substances that block signal substances",
      いろいろな信号の物質をふさぐ: "Blocking various signal substances",
    },
    "todd-question": {
      "ヌクレオチドは、リン酸・糖・塩基からできている":
        "A nucleotide is made of phosphate, sugar and base",
      リン酸: "Phosphate",
      糖: "Sugar",
      塩基: "Base",
      "DNA・RNA の部品（ヌクレオチド）":
        "Building block of DNA and RNA (nucleotide)",
    },
    "todd-split": {
      "化学の方法で、ヌクレオチドをばらばらに分けて調べる":
        "Breaking nucleotides apart by chemical methods to examine them",
      リン酸: "Phosphate",
      糖: "Sugar",
      塩基: "Base",
      "化学の方法で分ける（1940年ごろから）":
        "Separated by chemical methods (from about 1940)",
    },
    "todd-compare": {
      "分けた部分を、組み立て方がわかっている物質とくらべる":
        "Comparing the separated parts with substances of known construction",
      分けた部分: "Separated part",
      つくり方がわかって: "Substance of known",
      いる物質: "construction",
      "くらべて、つくりを明らかにする": "Compare to work out the structure",
    },
    "yang-mirror": {
      "右と左を入れかえた「鏡の世界」でも、同じ法則が成り立つ？":
        "Do the same laws hold in a “mirror world” with right and left swapped?",
      鏡: "Mirror",
      ほんとうの世界: "The real world",
      鏡の世界: "The mirror world",
    },
    "yang-weak": {
      "弱い力（弱い相互作用）では、右と左の対称性がやぶられている":
        "In the weak force (weak interaction), left–right symmetry is violated",
      "これまでの考え：同じ": "Earlier view: the same",
      "弱い力：ちがう": "Weak force: different",
      "1956年・楊振寧と李政道の理論": "1956: the theory of Yang and Lee",
    },
    "yang-cobalt": {
      "コバルトのベータ崩壊で、電子の飛ぶ向きを測って確かめた":
        "Confirmed by measuring the direction of electrons in the beta decay of cobalt",
      "電子は、ある向きに": "More electrons flew",
      多く飛んだ: "in one direction",
    },
    "beadle-question": {
      "遺伝子と酵素は、どうかかわっている？":
        "How are genes and enzymes related?",
      遺伝子: "Gene",
      酵素: "Enzyme",
    },
    "beadle-xray": {
      "カビに X 線を当てて、遺伝子に変化を起こす":
        "Exposing the mould to X-rays to cause changes in its genes",
      "X 線": "X-rays",
      "カビ（ニューロスポラ）": "Mould (Neurospora)",
    },
    "beadle-enzyme": {
      "それぞれの酵素は、それぞれ決まった遺伝子に対応する":
        "Each enzyme corresponds to its own particular gene",
      遺伝子: "Gene",
      酵素: "Enzyme",
    },
    "cherenkov-question": {
      "水の中では、光は真空の中よりおそく進む":
        "In water, light travels more slowly than in a vacuum",
      真空: "Vacuum",
      水: "Water",
      水の中の光はおそい: "Light is slower in water",
    },
    "cherenkov-blue": {
      "水の中の放射線を出す物質のまわりに、青い光が見えた":
        "Blue light was seen around a radioactive substance in water",
      青っぽい光: "Bluish light",
      "（1934年）": "(1934)",
    },
    "cherenkov-wave": {
      "光より速い粒子のあとに、引き波のような光ができる":
        "Behind a particle faster than light, light forms like a ship’s wake",
      粒子: "Particle",
      引き波のような光: "Light like a wake",
    },
    "sanger-question": {
      "タンパク質はアミノ酸のくさり。どんな順番でならんでいる？":
        "A protein is a chain of amino acids. In what order are they arranged?",
      "アミノ酸がどんな順番でならんでいる？":
        "In what order are the amino acids arranged?",
    },
    "sanger-cut": {
      "酸で小さな部分に切り、より分けて調べる":
        "Cut into small pieces with acid, then sorted and examined",
      "酸で切って、電気泳動・クロマトグラフィーでより分ける":
        "Cut with acid; sorted by electrophoresis and chromatography",
    },
    "sanger-chains": {
      "インスリンの2本のくさりのならび方と、つながり方がわかった":
        "The sequences of insulin’s two chains and how they are joined became known",
      "2本のくさりと、そのつながり（1955年）・イメージ":
        "The two chains and their links (1955); illustrative",
    },
    "heyrovsky-question": {
      "液の中に、どんな物質がどれだけとけている？":
        "Which substances are dissolved in the liquid, and how much?",
      "何が、どれだけ入っている？": "What is in it, and how much?",
    },
    "heyrovsky-mercury": {
      "2つの電極の1つに、水銀がしたたる電極を使う":
        "One of the two electrodes is a dropping mercury electrode",
      水銀がしたたる電極: "Dropping mercury electrode",
      "もう1つの電極": "The other electrode",
    },
    "heyrovsky-curve": {
      "決まった電圧で電流が急にふえ、ふえる高さが量を示す":
        "At a fixed voltage the current rises sharply; the height shows the amount",
      物質ごとに決まった電圧: "Voltage fixed for each substance",
      "高さ＝量": "Height = amount",
      電圧: "Voltage",
      電流: "Current",
    },
    "kornberg-question": {
      "DNA は、どの酵素がつくる？": "Which enzyme makes DNA?",
      "どの酵素がつくる？": "Which enzyme makes it?",
    },
    "kornberg-bacteria": {
      "細菌を調べて、酵素を取り出す": "Studying bacteria and isolating the enzyme",
      DNAポリメラーゼ: "DNA polymerase",
      細菌: "Bacteria",
    },
    "kornberg-copy": {
      "もとの DNA を手本に、部品から写しをつくる":
        "Using the original DNA as a template, a copy is built from the parts",
      酵素: "Enzyme",
      "手本の DNA": "Template DNA",
      できていく写し: "Copy being made",
      "部品（ヌクレオチド）": "Parts (nucleotides)",
    },
    "ochoa-question": {
      "DNA と RNA は、どうやってつくられる？": "How are DNA and RNA made?",
      "DNA・RNA": "DNA and RNA",
      "どの酵素がつくる？": "Which enzyme makes them?",
    },
    "ochoa-bacteria": {
      細菌を調べる: "Studying bacteria",
      細菌を調べた: "He studied bacteria",
    },
    "ochoa-enzyme": {
      "部品（ヌクレオチド）をつなげる酵素":
        "An enzyme that links the parts (nucleotides)",
      酵素: "Enzyme",
      ばらばらの部品: "Separate parts",
      つながった部品: "Linked parts",
    },
    "burnet-question": {
      "体は「自分」と「自分でないもの」をどう見分ける？":
        "How does the body tell “self” from “non-self”?",
      自分: "Self",
      自分でない: "Non-self",
      "生まれつき？ それとも、あとから身につける？":
        "Inborn? Or acquired later?",
    },
    "burnet-fetus": {
      "見分ける力は、おなかの中にいるあいだに身につく":
        "The ability to distinguish is acquired while in the womb",
      "おなかの中（胎児）": "In the womb (fetus)",
      生まれる: "Birth",
      生まれたあと: "After birth",
      "ここで「自分」を覚える": "“Self” is learned here",
    },
    "burnet-transplant": {
      "考えはメダワーの実験で確かめられ、移植の研究につながった":
        "The idea was confirmed by Medawar’s experiments and led to transplant research",
      バーネットの考え: "Burnet’s idea",
      "（1949年）": "(1949)",
      メダワーが確かめる: "Confirmed by Medawar",
      胎児どうしの移植: "Transplants between fetuses",
      "→ 臓器移植にとって大切な結果":
        "→ an important result for organ transplantation",
    },
    "glaser-cloud": {
      "霧箱では、粒子の通り道が見える":
        "In a cloud chamber the paths of particles can be seen",
      "ウィルソンの霧箱（粒子の通り道が見える）":
        "Wilson’s cloud chamber (particle paths are visible)",
    },
    "glaser-liquid": {
      "ふっとう寸前の液体の中を、電気をもった粒子が通る":
        "A charged particle passes through a liquid on the verge of boiling",
      ふっとう寸前の液体: "Liquid on the verge of boiling",
      電気をもった粒子: "Charged particle",
    },
    "glaser-bubbles": {
      "圧力を下げると、通り道にそって泡ができる":
        "When the pressure is lowered, bubbles form along the path",
      "圧力を下げると泡ができ、写真にとる":
        "Lower the pressure, bubbles form, and they are photographed",
    },
    "bekesy-ear": {
      "音は耳の中で振動になり、電気の信号になって脳へ伝わる":
        "In the ear, sound becomes vibration, then an electrical signal sent to the brain",
      音の波: "Sound wave",
      膜と骨の振動: "Vibration of membranes and bones",
      電気の信号: "Electrical signal",
      脳: "Brain",
      "まんなかの「振動」のしくみは？":
        "How does the “vibration” in the middle work?",
    },
    "bekesy-microscope": {
      "けんび鏡と、続けてとった写真で、膜の振動を調べる":
        "Studying the membrane’s vibration with a microscope and rapid-sequence photographs",
      けんび鏡: "Microscope",
      続けてとった写真: "Photographs in rapid succession",
    },
    "bekesy-cochlea": {
      うずまき管の中のはたらきを明らかにした:
        "He clarified what happens inside the cochlea",
      "耳のおくの「うずまき管」": "The “cochlea,” deep in the ear",
    },
    "calvin-question": {
      "植物は光のエネルギーで、水と二酸化炭素から炭水化物をつくる":
        "Plants use light energy to make carbohydrates from water and carbon dioxide",
      光: "Light",
      "水 ＋ 二酸化炭素": "Water + carbon dioxide",
      炭水化物: "Carbohydrate",
      "炭素は、どんな道すじを通る？": "What path does the carbon follow?",
    },
    "calvin-tracer": {
      "放射性の炭素を目じるしにして、緑の藻の中を追いかける":
        "Tracing through green algae with radioactive carbon as a marker",
      "1つの細胞の緑の藻": "Single-celled green algae",
      クロマトグラフィーで分ける: "Separated by chromatography",
      "● 放射性の炭素（目じるし）": "● Radioactive carbon (marker)",
    },
    "calvin-phosphorus": {
      "炭水化物ができるとちゅうで、リンをふくむ物質が大切なはたらきをする":
        "On the way to carbohydrate, phosphorus-containing substances play an important part",
      二酸化炭素: "Carbon dioxide",
      リンをふくむ物質: "Phosphorus-containing substances",
      炭水化物: "Carbohydrate",
      とちゅうの道すじがわかった: "The path in between became known",
    },
    "hofstadter-question": {
      "原子核の中は、どうなっている？": "What is it like inside the nucleus?",
      "まんなかの原子核の中のようすは？":
        "What is inside the nucleus at the centre?",
    },
    "hofstadter-beam": {
      "加速器から電子をぶつけ、はね返り方を調べる":
        "Electrons from an accelerator are fired in and their scattering is examined",
      加速器: "Accelerator",
      電子: "Electron",
      原子核: "Nucleus",
      はね返り方を調べる: "Examine how they bounce off",
    },
    "hofstadter-inside": {
      "原子核や陽子・中性子の中にも、つくりがあった":
        "Nuclei, protons and neutrons also had an internal structure",
      "どこも同じ？": "The same throughout?",
      中につくりがある: "There is an internal structure",
    },
    "mossbauer-levels": {
      "原子核のエネルギーは決まった段にしかなく、段を移るときにガンマ線が出入りする":
        "A nucleus has only fixed energy levels; gamma rays are emitted or absorbed when it moves between them",
      原子核のエネルギーの段: "Energy levels of the nucleus",
      ガンマ線: "Gamma ray",
    },
    "mossbauer-recoil": {
      "気体では、ガンマ線を出すと原子が反動ではね返る":
        "In a gas, an atom recoils when it emits a gamma ray",
      反動: "Recoil",
      気体の中の原子: "Atom in a gas",
    },
    "mossbauer-crystal": {
      "結晶の中にうめこむと、反動がなくなる":
        "Embedded in a crystal, the recoil disappears",
      "結晶の中の原子（反動なし）": "Atom in a crystal (no recoil)",
    },
    "dna-parts": {
      "DNAは糖とリン酸と4種類の塩基A・T・G・Cからできている。AとTの量、GとCの量はほぼ同じとわかっていたが、立体の形はわかっていなかった、という図":
        "Diagram: DNA is made of sugar, phosphate and four bases, A, T, G and C. The amounts of A and T, and of G and C, were known to be almost equal, but the three-dimensional shape was not known",
      "4種類の塩基": "Four kinds of bases",
      "量をはかると…": "Measuring the amounts…",
      "シャルガフ（1949年）": "Chargaff (1949)",
      "立体の形は？": "The 3-D shape?",
      "どうやってコピーする？": "How is it copied?",
    },
    "dna-helix": {
      "2本のくさりがらせんにからみあい、内がわでAはTと、GはCと対になって結びつく、という二重らせんの図":
        "Diagram of the double helix: two chains wind around each other, and on the inside A pairs with T and G with C",
      二重らせん: "Double helix",
      "（くさりは糖とリン酸）": "(chains: sugar and phosphate)",
      ほどいて横から見ると: "Unwound and seen from the side",
      "AはTと、GはCと、かならず対になる":
        "A always pairs with T, and G with C",
    },
    "dna-copy": {
      "2本のくさりがファスナーのように開き、それぞれのくさりに決まった相手の塩基がついて、もとと同じDNAが2つできる、という図":
        "Diagram: the two chains open like a zip, each picks up its fixed partner bases, and two DNA molecules identical to the original are formed",
      もとのDNA: "Original DNA",
      開く: "Opens",
      コピー1: "Copy 1",
      コピー2: "Copy 2",
      "こい色＝もとのくさり、うすい色＝新しくついた塩基":
        "Dark = original chain; light = newly added bases",
      "相手が決まっているから、同じものが2つできる":
        "Because the partners are fixed, two identical copies result",
    },
    "kendrew-question": {
      "筋肉の細胞で酸素をたくわえるタンパク質、ミオグロビン":
        "Myoglobin, the protein that stores oxygen in muscle cells",
      筋肉の細胞: "Muscle cell",
      ミオグロビン: "Myoglobin",
      酸素をたくわえる: "Stores oxygen",
      "原子はどうならんでいる？": "How are the atoms arranged?",
    },
    "kendrew-steps": {
      "1957年に立体の模型、1960年にほぼ全体の構造":
        "1957: a three-dimensional model; 1960: almost the whole structure",
      "1957年": "1957",
      立体の模型: "3-D model",
      "1960年": "1960",
      ほぼ全体の構造: "Almost the whole structure",
    },
    "kendrew-first": {
      "タンパク質の原子のならびを、はじめて明らかにした":
        "The arrangement of atoms in a protein worked out for the first time",
      "タンパク質の原子のならびが、はじめてわかった":
        "The atomic arrangement of a protein known for the first time",
    },
    "landau-cold": {
      "とても冷やすと、ヘリウムはまさつなく流れる「超流動」になる":
        "Cooled very far, helium becomes “superfluid” and flows without friction",
      絶対零度の少し上: "Just above absolute zero",
      "まさつなく流れる（超流動）": "Flows without friction (superfluid)",
    },
    "landau-quasi": {
      "音の振動やうずを「準粒子」として考える":
        "Thinking of sound vibrations and vortices as “quasiparticles”",
      音の振動: "Sound vibration",
      うず: "Vortex",
      "どちらも「準粒子」と考える": "Both treated as “quasiparticles”",
    },
    "landau-liquids": {
      "2種類の量子液体の理論をつくった":
        "He developed theories of two kinds of quantum liquid",
      ボース型: "Bose-type",
      の量子液体: "quantum liquid",
      ヘリウム4: "Helium-4",
      "1941〜1947年": "1941–1947",
      フェルミ型: "Fermi-type",
      ヘリウム3: "Helium-3",
      "1956〜1958年": "1956–1958",
    },
    "perutz-question": {
      "酸素を運ぶタンパク質、ヘモグロビンの形は？":
        "What is the shape of haemoglobin, the protein that carries oxygen?",
      ヘモグロビン: "Haemoglobin",
      酸素: "Oxygen",
      "どんな形をしている？": "What shape does it have?",
    },
    "perutz-xray": {
      "結晶に X 線を当て、できた模様を写真にとる":
        "X-rays are directed at a crystal and the pattern is photographed",
      "X 線": "X-rays",
      結晶: "Crystal",
      写真の模様: "Pattern on the photograph",
    },
    "perutz-map": {
      "模様から、ヘモグロビンの形の地図をえがいた":
        "From the patterns he drew a map of the shape of haemoglobin",
      "ヘモグロビンの形（1959年）": "The shape of haemoglobin (1959)",
    },
    "eccles-cells": {
      "神経細胞から神経細胞へ、信号はどう伝わるのか":
        "How do signals pass from nerve cell to nerve cell?",
      神経細胞: "Nerve cell",
      つぎの神経細胞: "Next nerve cell",
      "つなぎ目（シナプス）": "Junction (synapse)",
    },
    "eccles-electrode": {
      "とても細い電極を神経細胞に入れて、電気の小さな変化を記録する":
        "A very fine electrode in a nerve cell records tiny electrical changes",
      小さな電気の変化: "Tiny electrical change",
      神経細胞に細い電極: "Fine electrode in a nerve cell",
    },
    "eccles-balance": {
      "興奮させるシナプスとおさえるシナプスの、どちらが多いかで決まる":
        "It is decided by whether exciting or inhibiting synapses predominate",
      "＋が多い": "More +",
      "→ 興奮する": "→ excited",
    },
    "jensen-electron": {
      "電子は、決まった数の入る「殻」に分かれている":
        "Electrons are arranged in “shells,” each holding a fixed number",
      電子の殻: "Electron shells",
    },
    "jensen-stable": {
      "ある数の核子をもつ原子核は、とくに安定":
        "Nuclei with certain numbers of nucleons are especially stable",
      "核子（陽子と中性子）の数によって、とくに安定な原子核がある":
        "Depending on the number of nucleons (protons and neutrons), some nuclei are especially stable",
    },
    "jensen-shells": {
      "原子核の中の核子も、エネルギーのちがう殻に分かれている":
        "Nucleons in the nucleus are also arranged in shells of different energy",
      エネルギー高い: "Higher energy",
      低い: "Lower",
      "原子核の殻のモデル（1949年）": "Nuclear shell model (1949)",
    },
    "natta-chain": {
      "プラスチックは、小さな分子が長くつながったもの":
        "Plastics are small molecules linked into long chains",
      小さな分子が長いくさりのようにつながる:
        "Small molecules link together like a long chain",
    },
    "natta-catalyst": {
      "触媒を使って、くさりをつくる": "Building the chain with a catalyst",
      触媒: "Catalyst",
      "チーグラーの方法を、ナッタがさらに発展させた":
        "Natta developed Ziegler’s method further",
    },
    "natta-order": {
      "くさりの部品の向きがそろうと、ゴムや布のような材料ができる":
        "When the units of the chain are aligned, rubber-like and textile-like materials result",
      部品の向きがそろったくさり: "Chain with aligned units",
      "→ ゴムや布のような材料に": "→ rubber-like and textile-like materials",
    },
    "wigner-nucleus": {
      "原子核は陽子と中性子（核子）でできている":
        "The nucleus is made of protons and neutrons (nucleons)",
      陽子: "Proton",
      中性子: "Neutron",
      "まとめる力？": "Force holding them together?",
    },
    "wigner-range": {
      "核子をまとめる力は、近いととても強く、はなれるととても弱い":
        "The force holding nucleons together is very strong up close and very weak apart",
      "近い → とても強い": "Close → very strong",
      "はなれる → とても弱い": "Apart → very weak",
    },
    "wigner-same": {
      "核子どうしの力は、陽子でも中性子でも同じ":
        "The force between nucleons is the same for protons and neutrons",
      陽子と陽子: "Proton and proton",
      中性子と中性子: "Neutron and neutron",
      陽子と中性子: "Proton and neutron",
      "＝ 同じ力": "= the same force",
    },
    "ziegler-catalyst": {
      "触媒は反応をはやめるが、できあがったものの一部にはならない":
        "A catalyst speeds up the reaction but does not become part of the product",
      アルミニウムの触媒: "Aluminium catalyst",
      "できたくさり（触媒は入らない）": "Finished chain (no catalyst in it)",
    },
    "ziegler-step": {
      "分子がくさりとアルミニウムのあいだに入りこみ、くさりが1つずつのびる":
        "A molecule slips in between chain and aluminium; the chain grows one unit at a time",
      "あたらしい分子が入りこむ → くさりが1つのびる":
        "A new molecule slips in → the chain grows by one",
    },
    "townes-stimulated": {
      "光のつぶが原子に当たると、同じエネルギーのつぶがもう1つ出る（誘導放出）":
        "A photon striking an atom releases another of the same energy (stimulated emission)",
      "光のつぶ1つ": "One photon",
      "同じつぶが2つに": "Two identical photons",
      原子のエネルギーの段: "Energy levels of the atom",
    },
    "basov-ammonia": {
      "アンモニアの分子の流れを使って、そろったマイクロ波を出す分子発振器":
        "A molecular oscillator giving coherent microwaves from a beam of ammonia molecules",
      発振器: "Oscillator",
      アンモニアの分子の流れ: "Beam of ammonia molecules",
      そろったマイクロ波: "Coherent microwaves",
    },
    "basov-semiconductor": {
      "ガリウムヒ素の結晶に電流を流して、光を出す半導体のレーザー":
        "A semiconductor laser: current through a gallium arsenide crystal gives light",
      ガリウムヒ素: "Gallium arsenide",
      電流: "Current",
      "そろった光（レーザー）": "Coherent light (laser)",
    },
    "dhodgkin-question": {
      "体に大切な物質の、原子のならびは？":
        "How are the atoms arranged in substances important to the body?",
      ペニシリン: "Penicillin",
      ビタミンB12: "Vitamin B12",
      "原子はどうならんでいる？": "How are the atoms arranged?",
    },
    "dhodgkin-xray": {
      "たくさんの X 線写真と計算で、形をつきとめる":
        "Determining the shape with many X-ray photographs and calculations",
      "たくさんの X 線写真": "Many X-ray photographs",
      計算と分析: "Calculation and analysis",
    },
    "dhodgkin-results": {
      "1946年にペニシリン、1956年にビタミンB12の構造を明らかにした":
        "Structure of penicillin in 1946 and of vitamin B12 in 1956",
      "1946年": "1946",
      ペニシリン: "Penicillin",
      "1956年": "1956",
      ビタミンB12: "Vitamin B12",
    },
    "lynen-cell": {
      "コレステロールは、体の細胞の大事な材料":
        "Cholesterol is an important component of the body’s cells",
      細胞の膜: "Cell membrane",
      コレステロールは: "Cholesterol is one of",
      "細胞の材料の1つ": "the cell’s components",
    },
    "lynen-acetic": {
      "酢酸が、コレステロールや脂肪酸の材料になる":
        "Acetic acid is the building material of cholesterol and fatty acids",
      酢酸: "Acetic acid",
      コレステロール: "Cholesterol",
      脂肪酸: "Fatty acids",
    },
    "lynen-steps": {
      "コレステロールは、たくさんの段階の反応をへてつくられる":
        "Cholesterol is made through a great many reaction steps",
      コレステロール: "Cholesterol",
      酢酸: "Acetic acid",
      たくさんの段階の反応: "Many reaction steps",
    },
    "prokhorov-ruby": {
      "ルビーの性質を調べ、レーザーの材料にすることを考えた":
        "He studied the properties of ruby and proposed it as a laser material",
      ルビー: "Ruby",
      "レーザーの材料に（1957年）": "As a laser material (1957)",
    },
    "prokhorov-cavity": {
      "1958年に考えた、開いた形の空洞": "The open resonator devised in 1958",
      "まわりが閉じていない「開いた形の空洞」":
        "An “open resonator,” not closed in at the sides",
      "遠赤外線のレーザーのために（1958年）":
        "For lasers in the far infrared (1958)",
    },
    "townes-maser": {
      "アンモニアの気体でマイクロ波を強める「メーザー」（1954年）":
        "The “maser,” amplifying microwaves with ammonia gas (1954)",
      アンモニアの気体: "Ammonia gas",
      マイクロ波が強くなる: "Microwaves are amplified",
      "メーザー（1954年）": "Maser (1954)",
    },
    "townes-laser": {
      "同じしくみで、光でも強められると示した（レーザー、1958年）":
        "He showed that light can be amplified by the same principle (laser, 1958)",
      光で同じことを: "The same thing with light",
      そろった強い光: "Strong, coherent light",
      "レーザー（1958年に理論で示す）": "Laser (shown theoretically in 1958)",
    },
    "feynman-fields": {
      電気をもつ粒子と電磁場のやりとり:
        "Interaction between charged particles and the electromagnetic field",
      電気をもつ粒子と電磁場: "Charged particles and the electromagnetic field",
      はじめの理論: "The first theory",
      "→ つくりなおしが必要": "→ needed to be reformulated",
    },
    "feynman-diagram": {
      粒子どうしのやりとりを絵で表すファインマン図:
        "Feynman diagrams show interactions between particles as pictures",
      "線と波線で、粒子のやりとりを絵にする":
        "Straight and wavy lines picture the interactions of particles",
    },
    "feynman-probability": {
      "図を使うと、やりとりが起こる確率を計算しやすくなる":
        "The diagrams make it easier to calculate the probability of an interaction",
      ファインマン図: "Feynman diagram",
      確率の計算: "Calculating probability",
      がしやすく: "made easier",
    },
    "monod-question": {
      "細胞の中の化学のはたらきは、DNA の遺伝子が決めている":
        "The chemical processes in a cell are determined by the genes in DNA",
      "DNA の遺伝子": "Genes in DNA",
      タンパク質: "Protein",
      "情報は、どうやって伝わる？": "How is the information passed on?",
    },
    "monod-messenger": {
      "情報は「使い（メッセンジャー）」が運ぶ。それが RNA だった":
        "The information is carried by a “messenger,” which turned out to be RNA",
      "使い（RNA）": "Messenger (RNA)",
      タンパク質: "Protein",
    },
    "monod-switch": {
      "遺伝子がはたらくか止まるかも、遺伝子が自分で調節している":
        "Whether a gene is on or off is also regulated by genes themselves",
      はたらく: "On",
      止まる: "Off",
      "遺伝子のスイッチ（1960年代のはじめ）": "The gene switch (early 1960s)",
    },
    "lwoff-phage": {
      "バクテリオファージは細菌にとりつき、遺伝子を中に入れる":
        "A bacteriophage attaches to a bacterium and inserts its genes",
      細菌: "Bacterium",
      ファージ: "Phage",
      遺伝子: "Genes",
    },
    "lwoff-latent": {
      "ファージの遺伝子が細菌の遺伝子に入りこみ、ねむったままになる":
        "The phage’s genes enter the bacterium’s genes and remain dormant",
      "細菌の遺伝子（青）の中で、ファージの遺伝子（赤）がねむる":
        "Phage genes (red) lie dormant within the bacterium’s genes (blue)",
    },
    "lwoff-uv": {
      "紫外線がきっかけになって、新しいファージがつくられる":
        "Triggered by ultraviolet light, new phages are produced",
      紫外線: "Ultraviolet light",
      "目をさまし、新しいファージがつくられる":
        "They awaken and new phages are produced",
    },
    "schwinger-magnet": {
      "電子の磁気モーメントが、理論で考えたより少し大きかった":
        "The electron’s magnetic moment was slightly larger than the theory predicted",
      電子: "Electron",
      理論: "Theory",
      実験: "Experiment",
      少し大きい: "Slightly larger",
    },
    "schwinger-renorm": {
      "1948年、くりこみという方法で問題を解いた":
        "1948: the problem was solved by renormalisation",
      はじめの理論: "The first theory",
      くりこみ: "Renormalisation",
      新しい量子電磁力学: "New quantum electrodynamics",
      "1948年": "1948",
    },
    "woodward-carbon": {
      "自然の中には、炭素をふくむ有機物がたくさんある":
        "Nature contains a great many organic substances containing carbon",
      "炭素（C）をふくむ有機物": "Organic substances containing carbon (C)",
    },
    "woodward-steps": {
      "合成には、こみいったいくつもの段階が必要":
        "Synthesis requires many complicated steps",
      めざす物質: "Target substance",
      いくつもの段階: "Many steps",
    },
    "woodward-list": {
      "1950〜1960年代に合成した物質": "Substances synthesised in the 1950s–1960s",
      キニーネ: "Quinine",
      コレステロール: "Cholesterol",
      コルチゾン: "Cortisone",
      抗生物質: "Antibiotics",
      クロロフィル: "Chlorophyll",
      "1950〜1960年代に合成した物質の例":
        "Examples of substances synthesised in the 1950s–1960s",
    },
    "rous-cell": {
      "がんでは、細胞がふつうの決まりをこえてふえていく":
        "In cancer, cells multiply beyond the usual rules",
      ふつうの細胞: "Normal cells",
      決まりをこえてふえる: "Multiplying beyond the rules",
    },
    "huggins-hormone": {
      "病気の進み方が、ホルモンによって変わる":
        "The course of the disease is changed by hormones",
      ホルモン: "Hormones",
      進み方が変わる: "The course changes",
      "1940年ごろ": "Around 1940",
    },
    "huggins-balance": {
      "男性ホルモンをおさえたり、女性ホルモンを加えたりすると、がんの進み方をおさえられた":
        "Suppressing male hormones or adding female hormones held back the cancer",
      男性ホルモンをおさえる: "Suppress male hormones",
      女性ホルモンを加える: "Add female hormones",
      進み方をおさえる: "Hold back the progress",
    },
    "kastler-levels": {
      "電子は決まったエネルギーの段にいて、段をうつるとき光を出したりすいこんだりする":
        "Electrons sit at fixed energy levels and emit or absorb light when moving between them",
      光: "Light",
      決まった段: "Fixed levels",
    },
    "kastler-pump": {
      "光で電子を高い段へくみ上げる（光ポンピング）":
        "Pumping electrons to a higher level with light (optical pumping)",
      光を当てる: "Shine light",
      高い段: "Higher level",
      低い段: "Lower level",
    },
    "kastler-precise": {
      "エネルギーの段を正確にはかれるようになり、レーザーの発展にも大切になった":
        "Energy levels could be measured precisely; this was also important for the laser",
      段を正確にはかる: "Measuring levels precisely",
      レーザーの発展: "Development of the laser",
    },
    "mulliken-shells": {
      "ボーアのモデルでは、電子は原子核のまわりの殻を回る":
        "In Bohr’s model, electrons move in shells around the nucleus",
      決まった数が入る殻: "Shells holding a fixed number",
    },
    "mulliken-share": {
      "原子どうしが電子を分け合って結びつく": "Atoms bond by sharing electrons",
      まん中の電子を分け合う: "Sharing the electrons in the middle",
    },
    "mulliken-orbital": {
      "量子力学で、分子の中の電子の動きを表す分子軌道":
        "Molecular orbitals: describing electron motion in molecules with quantum mechanics",
      "分子の中の電子の動きを表す「分子軌道」":
        "“Molecular orbitals” describing electron motion in the molecule",
    },
    "rous-virus": {
      "しゅようの細胞の中に、がんをうつすウイルスがあると考えた":
        "He concluded that tumour cells contain a virus that transmits cancer",
      しゅようの細胞: "Tumour cell",
      中にウイルス: "Virus inside",
      "（1910年）": "(1910)",
    },
    "rous-gene": {
      "ウイルスが細胞の遺伝子にはたらきかけるとわかり、発見がふたたび注目された":
        "When viruses were found to act on cell genes, the discovery drew attention again",
      細胞の遺伝子: "Cell genes",
      ふたたび注目: "Renewed attention",
    },
    "bethe-fusion": {
      "軽い原子核どうしがくっつく核融合でも、エネルギーが出る":
        "Energy is also released in fusion, when light nuclei join",
      エネルギー: "Energy",
      軽い原子核: "Light nuclei",
    },
    "bethe-star": {
      "星がかがやく大きなエネルギーは、どこから来るのか":
        "Where does the enormous energy of shining stars come from?",
      中で核融合: "Fusion inside",
    },
    "bethe-cycle": {
      "明るい星では炭素・窒素サイクル、太陽ではおもに陽子・陽子反応":
        "Bright stars: carbon–nitrogen cycle; the Sun: mainly the proton–proton reaction",
      明るい星: "Bright star",
      "炭素・窒素サイクル": "Carbon–nitrogen cycle",
      太陽: "The Sun",
      "陽子・陽子反応": "Proton–proton reaction",
    },
    "eigen-fast": {
      "化学反応では、原子や分子が組みかわる。その動きはとても速いことがある":
        "In a reaction, atoms and molecules rearrange, sometimes very quickly",
      とても速い: "Very fast",
      "組みかわる動きを、どうはかる？": "How can the rearrangement be measured?",
    },
    "eigen-sound": {
      "高い振動数の音の波で、速い反応を起こしてはかる":
        "Setting off and measuring fast reactions with high-frequency sound",
      音の波: "Sound wave",
      水にとける塩: "Salt dissolving in water",
      速さを計算: "Calculate the speed",
    },
    "eigen-scale": {
      "1秒から1ナノ秒（10億分の1秒）まで、とても速い反応をはかる":
        "Measuring very fast reactions from 1 second to 1 nanosecond (a billionth of a second)",
      "1秒": "1 second",
      "1000分の1秒": "1 thousandth of a second",
      "100万分の1秒": "1 millionth of a second",
      "1ナノ秒": "1 nanosecond",
      "ここまではかれるようになった（1953〜1963年）":
        "Measurable down to here (1953–1963)",
    },
    "granit-eye": {
      "光は網膜の細胞でとらえられ、信号に変わって、ものが見える":
        "Light is caught by retinal cells and turned into signals, and we see",
      網膜: "Retina",
      "信号 → 見える": "Signal → seeing",
    },
    "granit-electrode": {
      "細かい電極で、網膜の細胞から出る電気の信号を調べる":
        "Studying the electrical signals of retinal cells with fine electrodes",
      網膜の細胞: "Retinal cell",
      電気の信号: "Electrical signal",
    },
    "granit-cones": {
      "色を感じる細胞（錐体）は、3つのちがう波長の光に反応する":
        "Colour-sensing cells (cones) respond to three different wavelengths",
      短い波長: "Short wavelength",
      中くらい: "Medium",
      長い波長: "Long wavelength",
      "3種類の錐体": "Three kinds of cone",
    },
    "hartline-network": {
      "目の細胞の信号は、神経細胞のあみの中で処理される":
        "Signals from the eye’s cells are processed in a network of nerve cells",
      "細胞どうしが横でつながる「あみ」": "A “network” of cells linked side by side",
    },
    "hartline-contrast": {
      "1つの細胞が強く反応すると、まわりの細胞の信号がおさえられる":
        "When one cell responds strongly, its neighbours’ signals are suppressed",
      "まん中が光で強く反応 → まわりの信号がおさえられる":
        "Centre responds strongly to light → surrounding signals suppressed",
      明るさのちがいがはっきりする: "Differences in brightness become clear",
    },
    "norrish-flash": {
      "とても短い光を出す強いランプで、分子の反応を起こす":
        "A powerful lamp giving very brief flashes sets off molecular reactions",
      ランプ: "Lamp",
      一瞬の光: "An instant of light",
      分子が分かれて反応しやすくなる: "Molecules split and become reactive",
    },
    "norrish-spectrum": {
      "物質ごとに決まった光のスペクトルを記録して、反応の進み方を追う":
        "Recording each substance’s characteristic spectrum to follow the reaction",
      "物質ごとに決まった光の線（スペクトル）":
        "Lines of light characteristic of each substance (spectrum)",
      "→ 反応の進み方を追う": "→ follow how the reaction proceeds",
    },
    "wald-vitamin": {
      "網膜で光を感じる物質ロドプシンには、ビタミンAが入っている":
        "Rhodopsin, the light-sensing substance of the retina, contains vitamin A",
      ロドプシン: "Rhodopsin",
      ビタミンA: "Vitamin A",
      大切な材料: "An important component",
    },
    "wald-change": {
      "光がロドプシンの形を変え、それが神経の信号のもとになる":
        "Light changes the shape of rhodopsin, which starts the nerve signal",
      光: "Light",
      光で形が変わる: "Shape changed by light",
      "→ 神経の信号へ": "→ to the nerve signal",
    },
    "alvarez-hydrogen": {
      "液体の水素を使った大きな泡箱から、たくさんの写真がとられた":
        "A large liquid-hydrogen bubble chamber produced huge numbers of photographs",
      液体の水素: "Liquid hydrogen",
      何百万枚もの写真: "Millions of photographs",
    },
    "alvarez-analysis": {
      "写真をコンピューターで調べ、新しい粒子を見つけた":
        "Photographs examined by computer revealed new particles",
      写真: "Photographs",
      コンピューター: "Computer",
      "新しい粒子（共鳴状態）": "New particles (resonance states)",
    },
    "nirenberg-flow": {
      "遺伝の情報は DNA から RNA、タンパク質へと伝わる":
        "Hereditary information passes from DNA to RNA to protein",
      タンパク質: "Protein",
      "1950年代にわかった、情報の流れ": "The flow of information known in the 1950s",
    },
    "holley-trna": {
      "tRNA がアミノ酸をリボソームへ運ぶ": "tRNA carries amino acids to the ribosome",
      "tRNA と アミノ酸": "tRNA and amino acid",
      リボソーム: "Ribosome",
      タンパク質をつくる場所: "Where proteins are made",
    },
    "holley-sequence": {
      "10年かけて、tRNA のヌクレオチドのならびをすべて決めた":
        "Over ten years, the whole nucleotide sequence of a tRNA was determined",
      ヌクレオチドのならびをすべて決めた: "The whole nucleotide sequence determined",
      "10年かけて、1964年の終わりに完成": "Ten years’ work, completed at the end of 1964",
    },
    "khorana-enzyme": {
      "酵素の助けをかりて、いろいろな RNA のくさりをつくる":
        "Building various RNA chains with the help of enzymes",
      酵素: "Enzyme",
      "いろいろな RNA のくさり": "Various RNA chains",
    },
    "khorana-protein": {
      "つくったタンパク質のアミノ酸のならびから、のこりの暗号を解く":
        "Solving the rest of the code from the amino acid sequences of the proteins made",
      "つくった RNA": "RNA made",
      アミノ酸のならび: "Amino acid sequence",
      "→ 暗号ののこりのなぞが解ける": "→ the rest of the code is solved",
    },
    "nirenberg-triplet": {
      "3つのヌクレオチドのならびが、1つのアミノ酸に対応する":
        "A sequence of three nucleotides corresponds to one amino acid",
      "3つのヌクレオチド": "Three nucleotides",
      "→ 1つのアミノ酸": "→ one amino acid",
    },
    "nirenberg-single": {
      "1種類のヌクレオチドの RNA から、1種類のアミノ酸のくさりができた":
        "RNA of one kind of nucleotide produced a chain of one kind of amino acid",
      "1種類だけの RNA": "RNA of one kind only",
      "1種類だけのくさり": "Chain of one kind only",
      遺伝暗号の最初のピース: "The first piece of the genetic code",
    },
    "onsager-heat": {
      "熱力学は、熱がほかのエネルギーに変わることを、原子や分子の動きで表す":
        "Thermodynamics describes heat turning into other energy through the motion of atoms and molecules",
      "熱（分子の動き）": "Heat (molecular motion)",
      ほかのエネルギー: "Other energy",
    },
    "onsager-oneway": {
      "一方向にしか進まない変化（不可逆過程）":
        "Changes that go in one direction only (irreversible processes)",
      進む: "Proceeds",
      "✕ もとにはもどらない": "✕ does not go back",
    },
    "onsager-relations": {
      "不可逆過程の式のあいだのつながりを、相反定理としてまとめた":
        "The links between equations of irreversible processes, gathered as the reciprocal relations",
      いろいろな式: "Various equations",
      相反定理: "Reciprocal relations",
      "（1931年）": "(1931)",
    },
    "barton-flexible": {
      "炭素の化合物のつくりは、ある程度やわらかい":
        "The structure of carbon compounds is somewhat flexible",
      "少し回る・まがる": "Turns and bends a little",
      "結びつきは、完全にかたくはない": "The bonds are not completely rigid",
    },
    "barton-shapes": {
      "同じ分子が、ちがうかたちをとることがある":
        "The same molecule can take different shapes",
      "かたち 1": "Shape 1",
      "かたち 2": "Shape 2",
      "かたちによって、反応のしかたが変わる": "How it reacts depends on its shape",
    },
    "barton-steroid": {
      "ステロイドのような、環がつながった分子には、とりやすいかたちがある":
        "Molecules of linked rings, such as steroids, have preferred shapes",
      反応を: "Predict",
      予想: "reactions",
      "環がつながった分子（ステロイドなど）": "Molecules of linked rings (steroids, etc.)",
    },
    "delbruck-phage": {
      "ファージが細菌にとりつき、遺伝物質を入れると、中で新しいファージがつくられる":
        "A phage attaches to a bacterium and inserts its genetic material; new phages are made inside",
      ファージ: "Phage",
      細菌: "Bacterium",
      中で新しいファージがつくられる: "New phages are made inside",
    },
    "delbruck-stats": {
      "ファージの研究に、遺伝の考え方と統計の方法をもちこむ":
        "Bringing genetics and statistical methods into phage research",
      遺伝の考え方: "Ideas of genetics",
      統計の方法: "Statistical methods",
      統計で調べる: "Analysed statistically",
    },
    "delbruck-mutation": {
      "細菌も、突然変異によって変わっていく": "Bacteria also change through mutation",
      細菌にも突然変異がおこる: "Mutations occur in bacteria too",
      突然変異: "Mutation",
      "（1943年）": "(1943)",
    },
    "gellmann-many": {
      "新しい加速器で、新しい素粒子がつぎつぎに見つかった":
        "With new accelerators, one new particle after another was found",
      加速器: "Accelerator",
      "新しい粒子がたくさん。どう整理する？": "Many new particles. How to sort them?",
    },
    "gellmann-sort": {
      "粒子と、粒子どうしのはたらき合いを、なかま分けする":
        "Classifying particles and their interactions into families",
      なかまA: "Family A",
      なかまB: "Family B",
      なかまC: "Family C",
      "なかま分け（分類）": "Grouping (classification)",
    },
    "gellmann-quark": {
      "粒子は、クォークという小さな部品が集まってできている":
        "Particles are made of small building blocks called quarks",
      見つかっている粒子: "Known particle",
      "中は小さな部品「クォーク」": "Inside: small building blocks, “quarks”",
    },
    "hassel-ring": {
      "6つの炭素が輪になった分子（シクロヘキサン）":
        "A molecule of six carbon atoms in a ring (cyclohexane)",
      "6つの炭素の輪（シクロヘキサン）": "Ring of six carbon atoms (cyclohexane)",
    },
    "hassel-diffraction": {
      "気体に電子線を当てて、分子のかたちを調べる（電子線回折）":
        "Directing an electron beam at a gas to study molecular shape (electron diffraction)",
      電子線: "Electron beam",
      気体: "Gas",
      電子線回折: "Electron diffraction",
    },
    "hershey-dna": {
      "ファージから細菌へ、DNA がわたる": "DNA passes from the phage into the bacterium",
      ファージ: "Phage",
      "DNA が中へ": "DNA goes inside",
      細菌: "Bacterium",
      遺伝の情報をになうのは: "What carries hereditary information:",
      "DNA（1952年）": "DNA (1952)",
    },
    "alfven-aurora": {
      "太陽から飛んでくる電気をおびた粒が、地球の磁場にぶつかってオーロラができる":
        "Charged particles from the Sun strike the Earth’s magnetic field and form the aurora",
      太陽: "Sun",
      電気をおびた粒: "Charged particles",
      地球: "Earth",
      オーロラ: "Aurora",
      地球の磁場: "Earth’s magnetic field",
    },
    "alfven-plasma": {
      "プラズマは、電子とイオンでできた気体": "Plasma is a gas of electrons and ions",
      "＋はイオン、−は電子（高い温度でできる）":
        "+ is an ion, − is an electron (formed at high temperature)",
    },
    "alfven-mhd": {
      "電磁流体力学は、プラズマの動き・電流と電場・磁場の関係をあつかう":
        "Magnetohydrodynamics deals with plasma motion, currents and electric fields, and magnetic fields",
      プラズマの動き: "Plasma motion",
      電流と電場: "Currents and electric fields",
      磁場: "Magnetic fields",
      電磁流体力学: "Magnetohydrodynamics",
    },
    "katz-nerve": {
      "神経細胞から筋肉へ、つなぎ目（シナプス）で信号が伝わる":
        "Signals pass from nerve cell to muscle at the junction (synapse)",
      神経細胞: "Nerve cell",
      神経の線維: "Nerve fibre",
      筋肉: "Muscle",
      シナプス: "Synapse",
    },
    "katz-measure": {
      "電気のわずかな変化をはかって、信号が筋肉を動かすしくみを調べる":
        "Measuring tiny electrical changes to study how signals move muscle",
      "電気のわずかな変化をはかる（1950年代）": "Measuring tiny electrical changes (1950s)",
    },
    "katz-ach": {
      "シナプスで、アセチルコリンが決まった量ずつ出される":
        "At the synapse, acetylcholine is released in fixed amounts",
      神経の末端: "Nerve ending",
      筋肉: "Muscle",
      アセチルコリンが決まった量ずつ出される: "Acetylcholine released in fixed amounts",
    },
    "axelrod-nor": {
      "ノルアドレナリンは、危険なときなどに体のはたらきを高める信号を送る":
        "Noradrenaline sends signals that heighten the body’s activity, e.g. in danger",
      神経の末端: "Nerve ending",
      ノルアドレナリン: "Noradrenaline",
      はたらきを: "Heightens",
      高める: "activity",
    },
    "axelrod-return": {
      "ノルアドレナリンは、出されたあと、たくわえられていた場所へもどる":
        "After release, noradrenaline returns to where it was stored",
      たくわえ場所: "Store",
      信号で出される: "Released by a signal",
      "もとの場所へもどる（1957年）": "Returns to its store (1957)",
      となりの細胞: "Neighbouring cell",
    },
    "leloir-carb": {
      "炭水化物（糖やでんぷん）は、体の中でどうつくられ、変わるのか":
        "How are carbohydrates (sugars and starch) made and changed in the body?",
      糖: "Sugar",
      "でんぷん・グリコーゲン": "Starch and glycogen",
    },
    "leloir-sugarnuc": {
      "ヌクレオチドと糖がくっついた分子（糖ヌクレオチド）":
        "A molecule of a nucleotide joined to a sugar (sugar nucleotide)",
      ヌクレオチド: "Nucleotide",
      糖: "Sugar",
      "糖ヌクレオチド（1949年）": "Sugar nucleotide (1949)",
    },
    "leloir-build": {
      "糖ヌクレオチドが、グリコーゲンやでんぷんをつくるときに糖をわたす":
        "Sugar nucleotides donate sugar when glycogen and starch are made",
      糖をわたす: "Donates sugar",
      のびていく糖のくさり: "Growing sugar chain",
      "（グリコーゲン・でんぷん）": "(glycogen, starch)",
    },
    "neel-ferro": {
      "強磁性：小さな磁石がみな同じ向き":
        "Ferromagnetism: the tiny magnets all point the same way",
      "強磁性：みな同じ向き": "Ferromagnetism: all the same way",
    },
    "neel-anti": {
      "反強磁性：となりあう小さな磁石が反対の向き":
        "Antiferromagnetism: neighbouring tiny magnets point opposite ways",
      "反強磁性：となりどうしが反対の向き": "Antiferromagnetism: neighbours point opposite ways",
    },
    "neel-ferri": {
      "フェリ磁性：反対の向きで、大きさがちがう":
        "Ferrimagnetism: opposite directions, different strengths",
    },
    "voneuler-vesicle": {
      "ノルアドレナリンは、小さなふくろ（小胞）の中にたくわえられている":
        "Noradrenaline is stored inside tiny sacs (vesicles)",
      小さなふくろ: "Tiny sac",
      "（小胞）": "(vesicle)",
      神経の末端の中: "Inside the nerve ending",
    },
    "gabor-photo": {
      "写真にうつるのは、平らな（2次元の）像":
        "A photograph shows a flat (two-dimensional) image",
      奥行きのある物: "Object with depth",
      "写真は平ら（2次元）": "The photograph is flat (2-D)",
    },
    "gabor-record": {
      "物にあたった光と、参照光をいっしょにフィルムに記録する":
        "Light from the object and the reference beam are recorded together on film",
      光: "Light",
      物: "Object",
      "参照光（物にあたらない光）": "Reference beam (light not striking the object)",
      フィルム: "Film",
    },
    "gabor-replay": {
      "フィルムに参照光だけをあてると、奥行きのある像があらわれる":
        "Shining only the reference beam on the film brings out an image with depth",
      参照光だけ: "Reference beam only",
      奥行きのある像: "Image with depth",
    },
    "anfinsen-chain": {
      "アミノ酸のくさりは、決まった形に折りたたまれる。その形は何で決まるのか":
        "A chain of amino acids folds into a particular shape. What decides that shape?",
      アミノ酸のくさり: "Chain of amino acids",
      決まった形: "Particular shape",
      "折りたたまれ方は、何で決まる？": "What decides how it folds?",
    },
    "anfinsen-rnase": {
      "酵素リボヌクレアーゼは、RNAを小さな部品に分ける":
        "The enzyme ribonuclease breaks RNA into small pieces",
      リボヌク: "Ribo-",
      レアーゼ: "nuclease",
      "酵素（タンパク質のなかま）": "Enzyme (a kind of protein)",
      小さな部品: "Small pieces",
      "この酵素を使って、形の決まり方をしらべた":
        "This enzyme was used to study how shape is determined",
    },
    "anfinsen-fold": {
      "1961年、折りたたまれ方はアミノ酸のならび方だけで決まると示した":
        "1961: folding was shown to be decided by the amino acid sequence alone",
      アミノ酸の: "The amino acid",
      ならび方: "sequence",
      だけで決まる: "alone decides",
      くさりの: "how the chain",
      折りたたまれ方: "folds",
      "ほかの遺伝の情報はいらない（1961年）": "No other genetic information needed (1961)",
      ノーベル財団の説明をもとにした図: "Diagram based on the Nobel Foundation’s explanation",
    },
    "eofischer-question": {
      "炭素の化合物と金属原子は、どんなふうに結びつくのか":
        "How do carbon compounds and metal atoms bond together?",
      炭素の化合物: "Carbon compound",
      金属: "Metal",
      "どんなふうに結びつく？": "How do they bond?",
    },
    "eofischer-new": {
      "1952年、ウィルキンソンとは別々に、新しい種類の化合物を見つけた":
        "1952: a new kind of compound found, independently of Wilkinson",
      炭素の化合物: "Carbon compound",
      "＋ 金属原子": "+ metal atom",
      新しい種類の: "A new kind",
      化合物: "of compound",
      "1952年、ウィルキンソンとは別々に見つけた": "Found in 1952, independently of Wilkinson",
    },
    "eofischer-sandwich": {
      "輪の形の2つの炭素の化合物が、1つの金属原子を両側からはさむ（サンドイッチ化合物）":
        "Two ring-shaped carbon compounds hold one metal atom from both sides (sandwich compound)",
      金属: "Metal",
      輪の形の炭素の化合物: "Ring-shaped carbon compound",
      "1つの金属原子": "One metal atom",
      "両側からはさむ「サンドイッチ」。自然にはない形":
        "A “sandwich” held from both sides; a shape not found in nature",
    },
    "giaever-wall": {
      "古い物理学では通れないかべを、粒が通りぬけることがある（トンネル効果）":
        "A particle can pass through a barrier older physics says it cannot (tunnel effect)",
      かべ: "Barrier",
      "粒（波でもある）": "Particle (also a wave)",
      通りぬける: "Passes through",
      "これを「トンネル効果」という": "This is called the “tunnel effect”",
    },
    "giaever-layer": {
      "金属のあいだに、うすい酸化物の層をはさむ":
        "A thin oxide layer sandwiched between metals",
      金属: "Metal",
      うすい酸化物の層: "Thin oxide layer",
      "1958年から、うすい膜・トンネル効果・超伝導を研究":
        "From 1958: research on thin films, tunnelling and superconductivity",
      "超伝導：低い温度で、電気抵抗がまったくなくなる":
        "Superconductivity: no electrical resistance at all at low temperature",
    },
    "giaever-super": {
      "1960年、金属がふつうの状態でも超伝導の状態でも、うすい層でトンネル効果を示した":
        "1960: tunnelling through a thin layer shown with metals both normal and superconducting",
      ふつうの状態の金属: "Metal in normal state",
      "トンネル効果 ○": "Tunnel effect ○",
      超伝導の状態の金属: "Metal in superconducting state",
      "うすい酸化物の層で示した（1960年）": "Shown with a thin oxide layer (1960)",
      超伝導についての知識を広げた: "Broadened knowledge of superconductivity",
      ノーベル財団の説明をもとにした図: "Diagram based on the Nobel Foundation’s explanation",
    },
    "josephson-tunnel": {
      "超伝導体どうしのあいだでは、何が起きるのか":
        "What happens between two superconductors?",
      超伝導体: "Superconductor",
      "あいだでは、何が起きる？": "What happens in between?",
      電気抵抗がまったくない物質: "A material with no electrical resistance at all",
    },
    "josephson-sandwich": {
      "2つの超伝導体のあいだに、うすい絶縁体をはさむ（1962年）":
        "A thin insulator sandwiched between two superconductors (1962)",
      超伝導体: "Superconductor",
      うすい絶縁体: "Thin insulator",
      "1962年、理論で考えた": "Worked out by theory in 1962",
    },
    "josephson-effects": {
      "電圧なしでも電流が流れる。直流の電圧をかけると交流の電流が生まれる":
        "Current flows with no voltage; a direct voltage produces an alternating current",
      電圧をかけなくても: "Even with no voltage",
      電流が流れる: "current flows",
      直流の電圧をかけると: "Apply a direct voltage",
      交流の電流が生まれる: "and an alternating current appears",
      "「ジョセフソン効果」とよばれる": "Called the “Josephson effects”",
      ノーベル財団の説明をもとにした図: "Diagram based on the Nobel Foundation’s explanation",
    },
    "wilkinson-question": {
      "炭素の化合物と金属原子は、どんなふうに結びつくのか":
        "How do carbon compounds and metal atoms bond together?",
      炭素の化合物: "Carbon compound",
      金属: "Metal",
      "どんなふうに結びつく？": "How do they bond?",
    },
    "wilkinson-new": {
      "1952年、フィッシャーとは別々に、新しい種類の化合物を見つけた":
        "1952: a new kind of compound found, independently of Fischer",
      炭素の化合物: "Carbon compound",
      "＋ 金属原子": "+ metal atom",
      新しい種類の: "A new kind",
      化合物: "of compound",
      "1952年、フィッシャーとは別々に見つけた": "Found in 1952, independently of Fischer",
    },
    "wilkinson-sandwich": {
      "輪の形の2つの炭素の化合物が、1つの金属原子を両側からはさむ（サンドイッチ化合物）":
        "Two ring-shaped carbon compounds hold one metal atom from both sides (sandwich compound)",
      金属: "Metal",
      輪の形の炭素の化合物: "Ring-shaped carbon compound",
      "1つの金属原子": "One metal atom",
      "両側からはさむ「サンドイッチ」。自然にはない形":
        "A “sandwich” held from both sides; a shape not found in nature",
    },
    "claude-cell": {
      "細胞の中には小さな部品（細胞小器官）があるが、ふつうの顕微鏡では小さすぎてよくわからなかった":
        "Cells contain tiny parts (organelles), too small to make out with an ordinary microscope",
      細胞: "Cell",
      小さな部品が: "Various tiny",
      いろいろある: "parts inside",
      "小さすぎて よく見えない": "Too small to see well",
    },
    "claude-em": {
      "できたばかりの電子顕微鏡で、それまでよりずっとくわしく見えるようになった（1945年ごろ）":
        "The new electron microscope showed far more detail than before (around 1945)",
      ふつうの顕微鏡: "Ordinary microscope",
      電子顕微鏡: "Electron microscope",
      "1945年ごろ": "Around 1945",
    },
    "claude-centrifuge": {
      "細胞をくだいて、遠心分離機で回し、部品ごとに分けた":
        "Cells were broken up and spun in a centrifuge to separate their parts",
      細胞をくだく: "Break up cells",
      回す: "Spin",
      遠心分離機: "Centrifuge",
      部品ごとに分かれる: "Separated by part",
      "部品を1つずつ くわしく調べられる": "Each part can be studied in detail",
    },
    "deduve-parts": {
      "電子顕微鏡と細胞を分ける方法で、細胞の中をくわしく調べる道がひらけた":
        "The electron microscope and cell separation opened the way to examining cells in detail",
      ほかに: "What other",
      どんな部品が: "parts",
      "ある？": "are there?",
      細胞: "Cell",
    },
    "deduve-lysosome": {
      "ものを分解するはたらきをもつ部品があることを見つけた":
        "He found a part whose job is to break things down",
      分解: "Breakdown",
      ものを分解する: "Breaks things down",
      部品: "Part",
      細胞を部品ごとに分けて調べた: "Cells separated into parts and examined",
    },
    "deduve-digest": {
      "リソソームは細菌や古くなった細胞の部品などを分解する（1955年に名づけた）":
        "Lysosomes break down bacteria, worn-out cell parts and more (named in 1955)",
      リソソーム: "Lysosome",
      "1955年": "1955",
      細菌: "Bacteria",
      古い部品: "Old parts",
      分解する: "Breaks down",
      "のちに「ペルオキシソーム」も見つけた": "Later he also found the “peroxisome”",
    },
    "flory-chain": {
      "高分子は、小さな分子が長いくさりのようにつながった大きな分子。液体にとけるとどんな形になるのか":
        "A polymer is a large molecule of small molecules linked like a long chain. What shape does it take in a liquid?",
      "小さな分子が長くつながった「高分子」": "A “polymer” of small molecules linked in a long chain",
      "液体にとけると、どんな形になる？": "What shape when dissolved in a liquid?",
    },
    "flory-stretch": {
      "液体にとけた高分子は、力のために少しのびて広がる。温度を下げるとちぢむ":
        "A dissolved polymer stretches a little because of forces; it contracts when cooled",
      "温度を下げると ちぢむ": "Contracts when cooled",
      "液体の中で 少しのびる": "Stretches a little in liquid",
      "高分子と液体のあいだの力による（1930年代なかば）":
        "Due to forces between polymer and liquid (mid-1930s)",
    },
    "flory-balance": {
      "力がつりあう温度では、とけていないときと同じくらいの長さになる":
        "At the temperature where forces balance, the length is about as when undissolved",
      ちぢむ力: "Contracting force",
      のびる力: "Stretching force",
      力がつりあう温度: "Temperature where forces balance",
      "→ とけていないときと同じくらいの長さ": "→ about the same length as undissolved",
    },
    "hewish-antenna": {
      "たくさんのアンテナを並べた大きな装置で、空を広く調べた（1967年に完成）":
        "A large array of many antennas surveyed the sky widely (completed in 1967)",
      空からとどく電波: "Radio waves from the sky",
      たくさんのアンテナを並べた大きな装置: "A large array of many antennas",
      "1967年に完成、7月から空の調査": "Completed 1967; sky survey from July",
    },
    "hewish-pulse": {
      "電波が、短い合図のように、とても決まった間かくでとどいていた":
        "Radio waves arrived like short signals at very regular intervals",
      同じ間かく: "Equal intervals",
      "電波の「パルス」（短い合図）": "Radio “pulses” (short signals)",
      "時間 →": "Time →",
      "大学院生のジョスリン・ベルが気づいた": "Noticed by graduate student Jocelyn Bell",
    },
    "hewish-neutron": {
      "パルサーの中心には、とても小さくつまった星（中性子星）がある":
        "At the centre of a pulsar is a very small, dense star (a neutron star)",
      パルサー: "Pulsar",
      "中心は「中性子星」": "Centre: a “neutron star”",
      とても小さく: "Very small,",
      ぎゅっとつまった星: "tightly packed star",
      本当にあると示せた: "Shown really to exist",
    },
    "palade-question": {
      "タンパク質は細胞の中のどこでつくられ、どこを通るのか":
        "Where in the cell are proteins made, and where do they go?",
      タンパク質: "Protein",
      どこで: "Where are",
      "つくられる？": "they made?",
      どこを: "Where do",
      "通る？": "they go?",
      細胞: "Cell",
    },
    "palade-ribosome": {
      "電子顕微鏡で、細胞の中に小さなつぶがたくさんあることに気づいた":
        "With the electron microscope he noticed many tiny particles in the cell",
      "小さなつぶが たくさん": "Many tiny particles",
      電子: "Electron",
      顕微鏡で: "microscope",
    },
    "palade-path": {
      "リボソームでタンパク質がつくられ、細胞の中の決まった道すじを通っていく":
        "Proteins are made at ribosomes and follow a set route through the cell",
      リボソーム: "Ribosome",
      つくる場所: "Where they are made",
      タンパク質が通っていく道すじ: "Route the proteins follow",
      "1955年ごろ": "Around 1955",
    },
    "ryle-radio": {
      "天体は、目に見える光だけでなく電波も出している":
        "Objects in space give off radio waves as well as visible light",
      星や銀河: "Stars and galaxies",
      電波: "Radio waves",
      "電波をとらえて、宇宙をくわしく知るには？":
        "How can we catch radio waves to learn about the universe?",
    },
    "ryle-telescope": {
      "電波をとらえる望遠鏡と、データを読みとって処理する方法をつくった（1940年代）":
        "Telescopes catching radio waves, and ways to read and process the data (1940s)",
      電波望遠鏡: "Radio telescope",
      データを読みとり: "Reading the data",
      処理する方法: "and processing it",
      "1940年代": "1940s",
    },
    "ryle-synthesis": {
      "はなれた望遠鏡をつなぐと、そのあいだの広さぜんぶの大きさの1つの望遠鏡のようにはたらく（開口合成）":
        "Linked distant telescopes work like one telescope as large as the area between them (aperture synthesis)",
      "1つの大きな望遠鏡のように": "Like one large telescope",
      何kmもはなれた望遠鏡をつなぐ: "Linking telescopes kilometres apart",
      "星や銀河の位置を、正確に地図にできる": "Stars and galaxies can be mapped precisely",
    },
    "abohr-sphere": {
      "原子核は、むかしはまるい球の形だと考えられていた":
        "The nucleus was once thought to be a round sphere",
      "原子核（まるい球？）": "Nucleus (a round sphere?)",
      むかしの考え: "The old idea",
      "でも うまく": "But some things",
      説明できないことも: "could not be explained",
    },
    "abohr-deform": {
      "外がわのつぶが動き、内がわのつぶとはたらき合って、原子核の形がゆがむことがある":
        "Outer particles move and interact with inner ones, and the nucleus can be distorted",
      まるい: "Round",
      形がゆがむ: "Distorted shape",
      "1950年 レインウォーターの考え（ボーアも べつに同じ考え）":
        "1950: Rainwater’s idea (Bohr reached it independently)",
    },
    "abohr-team": {
      "1952〜53年、モッテルソンとともに、この考えを実験で裏づけた":
        "1952–53: with Mottelson, the idea was supported by experiment",
      ボーア: "Bohr",
      モッテルソン: "Mottelson",
      実験で裏づけた: "Supported by experiment",
      "1952〜1953年": "1952–1953",
    },
    "temin-question": {
      "遺伝のもとが RNA のウイルスも、細胞の DNA に入りこめるのか":
        "Can viruses whose genetic material is RNA also enter a cell’s DNA?",
      "RNA のウイルス": "RNA virus",
      "細胞の DNA": "The cell’s DNA",
      "DNA のウイルスは入りこめた。では RNA のウイルスは？":
        "DNA viruses could enter. What about RNA viruses?",
    },
    "temin-enzyme": {
      "逆転写酵素のはたらきで、RNA のウイルスも細胞の DNA に入りこめる":
        "Through reverse transcriptase, RNA viruses can also enter a cell’s DNA",
      逆転写: "Reverse",
      酵素: "transcriptase",
      "ボルティモアとテミンが、それぞれべつに見つけた":
        "Found independently by Baltimore and Temin",
    },
    "temin-flow": {
      "遺伝の情報は DNA から RNA へ一方向だけと考えられていたが、RNA から DNA へもうつる":
        "Genetic information was thought to go only from DNA to RNA, but it also passes from RNA to DNA",
      これまでの考え: "The earlier view",
      逆の向きもある: "The reverse also happens",
      "一方向だけ、という考えを見なおすことになった":
        "The one-way view had to be reconsidered",
    },
    "cornforth-enzyme": {
      "酵素は反応を助けるが、できあがったものの一部にはならない。どの水素原子を入れかえるのか":
        "An enzyme helps a reaction but is not part of the product. Which hydrogen atom does it replace?",
      酵素: "Enzyme",
      "どの水素（H）を": "Which hydrogen (H)",
      "入れかえる？": "does it replace?",
      "酵素は できあがったものの一部にはならない": "The enzyme does not become part of the product",
    },
    "cornforth-isotope": {
      "重さのちがう水素（同位体）を目印にした。重さがちがうと反応の速さもちがう（1950年代なかばから）":
        "Hydrogen of different weights (isotopes) as markers; different weight, different reaction speed (from the mid-1950s)",
      ふつうの水素: "Ordinary hydrogen",
      "重さのちがう水素（同位体）": "Hydrogen of a different weight (isotope)",
      "重さのちがう水素を 目印にする": "Use hydrogen of a different weight as a marker",
      "重さがちがうと、反応する速さもちがう": "Different weight means different reaction speed",
    },
    "cornforth-make": {
      "わかったことをもとに、生き物にとって大切な物質をいくつもつくれた":
        "Building on the findings, several substances important to life could be made",
      わかった: "What was found:",
      反応のしくみ: "how the reaction works",
      "生き物にとって大切な物質を いくつもつくれた":
        "Several substances important to living things could be made",
    },
    "dulbecco-virus": {
      "がんをひきおこすウイルスがある（1910年 ラウス）。どのようにして細胞をがんにするのか":
        "There are viruses that cause cancer (Rous, 1910). How do they make cells cancerous?",
      がんをひきおこすウイルス: "Cancer-causing virus",
      細胞: "Cell",
      どうやって: "How does",
      "がんに？": "it cause cancer?",
      "1910年 ラウスが、こうしたウイルスがあることを示した":
        "1910: Rous showed that such viruses exist",
    },
    "dulbecco-insert": {
      "ウイルスの遺伝のもと（DNA）が、細胞の遺伝子の中に入りこむ（1950年代）":
        "The virus’s genetic material (DNA) enters the cell’s genes (1950s)",
      ウイルス: "Virus",
      "細胞の遺伝子（DNA）": "The cell’s genes (DNA)",
      "ウイルスの遺伝のもとが 入りこむ": "Viral genetic material enters",
      "1950年代 ダルベッコとなかま": "1950s: Dulbecco and colleagues",
    },
    "dulbecco-growth": {
      "入りこんだウイルスの遺伝のもとは、細胞がふつうではないふえ方をするもとになる":
        "The inserted viral genetic material causes the cell to multiply abnormally",
      細胞: "Cell",
      "ふつうではない ふえ方": "Abnormal multiplication",
    },
    "prelog-shape": {
      "分子のつくりと、反応のしかたには、どんなつながりがあるのか":
        "What links a molecule’s structure and the way it reacts?",
      分子の形: "Molecular shape",
      反応のしかた: "Way of reacting",
      "形がちがうと、反応のしかたも変わる": "A different shape means a different reaction",
    },
    "prelog-ring": {
      "中くらいの大きさの輪の分子や、分子の中のはなれた部分どうしがふれあう反応を調べた（1940年代の終わりから）":
        "Medium-sized ring molecules and reactions where distant parts touch were studied (from the late 1940s)",
      中くらいの大きさの輪: "Medium-sized ring",
      "はなれた部分どうしが ふれあう": "Distant parts come into contact",
    },
    "prelog-mirror": {
      "右手と左手のように、鏡にうつした2つの形がある物質と、その反応を調べた":
        "Substances with two mirror-image forms, like right and left hands, and their reactions were studied",
      "鏡にうつした2つの形（右手と左手のよう）": "Two mirror-image forms (like right and left hands)",
      鏡: "Mirror",
    },
    "blumberg-liver": {
      "黄疸は肝臓の炎症からおこる。肝炎は何によっておこり、どう広がるのか":
        "Jaundice comes from liver inflammation. What causes hepatitis, and how does it spread?",
      肝臓: "Liver",
      "炎症 → 黄疸（体が黄色くなる）": "Inflammation → jaundice (the body turns yellow)",
      "何がもと？": "What causes it?",
      "どう広がる？": "How does it spread?",
    },
    "blumberg-blood": {
      "世界のいろいろな地域の人の血液を調べるうちに、B型肝炎のもとを見つけた（1969年ごろ）":
        "Studying blood from many parts of the world, he found the agent of hepatitis B (around 1969)",
      "世界の いろいろな地域の血液": "Blood from many parts of the world",
      B型肝炎: "Hepatitis B",
      のもと: "agent",
      "1969年ごろ 思いがけず見つけた": "Found unexpectedly, around 1969",
    },
    "blumberg-vaccine": {
      "見つけたウイルスから、ワクチンと、輸血で広がるのをふせぐ検査が生まれた":
        "From the virus came a vaccine and tests to stop spread through transfusion",
      ウイルス: "Virus",
      ワクチン: "Vaccine",
      輸血の検査: "Transfusion screening",
      病気が: "Stopping",
      広がるのを: "the disease",
      ふせぐ: "from spreading",
      もっていても病気にならない人もいるウイルス:
        "A virus some carriers have without falling ill",
    },
    "lipscomb-borane": {
      "ボランはホウ素と水素でできた物質。原子はどうつながっているのか":
        "A borane is made of boron and hydrogen. How are its atoms connected?",
      "ボラン（ホウ素 B と水素 H）": "Borane (boron B and hydrogen H)",
      どう: "How are they",
      "つながる？": "connected?",
    },
    "lipscomb-xray": {
      "X線を使う方法で、ボランの形（構造）を明らかにした（1950年代から）":
        "X-ray methods revealed the shape (structure) of boranes (from the 1950s)",
      X線: "X-rays",
      ボラン: "Borane",
      形の地図: "Map of the shape",
      "1950年代から": "From the 1950s",
    },
    "lipscomb-bond": {
      "量子力学の計算もあわせて反応を予想し、原子の結びつき方の理解を深めた":
        "With quantum-mechanical calculation, reactions were predicted and understanding of bonding deepened",
      量子力学の: "Quantum-mechanical",
      計算: "calculation",
      原子がどう結びつくかの理解が深まった: "Deeper understanding of how atoms bond",
    },
    "richter-quarks": {
      "たくさんの素粒子の多くは、2つか3つのクォークでできていた（1970年ごろ）":
        "Most of the many particles were made of two or three quarks (around 1970)",
      "3つのクォーク": "Three quarks",
      "2つのクォーク": "Two quarks",
      クォークは: "How many kinds",
      "何種類？": "of quark?",
      "1970年ごろ": "Around 1970",
    },
    "richter-collide": {
      "とても大きなエネルギーで粒子をぶつける実験（1974年）":
        "Experiments smashing particles at very high energy (1974)",
      "とても大きなエネルギーで ぶつける": "Smashed together at very high energy",
      "1974年 リヒターとティンが それぞれべつに": "1974: Richter and Ting, independently",
    },
    "richter-charm": {
      "新しい重い素粒子 J/ψ を見つけ、4つめのクォーク（チャーム）があることを示した":
        "The new heavy particle J/ψ showed that a fourth quark (charm) exists",
      新しい重い素粒子: "New heavy particle",
      チャーム: "Charm",
      クォークの種類: "Kinds of quark",
      "4つめのクォークがあることが 実験で示された":
        "A fourth quark was shown to exist by experiment",
    },
    "mott-electrons": {
      "電気や磁石の性質は、電子が原子核やほかの電子に対してどう動くかで決まる":
        "Electrical and magnetic properties depend on how electrons move relative to nuclei and other electrons",
      "原子核（大きな丸）と電子（青い点）": "Nuclei (large circles) and electrons (blue dots)",
      "電気を通すか通さないかは どう決まる？": "What decides whether it conducts electricity?",
    },
    "mott-switch": {
      "電子どうしのはたらき合いで、結晶が導体と絶縁体のあいだで切りかわる（1949年）":
        "Through electron interactions, a crystal switches between conductor and insulator (1949)",
      導体: "Conductor",
      電気を通す: "Conducts electricity",
      絶縁体: "Insulator",
      電気を通さない: "Does not conduct",
      "電子どうしのはたらき合いで 切りかわる": "Switches through electron interactions",
      "1949年 モット": "1949: Mott",
    },
    "mott-disorder": {
      "原子の並びがばらばらな固体を理解するための考え方も出した":
        "He also offered ways to understand solids with disordered atoms",
      ばらばらな固体を: "Ways to understand",
      理解する考え方: "disordered solids",
      ばらばらな固体: "Disordered solid",
    },
    "panderson-disorder": {
      "原子の並びがばらばらな物質（合金やガラス）。その中で電子はどう動くのか":
        "Materials with disordered atoms (alloys, glass). How do electrons move in them?",
      きちんと並んだ結晶: "Orderly crystal",
      "ばらばら（合金・ガラス）": "Disordered (alloys, glass)",
      "電子はどう動く？": "How do electrons move?",
    },
    "panderson-local": {
      "電子が自由に動けるときと、1か所にしばりつけられるときがある（1958年）":
        "Sometimes electrons move freely, sometimes they are trapped in one place (1958)",
      自由に動ける: "Moves freely",
      "1か所にとどまる": "Stays in one place",
      "1958年 アンダーソン": "1958: Anderson",
    },
    "panderson-elec": {
      ばらばらな物質の中の電気の現象の理解が深まった:
        "Understanding of electrical phenomena in disordered materials deepened",
      電気の現象: "Electrical phenomena",
      ばらばらな物質の中の電気の理解が深まった:
        "Deeper understanding of electricity in disordered materials",
    },
    "prigogine-disorder": {
      "もとにもどらない変化は、ふつうは、よりばらばらなほうへ向かう":
        "Irreversible changes normally head towards greater disorder",
      きちんとしている: "Ordered",
      ばらばら: "Disordered",
      "ふつうは ばらばらなほうへ": "Normally towards disorder",
    },
    "prigogine-order": {
      "つりあいにたどりつく前に、ばらばらな状態から、きちんとした形が生まれることがある（散逸構造）":
        "Before balance is reached, ordered forms can arise from disorder (dissipative structures)",
      ばらばら: "Disordered",
      きちんとした形が生まれる: "An ordered form arises",
      散逸構造: "Dissipative structure",
    },
    "prigogine-use": {
      "散逸構造の考えは、いろいろな分野で使われている":
        "The idea of dissipative structures is used in many fields",
      散逸構造: "Dissipative",
      の考え: "structures",
      いろいろな分野で使われている: "Used in many fields",
    },
    "vanvleck-impurity": {
      "結晶の中にほかの原子を入れると、性質が変わることがある":
        "Putting other atoms into a crystal can change its properties",
      "結晶の中に入った ほかの原子（赤）": "Other atoms inside the crystal (red)",
      性質が: "Do properties",
      "変わる？": "change?",
    },
    "vanvleck-field": {
      "結晶の中の電気の力（結晶場）が、入りこんだ原子にどうはたらくか（1930年代）":
        "How the electric forces in a crystal (crystal field) act on an inserted atom (1930s)",
      まわりからの: "Electric forces",
      電気の力: "from around it",
      "（結晶場）": "(crystal field)",
      "1930年代 ヴァン・ヴレック": "1930s: Van Vleck",
    },
    "vanvleck-moment": {
      "電子どうしのはたらき合いで、結晶の中のところどころに小さな磁石ができる":
        "Electron interactions create tiny magnets here and there in the crystal",
      小さな磁石: "Tiny magnet",
      "（磁気モーメント）": "(magnetic moment)",
      電子どうしのはたらき合いでできる: "Formed by interactions between electrons",
    },
    "yalow-tiny": {
      "血液の中のホルモンは、とてもわずかな量しかない":
        "Hormones are present in the blood only in tiny amounts",
      血液: "Blood",
      ホルモンは: "Hormones are",
      ほんのわずか: "only a tiny amount",
      "どうはかる？": "How to measure?",
    },
    "yalow-tracer": {
      "放射線を出すヨウ素を目印にして、インスリンなどのホルモンを追いかける":
        "Tracking hormones such as insulin with radioactive iodine as a marker",
      ホルモン: "Hormone",
      "ヨウ素（I）の目印をつけた ホルモン": "Hormone marked with iodine (I)",
      目印の放射線で: "Tracked by",
      追いかける: "the marker’s radiation",
    },
    "yalow-measure": {
      "ラジオイムノアッセイで、ごくわずかな物質の量をはかれるようになった":
        "Radioimmunoassay made it possible to measure tiny amounts of substances",
      ラジオイムノアッセイ: "Radioimmunoassay",
      ごくわずかな量もはかれる: "Even tiny amounts can be measured",
      血液の中のホルモンの量がわかる: "The amount of hormone in the blood is known",
    },
    "rz-long": {
      "DNA はとても長い分子。決まった場所で切る道具がほしい":
        "DNA is a very long molecule. A tool to cut it at specific places is needed",
      "とても長い DNA": "Very long DNA",
      "決まった場所で切る道具は？": "A tool to cut it at specific places?",
    },
    "rz-cut": {
      "制限酵素は、DNA の決まった並びのところで DNA を切る":
        "A restriction enzyme cuts DNA where there is a particular sequence",
      決まった並び: "Particular sequence",
      制限酵素がここで切る: "The restriction enzyme cuts here",
    },
    "rz-use": {
      "切った DNA の切れはしで、遺伝子の地図づくりや研究ができる":
        "DNA fragments make gene mapping and research possible",
      "DNA の切れはし": "DNA fragments",
      遺伝子の地図: "Gene map",
      つくりを調べる: "Study structure",
      組みかえる: "Recombine",
      遺伝子の研究の道具になった: "A tool for gene research",
    },
    "kapitsa-cold": {
      "とても低い温度で物質の性質が変わる。液体ヘリウムはたくさんつくるのがむずかしかった":
        "Materials change at very low temperatures. Liquid helium was hard to make in quantity",
      とても低い温度: "Very low temperature",
      液体ヘリウム: "Liquid helium",
      たくさん: "Can’t make",
      "つくれない？": "much of it?",
    },
    "kapitsa-liquefy": {
      "1934年、液体ヘリウムを大量につくる方法を生み出した":
        "1934: a method of producing liquid helium in quantity",
      ヘリウムを: "Apparatus to",
      冷やす装置: "cool helium",
      液体ヘリウムを大量に: "Liquid helium in quantity",
      "1934年": "1934",
    },
    "kapitsa-superfluid": {
      "1937年、液体ヘリウムが少しもひっかからずに流れる「超流動」を見つけた":
        "1937: “superfluidity,” liquid helium flowing without any friction, was found",
      すいすい流れる: "Flows smoothly",
      超流動: "Superfluidity",
      少しもひっかからない: "No friction at all",
      "1937年 とても低い温度で": "1937: at very low temperature",
    },
    "cmb-weak": {
      "宇宙からの電波は、波長が短くなるほど弱くなると考えられていた":
        "Radio waves from space were thought to become weaker as the wavelength became shorter",
      "波長が短い →": "Shorter wavelength →",
      強さ: "Strength",
      "だんだん弱くなる？": "Weaker and weaker?",
    },
    "cmb-antenna": {
      "1964年、波長7cmくらいのマイクロ波が思っていたより強かった。はじめは、はかりまちがいと考えた":
        "1964: microwaves of about 7 cm wavelength were stronger than expected. At first it was thought to be a measurement error",
      アンテナ: "Antenna",
      "7cmくらいの": "About 7 cm",
      マイクロ波が強い: "Microwaves are strong",
      "はかりまちがい？": "Measurement error?",
      "1964年 ペンジアスとウィルソン": "1964: Penzias and Wilson",
    },
    "cmb-bigbang": {
      "強いマイクロ波は本当にあった。宇宙のはじまり（ビッグバン）の名ごりと考えられている":
        "The strong microwaves were real. They are thought to be a remnant of the beginning of the universe (the Big Bang)",
      ビッグバン: "Big Bang",
      いまの宇宙に: "A remnant left",
      のこる名ごり: "in today’s universe",
    },
    "pmitchell-atp": {
      "ATP がリン酸を1つはなして ADP になるとき、エネルギーが出る":
        "When ATP gives up one phosphate and becomes ADP, energy is released",
      リン酸: "Phosphate",
      エネルギーが出る: "Energy released",
      "ATP はどうつくられ、どうこわれるのか？": "How is ATP made and broken down?",
    },
    "pmitchell-membrane": {
      "ミトコンドリアの膜をこえて、電子と水素イオンが流れる（1961年）":
        "Electrons and hydrogen ions flow across the mitochondrial membrane (1961)",
      ミトコンドリアの膜: "Mitochondrial membrane",
      "水素イオン（H+）が 膜をこえて流れる": "Hydrogen ions (H+) flow across the membrane",
    },
    "pmitchell-flow": {
      "膜の両がわの電気のちがいで流れがおこり、ATP がつくられる（化学浸透説）":
        "The electrical difference across the membrane drives a flow, and ATP is made (chemiosmotic theory)",
      酵素: "Enzyme",
      "ATP ができる": "ATP is made",
      電気のちがいで流れがおこる: "Electrical difference drives the flow",
    },
    "ct-xray": {
      "1方向からのX線写真では、体の断面はわからない":
        "An X-ray photograph from one direction cannot show a cross-section of the body",
      X線: "X-rays",
      フィルム: "Film",
      "体の断面（輪切り）は": "A cross-section (slice)",
      "わからない？": "of the body?",
    },
    "ct-angles": {
      "いろいろな向きから体にX線を当てて、体を通ったX線を記録する":
        "X-rays are sent through the body from many directions and recorded",
      "いろいろな向きから X線を当てて記録": "X-rays from many directions, recorded",
    },
    "ct-image": {
      "記録をコンピューターで計算すると、体の断面の画像ができる（CT）":
        "Calculating the records by computer produces an image of a cross-section of the body (CT)",
      X線の記録: "X-ray records",
      計算: "Calculation",
      断面の画像: "Cross-section image",
      "CT（コンピューター断層撮影）": "CT (computed tomography)",
    },
    "ew-forces": {
      "自然界の4つの基本的な力。電磁気の力と弱い力は、別のものに見えていた":
        "The four fundamental forces of nature. The electromagnetic force and the weak force seemed to be different things",
      重力: "Gravity",
      電磁気の力: "Electromagnetic force",
      弱い力: "Weak force",
      強い力: "Strong force",
      自然界の4つの基本的な力: "The four fundamental forces of nature",
      "電磁気の力と弱い力は 別もの？": "Are electromagnetism and the weak force different?",
    },
    "ew-unify": {
      "電磁気の力と弱い力を、1つの「電弱相互作用」にまとめた（1968年ごろまでに）":
        "The electromagnetic force and the weak force were united into one “electroweak interaction” (by around 1968)",
      電磁気の力: "Electromagnetic force",
      弱い力: "Weak force",
      電弱相互作用: "Electroweak interaction",
      "グラショー・サラム・ワインバーグ": "Glashow, Salam, Weinberg",
    },
    "ew-neutral": {
      "理論が予言した「弱い中性カレント」が、のちの実験でたしかめられた":
        "The “weak neutral current” predicted by the theory was later confirmed by experiments",
      理論の予言: "Theory’s prediction",
      実験でたしかめた: "Confirmed by experiment",
      弱い中性カレント: "Weak neutral current",
      予言が実験で正しいとわかった: "Experiments showed the prediction was right",
    },
    "synth-question": {
      "化学反応で、自然にはない化合物も実験室でつくれる。ほしい炭素の化合物をどうつくるか":
        "Chemical reactions can make compounds not found in nature. How can the carbon compounds we want be made?",
      ほしい化合物: "Desired compound",
      "自然にはない化合物も つくれる": "Even compounds not in nature can be made",
    },
    "hcbrown-boron": {
      "ホウ素をふくむ化合物を炭素の化合物と反応させて、ほかの炭素の化合物をつくる（1950年代の終わり）":
        "Compounds containing boron are reacted with carbon compounds to make other carbon compounds (late 1950s)",
      ホウ素の化合物: "Boron compound",
      炭素の化合物: "Carbon compound",
      新しい炭素の化合物: "New carbon compound",
      "1950年代の終わり ブラウン": "Late 1950s: Brown",
    },
    "hcbrown-use": {
      "いろいろな炭素の化合物がつくれるようになり、くすりなどづくりに使われている":
        "Many kinds of carbon compounds can now be made, and the method is used in making medicines and more",
      化合物A: "Compound A",
      化合物B: "Compound B",
      化合物C: "Compound C",
      くすりなどをつくるのに使われている: "Used in making medicines and more",
    },
    "wittig-double": {
      "リンと炭素の化合物を反応させると、炭素どうしの二重結合をもつ化合物ができる（1953年）":
        "Reacting a compound of phosphorus and carbon gives a compound with a carbon–carbon double bond (1953)",
      リンと炭素の化合物: "Phosphorus–carbon compound",
      炭素の化合物: "Carbon compound",
      炭素どうしの二重結合: "Carbon–carbon double bond",
      "1953年 ウィッティヒ反応": "1953: the Wittig reaction",
    },
    "wittig-vitamin": {
      "この反応で、ビタミンAのような体ではたらく物質も人の手でつくれる":
        "With this reaction, substances that work in the body, such as vitamin A, can be made by people",
      ウィッティヒ反応: "Wittig reaction",
      ビタミンA: "Vitamin A",
      "体ではたらく物質も 人の手でつくれる": "Substances that work in the body can be made",
    },
    "berg-question": {
      "DNA を人の手で組みかえることはできるのか": "Can people recombine DNA?",
      "ウイルスの DNA": "Viral DNA",
      "細菌の DNA": "Bacterial DNA",
      "べつの生きものの DNA を、つなげられるか": "Can DNA from different living things be joined?",
    },
    "berg-join": {
      "1972年、細菌の DNA をウイルスの DNA に組みこんだ":
        "1972: bacterial DNA was inserted into viral DNA",
      "ウイルスの DNA": "Viral DNA",
      "細菌の DNA": "Bacterial DNA",
      "1972年": "1972",
      "2つの生きものの部品でできた、はじめての DNA": "The first DNA made of parts from two living things",
    },
    "berg-use": {
      "組換え DNA は、薬になる物質をつくる細菌への道をひらいた":
        "Recombinant DNA opened the way to bacteria that make medicinal substances",
      "組換え DNA": "Recombinant DNA",
      細菌: "Bacteria",
      薬になる物質: "Medicinal substance",
      "「遺伝子工学」とよばれる新しい技術が生まれた": "A new technology called “genetic engineering” was born",
    },
    "cp-mirror": {
      "左右と、物質と反物質を入れかえた「鏡の世界」でも、法則は変わらないと考えられていた":
        "The laws were thought to stay the same even in a “mirror world” with left–right and matter–antimatter swapped",
      鏡: "Mirror",
      物質: "Matter",
      反物質: "Antimatter",
      "鏡の世界でも 法則は同じ？": "Same laws in the mirror world?",
    },
    "cp-kaon": {
      "1964年、中性K中間子がこわれるようすから、物質と反物質の対称性のやぶれを見つけた":
        "1964: from the decay of neutral K mesons, the breaking of matter–antimatter symmetry was found",
      中性K中間子: "Neutral K meson",
      こわれる: "Decays",
      対称性が: "Symmetry",
      やぶれていた: "was broken",
      "1964年 クローニンとフィッチ": "1964: Cronin and Fitch",
    },
    "cp-time": {
      "時間を逆にしても同じ、という対称性も成り立たない":
        "The symmetry of staying the same when time is reversed does not hold either",
      前に進める: "Run forward",
      時間を逆にする: "Reverse time",
      まったく同じにはならない: "Not exactly the same",
    },
    "seq-dna": {
      "ゲノムは DNA の中にヌクレオチドの長い列としてしまわれている。ならび方を決める必要があった":
        "The genome is stored in DNA as a long chain of nucleotides. Their order had to be determined",
      "この ならび方は？": "What is this order?",
      "DNA（ヌクレオチドの長い列）": "DNA (a long chain of nucleotides)",
    },
    "seq-label": {
      "1976年、DNA の分子のはしに放射性の物質で目じるしをつけた":
        "1976: one end of a DNA molecule was marked with a radioactive substance",
      目じるし: "Marker",
      "1976年 マクサムとギルバート": "1976: Maxam and Gilbert",
      "DNA のはしに放射性の目じるし": "A radioactive marker at the end of the DNA",
    },
    "seq-gel": {
      "薬で長さのちがう切れはしをつくり、電気泳動でならべるとならび方がわかる":
        "Chemicals make fragments of different lengths; lining them up by electrophoresis reveals the order",
      ならび方が: "The order",
      わかる: "is revealed",
      電気泳動: "Electrophoresis",
    },
    "mhc-reject": {
      "ほかの人から移植した細胞は、体から追い出されることがある。なぜ見分けられるのか":
        "Cells transplanted from another person can be driven out of the body. How does the body tell them apart?",
      自分の細胞: "Own cell",
      よその細胞: "Foreign cell",
      "追い出される（拒絶）": "Driven out (rejected)",
      "どうして見分けられる？": "How can they be told apart?",
    },
    "mhc-tag": {
      "細胞の表面には、遺伝子で決まる「目じるし」（組織適合抗原）がある":
        "On the cell surface there are “markers” (histocompatibility antigens) determined by genes",
      細胞: "Cell",
      表面の目じるし: "Surface markers",
      遺伝子で決まる: "Set by genes",
      "組織適合抗原（人では HLA）": "Histocompatibility antigens (HLA in humans)",
    },
    "mhc-match": {
      "腎臓の移植では、提供する人と受ける人の型を調べると、うまくいく見こみが高くなる":
        "In kidney transplants, checking the types of donor and recipient raises the chance of success",
      提供する人: "Donor",
      型を調べる: "Check type",
      受ける人: "Recipient",
      合わせる: "Match",
      "腎臓の移植が うまくいきやすい": "Kidney transplant more likely to succeed",
    },
    "laserspec-levels": {
      "電子はエネルギーの段をうつるとき、決まった色の光を出したり吸ったりする":
        "When electrons move between energy steps, they give off or take in light of a particular color",
      段: "Steps",
      決まった色の光: "Light of a set color",
      "光を調べれば 原子のようすがわかる": "Studying light reveals the atom",
    },
    "laserspec-laser": {
      "波がそろったレーザーの光で、エネルギーの段をとても正確にはかる（1960年代）":
        "Laser light with waves in step measures energy levels very precisely (1960s)",
      レーザー: "Laser",
      波がそろった光: "Light with waves in step",
      原子: "Atom",
      とても正確にはかれる: "Very precise measurement",
      "1960年代": "1960s",
    },
    "laserspec-use": {
      "レーザー分光学は、原子や分子を細かく調べる道具になった":
        "Laser spectroscopy became a tool for studying atoms and molecules in detail",
      水素の研究: "Hydrogen research",
      大切な数が正確に: "A key number, precisely",
      エンジン: "Engines",
      燃え方を調べる: "Studying combustion",
      原子や分子を細かく調べる道具: "A tool for studying atoms and molecules",
    },
    "esca-photon": {
      "エネルギーの大きい光が当たると、電子が原子から飛び出す（光電効果）":
        "When light with enough energy strikes an atom, an electron flies out (the photoelectric effect)",
      "光（X線など）": "Light (e.g. X-rays)",
      原子: "Atom",
      電子が飛び出す: "Electron flies out",
      光電効果: "Photoelectric effect",
    },
    "esca-measure": {
      "飛び出した電子のエネルギーをはかり、原子のエネルギーの段を正確に決めた（1950年代）":
        "Measuring the energy of ejected electrons fixed atomic energy levels precisely (1950s)",
      原子: "Atom",
      電子: "Electron",
      エネルギーを: "Instrument that",
      細かくはかる装置: "measures energy finely",
      "1950年代 シーグバーンたち": "1950s: Siegbahn and colleagues",
    },
    "esca-use": {
      "電子のエネルギーのわずかなちがいから、原子のまわりのようすもわかる（ESCA）":
        "Tiny differences in electron energy also reveal the atom’s surroundings (ESCA)",
      ものの表面: "Surface of a material",
      "どの原子が、どんなまわりにいるか": "Which atoms, in what surroundings",
      "ESCA（化学分析のための電子分光法）": "ESCA (electron spectroscopy for chemical analysis)",
    },
    "sperry-halves": {
      "脳の右半分と左半分は、にたつくりで、神経の線でつながっている":
        "The right and left halves of the brain have similar structure and are connected by nerve fibers",
      左半分: "Left half",
      右半分: "Right half",
      "同じはたらきをしている？": "Do they do the same work?",
    },
    "sperry-cut": {
      "左右のつながりを切ると、片方がおぼえたことは、もう片方につたわらない（1950年代）":
        "When the connections are cut, what one half learns does not reach the other (1950s)",
      おぼえた: "Learned",
      つたわらない: "Not passed on",
      つながりを切る: "Connections cut",
      "1950年代 サルの研究": "1950s: research on monkeys",
    },
    "sperry-roles": {
      "左半分はことばや計算、右半分は形や空間、音楽のような音が得意":
        "The left half is good at language and calculation; the right half at shapes, space and sounds like music",
      左半分: "Left half",
      "ことば・計算": "Language, calculation",
      筋道を立てる: "Logical thinking",
      右半分: "Right half",
      "形・空間": "Shapes, space",
      音楽のような音: "Sounds like music",
      "1960年代のはじめ": "Early 1960s",
    },
    "visual-signal": {
      "光は網膜で信号にかわり、脳へ送られる。像はそのまま送られると考えられていた":
        "Light becomes signals in the retina and goes to the brain. The image was thought to be sent as it is",
      "目（網膜）": "Eye (retina)",
      信号: "Signals",
      脳: "Brain",
      "スクリーンのように そのまま？": "As it is, like a screen?",
    },
    "visual-cells": {
      "脳の細胞は、明るさのちがい・線の向き・動きを順番に分けて調べる（1960年代）":
        "Brain cells analyze brightness differences, line direction and movement step by step (1960s)",
      明るさのちがい: "Brightness",
      線の向き: "Line direction",
      動き: "Movement",
      順番に分けて読みとる: "Read step by step",
      "1960年代 ヒューベルとウィーセル": "1960s: Hubel and Wiesel",
    },
    "visual-early": {
      "見たものを読みとる力は、生まれてすぐのころに育つ。小さいころに見るものが大切":
        "The ability to interpret what we see develops right after birth. What we see when small matters",
      生まれてすぐ: "Right after birth",
      力が育つ時期: "When the ability grows",
      大人: "Adult",
      "小さいころに見るものが 見え方を決める": "Early seeing shapes later seeing",
    },
    "phase-critical": {
      "臨界点のちかくでは、大きなゆらぎから小さなゆらぎまでが同時におこる": "Near the critical point, fluctuations of every size, large and small, happen at once",
      "液体": "Liquid",
      "気体": "Gas",
      "臨界点": "Critical point",
      "大小のゆらぎが同時に。計算が無限大に？": "Fluctuations of all sizes. Infinite results?",
    },
    "phase-steps": {
      "1971年、むずかしい問題を、かんたんな問題のならびに分けて1つずつ解いた": "1971: a hard problem was split into a series of simpler problems and solved one by one",
      "むずかしい問題": "Hard problem",
      "問題1": "Step 1",
      "問題2": "Step 2",
      "答え": "Answer",
      "1つずつ解く（1971年 ウィルソン）": "Solve one by one (1971, Wilson)",
    },
    "phase-universal": {
      "液体、磁石、合金など、ちがう物質でも臨界点のちかくでは同じようにふるまう": "Liquids, magnets, alloys and other different materials behave alike near the critical point",
      "液体": "Liquid",
      "磁石": "Magnet",
      "合金": "Alloy",
      "臨界点のちかくでは 同じふるまい": "Same behavior near the critical point",
    },
    "klug-problem": {
      "X線で形を調べるには結晶が必要。ウイルスや染色体の材料は結晶にできなかった": "X-ray methods need crystals. Viruses and chromosome material could not be crystallized",
      "X線の方法": "X-ray method",
      "結晶が必要": "Needs crystals",
      "ウイルス・染色体": "Viruses, chromosomes",
      "結晶にできない": "Can’t crystallize",
      "どうやって形を調べる？": "How to study their shape?",
    },
    "klug-method": {
      "いくつかの向きからとった電子顕微鏡の写真を組み合わせて、立体の形をつくりなおす": "Electron micrographs taken from several directions are combined to rebuild the 3D shape",
      "写真A": "Image A",
      "写真B": "Image B",
      "写真C": "Image C",
      "立体の形": "3D shape",
      "1960年代 クルーグ": "1960s: Klug",
    },
    "klug-virus": {
      "タバコモザイクウイルスでは、核酸のひもと同じタンパク質がたくさん集まって、らせんをつくる": "In tobacco mosaic virus, a nucleic acid thread and many identical proteins form a helix",
      "核酸のひも": "Nucleic acid thread",
      "同じタンパク質": "Identical proteins",
      "タバコモザイクウイルスのらせん": "The helix of tobacco mosaic virus",
    },
    "pg-what": {
      "プロスタグランジンは、体のはたらきをととのえるホルモンのような物質": "Prostaglandins are hormone-like substances that regulate the body’s functions",
      "体が傷つくなど": "Body under attack",
      "プロスタグランジン": "Prostaglandins",
      "ホルモンのような物質": "Hormone-like",
      "どんなつくりで、どうできる？": "What structure? How are they made?",
    },
    "pg-path": {
      "あぶらのなかま（不飽和脂肪酸）から、プロスタグランジンのなかまができる": "Prostaglandins and related substances are made from a kind of fat (unsaturated fatty acids)",
      "不飽和脂肪酸": "Unsaturated fatty acid",
      "あぶらのなかま": "A kind of fat",
      "プロスタグランジン": "Prostaglandins",
      "トロンボキサン": "Thromboxanes",
      "ロイコトリエン": "Leukotrienes",
      "なかまが": "Related",
      "できる": "substances",
    },
    "pg-aspirin": {
      "1971年、アスピリンはプロスタグランジンができるのを止めることできくとわかった": "1971: aspirin was found to work by stopping prostaglandins from being made",
      "不飽和脂肪酸": "Unsaturated fatty acid",
      "プロスタグランジン": "Prostaglandins",
      "アスピリン": "Aspirin",
      "できるのを止める（1971年 ベイン）": "Stops them being made (1971, Vane)",
    },
    "pg-use": {
      "プロスタグランジンのなかまの研究は、いろいろなくすりにつながった": "Research on prostaglandins and related substances led to many medicines",
      "胃のかいよう": "Stomach ulcers",
      "血の流れ": "Circulation",
      "いたみ": "Pain",
      "くすりづくりにつながった": "Led to medicines",
    },
    "star-life": {
      "ガスとちりの雲がちぢんで星ができ、中心で水素がヘリウムにかわる": "A cloud of gas and dust contracts into a star, and hydrogen turns into helium at its center",
      "ガスとちり": "Gas and dust",
      "星": "Star",
      "水素 →": "Hydrogen →",
      "ヘリウム": "Helium",
      "そのあと星はどうなる？": "What happens to the star next?",
    },
    "chandra-whitedwarf": {
      "水素が少なくなった星は、ちぢんで小さく明るい白色わい星になる（1930年代）": "A star low on hydrogen shrinks into a small, bright white dwarf (1930s)",
      "年をとった星": "Aging star",
      "ちぢむ": "Shrinks",
      "白色わい星": "White dwarf",
      "1930年代 チャンドラセカール": "1930s: Chandrasekhar",
    },
    "star-ends": {
      "白色わい星の物質は1立方センチメートルで約1000キログラム。重い星はブラックホールになることもある": "White dwarf matter weighs about 1,000 kg per cubic centimeter. Heavy stars can become black holes",
      "白色わい星": "White dwarf",
      "1cm³で 約1000kg": "About 1,000 kg per cm³",
      "重い星": "Heavy star",
      "ブラックホールにも": "Can become a black hole",
      "星の一生の終わり": "The end of a star’s life",
    },
    "star-elements": {
      "星の中心の原子核の反応で、水素からいろいろな元素ができる（1950年代）": "Nuclear reactions at a star’s center make many elements from hydrogen (1950s)",
      "水素": "Hydrogen",
      "ヘリウム": "Helium",
      "もっと重い元素": "Heavier elements",
      "1950年代 ファウラーたち": "1950s: Fowler and colleagues",
    },
    "star-earth": {
      "星でできた元素が、地球や宇宙のものの材料になった": "Elements made in stars became the materials of the Earth and the universe",
      "星": "Star",
      "元素": "Elements",
      "地球": "Earth",
      "わたしたちの材料も 星から": "Our materials also came from stars",
    },
    "taube-ions": {
      "水の中の金属イオンは、ほかの分子とむすびついて錯体になる。電子はどううつる？": "Metal ions in water join other molecules to form complexes. How do electrons move?",
      "金属イオン": "Metal ion",
      "電子は": "How do",
      "どううつる？": "electrons move?",
      "錯体の中の電子": "Electrons in complexes",
    },
    "taube-bridge": {
      "分子が2つの金属イオンのあいだに橋をかけ、電子が橋をわたってうつる（1950年ごろ）": "A molecule bridges two metal ions, and the electron crosses the bridge (around 1950)",
      "金属イオン": "Metal ion",
      "橋になる分子": "Bridging molecule",
      "電子 →": "Electron →",
      "1950年ごろ タウビー": "Around 1950: Taube",
    },
    "taube-use": {
      "タウビーの考えは、生化学などで役立ってきた。呼吸にも電子のうつりかわりがかかわる": "Taube’s ideas proved useful in biochemistry. Breathing also involves electron transfer",
      "生化学": "Biochemistry",
      "生き物の化学": "Chemistry of life",
      "呼吸": "Breathing",
      "電子のうつりかわり": "Electron transfer",
      "電子がうつる反応": "Electron transfer reactions",
    },
    "mcc-kernel": {
      "トウモロコシのつぶに、色のこいまだらもようが出ることがあった": "Corn kernels sometimes showed mottled patches of darker color",
      "まだらもようは なぜできる？": "Why do the patches appear?",
    },
    "mcc-move": {
      "遺伝の因子が、染色体の上で場所をかえる（1940〜50年代）": "Genetic elements change position on the chromosome (1940s–50s)",
      "動く因子（Ds）": "Moving element (Ds)",
      "場所をかえる": "Changes place",
      "9番目の染色体": "Chromosome 9",
      "1940〜50年代 マクリントック": "1940s–50s: McClintock",
    },
    "mcc-switch": {
      "動く因子がとなりに来ると遺伝子ははたらかず、はなれるとまたはたらく": "When a moving element sits next to a gene, the gene is off; when it leaves, the gene works again",
      "遺伝子＋動く因子": "Gene + moving element",
      "はたらかない": "Off",
      "動く因子がはなれる": "Element leaves",
      "またはたらく": "Works again",
      "遺伝子のスイッチ": "A gene switch",
    },
    "wz-forces": {
      "自然の4つの基本的な力の1つ「弱い力」をつたえる粒子 W と Z は、まだ見つかっていなかった": "W and Z, the particles that carry the “weak force,” one of nature’s four fundamental forces, had not yet been found",
      "重力": "Gravity",
      "電磁気の力": "Electromagnetic",
      "弱い力": "Weak force",
      "強い力": "Strong force",
      "W と Z は どこに？": "Where are W and Z?",
      "ベータ崩壊や 太陽の中の反応": "Beta decay and reactions in the sun",
    },
    "wz-collide": {
      "陽子と反陽子をとても速くして、正面からぶつける（1976年の提案）": "Protons and antiprotons are made very fast and collided head-on (proposed 1976)",
      "陽子": "Proton",
      "反陽子": "Antiproton",
      "ドン": "Bang",
      "1976年 ルビアの提案": "1976: Rubbia’s proposal",
    },
    "wz-cooling": {
      "反陽子を加速器のリングにたくさんためて、こい束にする": "Many antiprotons are stored in an accelerator ring to make a dense beam",
      "リング": "Ring",
      "反陽子を": "Store many",
      "たくさんためる": "antiprotons",
      "ファンデルメールの方法": "Van der Meer’s method",
    },
    "wz-found": {
      "1983年、W と Z が見つかった。10億回ほどぶつけて、やっと10個ほど": "1983: W and Z were found. About a billion collisions gave only about ten",
      "1983年 発見": "Found in 1983",
      "10億回ほどぶつけて やっと10個ほど": "About a billion collisions, about ten particles",
    },
    "spps-problem": {
      "1回ごとにまじりものを取りのぞくのが大変。90%の成功を100回くり返すと0.003%しかのこらない": "Removing impurities each step is hard. With 90% success per step, 100 steps leave only 0.003%",
      "1回90% × 100回 → 0.003%": "90% per step × 100 steps → 0.003%",
      "まじりものを取りのぞくのが大変": "Removing impurities is hard",
    },
    "spps-solid": {
      "のびていくくさりを固体のつぶにつなぎ、1つ足すごとに洗い流す（1960年代のはじめ）": "The growing chain is attached to a solid bead and washed after each addition (early 1960s)",
      "固体": "Solid",
      "1つ足して": "Add one,",
      "洗い流す": "then wash",
      "1960年代のはじめ メリフィールド": "Early 1960s: Merrifield",
    },
    "spps-use": {
      "この方法は機械で自動でできるようになり、くすりや遺伝子の研究に使われている": "The method became automated and is used in research on medicines and genes",
      "自動の機械": "Automatic machines",
      "新しいくすり": "New medicines",
      "遺伝子の研究": "Gene research",
      "ペプチドとタンパク質の化学をかえた": "It changed peptide and protein chemistry",
    },
    "ab-what": {
      "抗体は抗原にくっついてはたらきを止める。1つの細胞がつくる抗体は1種類": "Antibodies stick to antigens and stop them. Each cell makes one kind of antibody",
      "細胞": "Cell",
      "抗体": "Antibody",
      "抗原": "Antigen",
      "1つの細胞 → 1種類の抗体": "One cell → one kind of antibody",
    },
    "jerne-select": {
      "抗体ははじめからいろいろでき、入ってきた抗原がいちばん合うものを選ぶ（1955年）": "Many antibodies exist from the start, and an incoming antigen selects the best fit (1955)",
      "抗原": "Antigen",
      "いちばん合うものを選ぶ": "Selects the best fit",
      "1955年 イェルネの考え": "1955: Jerne’s idea",
    },
    "jerne-network": {
      "抗体どうしもくっつき合ってつりあう。抗原が入るとつりあいがくずれる（1974年）": "Antibodies also bind each other in balance; an antigen upsets the balance (1974)",
      "つりあい": "Balance",
      "抗原": "Antigen",
      "くずれる → 反応": "Upset → reaction",
      "1974年 ネットワーク説": "1974: network theory",
    },
    "hybridoma": {
      "抗体をつくる細胞と、ふえつづけるがんの細胞をくっつけると、1種類の抗体をつくりつづける（1975年）": "Fusing an antibody-making cell with a multiplying cancer cell gives cells that keep making one antibody (1975)",
      "抗体を": "Antibody",
      "つくる細胞": "-making cell",
      "＋": "+",
      "ふえる": "Dividing",
      "がんの細胞": "cancer cell",
      "くっついた": "Fused",
      "1種類の抗体を": "Keeps making",
      "つくりつづける": "one antibody",
      "1975年 ケーラーとミルスタイン": "1975: Köhler and Milstein",
    },
    "mab-use": {
      "モノクローナル抗体は、病気を見分けること、研究、治療などに使われる": "Monoclonal antibodies are used for diagnosis, research and treatment",
      "病気を見分ける": "Diagnosis",
      "ウイルスの研究": "Virus research",
      "治療": "Treatment",
      "モノクローナル抗体の使いみち": "Uses of monoclonal antibodies",
    },
    "qhe-hall": {
      "金属の板に電気を流し、直角に磁石の力をかけると、横向きに電圧が生まれる（ホール効果）": "Current in a metal strip with a magnetic force at right angles produces a sideways voltage (the Hall effect)",
      "電気の流れ": "Current",
      "磁石の力（板に直角）": "Magnetic force (at right angles)",
      "横に電圧": "Sideways voltage",
      "うすい層の電子では どうなる？": "What about electrons in a thin layer?",
    },
    "qhe-steps": {
      "強い磁石の力をかえると、電気の流れやすさが階段のようにとびとびにかわる（1980年）": "Changing the strong magnetic force makes conductance change in steps (1980)",
      "磁石の力 →": "Magnetic force →",
      "流れやすさ": "Conductance",
      "1980年 階段のようにかわる": "1980: changes like a staircase",
    },
    "qhe-standard": {
      "階段の高さはとても正確で、電気抵抗の基準に使える": "The step heights are very exact and can serve as a resistance standard",
      "ずれは1000万分の1より小さい": "Off by less than 1 part in 10 million",
      "電気抵抗のものさしに": "A yardstick for resistance",
    },
    "xtal-phase": {
      "X線の点の明るさははかれるが、位相ははかれない": "The brightness of X-ray spots can be measured, but not their phases",
      "明るさ：はかれる": "Brightness: measurable",
      "位相：？": "Phase: ?",
      "原子の場所を知るには 位相も必要": "Phases are needed to locate atoms",
    },
    "xtal-direct": {
      "はかった明るさから、位相をもとめる式をつくった（1950年代のはじめ）": "Equations were built to find phases from measured brightness (early 1950s)",
      "はかった明るさ": "Measured brightness",
      "式": "Equations",
      "位相": "Phases",
      "1950年代のはじめ ハウプトマンとカール": "Early 1950s: Hauptman and Karle",
    },
    "xtal-use": {
      "集めたデータからじかに分子の形がわかる（直接法）。コンピューターとともに広まった": "Molecular shapes come directly from the data (the direct method), spread with computers",
      "データ": "Data",
      "コンピューター": "Computer",
      "分子の形": "Molecular shape",
      "直接法": "Direct method",
    },
    "ldl-carry": {
      "血の中で、コレステロールは LDL というつぶにのって運ばれる": "In the blood, cholesterol is carried on particles called LDL",
      "血管": "Blood vessel",
      "細胞はどうとりこむ？": "How do cells take it in?",
    },
    "ldl-receptor": {
      "細胞の表面の受容体が LDL をつかまえてとりこむ（1973年）": "Receptors on the cell surface catch and take in LDL (1973)",
      "細胞": "Cell",
      "受容体": "Receptor",
      "1973年 ブラウンとゴールドスタイン": "1973: Brown and Goldstein",
    },
    "ldl-use": {
      "受容体が足りないと血の中のコレステロールがふえる。この発見がくすりのもとになった": "Too few receptors raise blood cholesterol; this finding led to medicines",
      "受容体が足りない": "Too few receptors",
      "コレステロールがふえる": "Cholesterol rises",
      "くすり（スタチン）": "Medicines (statins)",
      "コレステロールを下げる": "Lower cholesterol",
      "病気のしくみから くすりへ": "From cause of disease to medicine",
    },
    "em-limit": {
      "光の顕微鏡では、光の波の長さ（約4000オングストローム）より小さいものは見えない": "A light microscope cannot see things smaller than the wavelength of light (about 4,000 ångströms)",
      "光の顕微鏡": "Light microscope",
      "約4000Åより小さいと…": "Smaller than ~4,000 Å…",
      "見えない？": "Invisible?",
      "原子や分子は どう見る？": "How to see atoms and molecules?",
    },
    "em-lens": {
      "磁石のコイルが、電子の流れを集めるレンズになる（1933年 初めての電子顕微鏡）": "A magnetic coil acts as a lens that focuses electrons (1933: the first electron microscope)",
      "磁石のコイル": "Magnetic coil",
      "電子の流れ": "Electron beam",
      "レンズになる": "Acts as a lens",
      "1933年 ルスカ": "1933: Ruska",
    },
    "em-use": {
      "電子顕微鏡は1939年から売られ、生物学や医学などで使われる": "Electron microscopes went on sale in 1939 and are used in biology, medicine and more",
      "1939年": "1939",
      "売り出される": "Goes on sale",
      "生物学・医学": "Biology, medicine",
      "約1Åまで": "Down to ~1 Å",
      "小さな世界を見る道具": "A tool for seeing a tiny world",
    },
    "stm-tip": {
      "とがった針を表面から原子2つ分ほどはなして動かし、トンネル電流をはかる（1981年）": "A sharp tip moves about two atoms above the surface and measures tunneling current (1981)",
      "トンネル電流": "Tunneling current",
      "とがった針": "Sharp tip",
      "1981年 ビーニッヒとローラー": "1981: Binnig and Rohrer",
    },
    "stm-atoms": {
      "針でなぞると、原子1つ1つのでこぼこが見える（点字を読むように）": "Tracing with the tip reveals the bumps of individual atoms (like reading braille)",
      "原子1つ1つのでこぼこ": "Bumps of individual atoms",
      "点字を読むように なぞる": "Traced like reading braille",
    },
    "rd-question": {
      "分子どうしがぶつかって新しい分子ができる。その瞬間に何がおきている？": "Molecules collide and new molecules form. What happens at that instant?",
      "ぶつかる": "Collide",
      "その一瞬に 何がおきている？": "What happens in that instant?",
    },
    "rd-beams": {
      "2本の分子の流れを交わらせ、できた分子の動き・重さ・エネルギーをはかる（1960年代の終わり）": "Two molecular beams are crossed and the products’ motion, mass and energy measured (late 1960s)",
      "分子の流れ": "Molecular beams",
      "はかる": "Measure",
      "動き・重さ・エネルギー": "Motion, mass, energy",
      "1960年代の終わり 分子線の方法": "Late 1960s: the molecular beam method",
    },
    "rd-glow": {
      "反応でできたばかりの分子は、よぶんなエネルギーをごく弱い赤外線として出す（1950年代の終わり）": "Newly formed molecules give off extra energy as very faint infrared light (late 1950s)",
      "新しい分子": "New molecule",
      "弱い赤外線": "Faint infrared",
      "光をはかる": "Measure the light",
      "1950年代の終わり ポラニー": "Late 1950s: Polanyi",
    },
    "rd-use": {
      "反応の一瞬を調べる「反応動力学」は、燃える化学や大気の化学に役立つ": "“Reaction dynamics,” the study of the instant of reaction, helps combustion and atmospheric chemistry",
      "反応動力学": "Reaction dynamics",
      "燃える化学": "Combustion",
      "大気の化学": "Atmosphere",
      "反応の一瞬を調べる": "Studying the instant of reaction",
    },
    "gf-question": {
      "1つの細胞が分かれてふえ、いろいろな細胞になる。それを何が決める？": "One cell divides and becomes many kinds of cells. What decides this?",
      "何が決める？": "What decides?",
      "細胞のふえ方と 育ち方": "How cells grow and develop",
    },
    "gf-ngf": {
      "ネズミのがんの細胞が、ニワトリの胚の神経をぐんぐんのばした（1952年）": "Mouse tumor cells made chick embryo nerves grow vigorously (1952)",
      "ネズミのがん細胞": "Mouse tumor cells",
      "神経": "Nerve",
      "ぐんぐんのびる": "Grows vigorously",
      "1952年 神経成長因子（NGF）": "1952: nerve growth factor (NGF)",
    },
    "gf-egf": {
      "だ液せんからとったものを注射すると、生まれたばかりのネズミの目が早くひらき、歯が早く生えた": "Injecting salivary gland extract made newborn mice open their eyes and grow teeth early",
      "だ液せんの物質": "Salivary gland extract",
      "目が早くひらく・歯が早く生える": "Eyes open early, teeth come early",
      "上皮成長因子（EGF）": "Epidermal growth factor (EGF)",
    },
    "gf-use": {
      "成長因子は、きずの治り、神経、がんなどの理解に役立つ": "Growth factors help us understand wound healing, nerves, cancer and more",
      "きずの治り": "Wound healing",
      "神経のきず": "Nerve damage",
      "がん": "Cancer",
      "細胞のふえ方をきめる物質": "Substances that decide cell growth",
    },
    "sc-history": {
      "超伝導は1911年から知られていたが、液体ヘリウム（マイナス269度）で冷やす必要があり、1973年から記録がのびなかった": "Superconductivity was known since 1911 but needed liquid helium (−269 °C); from 1973 the record stalled",
      "1911年": "1911",
      "超伝導の発見": "Superconductivity found",
      "液体ヘリウム": "Liquid helium",
      "マイナス269度": "−269 °C",
      "1973年から": "From 1973",
      "記録がのびない": "Record stalls",
      "もっと高い温度で 超伝導にできない？": "Superconductivity at higher temperature?",
    },
    "sc-ceramic": {
      "1986年、銅の酸化物の焼きものが、それまでの記録より12度高い温度で超伝導になった": "1986: a copper-oxide ceramic became superconducting 12 degrees above the old record",
      "温度": "Temperature",
      "それまでの記録": "Old record",
      "12度高い": "12 degrees higher",
      "銅の酸化物の焼きもの": "Copper-oxide ceramic",
      "1986年": "1986",
      "1986年 ベドノルツとミュラー": "1986: Bednorz and Müller",
    },
    "sc-rush": {
      "世界中で研究が始まり、1987年のはじめには液体窒素で冷やせる超伝導の物質が見つかった": "Research spread worldwide; by early 1987 superconductors cooled by liquid nitrogen were found",
      "何百もの研究室": "Hundreds of labs",
      "1987年のはじめ": "Early 1987",
      "絶対零度より90度以上": "Over 90 K",
      "液体窒素で": "Liquid nitrogen",
      "強い磁石や電子の部品へ": "Toward magnets and electronics",
    },
    "hg-recognize": {
      "分子の中には、決まった相手だけを見分けてむすびつくものがある（かぎとかぎあなのように）": "Some molecules recognize and bind only particular partners (like a key and lock)",
      "ホストの分子": "Host molecule",
      "ゲスト": "Guest",
      "合わない": "No fit",
      "決まった相手だけと むすびつく": "Binds only a particular partner",
    },
    "hg-crown": {
      "王冠のような輪の分子が、まん中に金属のイオンをかかえこむ。穴の大きさでえらぶ（1967年）": "A crown-shaped ring molecule holds a metal ion in its middle, chosen by hole size (1967)",
      "イオン": "Ion",
      "穴の大きさで えらぶ": "Chosen by hole size",
      "クラウンエーテル": "Crown ether",
      "1967年 ペダーセン": "1967: Pedersen",
    },
    "hg-cryptand": {
      "イオンをかごのように立体でつつみこむ分子「クリプタンド」（1969年）": "“Cryptands,” molecules that enclose ions in 3D like a cage (1969)",
      "かごのように": "Like a cage",
      "クリプタンド": "Cryptand",
      "1969年 レーン": "1969: Lehn",
    },
    "hg-host": {
      "決まった相手だけをつかまえるホストを設計。ナトリウムをリチウムより42万倍強くつかまえる": "Hosts designed to catch particular partners; sodium bound 420,000 times more strongly than lithium",
      "ホストの分子": "Host molecule",
      "設計してつくる": "Designed and made",
      "42万倍": "420,000×",
      "強くつかまえる": "more strongly",
      "クラムのホスト": "Cram’s hosts",
    },
    "hg-use": {
      "相手を見分ける分子は、有害な金属をとりのぞくことやセンサー、酵素をまねる分子づくりに役立つ": "Recognizing molecules help remove harmful metals, make sensors and imitate enzymes",
      "有害な金属をとる": "Remove harmful metals",
      "イオンのセンサー": "Ion sensors",
      "酵素をまねる": "Imitate enzymes",
      "ホスト・ゲスト化学（超分子化学）": "Host–guest (supramolecular) chemistry",
    },
    "nu-question": {
      "ニュートリノはものにぶつかると電子を出すことがある。ニュートリノは1種類だけ？": "A neutrino hitting matter sometimes gives off an electron. Is there only one kind of neutrino?",
      "もの": "Matter",
      "電子": "Electron",
      "ニュートリノは 1種類だけ？": "Only one kind of neutrino?",
    },
    "nu-beam": {
      "加速器でニュートリノのビームをつくると、電子ではなくミューオンが出ることがあった（1962年）": "A neutrino beam from an accelerator sometimes produced a muon instead of an electron (1962)",
      "加速器": "Accelerator",
      "もの": "Matter",
      "ミューオン": "Muon",
      "ニュートリノのビーム": "Neutrino beam",
      "1962年 電子ではなくミューオンが出た": "1962: a muon, not an electron",
    },
    "nu-family": {
      "レプトンは家族のように組になる。電子と電子ニュートリノ、ミューオンとミュー・ニュートリノ": "Leptons come in family pairs: electron and electron neutrino, muon and muon neutrino",
      "電子の家族": "Electron family",
      "電子 ＋ 電子ニュートリノ": "Electron + electron neutrino",
      "ミューオンの家族": "Muon family",
      "ミューオン ＋ ミュー・ニュートリノ": "Muon + muon neutrino",
      "レプトンは組になっている": "Leptons come in pairs",
    },
    "rc-photosyn": {
      "光合成は日光のエネルギーを化学のエネルギーにかえる。その中心は膜のたんぱく質": "Photosynthesis turns sunlight into chemical energy, with membrane proteins at its heart",
      "日光": "Sunlight",
      "たんぱく質": "Protein",
      "膜": "Membrane",
      "結晶にしにくく 形がわからない": "Hard to crystallize, shape unknown",
    },
    "rc-crystal": {
      "1982年、膜のたんぱく質（反応中心）をきれいな結晶にした": "1982: the membrane protein (reaction centre) was made into clean crystals",
      "きれいな結晶": "Clean crystals",
      "1982年 ミヒェル": "1982: Michel",
    },
    "rc-xray": {
      "反応中心の結晶にX線を当てて、原子の位置を1つずつ決めた（1982〜85年）": "X-rays on reaction-centre crystals fixed the atom positions one by one (1982–85)",
      "X線": "X-rays",
      "結晶": "Crystal",
      "原子の位置": "Atom positions",
      "1つずつ決める": "Fixed one by one",
      "1982〜85年 3人の共同研究": "1982–85: joint work of three",
    },
    "rc-structure": {
      "反応中心のたんぱく質の立体のつくりがわかり、ほかの膜のたんぱく質を知る手がかりになった": "The 3D structure of the reaction centre became a clue to other membrane proteins",
      "反応中心の形": "Reaction-centre shape",
      "原子のレベルで": "At the atomic level",
      "ほかの膜のたんぱく質": "Other membrane proteins",
      "イオンのポンプなど": "Ion pumps and more",
      "膜のたんぱく質を知る手がかり": "A clue to membrane proteins",
    },
    "drug-receptor": {
      "自然の物質をかえるだけでなく、体のしくみを知ってくすりを考える": "Not just modifying natural substances, but designing medicines from how the body works",
      "自然の物質": "Natural substances",
      "少しずつかえる": "Modified bit by bit",
      "体のしくみから": "From how the body works",
      "くすりを考える": "Design medicines",
      "くすりづくりの新しい考え方": "A new way to make medicines",
    },
    "drug-beta": {
      "アドレナリンの受容体をふさぐと、心臓がおちつく（1964年 ベータ遮断薬）": "Blocking adrenaline receptors calms the heart (1964, beta-blocker)",
      "アドレナリン": "Adrenaline",
      "受容体": "Receptor",
      "心臓の細胞": "Heart cell",
      "ベータ遮断薬": "Beta-blocker",
      "ふさぐ": "Blocks",
      "1964年 心臓をおちつかせる": "1964: calming the heart",
    },
    "drug-h2": {
      "胃のヒスタミンの受容体をふさぐと胃酸がへる（1975年 シメチジン）": "Blocking histamine receptors in the stomach reduces acid (1975, cimetidine)",
      "ヒスタミン": "Histamine",
      "H2受容体": "H2 receptor",
      "胃酸": "Stomach acid",
      "へる": "Reduced",
      "胃かいよう": "Stomach ulcers",
      "手術がへった": "Less surgery",
      "1975年 シメチジン": "1975: cimetidine",
    },
    "drug-nucleic": {
      "ふつうの細胞と病気の細胞の、核酸のつくり方のちがいをねらう": "Targeting differences in how normal and diseased cells make nucleic acids",
      "ふつうの細胞": "Normal cells",
      "はたらきつづける": "Keep working",
      "がん・細菌・ウイルス": "Cancer, bacteria, viruses",
      "はたらきを止める": "Stopped",
      "ちがい": "Difference",
      "核酸のつくり方のちがいをねらう": "Aim at differences in nucleic acids",
    },
    "drug-list": {
      "白血病、マラリア、移植、痛風、細菌、ヘルペスなどのくすりが生まれた": "Medicines for leukemia, malaria, transplants, gout, bacteria, herpes and more",
      "白血病": "Leukemia",
      "1950〜51年": "1950–51",
      "マラリア": "Malaria",
      "1950年": "1950",
      "細菌の感染": "Bacterial infection",
      "1956年": "1956",
      "移植": "Transplants",
      "1957年": "1957",
      "痛風": "Gout",
      "1963年": "1963",
      "ヘルペス": "Herpes",
      "1977年": "1977",
      "たくさんのくすりが生まれた": "Many medicines were born",
    },
    "osc-question": {
      "原子は決まった振動数の電波だけを吸いこむ。もっと正確にはかれないか": "Atoms absorb only radio waves of set frequencies. Can we measure more precisely?",
      "原子": "Atom",
      "決まった振動数": "Set frequency",
      "もっと正確に？": "More precisely?",
      "原子の「時計」": "An atomic “clock”",
    },
    "osc-two": {
      "原子の通り道のはなれた2か所で電波を当てると、ずっと正確にはかれる（1949年）": "Applying radio waves at two separated points on the atoms’ path gives far more precision (1949)",
      "電波1": "Wave 1",
      "電波2": "Wave 2",
      "原子の流れ": "Atom beam",
      "はなれた2か所": "Two separated points",
      "1949年 ラムジー": "1949: Ramsey",
    },
    "osc-clock": {
      "セシウム原子のふるえ91億9263万1770回を1秒とする（1967年から）": "One second is 9,192,631,770 cesium oscillations (since 1967)",
      "セシウム原子時計": "Cesium atomic clock",
      "1秒の基準": "Standard for the second",
      "1秒 =": "1 second =",
      "91億9263万1770回のふるえ": "9,192,631,770 oscillations",
      "世界の時間の基準に": "The world’s time standard",
    },
    "trap-question": {
      "イオンや電子は速く動きまわる。1つだけとじこめれば正確に調べられる": "Ions and electrons move fast. Holding just one allows precise study",
      "速く動きまわる": "Moving fast",
      "1つだけ": "Just one",
      "1つをじっくり調べたい": "Study one carefully",
    },
    "trap-hold": {
      "電気や磁石の力のわなで、イオンをせまい場所にとじこめる（1950年代）": "A trap of electric and magnetic forces holds ions in a small space (1950s)",
      "電気や磁石の力のわな": "Trap of electric/magnetic forces",
      "とじこめる": "Holds",
      "1950年代 ペニング・トラップ、パウル・トラップ": "1950s: Penning trap, Paul trap",
    },
    "trap-single": {
      "わなの中の電子1つを見て、とても正確にはかった（1973年）": "A single electron in a trap was observed and measured very precisely (1973)",
      "わな": "Trap",
      "電子1つ": "One electron",
      "10億分の数の正確さ": "Precise to parts per billion",
      "1973年 デーメルト": "1973: Dehmelt",
    },
    "rna-question": {
      "酵素はすべてたんぱく質、RNA は遺伝の情報を運ぶものだと考えられていた": "All enzymes were thought to be proteins, and RNA a carrier of genetic information",
      "酵素": "Enzymes",
      "たんぱく質だけ？": "Only proteins?",
      "情報を運ぶだけ？": "Only carries information?",
      "それまでの考え": "The old view",
    },
    "rna-altman": {
      "大腸菌の酵素は、たんぱく質と RNA でできていて、RNA だけでも切るはたらきをした（1978年から）": "An E. coli enzyme made of protein and RNA could cut with RNA alone (from 1978)",
      "たんぱく質＋RNA": "Protein + RNA",
      "RNA だけ": "RNA alone",
      "切れた！": "It cuts!",
      "1978年から アルトマン": "From 1978: Altman",
    },
    "rna-cech": {
      "RNA が、たんぱく質なしで自分を切ってつなぎかえた（1982年）": "RNA cut and rejoined itself without protein (1982)",
      "自分で切りとる": "Cuts itself out",
      "たんぱく質なし": "No protein",
      "1982年 チェック": "1982: Cech",
    },
    "rna-use": {
      "RNA の酵素（リボザイム）は、遺伝子のはさみや、生命のはじまりの手がかりになる": "RNA enzymes (ribozymes) may serve as gene shears and give clues to the origin of life",
      "リボザイム": "Ribozymes",
      "遺伝子のはさみ": "Gene shears",
      "生命のはじまり": "Origin of life",
      "RNA も酵素になる": "RNA can be an enzyme",
    },
    "onc-question": {
      "がんをおこすウイルスはがん遺伝子をもつ。その遺伝子はどこから来た？": "Cancer-causing viruses carry oncogenes. Where did the gene come from?",
      "ウイルス": "Virus",
      "がん遺伝子": "Oncogene",
      "どこから来た？": "Where from?",
      "がん遺伝子のもと": "The origin of oncogenes",
    },
    "onc-probe": {
      "探す道具（プローブ）で調べると、いろいろな生き物のふつうの細胞にもにた遺伝子があった": "A probe showed similar genes in normal cells of many living things",
      "プローブ": "Probe",
      "細胞": "Cell",
      "1970年代のなかごろ ふつうの細胞にもあった": "Mid-1970s: found in normal cells too",
    },
    "onc-cell": {
      "がん遺伝子はもとはふつうの細胞の遺伝子で、ウイルスが取りこんでいた": "Oncogenes were normal cell genes picked up by the virus",
      "ふつうの細胞の遺伝子": "Normal cell gene",
      "取りこむ": "Picked up",
      "ウイルスのがん遺伝子": "Viral oncogene",
      "自分の遺伝子がかわってがんになることも": "Changes in our own genes can cause cancer",
    },
    "dis-question": {
      "陽子や中性子は、もっと小さなクォークでできているのだろうか": "Are protons and neutrons made of even smaller quarks?",
      "陽子": "Proton",
      "中に もっと小さな": "Smaller particles",
      "つぶがある？": "inside?",
      "クォークの考え（1960年代のはじめ）": "The quark idea (early 1960s)",
    },
    "dis-scatter": {
      "長い加速器で速い電子を陽子にぶつけると、思ったより多く大きくはね返った": "Fast electrons from a long accelerator bounced off protons at large angles more than expected",
      "約3kmの加速器": "~3 km accelerator",
      "陽子": "Proton",
      "はね返る": "Bounce back",
      "思ったより多く 大きくはね返った": "More large-angle bounces than expected",
    },
    "dis-quark": {
      "陽子の中には小さなつぶ（クォーク）があった。物質の99%以上はクォークとグルーオンでできている": "There were small particles (quarks) inside the proton. Over 99% of matter is quarks and gluons",
      "クォーク": "Quarks",
      "物質の99%以上": "Over 99% of matter",
      "クォークがある初めての証拠": "The first evidence of quarks",
    },
    "retro-target": {
      "複雑な分子を、かんたんな材料からつくりたい。どこから手をつける？": "We want a complex molecule from simple materials. Where to begin?",
      "かんたんな材料": "Simple materials",
      "？": "?",
      "つくりたい分子": "Target molecule",
      "どう組み立てればいい？": "How to build it?",
    },
    "retro-back": {
      "つくりたい分子から逆にたどり、小さな部分に分けていく（逆合成解析）": "Work backward from the target, splitting it into smaller parts (retrosynthetic analysis)",
      "つくりたい分子": "Target",
      "部分": "Parts",
      "材料": "Materials",
      "ぎゃくにたどる（1950年代の終わりから）": "Working backward (from the late 1950s)",
    },
    "retro-use": {
      "材料から順番に組み立てる。この方法で100ほどの天然の物質がつくられた": "Build up from the materials step by step; about 100 natural substances were made this way",
      "材料": "Materials",
      "組み立て": "Assemble",
      "100ほどの物質": "~100 substances",
      "くすりの物質も 手に入りやすく": "Medicinal substances easier to get",
    },
    "tx-reject": {
      "ほかの人の臓器を移しても、免疫が「よそもの」として追い出してしまう": "Even if another person’s organ is transplanted, immunity drives it out as foreign",
      "ほかの人の臓器": "Another’s organ",
      "腎臓など": "Kidney, etc.",
      "免疫": "Immunity",
      "追い出す（拒絶）": "Drives out (rejection)",
      "移植はむずかしい？": "Are transplants impossible?",
    },
    "tx-kidney": {
      "1954年、遺伝子が同じふたごのあいだで、初めて腎臓の移植に成功した": "1954: the first kidney transplant between genetically identical twins",
      "ふたご1": "Twin 1",
      "ふたご2": "Twin 2",
      "腎臓": "Kidney",
      "遺伝子が同じ": "Same genes",
      "1954年 マレー": "1954: Murray",
    },
    "tx-marrow": {
      "病気の骨髄をこわしたあと、ほかの人の骨髄の細胞を血管から入れる": "After destroying diseased marrow, another person’s marrow cells are given through a vein",
      "病気の骨髄": "Diseased marrow",
      "放射線やくすり": "Radiation, drugs",
      "骨髄の細胞": "Marrow cells",
      "血管から": "Through a vein",
      "新しい血": "New blood",
      "1950年代のなかごろから トーマス": "From the mid-1950s: Thomas",
    },
    "tx-use": {
      "腎臓の移植は約80%うまくいき、骨髄の移植で白血病なども治せるようになった": "About 80% of kidney transplants succeed, and marrow transplants can cure leukemia and more",
      "腎臓の移植": "Kidney transplants",
      "約80%うまくいく": "~80% succeed",
      "骨髄の移植": "Marrow transplants",
      "白血病なども": "Leukemia and more",
      "命を救う治療に": "Life-saving treatment",
    },
    "lc-order": {
      "ならびとみだれ。磁石はある温度より熱くなると向きがばらばらになる": "Order and disorder: a magnet’s directions become random above a certain temperature",
      "ならんでいる": "Ordered",
      "向きがそろう": "Aligned",
      "熱くする": "Heat",
      "みだれている": "Disordered",
      "向きがばらばら": "Random",
      "もっと複雑な物質では？": "What about complex materials?",
    },
    "lc-crystal": {
      "液晶は液体のように流れるのに、分子の向きがそろう（1970年代）": "Liquid crystals flow like liquids but their molecules line up (1970s)",
      "流れるのに 向きがそろう": "Flows, yet aligned",
      "1970年代 ド・ジェンヌ": "1970s: de Gennes",
    },
    "lc-polymer": {
      "ひもの形の分子（高分子）は、スパゲッティのようにからみ合う": "String-shaped molecules (polymers) tangle like spaghetti",
      "高分子も 同じようなきまりにしたがう": "Polymers follow similar rules",
    },
    "nmr-spin": {
      "原子核は小さな磁石のよう。強い磁石の中で電波を当てると、決まった振動数で反応する": "Nuclei act like tiny magnets; in a strong magnet they respond to radio waves at set frequencies",
      "強い磁石の中": "In a strong magnet",
      "核": "Nucleus",
      "電波": "Radio waves",
      "決まった": "Respond at",
      "振動数で反応": "set frequencies",
      "まわりの原子で 少しかわる": "Shifted slightly by neighbors",
    },
    "nmr-pulse": {
      "短く強い電波を何度も当て、コンピューターで計算する（1966年 フーリエ変換 NMR）": "Short strong radio pulses, then computer calculation (1966: Fourier transform NMR)",
      "短い電波": "Short pulses",
      "コンピューター": "Computer",
      "10〜100倍": "10–100×",
      "1966年 フーリエ変換": "1966: Fourier transform",
    },
    "nmr-2d": {
      "2次元の NMR で、たんぱく質のような大きな分子も調べられるようになった（1975〜76年）": "Two-dimensional NMR made it possible to study large molecules like proteins (1975–76)",
      "大きな分子も": "Even large molecules",
      "くわしく見える": "seen in detail",
      "1975〜76年 2次元 NMR": "1975–76: 2D NMR",
    },
    "ion-cell": {
      "細胞の表面では、イオンがいつも出入りしている。神経や筋肉の信号に大切": "Ions constantly move across the cell surface; this matters for nerve and muscle signals",
      "細胞の表面": "Cell surface",
      "どこを通っている？": "Where do they pass?",
    },
    "ion-patch": {
      "細いガラス管を細胞におしあて、せまい部分を流れる弱い電流をはかる（パッチクランプ法）": "A fine glass tube pressed on the cell measures weak current through a tiny patch (patch clamp)",
      "ガラス管": "Glass tube",
      "細胞の表面": "Cell surface",
      "弱い電流をはかる": "Measure weak current",
      "パッチクランプ法": "Patch clamp",
    },
    "ion-open": {
      "イオンはイオンチャネルを通る。チャネルは開いたり閉じたりする": "Ions pass through ion channels, which open and close",
      "開く": "Open",
      "閉じる": "Closed",
      "1つのチャネルの電流": "Current of one channel",
    },
    "det-question": {
      "粒子がぶつかってとび出す。その通り道をすばやく記録したい": "Particles fly out from collisions; we want to record their paths quickly",
      "通り道を すばやく記録したい": "Record paths quickly",
    },
    "det-wires": {
      "ガスの箱にたくさんの細い線をならべ、粒子が通ると近くの線に電流が流れる（1968年）": "Many thin wires in a gas box: a passing particle makes current flow in nearby wires (1968)",
      "線に電流": "Current in wires",
      "→ コンピューター": "→ computer",
      "1968年 シャルパク": "1968: Charpak",
    },
    "det-use": {
      "記録が約1000倍速くなり、10億回に1回のできごとも見つけられる": "Recording about 1,000× faster; one-in-a-billion events can be found",
      "約1000倍速い": "~1,000× faster",
      "10億回に1回": "1 in a billion",
      "めずらしいできごと": "Rare events",
      "医学・生物学": "Medicine, biology",
      "粒子の検出器の進歩": "Advances in particle detectors",
    },
    "et-question": {
      "分子から分子へ電子がうつる。その速さはどう決まる？": "Electrons move from molecule to molecule. What sets the speed?",
      "分子A": "Molecule A",
      "分子B": "Molecule B",
      "電子": "Electron",
      "うつる速さは どう決まる？": "What sets the speed?",
    },
    "et-theory": {
      "電子がうつるには、まわりの分子や液体の形とエネルギーが少しかわる必要がある（1956〜65年）": "For an electron to move, surrounding molecules and liquid must change shape and energy slightly (1956–65)",
      "電子": "Electron",
      "まわりも少しかわる（1956〜65年 マーカス）": "Surroundings change too (1956–65: Marcus)",
    },
    "et-inverted": {
      "押す力が大きすぎると、かえって反応がおそくなる（逆転領域）": "If the driving force is too large, the reaction slows down (inverted region)",
      "押す力 →": "Driving force →",
      "速さ": "Speed",
      "逆転領域": "Inverted region",
      "1980年代の終わりに確かめられた": "Confirmed in the late 1980s",
    },
    "pp-question": {
      "グリコーゲンを分解する酵素は、どうやってはたらいたり休んだりする？": "How does the enzyme that breaks down glycogen switch between working and resting?",
      "グリコーゲン": "Glycogen",
      "たくわえた糖": "Stored sugar",
      "酵素": "Enzyme",
      "はたらく？休む？": "Work? Rest?",
      "スイッチはどこに？": "Where is the switch?",
    },
    "pp-switch": {
      "たんぱく質にリン酸がつくとはたらき、はずれると止まる（1950年代のなかごろ）": "A protein works when phosphate is attached and stops when removed (mid-1950s)",
      "たんぱく質": "Protein",
      "休んでいる": "Resting",
      "リン酸をつける": "Add phosphate",
      "はずす": "Remove",
      "たんぱく質＋リン酸": "Protein + phosphate",
      "はたらく": "Working",
      "1950年代のなかごろ フィッシャーとクレブス": "Mid-1950s: Fischer and Krebs",
    },
    "pp-use": {
      "リン酸のスイッチは体のいろいろなはたらきをととのえ、くすりの開発にもかかわる": "The phosphate switch regulates many body functions and is involved in drug development",
      "移植のくすり": "Transplant drugs",
      "白血病の理解": "Understanding leukemia",
      "血圧・炎症": "Blood pressure, inflammation",
      "体のはたらきをととのえるスイッチ": "A switch regulating the body",
    },
    "psr-pulsar": {
      "パルサーは灯台のように規則正しく電波を出す、小さく重い星": "A pulsar is a small, heavy star sending regular radio waves like a lighthouse",
      "規則正しい電波": "Regular radio waves",
      "小さく重い星": "Small, heavy star",
      "重力波はためせる？": "Can gravitational waves be tested?",
    },
    "psr-orbit": {
      "パルサーともう1つの星が、たがいのまわりを8時間たらずで回る（1974年）": "A pulsar and another star circle each other in under eight hours (1974)",
      "パルサー": "Pulsar",
      "もう1つの星": "Companion star",
      "8時間たらずで1周": "One orbit in under 8 hours",
      "1974年 アレシボの電波望遠鏡": "1974: Arecibo radio telescope",
    },
    "psr-shrink": {
      "2つの星の回り方が少しずつ速くなる。重力波が出る予想とよく合った": "The stars’ orbit gradually speeds up, matching the prediction for gravitational waves",
      "理論の予想": "Theory",
      "観測": "Observations",
      "重力波のしるし（1978年の終わりに発表）": "Signs of gravitational waves (reported late 1978)",
    },
    "pcr-need": {
      "DNA を調べるには、たくさんの DNA が必要。少しの DNA をふやせないか": "Studying DNA needs a lot of it. Can a little be multiplied?",
      "少しの DNA": "A little DNA",
      "→ ？": "→ ?",
      "たくさんの DNA": "Lots of DNA",
      "DNA をふやしたい": "Multiplying DNA",
    },
    "pcr-cycle": {
      "熱で2本に分け、部品がつき、酵素が新しいくさりをつくる。くり返すたびに倍になる": "Heat splits the strands, building blocks attach, an enzyme builds new strands; it doubles each cycle",
      "熱で2本に分ける": "Heat splits strands",
      "部品がつく": "Blocks attach",
      "酵素がつくる": "Enzyme builds",
      "くり返すたびに 2倍 → 4倍 → 8倍…": "Each cycle: 2× → 4× → 8×…",
    },
    "pcr-use": {
      "PCR で DNA を何百万倍にもふやせ、検査や研究に使われる": "PCR multiplies DNA millions of times for testing and research",
      "ウイルスの検査": "Virus testing",
      "事件の現場の分析": "Crime-scene analysis",
      "大昔の生き物": "Ancient life",
      "何百万倍にもふやせる": "Multiplied millions of times",
    },
    "sdm-question": {
      "遺伝子の決まった1か所だけをかえたら、たんぱく質のはたらきはどうかわる？": "If one chosen spot in a gene is changed, how does the protein change?",
      "ここだけかえたい": "Change just here",
      "決まった場所だけ かえられる？": "Can just one spot be changed?",
    },
    "sdm-change": {
      "1か所だけちがう短い DNA をつくって遺伝子につけ、生き物の中でふやす（1978年）": "A short DNA differing at one spot is attached to a gene and multiplied in an organism (1978)",
      "短い DNA": "Short DNA",
      "1か所だけちがう": "Differs at one spot",
      "遺伝子につける": "Attach to gene",
      "かわった遺伝子": "Changed gene",
      "1978年 スミス": "1978: Smith",
    },
    "sdm-use": {
      "決まったアミノ酸をかえたたんぱく質で、いろいろな研究が進んだ": "Proteins with chosen amino acids changed advanced many fields",
      "洗剤の酵素": "Detergent enzymes",
      "がんをねらう抗体": "Anti-cancer antibodies",
      "作物の研究": "Crop research",
      "たんぱく質をつくりかえる": "Redesigning proteins",
    },
    "split-question": {
      "遺伝子は DNA の上にひとつながりにならんでいると考えられていた": "Genes were thought to lie in one continuous stretch of DNA",
      "遺伝子（ひとつながり？）": "Gene (continuous?)",
      "それまでの考え": "The old view",
    },
    "split-gene": {
      "1つの遺伝子が、いくつかのばらばらの部分に分かれていた（1977年）": "A single gene was split into several separate pieces (1977)",
      "必要": "Needed",
      "いらない部分": "Unneeded parts",
      "1977年 ロバーツとシャープ": "1977: Roberts and Sharp",
    },
    "split-splice": {
      "いらない部分を切りとり、必要な部分をつなぐ。つなぎ方で、ちがうたんぱく質ができる": "Unneeded parts are cut out and needed parts joined; different joins make different proteins",
      "つなぐ": "Join",
      "1-2-3 → たんぱく質A": "1-2-3 → protein A",
      "1-3 → たんぱく質B": "1-3 → protein B",
      "スプライシング": "Splicing",
    },
    "neu-beam": {
      "原子炉から出た中性子を物に当て、はね返り方から原子のようすを調べる": "Neutrons from a reactor hit a material; how they bounce reveals the atoms",
      "原子炉": "Reactor",
      "中性子": "Neutrons",
      "向きと速さ": "Direction & speed",
      "はね返り方を調べる": "Study how they bounce",
    },
    "neu-what": {
      "中性子の速さのかわり方から、原子のふるえ（フォノン）を調べる（1950年代）": "Changes in neutron speed reveal atomic vibrations (phonons) (1950s)",
      "原子が何をしているか": "What atoms do",
      "1950年代 ブロックハウス": "1950s: Brockhouse",
    },
    "neu-where": {
      "中性子のつくるもようから、原子がどこにあるかを調べる（1946年から）": "Neutron patterns reveal where atoms are (from 1946)",
      "原子がどこにあるか": "Where atoms are",
      "水素も見える": "Even hydrogen",
      "1946年から シャル": "From 1946: Shull",
    },
    "neu-use": {
      "中性子の方法は、超伝導の物質、触媒、ウイルスなどの研究に使われる": "Neutron methods are used to study superconductors, catalysts, viruses and more",
      "超伝導の物質": "Superconductors",
      "排気ガスの触媒": "Exhaust catalysts",
      "ウイルスのつくり": "Virus structure",
      "どこにある？ 何をしている？": "Where are they? What do they do?",
    },
    "carb-short": {
      "プラスの電気をもつ炭素の分子は、一瞬で消えてしまう": "Positively charged carbon molecules vanish in an instant",
      "100万分の1秒より": "In under",
      "短く消える": "a millionth of a second",
      "じかに調べられない？": "Can’t study directly?",
    },
    "carb-superacid": {
      "とても強い酸（超強酸）の中では、カルボカチオンが長もちする（1960年代のはじめ）": "In extremely strong acids (superacids), carbocations last long (early 1960s)",
      "超強酸": "Superacid",
      "長もち": "Long-lasting",
      "1960年代のはじめ オラー": "Early 1960s: Olah",
    },
    "carb-use": {
      "カルボカチオンのふるまいがわかり、燃料づくりなどに役立つ": "Knowing how carbocations behave helps make fuels and more",
      "反応のしくみ": "Reaction mechanisms",
      "くわしくわかる": "Understood in detail",
      "燃料づくり": "Making fuels",
      "オクタン価の高い燃料": "High-octane fuels",
      "有機化学の大切な知識に": "Key knowledge in organic chemistry",
    },
    "g-signal": {
      "ホルモンは細胞の表面の受容体にとどく。中へはどう伝わる？": "Hormones reach receptors on the cell surface. How does the message get inside?",
      "ホルモン": "Hormone",
      "細胞の表面": "Cell surface",
      "中へ どう伝わる？": "How does it get inside?",
      "細胞の中": "Inside the cell",
    },
    "g-three": {
      "受けとる・伝える・強める、の3つの部品。伝えるには GTP が必要（1970年ごろ）": "Three parts: receive, pass on, amplify; passing on needs GTP (around 1970)",
      "受けとる": "Receive",
      "受容体": "Receptor",
      "伝える": "Pass on",
      "GTP が必要": "Needs GTP",
      "強める": "Amplify",
      "知らせをふやす": "Boost the message",
      "1970年ごろ ロッドベル": "Around 1970: Rodbell",
    },
    "g-protein": {
      "知らせを伝える部品のたんぱく質をとり出した（1980年 G たんぱく質）": "The protein that passes messages on was isolated (1980: G protein)",
      "伝える部品が": "Cells lacking",
      "足りない細胞": "the passing part",
      "G たんぱく質": "G protein",
      "GTP とむすびつく": "Binds GTP",
      "1980年 ギルマン": "1980: Gilman",
    },
    "g-use": {
      "G たんぱく質はスイッチのよう。見る、かぐ、味わうしくみにもかかわる": "G proteins act like switches, involved in seeing, smelling and tasting",
      "見る": "Seeing",
      "においをかぐ": "Smelling",
      "味わう": "Tasting",
      "オン・オフのスイッチ": "On/off switches",
    },
    "lep-family": {
      "物質のもとの粒子は家族のように組になる。電子の家族とミューオンの家族": "The basic particles of matter come in families: the electron family and the muon family",
      "電子の家族": "Electron family",
      "ミューオンの家族": "Muon family",
      "ほかにもある？": "Are there more?",
    },
    "lep-tau": {
      "電子と陽電子をぶつけて、電子の約3500倍重いタウを見つけた（1974〜77年）": "Colliding electrons and positrons revealed the tau, about 3,500 times heavier than the electron (1974–77)",
      "タウ": "Tau",
      "電子の約3500倍重い": "~3,500× heavier than an electron",
      "1974〜77年 パールたち": "1974–77: Perl and colleagues",
    },
    "lep-third": {
      "タウの発見は、3つめの家族の初めてのしるしになった": "The tau was the first sign of a third family",
      "電子の家族": "Electron family",
      "ミューオンの家族": "Muon family",
      "タウの家族": "Tau family",
      "3つめの家族": "A third family",
    },
    "nuobs-question": {
      "中性子が陽子にかわるとき、エネルギーが合わない。見えない粒子ニュートリノが出ているはず": "When a neutron turns into a proton the energy doesn’t add up; an invisible neutrino must come out",
      "中性子": "Neutron",
      "陽子": "Proton",
      "＋ 電子": "+ electron",
      "＋ ？（ニュートリノ）": "+ ? (neutrino)",
      "ほとんど何ともぶつからない": "Hardly interacts with anything",
    },
    "nuobs-tank": {
      "原子炉のニュートリノを水のタンクに通し、まれな反応をとらえた（1956年）": "Neutrinos from a reactor passed through water tanks, and rare reactions were caught (1956)",
      "原子炉": "Reactor",
      "水のタンク": "Water tank",
      "まれな反応をとらえる": "Catch rare reactions",
      "1956年 ライネスとカウワン": "1956: Reines and Cowan",
    },
    "nuobs-use": {
      "ニュートリノの検出器はどんどん大きくなり、太陽や星の爆発から来るものもさがされている": "Neutrino detectors grew larger and now search for neutrinos from the sun and exploding stars",
      "1950年代": "1950s",
      "半立方メートル": "Half a cubic meter",
      "1990年代": "1990s",
      "何千立方メートル": "Thousands of m³",
      "太陽や星": "Sun and stars",
      "大きくなる検出器": "Growing detectors",
    },
    "oz-layer": {
      "オゾン層は太陽の有害な紫外線を吸いとる。おしちぢめると3ミリほど": "The ozone layer absorbs harmful UV from the sun; compressed, it is about 3 mm thick",
      "オゾン層（おしちぢめると約3mm）": "Ozone layer (~3 mm if compressed)",
      "紫外線": "UV",
      "地上の生き物": "Life on land",
      "何がオゾンをこわす？": "What destroys ozone?",
    },
    "oz-nox": {
      "窒素の酸化物は、オゾンがふつうの酸素にかわる反応を速める（1970年）": "Nitrogen oxides speed up the reaction turning ozone into ordinary oxygen (1970)",
      "＋": "+",
      "オゾン": "Ozone",
      "酸素": "Oxygen",
      "1970年 クルッツェン": "1970: Crutzen",
    },
    "oz-cfc": {
      "スプレーや冷蔵庫のフロンが空にのぼり、塩素を出してオゾンをこわす（1974年）": "CFCs from sprays and fridges rise, release chlorine and destroy ozone (1974)",
      "スプレー・冷蔵庫": "Sprays, fridges",
      "フロン": "CFCs",
      "オゾン": "Ozone",
      "こわれる": "Destroyed",
      "1974年 モリーナとローランド": "1974: Molina and Rowland",
    },
    "oz-hole": {
      "1985年に南極のオゾンホールが見つかり、1987年にモントリオール議定書で規制された": "The Antarctic ozone hole was found in 1985; the 1987 Montreal Protocol set restrictions",
      "1985年 オゾンホール": "1985: ozone hole",
      "1987年": "1987",
      "モントリオール議定書": "Montreal Protocol",
      "もとにもどるには 少なくとも100年": "At least 100 years to recover",
    },
    "fly-question": {
      "1つの受精卵から体ができる。遺伝子はどうコントロールしている？": "A body forms from one fertilized egg. How do genes control this?",
      "卵": "Egg",
      "体": "Body",
      "どの遺伝子が どうはたらく？": "Which genes do what?",
    },
    "fly-segment": {
      "ショウジョウバエの体の節をつくる15の遺伝子を見つけ、3つに分けた（1980年ごろ）": "15 genes that build fruit-fly body segments were found and sorted into three groups (around 1980)",
      "体の節（体節）をつくる15の遺伝子": "15 genes that build body segments",
      "1980年ごろ ニュスライン＝フォルハルトとヴィーシャウス": "Around 1980: Nüsslein-Volhard and Wieschaus",
    },
    "fly-hox": {
      "体の部分をつくる遺伝子は、体と同じ順番で染色体にならぶ（1970年代）": "Genes for body parts lie on the chromosome in the same order as the body (1970s)",
      "染色体": "Chromosome",
      "頭": "Head",
      "むね": "Thorax",
      "はら": "Abdomen",
      "しっぽ": "Tail",
      "同じ順番（1970年代 ルイス）": "Same order (1970s: Lewis)",
    },
    "fly-use": {
      "ハエでわかったしくみは、人をふくむほかの動物にもあてはまる": "Mechanisms found in flies also apply to other animals, including humans",
      "ショウジョウバエ": "Fruit fly",
      "体づくりの遺伝子": "Body-building genes",
      "人や動物": "Humans and animals",
      "にた遺伝子": "Similar genes",
      "体の形の異常の理解へ": "Toward understanding birth defects",
    },
    "he3-question": {
      "ヘリウム4は超流動になる。量子のきまりがちがうヘリウム3はどうか": "Helium-4 becomes superfluid. What about helium-3, with different quantum rules?",
      "ヘリウム4": "Helium-4",
      "超流動になる": "Becomes superfluid",
      "ヘリウム3": "Helium-3",
      "なる？": "Does it?",
      "量子のきまりがちがう": "Different quantum rules",
    },
    "he3-found": {
      "1972年、絶対零度より約1000分の2度高い温度で、ヘリウム3も超流動になった": "1972: helium-3 also became superfluid about 2 thousandths of a degree above absolute zero",
      "温度": "Temperature",
      "絶対零度": "Absolute zero",
      "約1000分の2度だけ上": "~0.002 degrees above",
      "ヘリウム3": "Helium-3",
      "超流動に": "Superfluid",
      "1972年 コーネル大学": "1972: Cornell University",
    },
    "he3-flow": {
      "超流動の液体はまさつがなく、とても小さなすきまからも流れ出る": "A superfluid has no friction and flows even through tiny gaps",
      "超流動": "Superfluid",
      "小さなすきまも": "Even tiny gaps",
      "まさつがない": "No friction",
      "ひっかからずに流れる": "Flows without friction",
    },
    "c60-question": {
      "炭素だけでできたものには、ダイヤモンドや黒鉛がある。ほかの形は？": "Pure carbon forms include diamond and graphite. Any other forms?",
      "ダイヤモンド": "Diamond",
      "黒鉛": "Graphite",
      "？": "?",
      "炭素だけでできた物質": "Substances of pure carbon",
    },
    "c60-laser": {
      "黒鉛にレーザーを当てて炭素のガスにすると、60こや70この炭素のかたまりができた（1985年）": "Lasering graphite into carbon gas formed clusters of 60 and 70 carbon atoms (1985)",
      "黒鉛": "Graphite",
      "レーザー": "Laser",
      "60こ・70こ": "60 and 70 atoms",
      "1985年 ライス大学で11日間": "1985: 11 days at Rice University",
    },
    "c60-ball": {
      "60この炭素は、5角形12まいと6角形20まいのサッカーボールの形（フラーレン）": "The 60-carbon molecule is a soccer ball of 12 pentagons and 20 hexagons (fullerene)",
      "5角形12まい": "12 pentagons",
      "6角形20まい": "20 hexagons",
      "フラーレン（建築家フラーにちなむ名前）": "Fullerene (named after architect Fuller)",
    },
    "tcell-question": {
      "キラーT細胞はウイルスに感染した細胞をこわす。どうやって見分ける？": "Killer T cells destroy virus-infected cells. How do they recognize them?",
      "T細胞": "T cell",
      "感染した細胞": "Infected cell",
      "どう見分ける？": "How?",
      "免疫の細胞のしくみ": "How immune cells work",
    },
    "tcell-both": {
      "T細胞は、ウイルスの目じるしと自分の細胞の目じるしの両方を見分けたときだけこわす（1973〜75年）": "T cells destroy only when recognizing both the virus marker and the self marker (1973–75)",
      "細胞": "Cell",
      "ウイルス": "Virus",
      "自分": "Self",
      "T細胞": "T cell",
      "両方を見分ける": "Recognize both",
      "1973〜75年 ドハーティとツィンカーナーゲル": "1973–75: Doherty and Zinkernagel",
    },
    "tcell-use": {
      "「自分」と「よそもの」を同時に見分けるしくみは、ワクチンや病気の理解に役立つ": "Recognizing “self” and “foreign” together helps vaccines and understanding disease",
      "ワクチンづくり": "Vaccines",
      "リウマチ": "Rheumatic disease",
      "糖尿病": "Diabetes",
      "自分とよそものを同時に見分ける": "Recognizing self and foreign together",
    },
    "cool-fast": {
      "ふつうの温度では、原子は時速約4000キロメートルで動きまわる": "At ordinary temperature, atoms move at about 4,000 km per hour",
      "時速約4000kmで動く原子": "Atoms moving at ~4,000 km/h",
    },
    "cool-laser": {
      "6方向からレーザーの光を当てて、原子の動きをおそくし、とじこめる（1980年代）": "Laser light from six directions slows and traps atoms (1980s)",
      "6方向から": "From six",
      "レーザー": "directions",
      "原子がおそくなる（1980年代）": "Atoms slow down (1980s)",
    },
    "cool-use": {
      "とても冷やした原子は、正確な原子時計や重力の測定に役立つ": "Ultra-cold atoms help precise atomic clocks and gravity measurement",
      "100万分の1度": "A millionth of a degree",
      "原子時計": "Atomic clocks",
      "重力の測定": "Measuring gravity",
      "とても冷たい原子の使いみち": "Uses of ultra-cold atoms",
    },
    "atp-rotate": {
      "ATP をつくる酵素の一部がくるくる回り、ATP ができる（1974年ごろ ボイヤーの考え）": "Part of the ATP-making enzyme spins and ATP is made (around 1974, Boyer’s idea)",
      "膜": "Membrane",
      "回る": "Spins",
      "水素イオンの流れ": "Hydrogen-ion flow",
      "1974年ごろ ボイヤー": "Around 1974: Boyer",
    },
    "atp-structure": {
      "1994年、X 線で酵素の立体の形がわかり、回るしくみが確かめられた": "1994: X-rays revealed the enzyme’s 3D shape, confirming the spinning mechanism",
      "X 線": "X-rays",
      "酵素の形": "Enzyme shape",
      "回るしくみ": "Spinning mechanism",
      "確かめられた": "Confirmed",
      "1994年 ウォーカー": "1994: Walker",
    },
    "pump-question": {
      "細胞の中はカリウムが多く、外はナトリウムが多い。そのちがいをどうたもつ？": "Cells have more potassium inside and more sodium outside. How is this kept?",
      "中：カリウムが多い": "Inside: more potassium",
      "外：": "Outside:",
      "ナトリウム": "sodium",
      "ちがいをどうたもつ？": "How is the difference kept?",
    },
    "pump-enzyme": {
      "ATP のエネルギーで、ナトリウムを外へ、カリウムを中へ運ぶポンプ（1957年）": "A pump using ATP energy moves sodium out and potassium in (1957)",
      "ポンプ": "Pump",
      "ナトリウム 外へ": "Sodium out",
      "カリウム 中へ": "Potassium in",
      "1957年 スコウ": "1957: Skou",
    },
    "pump-use": {
      "このポンプは、休んでいるときの ATP の3分の1を使う": "This pump uses a third of resting ATP",
      "細胞": "Cells",
      "イオンの差": "Ion difference",
      "ATP の3分の1": "A third of ATP",
      "生きるのに欠かせないポンプ": "A pump essential for life",
    },
    "prion-question": {
      "脳の細胞がこわれる、うつる病気がある。何がうつしている？": "Some transmissible diseases destroy brain cells. What passes them on?",
      "脳": "Brain",
      "何がうつす？": "What passes it on?",
      "ウイルス？ 細菌？": "Virus? Bacteria?",
      "原因がわからない病気": "A disease of unknown cause",
    },
    "prion-protein": {
      "うつすもとは、DNA も RNA ももたないたんぱく質だった（1982年 プリオン）": "The agent was a protein with no DNA or RNA (1982: prion)",
      "DNA・RNA": "DNA, RNA",
      "もっていない": "None",
      "たんぱく質だけ": "Only protein",
      "プリオン": "Prion",
      "1982年 プルシナー": "1982: Prusiner",
    },
    "prion-fold": {
      "形のかわったプリオンが、ふつうのプリオンの形もかえて広がる": "A misshapen prion changes normal prions’ shape and spreads",
      "ふつう": "Normal",
      "かわった": "Misshapen",
      "形がうつって 広がる": "The shape spreads",
    },
    "fqhe-setup": {
      "とても強い磁石と、とても低い温度の中の、薄い板の電子": "Electrons in a thin layer inside a very strong magnet at very low temperature",
      "強い磁石": "Strong magnet",
      "電子の薄い板": "Thin electron layer",
      "とても低い温度": "Very low temp.",
      "電子はどうふるまう？": "How do electrons behave?",
    },
    "fqhe-fraction": {
      "電子の電荷の「何分の1」かをもつようにふるまうものが現れた（1982年）": "Something behaving as if carrying a fraction of an electron’s charge appeared (1982)",
      "電子": "Electron",
      "分数": "Fraction",
      "1982年 シュテルマーとツイ": "1982: Störmer and Tsui",
    },
    "fqhe-theory": {
      "電子たちが力を合わせて、新しい「量子の液体」になる（ラフリンの理論）": "Electrons act together as a new “quantum fluid” (Laughlin’s theory)",
      "量子の液体（1983年 ラフリン）": "Quantum fluid (1983: Laughlin)",
    },
    "dft-many": {
      "電子が多いと、1つ1つの動きを計算するのはとてもむずかしい": "With many electrons, calculating each one’s motion is very hard",
      "核": "Nucleus",
      "電子1つ1つを追うのはたいへん": "Tracking every electron is hard",
    },
    "dft-density": {
      "電子1つ1つではなく、電子の「密度」から計算する（1964年 コーン）": "Calculate from electron “density,” not each electron (1964: Kohn)",
      "1つ1つを追う": "Track each one",
      "電子の密度": "Electron density",
      "で計算": "is enough",
      "1964年 コーン、1970年 ポープルのプログラム": "1964: Kohn; 1970: Pople’s program",
    },
    "dft-use": {
      "分子の計算は、くすり、宇宙の分子、オゾンの研究などに使われる": "Molecular calculation is used for drugs, molecules in space, ozone research and more",
      "くすり": "Drugs",
      "宇宙の分子": "Molecules in space",
      "オゾン": "Ozone",
      "コンピュータで分子を計算": "Computing molecules",
    },
    "no-question": {
      "血管の内側の細胞があるときだけ、血管がゆるむ（1980年）": "Vessels relax only when the inner lining cells are present (1980)",
      "内側の細胞": "Lining cells",
      "血管": "Blood vessel",
      "1980年 ファーチゴット": "1980: Furchgott",
    },
    "no-gas": {
      "一酸化窒素という気体が、となりの細胞に合図を送る（1986年）": "The gas nitric oxide sends a signal to a neighboring cell (1986)",
      "細胞": "Cell",
      "となりの細胞": "Neighbor cell",
      "一酸化窒素（気体）": "Nitric oxide (gas)",
      "1986年 ファーチゴットとイグナロ": "1986: Furchgott and Ignarro",
    },
    "no-use": {
      "この発見は、心臓のくすり、赤ちゃんの肺の治療、ぜんそくの診断などにつながった": "The discovery led to heart drugs, treatment for infants’ lungs, asthma diagnosis and more",
      "心臓のくすり": "Heart drugs",
      "赤ちゃんの肺": "Infants’ lungs",
      "ぜんそくの診断": "Asthma diagnosis",
      "一酸化窒素の発見から": "From the nitric oxide discovery",
    },
    "ew-problem": {
      "電磁気の力と弱い力は1つの力という理論。でも計算すると無限大が出てしまった": "A theory said electromagnetism and the weak force are one force, but calculations gave infinities",
      "電磁気の力": "Electromagnetic",
      "弱い力": "Weak force",
      "電弱の力": "Electroweak",
      "計算すると ∞": "Calculation → ∞",
      "正確に計算できない": "No precise calculation",
    },
    "ew-math": {
      "理論を数学的にしっかりした形にし、正確に計算できるようにした（1971年〜）": "The theory was put on a firm mathematical footing for precise calculation (from 1971)",
      "無限大が出る": "Infinities",
      "正確に計算": "Precise calculation",
      "1970年代はじめ トホーフトとフェルトマン": "Early 1970s: ’t Hooft and Veltman",
    },
    "ew-predict": {
      "計算で新しい粒子を予想できた（1983年 W・Z、1995年 トップクォーク）": "Calculations predicted new particles (1983 W and Z; 1995 top quark)",
      "計算で予想": "Predicted",
      "W と Z": "W and Z",
      "1983年": "1983",
      "トップクォーク": "Top quark",
      "1995年": "1995",
      "予想が確かめられた": "Predictions confirmed",
    },
    "femto-question": {
      "化学反応の途中の一瞬は、とても短くて見えなかった": "The moment in the middle of a reaction was too short to see",
      "はじめ": "Start",
      "途中？": "Middle?",
      "おわり": "End",
      "途中は一瞬": "The middle is an instant",
    },
    "femto-camera": {
      "フェムト秒（1000兆分の1秒）のレーザーで、原子の動きを見る（1980年代のおわり）": "Femtosecond laser flashes show atoms moving (late 1980s)",
      "レーザーの光": "Laser flash",
      "1000兆分の1秒": "10⁻¹⁵ s",
      "コマ送りで見る": "Frame by frame",
      "世界一速いカメラ": "World’s fastest camera",
    },
    "femto-use": {
      "この方法は、触媒、分子の電子部品、くすりの研究などに役立つ": "The method helps research on catalysts, molecular electronics, medicines and more",
      "触媒": "Catalysts",
      "分子の電子部品": "Molecular electronics",
      "くすり": "Medicines",
      "反応のしくみを知る": "Understanding reactions",
    },
    "signal-question": {
      "たんぱく質は、どうやって細胞の中の行き先を知るのか？": "How does a protein know where to go in a cell?",
      "どこへ行く？": "Where to?",
      "細胞の中のたんぱく質": "Proteins in a cell",
    },
    "signal-tag": {
      "たんぱく質には、行き先を示す「住所の札」がついている（1971年 シグナル仮説）": "Proteins carry an “address tag” showing where to go (1971 signal hypothesis)",
      "住所の札": "Address tag",
      "たんぱく質": "Protein",
      "1971年 ブローベル": "1971: Blobel",
    },
    "signal-use": {
      "この発見は、病気の理解やくすりの設計などに役立つ": "The discovery helps understand diseases and design drugs",
      "病気の理解": "Understanding disease",
      "たんぱく質の工場": "Protein factories",
      "くすりの設計": "Drug design",
      "細胞のしくみから": "From how cells work",
    },
    "ic-chip": {
      "たくさんの部品を、1まいの半導体の板にまとめる（1959年 集積回路）": "Many parts on a single semiconductor board (1959 integrated circuit)",
      "部品": "Part",
      "1まいのチップ": "One chip",
      "1959年 集積回路": "1959: integrated circuit",
    },
    "hetero-layer": {
      "性質のちがう半導体を、うすい層にして重ねる（ヘテロ構造）": "Thin layers of different semiconductors are stacked (heterostructure)",
      "うすい層": "Thin layer",
      "半導体A": "Semi. A",
      "半導体B": "Semi. B",
      "1957年 クレーマー、1963年 アルフョーロフ": "1957: Kroemer; 1963: Alferov",
    },
    "semi-use": {
      "ヘテロ構造とチップは、光ファイバー、信号機、コンピュータなどに使われている": "Heterostructures and chips are used in fiber optics, traffic lights, computers and more",
      "光ファイバー": "Fiber optics",
      "信号機の LED": "Traffic-light LEDs",
      "コンピュータ": "Computers",
      "いまの情報社会の土台": "Basis of the information society",
    },
    "syn-question": {
      "神経の細胞は、つなぎ目（シナプス）で化学物質を使って合図を送る": "Nerve cells signal with chemicals at junctions (synapses)",
      "神経の細胞": "Nerve cell",
      "となりの細胞": "Next cell",
      "シナプス": "Synapse",
      "合図はどう伝わる？": "How do signals pass?",
    },
    "syn-signal": {
      "ドーパミン（カールソン）、たんぱく質の変化（グリーンガード）、記憶（カンデル）": "Dopamine (Carlsson), protein changes (Greengard), memory (Kandel)",
      "ドーパミン": "Dopamine",
      "カールソン": "Carlsson",
      "たんぱく質": "Proteins",
      "グリーンガード": "Greengard",
      "記憶": "Memory",
      "カンデル": "Kandel",
      "3人の発見": "Three discoveries",
    },
    "syn-use": {
      "この発見は、パーキンソン病のくすりや、記憶の研究につながった": "The discoveries led to Parkinson’s medicine and memory research",
      "パーキンソン病": "Parkinson’s",
      "L-ドーパ": "L-dopa",
      "記憶の研究": "Memory research",
      "認知症のくすりへ": "Toward dementia drugs",
      "脳の病気の治療へ": "Toward treating brain disease",
    },
    "bec-cold": {
      "原子をとても冷やすと、新しい物質の状態ができると予想された（1924年）": "It was predicted that very cold atoms would form a new state of matter (1924)",
      "ふつうの原子": "Ordinary atoms",
      "冷やす": "Cool",
      "新しい状態？": "New state?",
      "1924年 ボースとアインシュタインの予想": "1924: prediction by Bose and Einstein",
    },
    "bec-together": {
      "とても冷えた原子たちが、足なみをそろえてふるまう（1995年）": "Very cold atoms act together in step (1995)",
      "1995年 ボース＝アインシュタイン凝縮": "1995: Bose–Einstein condensation",
    },
    "bec-wave": {
      "2つの凝縮を重ねると、波のしま模様ができた": "Overlapping two condensates made wave stripes",
      "干渉のしま模様": "Interference stripes",
      "原子がそろって波のようにふるまう": "Atoms act together like waves",
    },
    "cycle-phases": {
      "細胞は、大きくなる→DNAをコピー→分かれる、をくり返す": "Cells repeat: grow → copy DNA → divide",
      "大きくなる": "Grow",
      "DNAコピー": "Copy DNA",
      "分かれる": "Divide",
      "細胞周期": "Cell cycle",
    },
    "cycle-engine": {
      "CDK はエンジン、サイクリンはギアのような役（1970〜80年代）": "CDK acts like an engine, cyclins like gears (1970s–80s)",
      "エンジン": "Engine",
      "サイクリン": "Cyclin",
      "ギア": "Gears",
      "細胞周期を進めるしくみ": "What drives the cell cycle",
    },
    "cycle-cancer": {
      "この発見は、がんの理解や診断、新しい治療の研究につながる": "The discovery helps cancer understanding, diagnosis and new treatments",
      "がんの理解": "Understanding cancer",
      "がんの診断": "Diagnosis",
      "新しい治療": "New treatments",
      "細胞周期の研究から": "From cell-cycle research",
    },
    "davis-tank": {
      "鉱山の地下深くに、液体を入れた大きなタンクを置いた（1960年代〜）": "A big tank of liquid was placed deep in a mine (from the 1960s)",
      "地上": "Surface",
      "液体のタンク": "Liquid tank",
      "鉱山の地下": "Deep in the mine",
      "1960年代〜 デイビス": "From the 1960s: Davis",
    },
    "davis-third": {
      "つかまえたニュートリノは、予想のおよそ3分の1だった": "The neutrinos caught were about a third of what was expected",
      "予想": "Expected",
      "観測：約3分の1": "Observed: ~1/3",
      "食いちがいが、新しい研究のきっかけに": "The gap sparked new research",
    },
    "xray-sky": {
      "宇宙からの X 線は、地球の空気にさえぎられて地上に届かない": "X-rays from space are blocked by Earth’s air",
      "天体": "Object",
      "空気": "Air",
      "X 線": "X-rays",
      "地上では見えない": "Not visible from the ground",
    },
    "xray-rocket": {
      "ロケットにのせた装置で、宇宙からの X 線をとらえた（1962年）": "A rocket-borne instrument caught X-rays from space (1962)",
      "装置": "Device",
      "X 線": "X-rays",
      "1962年 ロケットで観測": "1962: rocket observation",
    },
    "xray-telescope": {
      "X 線をあつめる望遠鏡で、X 線を出す天体が見つかっていった": "X-ray telescopes led to discovering X-ray sources",
      "X 線望遠鏡": "X-ray telescope",
      "X 線源の発見": "X-ray sources found",
      "X 線天文学のはじまり（1960年 望遠鏡のしくみ）": "Birth of X-ray astronomy (1960 telescope design)",
    },
    "esi-spray": {
      "液体を電気の力できりのようにふき出し、イオンにする（1988年 エレクトロスプレー）": "Spraying liquid as a mist in an electric field to make ions (1988 electrospray)",
      "液体": "Liquid",
      "電気をおびた小さなしずく": "Tiny charged droplets",
      "1988年 フェン": "1988: Fenn",
    },
    "ms-use": {
      "大きな生体の分子も、こわさずに重さをはかれるようになった": "Large biological molecules can be weighed without breaking",
      "たんぱく質": "Protein",
      "重さをはかる": "Weigh it",
      "こわさずに質量分析": "Mass spectrometry without breaking",
    },
    "nmr-protein": {
      "NMR の信号から、水にとけたたんぱく質の立体の形を決める（1980年代）": "Determining the 3D shape of dissolved proteins from NMR signals (1980s)",
      "NMR の信号": "NMR signals",
      "立体の形": "3D shape",
      "1984年 ヴュートリッヒ": "1984: Wüthrich",
    },
    "nmr-use": {
      "結晶にしなくても、水にとけた状態で形を調べられる": "Shapes can be studied in water without crystals",
      "結晶にする": "Crystallize",
      "または": "or",
      "水にとけたまま": "Dissolved in water",
      "体の中に近い状態で": "Close to conditions in the body",
    },
    "worm-cells": {
      "体では毎日、たくさんの細胞がつくられ、同じくらいが決められたしくみで死ぬ": "Each day many cells are made and about as many die by program",
      "つくられる": "Made",
      "1日1兆個以上": "Over a trillion a day",
      "プログラム細胞死": "Programmed death",
      "つりあいが大切": "Balance matters",
    },
    "worm-lineage": {
      "すきとおった線虫で、細胞の分かれ方をすべてたどった（1976年）": "In a transparent worm, every cell division was traced (1976)",
      "線虫（約1ミリ）": "Roundworm (~1 mm)",
      "1090個つくられ": "1090 cells made",
      "131個が細胞死": "131 die",
      "1974年 ブレナー、1976年 サルストン": "1974: Brenner; 1976: Sulston",
    },
    "death-genes": {
      "細胞死を決める「死の遺伝子」が見つかった（1986年）": "“Death genes” that control cell death were found (1986)",
      "死の遺伝子": "Death genes",
      "人にもにた遺伝子": "Similar genes in humans",
      "1986年 ホロビッツ": "1986: Horvitz",
    },
    "sc-zero": {
      "とても冷やすと、電気の抵抗がゼロになる（超伝導）。ヘリウムはねばりけがゼロに（超流動）": "Cooled enough, resistance vanishes (superconductivity); helium loses viscosity (superfluidity)",
      "超伝導": "Superconductivity",
      "抵抗ゼロ": "Zero resistance",
      "超流動": "Superfluidity",
      "ねばりけゼロ": "Zero viscosity",
      "とても低い温度でおこる": "At very low temperatures",
    },
    "sc-vortex": {
      "第2種超伝導体では、磁場がうずの形で入りこむ（1950年代）": "In type II superconductors, magnetic fields enter as vortices (1950s)",
      "うず": "Vortices",
      "磁場のうずが並ぶ": "Magnetic vortices line up",
    },
    "sc-use": {
      "超伝導の材料は、MRI や粒子加速器に使われている": "Superconducting materials are used in MRI and particle accelerators",
      "粒子加速器": "Particle accelerators",
      "超伝導の使いみち": "Uses of superconductivity",
    },
    "ch-membrane": {
      "水やイオンは、細胞の膜をどうやって出入りするのか？": "How do water and ions pass through cell membranes?",
      "細胞の膜": "Cell membrane",
      "水": "Water",
      "イオン": "Ions",
      "どこを通る？": "Where do they pass?",
    },
    "ch-channels": {
      "水だけを通す水チャネル（1988年）と、カリウムだけを通すイオンチャネル（1998年）": "Water-only water channels (1988) and potassium-only ion channels (1998)",
      "水チャネル": "Water channel",
      "カリウムチャネル": "Potassium channel",
      "1988年 アグレ": "1988: Agre",
      "1998年 マキノン": "1998: MacKinnon",
    },
    "ch-use": {
      "この発見は、腎臓のしくみや、心臓・筋肉・神経の病気の理解に役立つ": "The discoveries help understand kidneys and diseases of the heart, muscles and nerves",
      "腎臓": "Kidneys",
      "心臓・筋肉": "Heart, muscles",
      "神経": "Nerves",
      "膜の通り道の研究から": "From membrane-channel research",
    },
    "mri-compass": {
      "水素の原子核は、強い磁石の中で小さな方位磁針のようにふるまう": "Hydrogen nuclei act like tiny compass needles in a strong magnet",
      "強い磁石の中": "Inside a strong magnet",
      "核磁気共鳴（1946年）": "Nuclear magnetic resonance (1946)",
    },
    "mri-gradient": {
      "磁場の強さに場所によって差をつけると、信号から画像がつくれる（1970年代）": "Varying field strength by position lets signals form images (1970s)",
      "場所で強さがちがう": "Strength varies by place",
      "画像": "Image",
      "1970年代はじめ ラウターバーとマンスフィールド": "Early 1970s: Lauterbur and Mansfield",
    },
    "mri-use": {
      "MRI は、脳や脊髄の検査、がんの診断、手術の計画などに使われる": "MRI is used for brain and spine exams, cancer staging, surgical planning and more",
      "脳・脊髄": "Brain, spine",
      "がんの診断": "Cancer staging",
      "手術の計画": "Surgical planning",
      "2002年 年に約6000万回の検査": "2002: about 60 million exams a year",
    },
    "qcd-quarks": {
      "陽子や中性子は、3つのクォークでできている": "Protons and neutrons are made of three quarks",
      "陽子": "Proton",
      "クォーク3つ": "Three quarks",
    },
    "qcd-rubber": {
      "クォークは近いと自由、はなれると力が強くなる（1973年）": "Quarks are free when close; the force grows as they separate (1973)",
      "近い：自由": "Close: free",
      "はなれる：力が強い": "Apart: strong force",
      "ゴムひものような力（1973年）": "A rubber-band-like force (1973)",
    },
    "qcd-standard": {
      "量子色力学（QCD）は、素粒子の標準模型の一部になった": "Quantum chromodynamics (QCD) became part of the Standard Model",
      "量子色力学": "Quantum chromodynamics",
      "標準模型": "Standard Model",
      "強い力の理論": "Theory of the strong force",
    },
    "ub-question": {
      "細胞は、どのたんぱく質を分解するかをどう選ぶ？": "How does a cell choose which proteins to break down?",
      "どれを分解する？": "Which to break down?",
    },
    "ub-tag": {
      "分解するたんぱく質に「ユビキチン」の札がつく（1980年代はじめ）": "Proteins to be broken down get a “ubiquitin” tag (early 1980s)",
      "たんぱく質": "Protein",
      "ユビキチン": "Ubiquitin",
      "（死のキス）": "(kiss of death)",
      "1980年代はじめ": "Early 1980s",
    },
    "ub-proteasome": {
      "札のついたたんぱく質は、プロテアソームで切りきざまれる": "Tagged proteins are chopped up in the proteasome",
      "札つき": "Tagged",
      "プロテアソーム": "Proteasome",
      "ばらばら": "Pieces",
      "札は再利用": "Tag reused",
      "細胞のごみ処理場": "The cell’s waste disposer",
    },
    "smell-question": {
      "わたしたちは約1万種類のにおいをかぎ分けられる": "We can tell apart about 10,000 odors",
      "鼻": "Nose",
      "脳": "Brain",
      "約1万種類のにおい": "~10,000 odors",
      "どうやって見分ける？": "How do we tell them apart?",
    },
    "smell-receptor": {
      "においの受容体の遺伝子は約1000個。細胞は1種類ずつ受容体をもつ（1991年）": "About 1,000 odorant receptor genes; each cell has one type (1991)",
      "受容体": "Receptor",
      "遺伝子は約1000個（遺伝子の約3%）": "~1,000 genes (~3% of our genes)",
      "1991年 アクセルとバック": "1991: Axel and Buck",
    },
    "smell-pattern": {
      "同じ受容体の細胞は、脳の同じ場所に信号を送り、においは「模様」で見分けられる": "Cells with the same receptor signal to the same spot; smells are recognized as patterns",
      "脳の糸球体": "Glomeruli in the brain",
      "においは信号の組み合わせ": "A smell is a combination of signals",
    },
    "light-two": {
      "光は波とつぶの両方の性質をもつ。電球とレーザーの光はどうちがう？": "Light is both wave and particle. How does bulb light differ from laser light?",
      "電球の光": "Bulb light",
      "ばらばら": "Disordered",
      "レーザーの光": "Laser light",
      "そろっている": "Ordered",
      "光のちがいは？": "What’s the difference?",
    },
    "freq-comb": {
      "くしの歯のような目盛りで、光の振動数をはかる（光周波数コム）": "Measuring light frequency with comb-tooth markings (optical frequency comb)",
      "約15けたの正確さ": "About 15-digit accuracy",
      "2000年ごろ ホールとヘンシュ": "Around 2000: Hall and Hänsch",
    },
    "comb-use": {
      "正確な時計、GPS の改良、自然の定数の研究などに役立つ": "Helps accurate clocks, better GPS and research on natural constants",
      "正確な時計": "Accurate clocks",
      "自然の定数": "Natural constants",
      "光の精密な測定から": "From precise light measurement",
    },
    "meta-bond": {
      "炭素どうしの二重結合を、思いどおりに組みかえたい": "Rearranging carbon–carbon double bonds at will",
      "二重結合": "Double bond",
    },
    "meta-dance": {
      "触媒の助けで、原子のグループが相手を交換する（メタセシス）": "With a catalyst, atom groups swap partners (metathesis)",
      "触媒": "Catalyst",
      "ダンスのパートナー交換（1971年 しくみの説明）": "Changing dance partners (1971 mechanism)",
    },
    "meta-use": {
      "よくはたらく触媒（1990年）、空気で安定な触媒（1992年）で、くすりやプラスチックづくりに": "Efficient (1990) and air-stable (1992) catalysts for medicines and plastics",
      "触媒": "Catalyst",
      "1990年 シュロック": "1990: Schrock",
      "1992年 グラブス": "1992: Grubbs",
      "くすり・プラスチック": "Medicines, plastics",
      "環境にやさしいものづくり": "Greener production",
    },
    "pylori-stomach": {
      "胃かいようは、ストレスが原因と考えられ、くり返すことが多かった": "Ulcers were blamed on stress and often came back",
      "胃": "Stomach",
      "強い酸": "Strong acid",
      "原因は何？": "What is the cause?",
    },
    "pylori-found": {
      "胃にすむらせん形の細菌（ピロリ菌）が見つかった（1982年）": "A spiral bacterium living in the stomach (H. pylori) was found (1982)",
      "ヘリコバクター・ピロリ": "Helicobacter pylori",
      "1982年 マーシャルとウォレン": "1982: Marshall and Warren",
    },
    "pylori-cure": {
      "抗生物質と胃酸をおさえるくすりで、胃かいようが治るようになった": "Antibiotics and acid reducers now cure ulcers",
      "抗生物質": "Antibiotics",
      "＋胃酸をおさえるくすり": "+ acid reducers",
      "胃かいようが治る": "Ulcers cured",
      "ただし抗生物質の使いすぎに注意": "But beware antibiotic overuse",
    },
    "cmb-light": {
      "宇宙のはじめの光が、いまもあらゆる方向からとどいている": "Light from the early universe still arrives from every direction",
      "地球": "Earth",
      "宇宙マイクロ波背景放射": "Cosmic microwave background",
    },
    "cmb-cobe": {
      "COBE で、黒体放射の形と、わずかな温度のむらが見つかった（1989年打ち上げ）": "COBE found the blackbody form and tiny temperature variations (launched 1989)",
      "1989年": "1989",
      "黒体放射": "Blackbody",
      "の形": "form",
      "温度の": "Temperature",
      "むら": "variations",
      "マザーとスムートのチーム": "Team of Mather and Smoot",
    },
    "cmb-galaxy": {
      "わずかなむらが、銀河や星ができる手がかりになる": "Tiny variations are clues to how galaxies and stars formed",
      "むら → 銀河や星": "Variations → galaxies and stars",
    },
    "rnap-question": {
      "DNA の情報は、メッセンジャー RNA に写しとられる（転写）": "DNA information is copied into messenger RNA (transcription)",
      "転写": "Transcription",
      "たんぱく質": "Protein",
      "どのように写しとる？": "How is it copied?",
    },
    "rnap-image": {
      "X 線で、RNA がつくられていくようすを原子のレベルで写した（2000年以降）": "X-rays captured RNA being built at the atomic level (from 2000)",
      "2000年以降 コーンバーグ": "From 2000: Kornberg",
    },
    "rnap-use": {
      "転写のしくみの理解は、がんや心臓病、幹細胞の研究につながる": "Understanding transcription links to cancer, heart disease and stem-cell research",
      "がん": "Cancer",
      "心臓病": "Heart disease",
      "幹細胞": "Stem cells",
      "転写の研究から": "From transcription research",
    },
    "rnai-petunia": {
      "ペチュニアに遺伝子を入れたら、花が白くなった（1990年ごろ）": "Adding genes to petunias turned the flowers white (around 1990)",
      "こい色": "Deep color",
      "遺伝子を入れる": "Add genes",
      "白": "White",
      "ふしぎな結果": "A strange result",
    },
    "rnai-silence": {
      "2本鎖の RNA が、同じ情報のメッセンジャー RNA をこわす（1998年）": "Double-stranded RNA destroys matching messenger RNA (1998)",
      "2本鎖 RNA": "Double-stranded RNA",
      "メッセンジャー": "Messenger",
      "RNA をこわす": "RNA destroyed",
      "止まる": "Silenced",
      "1998年 ファイアーとメロー（線虫）": "1998: Fire and Mello (roundworm)",
    },
    "rnai-use": {
      "RNA 干渉は研究の道具になり、治療への応用も期待されている": "RNA interference became a research tool, with hopes for treatments",
      "研究の道具": "Research tool",
      "ウイルス感染": "Viral infection",
      "心臓・がん": "Heart, cancer",
      "RNA 干渉の使いみち": "Uses of RNA interference",
    },
    "gmr-disk": {
      "ハードディスクは、小さな磁石の向きで情報を記録する": "Hard disks store data as directions of tiny magnets",
      "小さな磁石": "Tiny magnets",
      "弱い磁気を読みとりたい": "Need to read weak magnetism",
    },
    "gmr-layers": {
      "原子数個分のうすい層を重ねると、わずかな磁気で抵抗が大きく変わる（1988年）": "Stacking layers a few atoms thick: tiny magnetic changes make big resistance changes (1988)",
      "磁石の層": "Magnetic layer",
      "金属": "Metal",
      "抵抗が大きく変わる": "Resistance changes greatly",
      "1988年 フェールとグリュンベルク": "1988: Fert and Grünberg",
    },
    "gmr-use": {
      "GMR の読みとりヘッドで、ハードディスクが小さくなった（1997年〜）": "GMR read heads made hard disks smaller (from 1997)",
      "GMR ヘッド": "GMR head",
      "ノートパソコン": "Laptops",
      "音楽プレーヤー": "Music players",
      "ナノテクノロジーの初期の応用": "An early nanotechnology application",
    },
    "surf-question": {
      "多くの反応は、金属の表面で進む": "Many reactions happen on metal surfaces",
      "金属の表面": "Metal surface",
      "表面で何が起きている？": "What happens on the surface?",
    },
    "surf-vacuum": {
      "空気をぬいた容器で、きれいな表面の反応を調べる（1960年代〜）": "Studying reactions on clean surfaces in vacuum (from the 1960s)",
      "真空": "Vacuum",
      "きれいな金属": "Clean metal",
      "いくつもの方法を組み合わせる": "Combining several methods",
    },
    "surf-use": {
      "アンモニアづくり、自動車の触媒、燃料電池などの理解に": "Understanding ammonia making, car catalysts, fuel cells and more",
      "アンモニア": "Ammonia",
      "自動車の触媒": "Car catalysts",
      "燃料電池": "Fuel cells",
      "表面の化学の使いみち": "Uses of surface chemistry",
    },
    "ko-question": {
      "ねらった遺伝子だけを変えたマウスをつくりたい": "Making mice with only a chosen gene changed",
      "ねらった遺伝子": "Chosen gene",
      "マウス": "Mouse",
      "はたらきを調べる": "Study its role",
      "ほ乳類ではむずかしかった": "Hard in mammals",
    },
    "ko-method": {
      "相同組換えと ES 細胞を組み合わせる（1981〜89年）": "Combining homologous recombination and ES cells (1981–89)",
      "相同組換え": "Homologous recomb.",
      "カペッキ・スミシーズ": "Capecchi, Smithies",
      "ES 細胞": "ES cells",
      "エバンズ 1981年": "Evans 1981",
      "マウス": "Mouse",
      "1989年": "1989",
      "遺伝子をねらって変える": "Gene targeting",
    },
    "ko-use": {
      "1万をこえる遺伝子を調べ、500種類以上の病気のモデルマウス": "Over 10,000 genes studied; over 500 disease-model mice",
      "1万をこえる": "Over 10,000",
      "遺伝子を調べた": "genes studied",
      "500種類以上の": "Over 500",
      "病気のモデル": "disease models",
      "医学研究の道具": "A tool for medical research",
    },
    "gfp-colors": {
      "GFP はいろいろな色で光るように変えられた（1990年代）": "GFP was changed to glow in many colors (1990s)",
      "いろいろな色の目印": "Tags in many colors",
      "1990年代 チェン": "1990s: Tsien",
    },
    "hiv-question": {
      "免疫がはたらかなくなる新しい病気の原因は？": "What causes a new disease that disables the immune system?",
      "免疫が": "Immune system",
      "はたらかない": "not working",
      "原因は？": "Cause?",
      "1980年代はじめ": "Early 1980s",
    },
    "hiv-found": {
      "患者さんから新しいレトロウイルス（のちの HIV）が見つかった（1983年）": "A new retrovirus (later HIV) was found in patients (1983)",
      "1983年 バレシヌシとモンタニエ": "1983: Barré-Sinoussi and Montagnier",
    },
    "hiv-treat": {
      "HIV は免疫の細胞をおそう。発見は治療を進めるのに欠かせなかった": "HIV attacks immune cells; the discovery was crucial for treatment",
      "リンパ球を": "Attacks",
      "おそう": "lymphocytes",
      "治療の": "Toward better",
      "進歩へ": "treatment",
      "HIV の発見から": "From the discovery of HIV",
    },
    "fiber-question": {
      "光で情報を遠くへ送りたいが、ガラスの中で弱くなってしまう": "Light should carry information far, but it weakens in glass",
      "進むうちに弱くなる": "Weakens as it travels",
    },
    "fiber-ccd": {
      "純粋な光ファイバー（1966年の考え、1970年に実現）と CCD（1969年）": "Pure optical fiber (idea 1966, made 1970) and the CCD (1969)",
      "光ファイバー": "Optical fiber",
      "1966年 カオ": "1966: Kao",
      "1969年 ボイルとスミス": "1969: Boyle and Smith",
      "光を送る技術と、光をとらえる技術": "Sending light and capturing light",
    },
    "fiber-use": {
      "インターネット、デジタルカメラ、医療の画像、宇宙の観測に": "Used for the internet, digital cameras, medical imaging and space observation",
      "インターネット": "Internet",
      "デジカメ": "Digital cameras",
      "医療の画像": "Medical imaging",
      "宇宙の観測": "Space observation",
      "光の技術の使いみち": "Uses of light technology",
    },
    "ribo-factory": {
      "リボソームは、DNA の設計図をもとにたんぱく質をつくる工場": "Ribosomes are factories that make proteins from DNA’s blueprint",
      "設計図": "Blueprint",
      "（RNA）": "(RNA)",
      "リボソーム": "Ribosome",
      "たんぱく質": "Protein",
      "細胞の工場": "The cell’s factory",
    },
    "ribo-map": {
      "X 線で、リボソームの何十万個もの原子の位置を調べた（2000年ごろ）": "X-rays located hundreds of thousands of atoms in the ribosome (around 2000)",
      "原子の地図": "Atom map",
      "2000年ごろ リボソームの立体の地図": "Around 2000: 3D map of the ribosome",
    },
    "ribo-antibiotic": {
      "多くの抗生物質は、細菌のリボソームのはたらきを止める": "Many antibiotics block bacterial ribosomes",
      "細菌の": "Bacterial",
      "リボソーム": "Ribosome",
      "抗生物質": "Antibiotic",
      "新しい抗生物質の開発へ": "Toward new antibiotics",
    },
    "telo-question": {
      "染色体はコピーのたびに、はしが短くなるはず。どう守られる？": "Chromosome ends should shorten with each copy. How are they protected?",
      "染色体": "Chromosome",
      "はし？": "Ends?",
    },
    "telo-cap": {
      "染色体のはしの「テロメア」と、それをつくる「テロメラーゼ」": "“Telomeres” at chromosome ends and the “telomerase” that builds them",
      "テロメア": "Telomere",
      "1980・82年 テロメア、1984年 テロメラーゼ": "1980/82 telomeres; 1984 telomerase",
    },
    "telo-use": {
      "テロメアは細胞の老化やがんにかかわる": "Telomeres are linked to cell aging and cancer",
      "短くなると": "When shortened",
      "細胞が老化": "cells age",
      "がん細胞では": "In cancer cells",
      "テロメラーゼが強い": "telomerase is high",
      "新しい治療の考え方へ": "Toward new treatment ideas",
    },
    "graphene-pencil": {
      "えんぴつの黒鉛は、炭素のうすい層が重なってできている": "Pencil graphite is made of stacked thin layers of carbon",
      "黒鉛": "Graphite",
      "1まいだけとり出せる？": "Can one layer be taken out?",
    },
    "graphene-tape": {
      "セロハンテープで黒鉛をはがして、グラフェンをとり出した（2004年）": "Graphene was isolated by peeling graphite with adhesive tape (2004)",
      "テープ": "Tape",
      "原子1個分の厚さ": "One atom thick",
      "2004年 ガイムとノボセロフ": "2004: Geim and Novoselov",
    },
    "graphene-use": {
      "グラフェンは、トランジスタ、タッチパネル、軽くて強い材料などへの応用が期待される": "Graphene is expected in transistors, touch screens, light strong materials and more",
      "トランジスタ": "Transistors",
      "タッチパネル": "Touch screens",
      "軽く強い材料": "Light strong materials",
      "うすく、強く、すきとおる": "Thin, strong, transparent",
    },
    "accel-expand": {
      "宇宙は膨張している。その速さはおそくなると考えられていた": "The universe is expanding; it was thought to be slowing",
      "おそくなる？": "Slowing?",
      "広がる宇宙": "An expanding universe",
    },
    "accel-sn": {
      "遠くの超新星は、予想より暗かった": "Distant supernovae were dimmer than expected",
      "超新星": "Supernova",
      "予想より暗い": "Dimmer than expected",
      "1988年〜 2つのチーム": "From 1988: two teams",
    },
    "accel-dark": {
      "宇宙の膨張は速くなっている。ダークエネルギーが約4分の3（1998年）": "The expansion is speeding up; dark energy is about 3/4 (1998)",
      "膨張が": "Expansion",
      "速くなる": "speeding up",
      "ダークエネルギー": "Dark energy",
      "宇宙の約4分の3": "~3/4 of the universe",
      "1998年 発表": "1998 announcement",
    },
    "qc-repeat": {
      "ふつうの結晶は、同じもようをくり返す": "Ordinary crystals repeat the same pattern",
      "くり返すもよう": "A repeating pattern",
    },
    "qc-found": {
      "規則正しいのに、くり返さないもよう（準結晶、1982年）": "Orderly but never repeating (quasicrystal, 1982)",
      "1982年4月8日 シェヒトマン": "8 April 1982: Shechtman",
    },
    "qc-use": {
      "準結晶のもようは黄金比やモザイクと関係し、強い鋼などに使われる": "Quasicrystal patterns relate to the golden ratio and mosaics, and strengthen steel",
      "黄金比": "Golden ratio",
      "モザイク模様": "Mosaics",
      "強い鋼": "Strong steel",
      "準結晶の広がり": "Quasicrystals today",
    },
    "imm-two": {
      "体の守りは、自然免疫と獲得免疫の2つ": "The body has two defenses: innate and adaptive immunity",
      "自然免疫": "Innate immunity",
      "はじめに戦う": "Fights first",
      "獲得免疫": "Adaptive immunity",
      "覚えてねらう": "Remembers, targets",
      "どうつながる？": "How are they linked?",
    },
    "imm-sensor": {
      "病原体を感じるセンサー（1996・98年）と、スイッチ役の樹状細胞（1973年）": "Sensors for invaders (1996/98) and switch-like dendritic cells (1973)",
      "Toll 様受容体": "Toll-like receptor",
      "ホフマン・ボイトラー": "Hoffmann, Beutler",
      "樹状細胞": "Dendritic cell",
      "スタインマン": "Steinman",
      "免疫のスイッチ": "Switches of immunity",
    },
    "imm-use": {
      "ワクチン、がんの治療、感染症や炎症の病気の研究に": "For vaccines, cancer treatment and research on infections and inflammation",
      "ワクチン": "Vaccines",
      "がんの治療": "Cancer treatment",
      "炎症の病気": "Inflammatory disease",
      "免疫の研究から": "From immunity research",
    },
    "qs-fragile": {
      "量子のつぶ1つは、まわりにふれると性質がすぐこわれる": "A single quantum particle loses its properties on touching its surroundings",
      "すぐこわれる": "Easily destroyed",
      "1つだけ調べるのはむずかしい": "Hard to study just one",
    },
    "qs-trap": {
      "イオンをわなにとじこめる（ワインランド）、光子を鏡の間にとじこめる（アロシュ）": "Trapping ions (Wineland) and photons between mirrors (Haroche)",
      "イオンのわな": "Ion trap",
      "ワインランド": "Wineland",
      "光子と鏡（アロシュ）": "Photon and mirrors (Haroche)",
      "1つずつとじこめて調べる": "Trap and study one at a time",
    },
    "qs-use": {
      "量子コンピュータや、とても正確な時計への道": "Paths to quantum computers and super-precise clocks",
      "量子コンピュータ": "Quantum computers",
      "正確な時計": "Precise clocks",
      "100倍以上": "100× or more",
      "期待される使いみち": "Expected uses",
    },
    "gpcr-question": {
      "細胞は表面の受容体で合図を受けとる。アドレナリンの受容体は？": "Cells receive signals via surface receptors. Where is adrenaline’s?",
      "アドレナリン": "Adrenaline",
      "受容体はどこ？": "Where is the receptor?",
    },
    "gpcr-found": {
      "受容体を見つけ（1968年〜）、遺伝子をとり出し（1980年代）、立体の像を写した（2011年）": "Receptor found (from 1968), gene isolated (1980s), 3D image captured (2011)",
      "受容体を見つける": "Receptor found",
      "1968年〜": "From 1968",
      "遺伝子": "Gene",
      "1980年代": "1980s",
      "立体の像": "3D image",
      "2011年": "2011",
      "レフコウィッツとコビルカ": "Lefkowitz and Kobilka",
    },
    "gpcr-drugs": {
      "受容体の遺伝子は約1000。くすりの約半分がこの受容体を通してはたらく": "About 1,000 receptor genes; about half of medicines act through them",
      "遺伝子": "Genes",
      "約1000": "~1,000",
      "くすりの": "Medicines:",
      "約半分": "about half",
      "くすりのはたらきを知る土台": "A basis for understanding medicines",
    },
    "gurdon-frog": {
      "オタマジャクシの腸の細胞の核を卵に入れると、カエルが育った（1962年）": "An egg given a tadpole intestinal-cell nucleus grew into a frog (1962)",
      "腸の細胞": "Intestinal cell",
      "の核": "nucleus",
      "卵": "Egg",
      "新しいカエル": "A new frog",
      "1962年 ガードン": "1962: Gurdon",
    },
    "multi-model": {
      "玉と棒の模型から、コンピュータの計算へ": "From ball-and-stick models to computer calculation",
      "コンピュータ": "Computer",
      "すべて量子で計算すると小さな分子だけ": "All-quantum works only for small molecules",
    },
    "multi-split": {
      "大事な部分は量子物理、ほかはニュートンの物理で計算する（1970年代）": "Quantum physics for key parts, Newton’s physics for the rest (1970s)",
      "量子": "Quantum",
      "ニュートンの物理": "Newtonian physics",
      "1970年代 マルチスケールのモデル": "1970s: multiscale models",
    },
    "multi-use": {
      "くすり、触媒、光合成などの計算に": "For computing drugs, catalysts, photosynthesis and more",
      "くすり": "Drugs",
      "触媒": "Catalysts",
      "光合成": "Photosynthesis",
      "コンピュータで化学を調べる": "Chemistry by computer",
    },
    "ves-question": {
      "細胞の中で、小さなふくろ（小胞）が物質を運ぶ": "In cells, tiny bubbles (vesicles) carry substances",
      "どこへ、いつ？": "Where and when?",
    },
    "ves-machine": {
      "運送の遺伝子（1970年代）、膜との合体（1980〜90年代）、待機（1990年代）": "Transport genes (1970s), membrane fusion (1980s–90s), standby (1990s)",
      "運送の遺伝子": "Transport genes",
      "シェクマン": "Schekman",
      "膜と合体": "Fusion",
      "ロスマン": "Rothman",
      "待機する": "Standby",
      "スードフ": "Südhof",
      "小胞の運送のしくみ": "How vesicle traffic works",
    },
    "ves-nerve": {
      "小胞が正しい場所で膜と合わさり、中身をとどける": "Vesicles fuse with the membrane at the right place to deliver cargo",
      "中身をとどける": "Delivering cargo",
      "細胞の運送システム": "The cell’s transport system",
    },
    "superres-limit": {
      "光の顕微鏡では、約0.2マイクロメートルより小さいものは見分けられないとされた（1873年）": "Light microscopes were thought unable to resolve anything below ~0.2 µm (1873)",
      "ぼやけて1つに見える": "Blurs into one",
      "約0.2μm": "~0.2 µm",
      "1873年 アッベの限界": "1873: Abbe’s limit",
    },
    "superres-method": {
      "光る分子を使って限界をこえる（2000年 STED、2006年 1分子の方法）": "Beating the limit with glowing molecules (2000 STED; 2006 single-molecule method)",
      "2000年 ヘル": "2000: Hell",
      "1分子ずつ光らせる": "One molecule at a time",
      "2006年 ベツィグ": "2006: Betzig",
      "光る分子で小さなものを見る": "Seeing tiny things with glowing molecules",
    },
    "superres-use": {
      "神経のつなぎ目、病気で集まるたんぱく質、受精卵の中などが見えるように": "Synapses, disease proteins and the inside of fertilized eggs became visible",
      "神経のつなぎ目": "Synapses",
      "病気のたんぱく質": "Disease proteins",
      "受精卵の中": "Inside fertilized eggs",
      "細胞の中の分子を見る": "Seeing molecules inside cells",
    },
    "gps-question": {
      "脳は、どうやって「地図」をつくっているのか？": "How does the brain make its “map”?",
      "いまどこ？": "Where am I?",
      "脳の地図？": "Brain map?",
    },
    "gps-cells": {
      "場所細胞（1971年）とグリッド細胞（2005年）": "Place cells (1971) and grid cells (2005)",
      "場所細胞": "Place cells",
      "1971年 オキーフ": "1971: O’Keefe",
      "グリッド細胞（2005年）": "Grid cells (2005)",
    },
    "gps-use": {
      "脳の中の GPS。アルツハイマー病で道がわからなくなるしくみの理解に": "The brain’s GPS helps explain getting lost in Alzheimer’s disease",
      "脳の GPS": "Brain GPS",
      "記憶の病気の": "Understanding",
      "理解へ": "memory disease",
      "記憶や考えるしくみの研究へ": "Toward research on memory and thinking",
    },
    "mcd-sun": {
      "太陽で生まれた電子型のニュートリノが、とちゅうで別の型に変わっていた（2000年ごろ）": "Electron neutrinos from the Sun changed type on the way (around 2000)",
      "太陽": "Sun",
      "電子型": "Electron type",
      "地下の検出器": "Underground detector",
      "別の型も見つかる": "Other types found",
      "2000年ごろ マクドナルドのチーム": "Around 2000: McDonald’s team",
    },
    "dna-damage": {
      "DNA は毎日、紫外線などで傷ついている": "DNA is damaged daily by UV light and more",
      "傷": "Damage",
      "紫外線": "UV light",
      "思ったよりこわれやすい（1970年代）": "More fragile than thought (1970s)",
    },
    "dna-repair": {
      "3つの直すしくみ：部品の取りかえ、紫外線の傷、コピーのまちがい": "Three repair systems: base replacement, UV damage, copying errors",
      "部品の取りかえ": "Base replacement",
      "リンダール": "Lindahl",
      "紫外線の傷": "UV damage",
      "サンジャル": "Sancar",
      "コピーのまちがい": "Copying errors",
      "モドリッチ": "Modrich",
      "DNA の修復のしくみ": "How DNA is repaired",
    },
    "dna-use": {
      "コピーのまちがいを約1000分の1にへらす。がんの治療の研究にも": "Copy errors cut about a thousandfold; also used in cancer research",
      "まちがいを": "Errors cut",
      "約1000分の1に": "~1,000-fold",
      "新しいがんの": "New cancer",
      "治療の研究": "treatment research",
      "DNA を守るしくみ": "How DNA is protected",
    },
    "topo-thin": {
      "うすい層では超伝導はおこらないと考えられていた": "Superconductivity was thought impossible in thin layers",
      "とてもうすい層": "A very thin layer",
      "超伝導はおこらない？": "No superconductivity?",
    },
    "topo-steps": {
      "少しずつではなく、段のように変わる（トポロジー）": "Changing in steps, not gradually (topology)",
      "整数の段（1980年代 サウレス、ホールデン）": "Whole-number steps (1980s: Thouless, Haldane)",
    },
    "topo-use": {
      "新しい電子部品、超伝導体、量子コンピュータへの期待": "Hopes for new electronics, superconductors and quantum computers",
      "電子部品": "Electronics",
      "超伝導体": "Superconductors",
      "量子コンピュータ": "Quantum computers",
      "トポロジーの物質の研究": "Research on topological matter",
    },
    "mm-question": {
      "分子の大きさで、動く部品をつくれる？": "Can moving parts be made at molecular scale?",
      "機械の部品": "Machine parts",
      "回る・すべる": "Rotate, slide",
      "分子で？": "With molecules?",
    },
    "mm-parts": {
      "くさり（1983年）、軸と輪（1991年）、モーター（1999年）": "Chain (1983), axle and ring (1991), motor (1999)",
      "1983年": "1983",
      "1991年": "1991",
      "1999年": "1999",
      "分子の機械の部品": "Parts of molecular machines",
    },
    "mm-use": {
      "分子モーターで大きなガラスの筒を回し、ナノカーも設計した": "Molecular motors turned a big glass cylinder; a nanocar was designed",
      "ガラスの筒": "Glass cylinder",
      "1万倍の大きさ": "10,000× larger",
      "ナノカー": "Nanocar",
      "新しい材料": "New materials",
      "分子の機械の使いみち": "Uses of molecular machines",
    },
    "gw-ripple": {
      "重いものが動くと、時空にさざなみ（重力波）が広がる": "When massive objects move, ripples (gravitational waves) spread through spacetime",
      "時空のさざなみ": "Ripples in spacetime",
    },
    "gw-ligo": {
      "レーザーの干渉計 LIGO は、原子核より小さいのびちぢみをはかる": "The laser interferometer LIGO measures changes smaller than a nucleus",
      "光": "Laser",
      "原子核より小さな変化": "Changes smaller than a nucleus",
      "LIGO（アメリカ）": "LIGO (USA)",
    },
    "gw-bh": {
      "2つのブラックホールの衝突からの重力波を初めてとらえた（2015年）": "Gravitational waves from two colliding black holes first detected (2015)",
      "13億年": "1.3 billion years",
      "かけてとどく": "to arrive",
      "2015年9月14日 初観測": "14 Sept 2015: first detection",
    },
    "cryo-vacuum": {
      "電子顕微鏡の中は真空。水をふくむ分子はこわれてしまう": "Electron microscopes need vacuum; wet molecules collapse",
      "電子顕微鏡": "Electron microscope",
      "（真空）": "(vacuum)",
      "分子がこわれる": "Molecules collapse",
      "そのままの形を見るのはむずかしい": "Hard to see natural shapes",
    },
    "cryo-method": {
      "画像を組み合わせる（1975〜86年）、ガラスのような氷（1980年代）、原子のこまかさ（1990年）": "Combining images (1975–86), glass-like ice (1980s), atomic resolution (1990)",
      "画像の組み合わせ": "Combining images",
      "フランク": "Frank",
      "ガラスのような氷": "Glass-like ice",
      "デュボシェ": "Dubochet",
      "原子のこまかさ": "Atomic resolution",
      "ヘンダーソン": "Henderson",
      "クライオ電子顕微鏡": "Cryo-electron microscopy",
    },
    "cryo-use": {
      "生命の化学の理解と、くすりの開発に": "For understanding life’s chemistry and developing medicines",
      "生命の化学": "Life’s chemistry",
      "くすりの開発": "Drug development",
      "2013年 原子のこまかさがふつうに": "2013: atomic resolution became routine",
    },
    "clock-question": {
      "体の中には、昼と夜にあわせる「体内時計」がある": "The body has a “biological clock” tuned to day and night",
      "昼": "Day",
      "夜": "Night",
      "体内時計のしくみは？": "How does the clock work?",
    },
    "clock-per": {
      "period 遺伝子のたんぱく質は、夜にたまり、昼にこわされる（1984年）": "The period protein builds up at night and breaks down by day (1984)",
      "夜にたまる": "Builds up at night",
      "昼にこわされる": "Broken down by day",
      "1984年 ショウジョウバエ": "1984: fruit flies",
    },
    "clock-loop": {
      "たんぱく質と遺伝子が、自分でリズムをきざむしくみをつくる": "Proteins and genes form a self-regulating rhythm",
      "遺伝子": "Gene",
      "たんぱく質": "Protein",
      "くり返す": "Repeats",
      "細胞の中の時計": "A clock inside cells",
    },
    "laser-tools": {
      "レーザーで小さなものをつかむ、強い光をつくる": "Grabbing tiny things and making intense light with lasers",
      "小さなものを": "Grab tiny",
      "つかむ": "things",
      "強い光を": "Make intense",
      "つくる": "light",
      "むずかしかったこと": "What was hard",
    },
    "laser-tweezer": {
      "光ピンセット（1987年）と、パルスをのばして強めてちぢめる方法（1985年）": "Optical tweezers (1987) and stretching, amplifying, compressing pulses (1985)",
      "光ピンセット": "Optical tweezers",
      "短い": "Short",
      "のばす": "Stretch",
      "強め": "Amplify",
      "短く": "Compress",
      "チャープパルス増幅": "Chirped pulse amplification",
    },
    "laser-use": {
      "光ピンセットは生命の研究に、短いパルスは目の手術に": "Tweezers for life science; short pulses for eye surgery",
      "生命の研究": "Life science",
      "目の手術": "Eye surgery",
      "レーザーの使いみち": "Uses of lasers",
    },
    "evo-question": {
      "進化のしくみ（変化と選択）で、役に立つたんぱく質をつくれる？": "Can evolution (change and selection) make useful proteins?",
      "変化と選択": "Change and selection",
      "役に立つ": "Useful",
      "たんぱく質？": "proteins?",
    },
    "evo-method": {
      "変化と選択をくり返す（1993年 アーノルド）、ファージディスプレイ（1985年 スミス）": "Repeating change and selection (1993 Arnold); phage display (1985 Smith)",
      "変化": "Change",
      "選択": "Select",
      "1993年 アーノルド": "1993: Arnold",
      "ファージ": "Phage",
      "ディスプレイ": "display",
      "1985年 スミス": "1985: Smith",
    },
    "evo-use": {
      "環境にやさしいものづくり、抗体のくすり（2002年）": "Greener production and antibody drugs (2002)",
      "くすり・燃料": "Medicines, fuels",
      "環境にやさしく": "made greener",
      "抗体のくすり": "Antibody drug",
      "2002年": "2002",
      "進化させたたんぱく質の使いみち": "Uses of evolved proteins",
    },
    "cosmo-bigbang": {
      "約140億年前のビッグバンから宇宙がはじまり、約40万年後の光がいまもとどく": "The universe began ~14 billion years ago; light from ~400,000 years later still reaches us",
      "ビッグバン": "Big Bang",
      "約40万年": "~400,000 yrs",
      "光が進める": "Light travels",
      "いま": "Now",
      "約140億年の歴史": "~14 billion years of history",
    },
    "cosmo-five": {
      "ふつうの物質は宇宙の約5%。のこりはダークマターとダークエネルギー": "Ordinary matter is ~5% of the universe; the rest is dark matter and dark energy",
      "約5%": "~5%",
      "ダークマター・ダークエネルギー": "Dark matter & dark energy",
      "1960年代なかばから ピーブルズの理論": "From the mid-1960s: Peebles’s theory",
    },
    "exo-planet": {
      "太陽ににた星をまわる惑星（1995年）。その後4000をこえる惑星が見つかった": "A planet orbiting a Sun-like star (1995); over 4,000 found since",
      "星": "Star",
      "1995年 発見": "Found 1995",
      "4000をこえる惑星": "Over 4,000 planets",
      "ペガスス座51番星b": "51 Pegasi b",
    },
    "o2-question": {
      "酸素が少ないとき、細胞はどうやって気づく？": "How do cells notice low oxygen?",
      "細胞": "Cell",
      "酸素が少ない": "Low oxygen",
      "どう気づく？": "How noticed?",
    },
    "o2-hif": {
      "酸素が少ないと HIF-1α が残り、遺伝子のスイッチを入れる。酸素があるとこわされる": "Low oxygen: HIF-1α stays and switches genes on; normal oxygen: it is destroyed",
      "酸素が少ない": "Low oxygen",
      "HIF-1α → スイッチ ON": "HIF-1α → genes ON",
      "酸素がある": "Oxygen present",
      "HIF-1α はこわされる": "HIF-1α destroyed",
      "1991〜2001年 3人の発見": "1991–2001: three discoveries",
    },
    "o2-use": {
      "貧血やがんなど、多くの病気とたたかう新しい方法へ": "Toward new ways to fight anemia, cancer and more",
      "貧血": "Anemia",
      "がん": "Cancer",
      "酸素のしくみの研究から": "From oxygen-sensing research",
    },
    "bh-question": {
      "光もぬけ出せないブラックホールは、本当にできる？ 銀河の中心には何が？": "Do black holes really form? What is at the galaxy’s center?",
      "ブラックホール？": "Black hole?",
      "？": "?",
      "銀河の中心": "Galactic center",
    },
    "bh-theory": {
      "数学でブラックホールの証明（1965年）、銀河中心の星の観測（1990年代〜）": "Mathematical proof of black holes (1965); observing stars at the galactic center (from the 1990s)",
      "数学の証明": "Mathematical proof",
      "1965年 ペンローズ": "1965: Penrose",
      "星の動きの観測": "Observing stars",
      "1990年代〜": "From the 1990s",
      "理論と観測": "Theory and observation",
    },
    "bh-center": {
      "星が、太陽の約400万倍の重さの見えない天体のまわりを回る": "Stars orbit an invisible object about four million times the Sun’s mass",
      "太陽の約": "About",
      "400万倍": "4 million Suns",
      "いて座A*": "Sagittarius A*",
    },
    "crispr-bact": {
      "細菌は、侵入したウイルスの DNA を切って身を守る": "Bacteria defend themselves by cutting invading viral DNA",
      "細菌": "Bacterium",
      "ウイルスの DNA を切る": "Cuts viral DNA",
      "CRISPR のしくみ": "The CRISPR system",
    },
    "crispr-scissors": {
      "好きな DNA の場所を切れる「遺伝子のはさみ」（2012年）": "“Genetic scissors” that cut any chosen DNA site (2012)",
      "ねらった場所": "Chosen site",
      "2012年 CRISPR/Cas9": "2012: CRISPR/Cas9",
    },
    "crispr-use": {
      "科学の発見、よりよい作物、がんや遺伝病の治療の研究に": "For discoveries, better crops and research on treating cancer and genetic disease",
      "科学の発見": "Discoveries",
      "よりよい作物": "Better crops",
      "治療の研究": "Treatment research",
      "遺伝子のはさみの使いみち": "Uses of genetic scissors",
    },
    "hcv-question": {
      "A 型でも B 型でもない、血液でうつる肝炎があった": "Some blood-borne hepatitis was neither A nor B",
      "A 型": "Type A",
      "B 型": "Type B",
      "どちらでもない": "Neither",
      "肝炎の原因は？": "What causes it?",
    },
    "hcv-found": {
      "未知の病原体（1970年代）、ウイルスの遺伝子（1989年）、確かめる（1997年）": "Unknown agent (1970s), viral genome (1989), confirmation (1997)",
      "未知の病原体": "Unknown agent",
      "オルター": "Alter",
      "遺伝子をとり出す": "Genome isolated",
      "ホートン 1989年": "Houghton 1989",
      "確かめる": "Confirmed",
      "ライス 1997年": "Rice 1997",
      "C 型肝炎ウイルス": "Hepatitis C virus",
    },
    "hcv-cure": {
      "感度の高い血液検査と、病気を治すくすり": "Sensitive blood tests and curative drugs",
      "血液検査": "Blood tests",
      "治すくすり": "Curative drugs",
      "輸血の肝炎がほぼなくなった": "Transfusion hepatitis nearly eliminated",
    },
    "organo-two": {
      "それまで、触媒は金属と酵素の2種類だと考えられていた": "Catalysts were thought to be only metals and enzymes",
      "金属の触媒": "Metal catalysts",
      "酵素": "Enzymes",
      "触媒は2種類？": "Only two kinds?",
    },
    "organo-third": {
      "3つめの触媒、有機触媒（2000年）": "A third kind: organocatalysts (2000)",
      "金属": "Metals",
      "酵素": "Enzymes",
      "有機触媒": "Organocatalysts",
      "2000年": "2000",
      "リストとマクミラン": "List and MacMillan",
    },
    "organo-use": {
      "安くて環境にやさしく、くすりや太陽電池の研究に": "Cheap and green, used in drug and solar-cell research",
      "くすりの研究": "Drug research",
      "太陽電池": "Solar cells",
      "有機触媒の使いみち": "Uses of organocatalysts",
    },
    "sense-question": {
      "熱やつめたさ、圧力を、神経はどう電気の信号に変える？": "How do nerves turn heat, cold and pressure into signals?",
      "あつい": "Hot",
      "つめたい": "Cold",
      "押される": "Pressure",
      "感覚のなぞ": "A mystery of the senses",
    },
    "sense-receptor": {
      "熱の受容体（1990年代のおわり）、つめたさ（2002年ごろ）、圧力の PIEZO（2010年）": "Heat receptor (late 1990s), cold (around 2002), pressure PIEZO (2010)",
      "熱 TRPV1": "Heat TRPV1",
      "ジュリアス": "Julius",
      "つめたさ TRPM8": "Cold TRPM8",
      "2002年ごろ": "Around 2002",
      "圧力 PIEZO": "Pressure PIEZO",
      "パタプティアン": "Patapoutian",
      "体のセンサー": "The body’s sensors",
    },
    "sense-use": {
      "体の位置の感覚、血圧や呼吸、痛みの治療の研究に": "For body-position sense, blood pressure and breathing, and pain-treatment research",
      "体の位置": "Body position",
      "血圧・呼吸": "Blood pressure, breathing",
      "痛みの治療": "Pain treatment",
      "センサーの研究から": "From sensor research",
    },
  };
