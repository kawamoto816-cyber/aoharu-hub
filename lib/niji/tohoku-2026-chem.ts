import type { NijiExam } from "./types";

// 東北大学 令和8年度 (2026) 前期日程「化学」。設問の並びと、アオハルが解いて書いた解答例。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// 大学の「出題意図・講評」に答えがのっている設問は、答えが一致することを確かめた。
// 計算は python で検算した。配点は公表されている冊子に書かれていないので、目安。

export const TOHOKU_2026_CHEM: NijiExam = {
  id: "tohoku-2026-chem",
  univ: "東北大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "化学",
  minutes: 75,
  timeNote: "理科は2科目で150分です（問題冊子の表紙）。1科目ぶんとして75分にしています。",
  total: 75,
  page: "https://admissions.tohoku.ac.jp/ja/materials/ito/",
  qPage: "https://admissions.tohoku.ac.jp/ja/adcms/wp-content/uploads/2026/05/eq_2026Science.pdf",
  pageLabel: "東北大学 令和8(2026)年度 前期日程 化学（試験問題・出題意図）",
  pointsNote: "問題冊子に、大問ごとの配点は書かれていません。大問と設問の点は、アオハルの目安です。",
  checked: "東北大学が公表している「出題意図」と「講評」に、内容が合うことを確かめました（〔1〕〔2〕と〔3〕の問1・問2は、講評にのっている答えと一致）。ここにある答えと解説は東北大学が公表したものではなく、アオハルが作ったものです。計算はコンピュータで検算しました。",
  daimon: [
    {
      no: "1",
      theme: "酸素の同位体とガラス・炭酸カルシウムの溶解平衡",
      minutes: 25,
      blocks: [
        {
          title: "〔Ⅰ〕　同位体をふくむ物質",
          items: [
            { id: "問1(1)", name: "反応に使った水の質量", pt: 3, unit: "h-sci-chemb-mol", ans: "7.52 g", why: "この酸素の平均の相対質量は 16.0×0.200＋17.0×0.800＝16.8。SiO₂ は 28.1＋16.8×2＝61.7 なので 0.200 mol。SiCl₄＋2H₂O→SiO₂＋4HCl より、水（分子量 18.8）は 0.400 mol。" },
            { id: "問1(2)", name: "できたガラスの ¹⁷O の存在比", pt: 2, unit: "h-sci-chemb-mol", ans: "64 %", why: "2SiO₂ の酸素4個のうち ¹⁷O は 3.2 個ぶん。CO₂ には移らないので、Na₂Si₂O₅ の酸素5個の中に 3.2 個ぶん残る。" },
            { id: "問1(3)", name: "直鎖にふくまれるケイ素原子の数", pt: 3, unit: "h-sci-chemb-kyoyu", ans: "n ＝ 9", why: "Si にはさまれた酸素は n−1 個、Na⁺ と結びつく酸素は 2n＋2 個。(n−1):(2n＋2)＝2:5 を解く。" },
            { id: "問1(4)", name: "ガラスができる反応のエンタルピー変化", pt: 2, unit: "h-sci-chem-energy", ans: "−1324 kJ", why: "1つ目の式から2つ目の式を引く。−2593−(−1269)＝−1324。" },
            { id: "問2(1)", name: "ダイヤモンドの単位格子の中の原子の数", pt: 1, unit: "h-sci-chem-kesho", ans: "8", why: "頂点 1/8×8、面の中心 1/2×6、内部に 4。" },
            { id: "問2(2)", name: "アボガドロ定数を表す式", pt: 2, unit: "h-sci-chem-kesho", ans: "12m/(a³d)", why: "単位格子の質量 a³d に原子が m 個。1 mol（12 g）あたりの個数に直す。" },
            { id: "問3", name: "放射性同位体の正しい記述（すべて選ぶ）", pt: 2, unit: "h-sci-chemb-genshi", ans: "(b)・(d)", why: "半減期は化学的な環境ではほとんど変わらない。β壊変では原子番号が1ふえ、質量数は変わらない。" },
          ],
        },
        {
          title: "〔Ⅱ〕　炭酸カルシウムの溶解平衡",
          items: [
            { id: "問4", name: "沈殿が CO₂ でとける反応の化学反応式", pt: 1, unit: "h-sci-chem-kinzoku", ans: "CaCO₃ ＋ CO₂ ＋ H₂O → Ca(HCO₃)₂", why: "鍾乳洞ができるときの、石灰岩がとける反応と同じ。" },
            { id: "問5", name: "炭酸イオンの加水分解定数", pt: 2, unit: "h-sci-chem-denri", ans: "2.1×10⁻⁴ mol/L", why: "K_h＝[HCO₃⁻][OH⁻]/[CO₃²⁻]。分母と分子に [H⁺] をかけると K_w/K₂。" },
            { id: "問6", name: "炭酸イオンの割合の式の空欄", pt: 2, unit: "h-sci-chem-denri", ans: "[H⁺]² ＋ K₁[H⁺] ＋ K₁K₂", why: "[HCO₃⁻]＝[H⁺][CO₃²⁻]/K₂、[H₂CO₃]＝[H⁺]²[CO₃²⁻]/(K₁K₂) を④式に入れて整理する。" },
            { id: "問7(1)", name: "溶けた CaCO₃ の濃度と、全炭酸濃度の関係", pt: 1, unit: "h-sci-chem-denri", ans: "(a)（等しい）", why: "溶けた CaCO₃ 1 mol から、Ca²⁺ 1 mol と、炭酸の形のもの合わせて 1 mol ができる。" },
            { id: "問7(2)", name: "溶解度積を表す式", pt: 2, unit: "h-sci-chem-denri", ans: "S²X（X は炭酸イオンの割合）", why: "[Ca²⁺]＝S、[CO₃²⁻]＝CX＝SX。" },
            { id: "問7(3)", name: "pH が 8.0 から 7.0 に下がったときの、溶解度の変化量", pt: 2, unit: "h-sci-chem-denri", ans: "＋2.2×10⁻³ mol/L", why: "S＝√(K_SP/X)。pH 8.0 で 1.0×10⁻³、pH 7.0 で √10×10⁻³＝3.16×10⁻³。差は ＋2.16×10⁻³。" },
          ],
        },
      ],
    },
    {
      no: "2",
      theme: "水素・燃料電池・遷移元素・イオンの分離",
      minutes: 22,
      blocks: [
        {
          title: "〔Ⅰ〕　水素と燃料電池",
          items: [
            { id: "問1", name: "水素についての正しい記述（すべて選ぶ）", pt: 2, unit: "h-sci-chem-hikinzoku", ans: "(b)・(e)", why: "宇宙でいちばん多い元素は水素。沸点はヘリウムのほうが低い。重水素の中性子は1個。" },
            { id: "問2", name: "塩酸と反応して水素を出す金属（すべて選ぶ）", pt: 1, unit: "h-sci-chemb-sanka", ans: "(b) Al・(c) Fe・(e) Zn", why: "水素よりイオン化傾向が大きいもの。" },
            { id: "問3", name: "アルミニウムと水酸化ナトリウム水溶液の反応", pt: 2, unit: "h-sci-chem-kinzoku", ans: "2Al ＋ 2NaOH ＋ 6H₂O → 2Na[Al(OH)₄] ＋ 3H₂", why: "Al は両性を示す金属で、強塩基の水溶液ともとけて水素を出す。" },
            { id: "問4", name: "メタン 0.40 g からできる水素の体積", pt: 2, unit: "h-sci-chemb-mol", ans: "1.7 L", why: "CH₄＋H₂O→CO＋3H₂。0.025 mol の3倍で 0.075 mol、×22.4 L/mol＝1.68 L。" },
            { id: "問5", name: "リンとの結合・リチウムなどとの結合の種類", pt: 2, unit: "h-sci-chemb-kyoyu", ans: "ア (d) 共有、イ (a) イオン", why: "非金属どうしは共有結合。陽性の強い金属との化合物では、水素は H⁻ になる。" },
            { id: "問6(1)", name: "燃料電池の気体と反応の組み合わせ", pt: 1, unit: "h-sci-chem-denchi", ans: "(c)", why: "負極で水素が酸化され、正極で酸素が還元される。" },
            { id: "問6(2)", name: "正極の反応", pt: 2, unit: "h-sci-chem-denchi", ans: "O₂ ＋ 4H⁺ ＋ 4e⁻ → 2H₂O", why: "電解質がリン酸（酸性）なので、H⁺ を使って水ができる。" },
            { id: "問6(3)", name: "酸素 11.2 L が使われたときの電気量", pt: 2, unit: "h-sci-chem-denchi", ans: "1.93×10⁵ C", why: "O₂ は 0.500 mol。電子はその4倍の 2.00 mol。×9.65×10⁴。" },
          ],
        },
        {
          title: "〔Ⅱ〕　遷移元素",
          items: [
            { id: "問7", name: "遷移元素についての正しい記述（すべて選ぶ）", pt: 2, unit: "h-sci-chem-kinzoku", ans: "(b)・(e)・(f)", why: "亜鉛や銀のイオンの水溶液は無色。ダニエル電池は負極が亜鉛。熱と電気をいちばんよく伝えるのは銀。" },
            { id: "問8", name: "二クロム酸イオンの、酸化剤としてのはたらき", pt: 2, unit: "h-sci-chemb-sanka", ans: "Cr₂O₇²⁻ ＋ 14H⁺ ＋ 6e⁻ → 2Cr³⁺ ＋ 7H₂O", why: "Cr の酸化数は ＋6 から ＋3。2個なので電子は6個。" },
            { id: "問9(1)", name: "銅と濃硝酸の反応", pt: 1, unit: "h-sci-chem-kinzoku", ans: "Cu ＋ 4HNO₃ → Cu(NO₃)₂ ＋ 2H₂O ＋ 2NO₂", why: "希硝酸では NO、濃硝酸では NO₂ が出る。" },
            { id: "問9(2)", name: "出た気体の集め方", pt: 1, unit: "h-sci-chem-hikinzoku", ans: "(c) 下方置換", why: "NO₂ は水にとけやすく、空気より重い。" },
          ],
        },
        {
          title: "〔Ⅲ〕　金属イオンの分離",
          items: [
            { id: "問10", name: "沈殿 A〜D の化学式", pt: 4, unit: "h-sci-chem-kinzoku", ans: "A AgCl、B FeO(OH)（Fe(OH)₃ と書いてもよい）、C ZnS、D BaCO₃", why: "塩酸で AgCl と PbCl₂ が沈み、熱水で PbCl₂ がとける。アンモニア水を過剰に入れると鉄だけが沈み、Zn²⁺ は錯イオンになる。塩基性で H₂S を通すと ZnS、最後に BaCO₃ が沈む。" },
            { id: "問11", name: "ろ液 E・F にふくまれるイオン", pt: 1, unit: "h-sci-chem-kinzoku", ans: "E (f) Pb²⁺、F (a) K⁺", why: "アルカリ金属のイオンは、どの操作でも沈まず最後まで残る。" },
          ],
        },
      ],
    },
    {
      no: "3",
      theme: "芳香族のエステルの構造決定",
      minutes: 28,
      blocks: [
        {
          title: "問1〜問9",
          items: [
            { id: "問1", name: "化合物 A の分子式", pt: 2, unit: "h-sci-chem-yuki", ans: "C₂₀H₂₂O₄", why: "質量から C:H:O＝0.0600:0.066:0.012＝10:11:2。水素の数は偶数になるので、C₁₀H₁₁O₂ の2倍（分子量326）。3倍は450をこえる。" },
            { id: "問2", name: "化合物 E・F の分子式", pt: 1, unit: "h-sci-chem-yuki", ans: "C₉H₁₂", why: "C 1.08 mg、H 0.12 mg なので C:H＝3:4。分子量160未満の芳香族だから C₉H₁₂。" },
            {
              id: "問3",
              name: "化合物 E の構造",
              pt: 3,
              unit: "h-sci-chem-hokozoku",
              steps: [
                ["A の酸素は4個なので、B はカルボキシ基が2つのジカルボン酸と考える", 1],
                ["ベンゼン環の1か所の置換体が2種類だけなので、パラの位置と決める", 1],
                ["1-エチル-4-メチルベンゼン", 1],
              ],
              ex: [
                "CH₃−C₆H₄−CH₂CH₃（パラ）",
                "A はエステル結合を2つもつ。B はジカルボン酸なので、E は環に炭化水素基が2つついた C₉H₁₂、つまりエチル基とメチル基をもつもの。",
                "環の水素1個を置きかえたものが2種類だけになるのは、パラ置換体。B はテレフタル酸。",
              ],
            },
            { id: "問4", name: "化合物 G・H の構造", pt: 3, unit: "h-sci-chem-hokozoku", ans: "G：C₆H₅−C(CH₃)₂−O−O−H、H：CH₃−CO−CH₃", why: "クメン法。F はクメン（イソプロピルベンゼン）、G はクメンヒドロペルオキシド、C はフェノール、H はアセトン。", paper: true },
            { id: "問5", name: "化合物 K・L の構造", pt: 3, unit: "h-sci-chem-hokozoku", ans: "K：(CH₃)₂CH−C₆H₄−N₂⁺Cl⁻（パラ）、L：(CH₃)₂CH−C₆H₄−N＝N−C₆H₄−OH（どちらの環もパラ）", why: "I はクメンのパラ位に置換基がついたもの（環の水素を1つ置きかえると2種類）。アミンの塩をジアゾ化して K、ナトリウムフェノキシドとのカップリングで L。", paper: true },
            {
              id: "問6",
              name: "I から J ができる反応の化学反応式",
              pt: 3,
              unit: "h-sci-chem-hokozoku",
              steps: [
                ["J をアミンの塩酸塩 R−NH₃Cl とする", 1],
                ["ニトロ基1つの還元に電子6個、Fe→Fe³⁺ で3個なので、Fe を2とする", 1],
                ["R−NO₂＋2Fe＋7HCl→R−NH₃Cl＋2FeCl₃＋2H₂O", 1],
              ],
              ex: [
                "R を (CH₃)₂CH−C₆H₄−（パラ）とすると、R−NO₂ ＋ 2Fe ＋ 7HCl → R−NH₃Cl ＋ 2FeCl₃ ＋ 2H₂O",
                "−NO₂ が −NH₂ になるとき電子を6個受けとる。鉄は塩化鉄(Ⅲ) になるので、1個で電子を3個わたす。",
                "塩酸の中なので、できるのはアミンではなく塩酸塩。塩素の数は 6＋1＝7 で合う。",
              ],
            },
            {
              id: "問7",
              name: "化合物 M・N の構造",
              pt: 3,
              unit: "h-sci-chem-yuki",
              steps: [
                ["D の分子式 C₆H₁₄O を出し、ヨードホルム反応から CH₃−CH(OH)− をもつと書く", 1],
                ["シス−トランス異性体があり、HCl をつけて不斉炭素のない N になる M を選ぶ", 1],
                ["M と N の構造式", 1],
              ],
              ex: [
                "M：CH₃−CH＝C(CH₃)−CH₂−CH₃",
                "N：CH₃−CH₂−CCl(CH₃)−CH₂−CH₃",
                "A＋2H₂O から B（C₈H₆O₄）と C（C₆H₆O）を引くと、D は C₆H₁₄O。CH₃−CH(OH)−C₄H₉ の形で、C₄H₉ の部分の候補を調べる。",
                "2-ヘキセンや 4-メチル-2-ペンテンに HCl をつけると、不斉炭素をもつものしかできない。3-メチル-2-ペンテンなら、中央の炭素に Cl がついて、エチル基が2つならぶ N ができる。D は 3-メチル-2-ペンタノール。",
              ],
            },
            {
              id: "問8",
              name: "化合物 A の構造（不斉炭素に＊）",
              pt: 2,
              unit: "h-sci-chem-hokozoku",
              steps: [
                ["テレフタル酸の2つのカルボキシ基に、フェノールと D がエステル結合した構造をかく", 1],
                ["＊を2か所につける", 1],
              ],
              ex: [
                "C₆H₅−O−CO−C₆H₄−CO−O−C*H(CH₃)−C*H(CH₃)−CH₂−CH₃（中央のベンゼン環はパラ）",
                "不斉炭素は、酸素のついた炭素と、そのとなりのメチル基がついた炭素の2つ。",
              ],
            },
            {
              id: "問9",
              name: "化合物 R・S の構造（不斉炭素に＊）",
              pt: 5,
              unit: "h-sci-chem-yuki",
              steps: [
                ["O が CH₃−CHBr−CBr(CH₃)−CH₂−CH₃ で、P・Q の候補が2つのジエンになると書く", 1],
                ["1,4-付加で不斉炭素ができるほうを P と決め、R をかく", 2],
                ["S をかき、＊を2か所につける", 2],
              ],
              ex: [
                "R：CH₂Br−CH＝C(CH₃)−C*HBr−CH₃",
                "S：CH₂＝CH−C*Br(CH₃)−C*HBr−CH₃",
                "O から HBr を2分子とると、CH₂＝CH−C(CH₃)＝CH−CH₃ と CH₂＝CH−C(CH₂CH₃)＝CH₂ ができる。",
                "1,4-付加のあと不斉炭素ができるのは前のほうなので、これが P。両はしの炭素に Br がつき、二重結合が中央に移る。",
                "S は、P のメチル基のある側の二重結合に Br₂ がついたもの。Q への 1,2-付加や、P のもう一方の二重結合への付加では、不斉炭素は1つしかできない。",
              ],
            },
          ],
        },
      ],
    },
  ],
};
