import type { NijiExam } from "./types";

// 九州大学 令和8年度 (2026) 一般選抜（前期日程）「物理」。設問の並びと、アオハルが解いて書いた考え方。
// 問題文は載せていない（大学の公開ページへリンクする。理科は4科目で1冊の PDF）。設問の名前は、内容を短く言いかえたもの。
// 大学が公表している「標準解答例」と答えを照らし合わせ、文章はアオハルが書いた。大問の配点は問題冊子のとおり。
// 試験時間の出典：令和8年度 一般選抜募集要項 https://www.kyushu-u.ac.jp/f/63981/R8_ippanboshuyoko.pdf
// 計算は python（sympy）で検算した。

export const KYUSHU_2026_PHY: NijiExam = {
  id: "kyushu-2026-phy",
  univ: "九州大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "物理",
  minutes: 75,
  timeNote: "理科は2科目あわせて150分です（令和8年度 一般選抜募集要項）。1科目ぶんとして75分にしています。",
  total: 125,
  page: "https://www.kyushu-u.ac.jp/ja/admission/faculty/exam_question",
  qPage: "https://www.kyushu-u.ac.jp/f/65330/2026_rika_kyudai.pdf",
  pageLabel: "九州大学 令和8(2026)年度 一般選抜（前期日程） 物理（試験問題・標準解答例・出題意図）",
  pointsNote: "大問の配点（1科目125点満点）は問題冊子のとおりです。設問ごとの点は、アオハルの目安です。",
  checked: "答えは、九州大学が公表している「標準解答例」と合うことを確かめ、計算はコンピュータでも検算しました。考え方・解説は九州大学が公表したものではなく、アオハルが書いたものです。問題は理科4科目で1冊の PDF です。物理は冊子の1〜22ページにあります。",
  daimon: [
    {
      no: "1",
      theme: "斜面を半回転ずつ転がるおもちゃ（板とおもりの重心・力のモーメント）",
      minutes: 27,
      blocks: [
        {
          title: "問1　板とおもりのすべり",
          items: [
            { id: "問1(1)", name: "板 A がすべり出さないための tanθ の範囲", pt: 3, unit: "h-sci-phyb-hosoku", ans: "tanθ ≦ μ₀", why: "斜面にそう重力 mg sinθ が、最大摩擦力 μ₀mg cosθ 以下であればよい。" },
            { id: "問1(2)", name: "溝の中のおもり B の、斜面にそって下向きの加速度", pt: 3, unit: "h-sci-phyb-hosoku", ans: "g sinθ", why: "溝は斜面と平行で、摩擦がない。Ma＝Mg sinθ。" },
            { id: "問1(3)", name: "おもり B が溝の左端に着くまでの時間", pt: 4, unit: "h-sci-phyb-undo", ans: "√(2L/(g sinθ))", why: "初速度0の等加速度運動で距離 L を進む：L＝(1/2)g sinθ·t²。" },
          ],
        },
        {
          title: "問2　水平な床の上",
          items: [
            { id: "問2(1)", name: "床からの垂直抗力 N の大きさ", pt: 3, unit: "h-sci-phy-goutai", ans: "N ＝ (M＋m)g", why: "鉛直方向の力のつり合い。" },
            { id: "問2(2)", name: "垂直抗力の作用点と点 O の距離", pt: 5, unit: "h-sci-phy-goutai", ans: "mL/{2(M＋m)}", why: "作用点は、全体の重心の真下。A の重心は O から L/2、B は O の真上なので、重心の位置は (m·L/2＋M·0)/(M＋m)。" },
            { id: "問2(3)", name: "M＝3m のときの垂直抗力を矢印でかく", pt: 3, unit: "h-sci-phy-goutai", ans: "O から右へ L/8 の床の上の点から、真上へ向かう矢印1本", why: "(2) の式に M＝3m を入れると L/8。始点は床の表面で、向きは鉛直上向き。", paper: true },
          ],
        },
        {
          title: "問3　動き始める条件",
          items: [
            { id: "問3(1)", name: "安定して直立できる重心の高さの最大値 X", pt: 4, unit: "h-sci-phy-goutai", ans: "X ＝ R", why: "少し傾けると、床に接する点は半円の中心の真下に来る。重心が半円の中心（高さ R）より低ければ、重力はもとにもどす向きにはたらく。" },
            { id: "問3(2)", name: "すべらずに転がり始める角度 θ₀ の正接", pt: 7, unit: "h-sci-phy-goutai", ans: "tanθ₀ ＝ mL/{2R(M＋m)}", why: "転がり始めるのは、重心の真下が、直線部分の左端の接点と重なるとき。重心は、その接点から板にそって mL/{2(M＋m)}、板に垂直に R の位置にある。" },
          ],
        },
        {
          title: "問4　転がり続ける条件",
          items: [
            { id: "問4(1)", name: "角度 φ だけ傾けて自立したときの cos(θ＋φ)", pt: 6, unit: "h-sci-phy-goutai", ans: "cos(θ＋φ) ＝ 2(M＋m)R sinθ/(mL)", why: "重心が接点 O′ の真上にある条件。左の半円の中心から重心までの距離を s＝mL/{2(M＋m)} とすると、中心から見て、重心は水平に s cos(θ＋φ)、O′ は水平に R sinθ だけずれている。この2つが等しい。" },
            { id: "問4(2)", name: "角度 φ に達するまでの位置エネルギーの変化量", pt: 7, unit: "h-sci-phyb-energy", ans: "(M＋m)g[ mL/{2(M＋m)}·{sin(θ＋φ)−sinθ} − Rφ sinθ ]", why: "半円の中心は、斜面にそって Rφ 下るので Rφ sinθ だけ低くなる。中心から見た重心の高さは s sinθ から s sin(θ＋φ) に変わる。その合計に全体の重さをかける。" },
          ],
        },
      ],
    },
    {
      no: "2",
      theme: "磁場の変化で生じる電流・ブリッジ形の抵抗回路",
      minutes: 24,
      blocks: [
        {
          title: "問1　電磁誘導",
          items: [
            { id: "問1(1)", name: "辺 A₁A₂ に流れる電流の最大値 I₀", pt: 4, unit: "h-sci-phy-yudo", ans: "I₀ ＝ 4B₀a²/(RT)", why: "磁束密度は T/2 の間に 2B₀ 変わるので、変化の速さは 4B₀/T。誘導起電力 a²·4B₀/T を R でわる。" },
            { id: "問1(2)", name: "辺 A₁A₂ の電流の時間変化のグラフ", pt: 3, unit: "h-sci-phy-yudo", ans: "0〜T/2 は I₀、T/2〜T は −I₀ の、一定の値をとる線", why: "前半は z 軸の正の向きの磁束がへるので、それを補うように反時計回りに流れる。A₁A₂ では y 軸の正の向き。後半は逆になる。", paper: true },
            { id: "問1(3)", name: "辺 A₁A₂ が受ける力の x 成分 F_x のグラフ", pt: 4, unit: "h-sci-phy-yudo", ans: "0〜T/2 は F₀ から −F₀ へ、T/2 で F₀ にとび、T で −F₀ になる、2本の右下がりの直線", why: "y の正の向きの電流が z の正の向きの磁場から受ける力は x の正の向き。F_x＝IBa で、I は区間ごとに一定、B は直線的に変わる。後半は I も B も負で始まるので正から始まる。", paper: true },
            { id: "問1(4)", name: "抵抗を 2R にしたときの、コンデンサの電荷のグラフ", pt: 3, unit: "h-sci-phy-condenser", ans: "f", why: "十分に時間がたったときの電荷は CV で、抵抗によらず Q₀ のまま。抵抗が2倍になると電流が小さくなり、変化にかかる時間が2倍になる。" },
            { id: "問1(5)", name: "磁場が正弦で変わるときの、コンデンサの電圧のグラフ", pt: 4, unit: "h-sci-phy-koryu", ans: "b", why: "コンデンサの電圧は、電流より位相が 90°（T/4）おくれる。電流は t₁＋T/2 で最大なので、電圧は t₁＋3T/4 で最大になる。" },
          ],
        },
        {
          title: "問2　直流回路",
          items: [
            { id: "問2(1)", name: "スイッチ S を開いたとき・閉じたときの bd 間の合成抵抗", pt: 4, unit: "h-sci-phy-chokuryu", ans: "開いたとき (3/2)r、閉じたとき (4/3)r", why: "開くと、3r の道が2本並列。閉じると、r と 2r の並列（2r/3）が2組直列。" },
            { id: "問2(2)", name: "2つの閉回路についてのキルヒホッフの第2法則の式", pt: 4, unit: "h-sci-phy-chokuryu", ans: "abcdea：E ＝ rI₁＋2rI₃、abfdea：E ＝ 2rI₂＋r(I₁＋I₂−I₃)（＝ rI₁＋3rI₂−rI₃）", why: "c から f へ流れる電流は I₁−I₃ なので、f から d へは I₂＋I₁−I₃ が流れる。" },
            { id: "問2(3)", name: "I₂ と I₃ の関係", pt: 3, unit: "h-sci-phy-chokuryu", ans: "I₂ ＝ I₃", why: "2つの式の右辺が等しいことから 3rI₂＝3rI₃。" },
            { id: "問2(4)", name: "I₁, I₂ を E, r, R で表す", pt: 4, unit: "h-sci-phy-chokuryu", ans: "I₁ ＝ (2r＋R)E/{r(4r＋3R)}、I₂ ＝ (r＋R)E/{r(4r＋3R)}", why: "閉回路 bcfb の式 rI₁＋R(I₁−I₃)＝2rI₂ に I₃＝I₂ を入れると (r＋R)I₁＝(2r＋R)I₂。これと (2) の式から求める。" },
            { id: "問2(5)", name: "bd 間の合成抵抗", pt: 3, unit: "h-sci-phy-chokuryu", ans: "r(4r＋3R)/(3r＋2R)", why: "全体の電流は I₁＋I₂。E÷(I₁＋I₂)。R→0 で (4/3)r、R→∞ で (3/2)r になり、(1) と合う。" },
            { id: "問2(6)", name: "抵抗値が r＋Δr のときの近似式の α, β", pt: 4, unit: "h-sci-phy-chokuryu", ans: "α ＝ 7/5、β ＝ 1/25", why: "(5) に R＝r＋Δr を入れると r(7r＋3Δr)/(5r＋2Δr)＝(7/5)r{1＋(3/7)x}/{1＋(2/5)x}（x＝Δr/r）≒(7/5)r{1＋(3/7−2/5)x}＝(7/5)r＋(1/25)Δr。" },
          ],
        },
      ],
    },
    {
      no: "3",
      theme: "平面鏡による光の干渉（ロイドの鏡）と全反射",
      minutes: 24,
      blocks: [
        {
          title: "問1　干渉縞",
          items: [
            { id: "問1(1)", name: "干渉縞が現れる範囲を図示する", pt: 4, unit: "h-sci-phy-hikari", ans: "鏡の左端と右端で反射した光がスクリーンに当たる2点の間をぬる", why: "水平面に対してスリットと対称な点をとり、そこから鏡の両端を通る直線を引いて、スクリーンとの交点を求める。直接の光は全体に届くので、反射光が届く範囲だけに縞ができる。", paper: true },
            { id: "問1(2)", name: "干渉縞が現れる x の範囲", pt: 5, unit: "h-sci-phy-hikari", ans: "{L−(a＋b)}d/(a＋b) ≦ x ≦ (L−a)d/a", why: "鏡の端（O から a と a＋b）で反射した光の、相似な三角形の比から求める。" },
            { id: "問1(3)", name: "2つの光の道のりの差 L₂−L₁", pt: 5, unit: "h-sci-phy-hikari", ans: "2dx/L", why: "L₁＝√(L²＋(x−d)²)、L₂＝√(L²＋(x＋d)²) に近似式を使うと、差は {(x＋d)²−(x−d)²}/(2L)。" },
            { id: "問1(4)", name: "点 O′ に最も近い明線の位置", pt: 5, unit: "h-sci-phy-hikari", ans: "2.5×10⁻³ m", why: "反射で位相が π 変わるので、明線は 2dx/L＝(m＋1/2)λ、x＝(m＋1/2)×1.0×10⁻³ m。縞が現れるのは x≧(1.6/0.40)×5.0×10⁻⁴＝2.0×10⁻³ m なので、m＝2 のとき。" },
          ],
        },
        {
          title: "問2　条件を変えたとき",
          items: [
            { id: "問2ア", name: "単色光を赤から青に変えたとき", pt: 3, unit: "h-sci-phy-hikari", ans: "f（間隔は減少、範囲は変化なし）", why: "明線の間隔は λL/(2d)。青は赤より波長が短い。縞の範囲の式に λ はふくまれない。" },
            { id: "問2イ", name: "平面鏡をスクリーンの方へ動かしたとき", pt: 3, unit: "h-sci-phy-hikari", ans: "h（間隔は変化なし、範囲は減少）", why: "間隔の式に a はふくまれない。範囲の幅は dL{1/a−1/(a＋b)} で、a が大きいほど小さい。" },
            { id: "問2ウ", name: "スリットと光源を上に動かしたとき", pt: 3, unit: "h-sci-phy-hikari", ans: "d（間隔は減少、範囲は増加）", why: "d が大きくなる。間隔は d に反比例し、範囲の幅は d に比例する。" },
          ],
        },
        {
          title: "問3　全反射",
          items: [
            { id: "問3(1)", name: "臨界角 θ と n₁, n₂ の関係", pt: 5, unit: "h-sci-phy-hikari", ans: "sinθ ＝ n₂/n₁", why: "屈折の法則 n₁sinθ＝n₂sin90°。" },
            { id: "問3(2)", name: "臨界角で反射した光が高さ 2h の点に届くときの距離 L′", pt: 7, unit: "h-sci-phy-hikari", ans: "L′ ＝ 3h·n₂/√(n₁²−n₂²)", why: "入射側で h tanθ、反射側で 2h tanθ だけ水平に進むので L′＝3h tanθ。sinθ＝n₂/n₁ から tanθ＝n₂/√(n₁²−n₂²)。" },
          ],
        },
      ],
    },
  ],
};
