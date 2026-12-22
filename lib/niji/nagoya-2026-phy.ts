import type { NijiExam } from "./types";

// 名古屋大学 令和8年度 (2026) 一般選抜（前期日程）「物理」。設問の並びと、アオハルが解いて書いた考え方。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// 大学が公表している「正解・解答例」と答えを照らし合わせ、文章はアオハルが書いた。問題PDFは画像なので、画面に描いて読んだ。
// 試験時間の出典：令和8年度 学生募集要項 https://www.nagoya-u.ac.jp/admissions/exam/upload/R8_application_guide.pdf
// 計算は python（sympy）で検算した。配点は公表されていないので、100点満点の目安とした。

export const NAGOYA_2026_PHY: NijiExam = {
  id: "nagoya-2026-phy",
  univ: "名古屋大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "物理",
  minutes: 75,
  timeNote: "理科は2科目あわせて150分です（令和8年度 学生募集要項）。1科目ぶんとして75分にしています。",
  total: 100,
  page: "https://www.nagoya-u.ac.jp/admissions/exam/data/answer/sub/index.html",
  qPage: "https://www.nagoya-u.ac.jp/admissions/exam/upload/4-1_r8mondai_buturi.pdf",
  pageLabel: "名古屋大学 令和8(2026)年度 一般選抜（前期日程） 物理（試験問題・出題の意図・正解、解答例）",
  pointsNote: "名古屋大学は大問ごとの配点を公表していません。100点満点の点は、すべてアオハルの目安です。",
  checked: "答えは、名古屋大学が公表している「正解・解答例」と合うことを確かめ、計算はコンピュータでも検算しました。考え方・解説と、記述の解答例は名古屋大学が公表したものではなく、アオハルが書いたものです。問題冊子には「補足説明」のページがあります。あわせて見てください。",
  daimon: [
    {
      no: "Ⅰ",
      theme: "ばねの発射台から打ち上げる小球と、最高点での衝突",
      minutes: 25,
      blocks: [
        {
          title: "発射台（固定・動く場合）",
          items: [
            { id: "(1)", name: "固定した発射台で、小球がばねを離れるときの速さ V₁", pt: 3, unit: "h-sci-phyb-energy", ans: "V₁ ＝ √(kd²/m − 2gd sinφ)", why: "力学的エネルギー保存：(1/2)kd²＝(1/2)mV₁²＋mgd sinφ。小球は斜面にそって d だけ動くので、高さは d sinφ 上がる。" },
            { id: "(2)", name: "動く発射台で、tanφ を小球の速度の成分と台の速さで表す", pt: 3, unit: "h-sci-phy-undoryo", ans: "tanφ ＝ V₂y/(V₂x＋V₃)", why: "台から見ると、小球は斜面にそって（角度 φ で）動く。台は左へ速さ V₃ で動くので、台から見た小球の速度は、水平が V₂x＋V₃、鉛直が V₂y。" },
            { id: "(3)", name: "水平方向の運動量保存の式", pt: 3, unit: "h-sci-phy-undoryo", ans: "mV₂x ＝ MV₃", why: "はじめは全体が止まっていて、床との摩擦がないので水平方向の外力もはたらかない。水平方向の運動量の和は 0 のまま：mV₂x−MV₃＝0。" },
            {
              id: "(4)",
              name: "床から見た発射角 φ′ が φ より大きくなる理由",
              pt: 4,
              unit: "h-sci-phy-undoryo",
              steps: [
                ["(3) の V₃＝(m/M)V₂x を (2) に入れて、V₂y＝V₂x(1＋m/M)tanφ とする", 2],
                ["tanφ′＝V₂y/V₂x＝(1＋m/M)tanφ＞tanφ なので φ′＞φ", 2],
              ],
              ex: [
                "(3) より V₃＝(m/M)V₂x。これを (2) に代入すると tanφ＝V₂y/{V₂x(1＋m/M)}。",
                "床から見た発射角は tanφ′＝V₂y/V₂x＝(1＋m/M)tanφ。1＋m/M＞1 だから tanφ′＞tanφ。0°＜φ＜90° で tan は角度とともに大きくなるので、φ′＞φ。",
              ],
            },
          ],
        },
        {
          title: "斜め投射と衝突",
          items: [
            { id: "(5)", name: "最高点に達する時刻 t₁ と高さ h", pt: 4, unit: "h-sci-phyb-undo", ans: "t₁ ＝ v₀sinθ/g、h ＝ v₀²sin²θ/(2g)", why: "最高点では速度の鉛直成分が 0：v₀sinθ−gt₁＝0。高さは 0−(v₀sinθ)²＝−2gh から。" },
            { id: "(6)", name: "最高点までに動いた水平距離 ℓ", pt: 2, unit: "h-sci-phyb-undo", ans: "ℓ ＝ v₀²sinθcosθ/g", why: "水平方向は速さ v₀cosθ の等速運動。ℓ＝v₀cosθ·t₁。" },
            { id: "(7)", name: "最高点で小球2に当てるために必要な力学的エネルギー E₀", pt: 4, unit: "h-sci-phyb-energy", ans: "E₀ ＝ (1/2)m₁(2gH ＋ gL²/(2H))", why: "h＝H から (v₀sinθ)²＝2gH、t₁＝√(2H/g)。L＝v₀cosθ·t₁ から (v₀cosθ)²＝gL²/(2H)。この2つの和が v₀²。" },
            { id: "(8)", name: "衝突前後の、水平方向の運動量保存の式", pt: 3, unit: "h-sci-phy-undoryo", ans: "m₁v₀cosθ ＝ −m₁v₁ ＋ m₂v₂", why: "最高点での小球1の速度は水平に v₀cosθ。衝突のあと小球1は逆向きに速さ v₁ なので、右向きを正とすると −v₁。" },
            { id: "(9)", name: "衝突直後の速さ v₁, v₂", pt: 4, unit: "h-sci-phy-undoryo", ans: "v₁ ＝ (em₂−m₁)v₀cosθ/(m₁＋m₂)、v₂ ＝ (1＋e)m₁v₀cosθ/(m₁＋m₂)", why: "はね返り係数の式 v₂＋v₁＝e·v₀cosθ と、(8) を連立して解く。" },
            { id: "(10)", name: "失った力学的エネルギーの式の、空欄に入る式", pt: 3, unit: "h-sci-phy-undoryo", ans: "1−e²", why: "衝突前後の運動エネルギーの差に (9) を代入して整理すると ΔE＝E₁(1−e²)·m₂/(m₁＋m₂)。e＝1（弾性衝突）なら 0 になることでも確かめられる。" },
          ],
        },
      ],
    },
    {
      no: "Ⅱ",
      theme: "三角形の極板のコンデンサーに誘電体を入れたときの容量と力",
      minutes: 25,
      blocks: [
        {
          title: "容量とエネルギー",
          items: [
            { id: "(1)", name: "誘電体と極板が重なる面積 S₁(x)", pt: 3, unit: "h-sci-phy-condenser", ans: "S₁(x) ＝ (1/2)(ℓ−x)²", why: "重なった部分は、2辺の長さが ℓ−x の直角二等辺三角形。" },
            { id: "(2)", name: "重なった部分の容量 C₁(x)", pt: 3, unit: "h-sci-phy-condenser", ans: "C₁(x) ＝ 3ε₀(ℓ−x)²/(5d)", why: "厚さ d/3 で比誘電率2の誘電体は、真空なら厚さ d/6 にあたる。すき間 2d/3 と合わせて、極板の間隔が 5d/6 のコンデンサーと同じ：ε₀S₁÷(5d/6)。" },
            { id: "(3)", name: "重ならない部分の容量 C₀(x)", pt: 3, unit: "h-sci-phy-condenser", ans: "C₀(x) ＝ ε₀(2ℓx−x²)/(2d)", why: "面積は極板全体から S₁ を引いた (1/2)ℓ²−(1/2)(ℓ−x)²＝(1/2)(2ℓx−x²)。" },
            { id: "(4)", name: "全体の容量 C(x)", pt: 3, unit: "h-sci-phy-condenser", ans: "C(x) ＝ ε₀(6ℓ²−2ℓx＋x²)/(10d)", why: "2つの部分は並列なので、C₁＋C₀。" },
            { id: "(5)", name: "全体の静電エネルギー U(x)", pt: 3, unit: "h-sci-phy-condenser", ans: "U(x) ＝ ε₀V²(6ℓ²−2ℓx＋x²)/(20d)", why: "U＝(1/2)CV²。" },
          ],
        },
        {
          title: "誘電体を Δ だけ動かしたとき",
          items: [
            { id: "(6)", name: "静電エネルギーの変化 U(x＋Δ)−U(x)", pt: 3, unit: "h-sci-phy-condenser", ans: "ε₀V²(2xΔ＋Δ²−2ℓΔ)/(20d)", why: "(5) の式で x を x＋Δ に変えたものとの差をとる。" },
            { id: "(7)", name: "電源がする仕事 W_I(x)（U の変化で表す）", pt: 4, unit: "h-sci-phy-condenser", ans: "W_I(x) ＝ 2{U(x＋Δ)−U(x)}", why: "電源の仕事は、送った電気量×V。{C(x＋Δ)−C(x)}V² は、静電エネルギーの変化 (1/2){C(x＋Δ)−C(x)}V² の2倍。" },
            { id: "(8)", name: "外力がする仕事 W_F(x)（U の変化で表す）", pt: 4, unit: "h-sci-phy-condenser", ans: "W_F(x) ＝ −{U(x＋Δ)−U(x)}", why: "エネルギーの関係 W_F＋W_I＝U(x＋Δ)−U(x) に (7) を入れる。U はへるので、W_F は正（外へ引き出す向きの力が要る）。" },
            { id: "(9)", name: "誘電体にはたらく静電気力の、移動方向の成分 F_p(x)", pt: 4, unit: "h-sci-phy-condenser", ans: "F_p(x) ＝ ε₀V²(x−ℓ)/(10d)", why: "外力 F は W_F＝FΔ から求め、Δ² を無視すると F＝ε₀V²(ℓ−x)/(10d)。静電気力は外力とつり合うので、符号が逆。x＜ℓ で負＝極板の中へ引きこむ向き。" },
            { id: "(10)", name: "F_p(x) のグラフ（0＜x＜ℓ）", pt: 4, unit: "h-sci-phy-condenser", ans: "点 (0, −ε₀ℓV²/(10d)) と点 (ℓ, 0) を結ぶ、右上がりの線分（両端はふくまない）", why: "F_p は x の1次式。x＝0 で −ε₀ℓV²/(10d)、x＝ℓ で 0。軸に2つの値を書きこむ。", paper: true },
          ],
        },
      ],
    },
    {
      no: "Ⅲ",
      theme: "風が吹いているときの音の波面・ドップラー効果・干渉",
      minutes: 25,
      blocks: [
        {
          title: "風がない場合",
          items: [
            { id: "(1)", name: "波面1と波面2の間隔 λ", pt: 2, unit: "h-sci-phyb-nami", ans: "λ ＝ V/f", why: "1周期 1/f の間に波面が進む距離。" },
            { id: "(2)", name: "波面1上の点 (X, Y) がみたす関係式", pt: 2, unit: "h-sci-phyb-nami", ans: "X²＋Y² ＝ (Vt)²", why: "時刻 t の波面1は、O を中心とする半径 Vt の円。" },
          ],
        },
        {
          title: "風がある場合",
          items: [
            { id: "(3)", name: "波面1と x 軸の交点の座標 X_A, X_B", pt: 3, unit: "h-sci-phy-doppler", ans: "X_A ＝ (V＋w)t、X_B ＝ −(V−w)t", why: "風下へは速さ V＋w、風上へは速さ V−w で進む。" },
            { id: "(4)", name: "x 軸上の波面の間隔 ΔX_A, ΔX_B と、観測される振動数 f₁, f₂", pt: 4, unit: "h-sci-phy-doppler", ans: "ΔX_A ＝ (V＋w)/f、f₁ ＝ f、ΔX_B ＝ (V−w)/f、f₂ ＝ f", why: "波面2は 1/f だけおくれて出る。止まっている観測者には、間隔 ΔX_A の波面が速さ V＋w で来るので (V＋w)÷ΔX_A＝f。風だけでは振動数は変わらない。" },
            { id: "(5)", name: "波面1上の点 (X, Y) がみたす関係式", pt: 3, unit: "h-sci-phy-doppler", ans: "(X−wt)²＋Y² ＝ (Vt)²", why: "波面は半径 Vt の円のまま、中心が風に流されて (wt, 0) に動く。" },
            { id: "(6)", name: "y 軸上の波面の間隔 ΔY と、観測される振動数 f₃", pt: 4, unit: "h-sci-phy-doppler", ans: "ΔY ＝ √(V²−w²)/f、f₃ ＝ f", why: "(5) で X＝0 とすると Y＝√(V²−w²)·t。y 軸の向きには速さ √(V²−w²) で進む。止まっている観測者なので振動数は f のまま。" },
            { id: "(7)", name: "動く観測装置が観測する振動数 f₄, f₅", pt: 5, unit: "h-sci-phy-doppler", ans: "f₄ ＝ f(V＋w−u)/(V＋w)、f₅ ＝ f(√(V²−w²)＋u)/√(V²−w²)", why: "観測者から見た波面の速さ÷波面の間隔。x 軸上で遠ざかるときは V＋w−u、y 軸上で近づくときは √(V²−w²)＋u になる。" },
          ],
        },
        {
          title: "2つの音源の干渉",
          items: [
            { id: "(8)", name: "点 D の振幅が初めて極小になったときの距離 L", pt: 5, unit: "h-sci-phy-hado", ans: "L ＝ (V²−w₀²)/(4f w₀)", why: "O からの音は L/(V＋w₀)、O′ からの音は L/(V−w₀) かかる。時間の差 2Lw₀/(V²−w₀²) が半周期 1/(2f) になったとき、初めて弱め合う。" },
            { id: "(9)", name: "点 D から動いて、振幅が初めて極大になる距離 d", pt: 5, unit: "h-sci-phy-hado", ans: "d ＝ (V²−w₀²)/(4fV)", why: "D では O′ からの音が半周期おくれている。右へ d 動くと時間の差は d/(V＋w₀)＋d/(V−w₀)＝2Vd/(V²−w₀²) だけ小さくなり、これが 1/(2f) になると同じ位相にもどる。" },
          ],
        },
      ],
    },
  ],
};
