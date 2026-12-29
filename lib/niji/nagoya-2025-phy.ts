import type { NijiExam } from "./types";

// 名古屋大学 令和7年度 (2025) 一般選抜（前期日程）「物理」。設問の並びと、アオハルが解いて書いた考え方。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// 大学が公表している「正解・解答例」と答えを照らし合わせ、文章はアオハルが書いた。問題PDFは画像なので、画面に描いて読んだ。
// 計算は python（sympy）で検算した。配点は公表されていないので、100点満点の目安とした。

export const NAGOYA_2025_PHY: NijiExam = {
  id: "nagoya-2025-phy",
  univ: "名古屋大学",
  year: "2025年度",
  kind: "一般選抜（前期日程）",
  subject: "物理",
  minutes: 75,
  timeNote: "令和8年度の学生募集要項では、理科は2科目あわせて150分です（令和7年度の時間は確かめられていません）。1科目ぶんとして75分にしています。",
  total: 100,
  page: "https://www.nagoya-u.ac.jp/admissions/exam/data/answer/sub/post_638.html",
  qPage: "https://www.nagoya-u.ac.jp/admissions/exam/upload/4-1_r7mondai_butsuri.pdf",
  pageLabel: "名古屋大学 令和7(2025)年度 一般選抜（前期日程） 物理（試験問題・出題の意図・正解、解答例）",
  pointsNote: "名古屋大学は大問ごとの配点を公表していません。100点満点の点は、すべてアオハルの目安です。",
  checked: "答えは、名古屋大学が公表している「正解・解答例」と合うことを確かめ、計算はコンピュータでも検算しました。考え方・解説と、記述の解答例は名古屋大学が公表したものではなく、アオハルが書いたものです。",
  daimon: [
    {
      no: "Ⅰ",
      theme: "摩擦のある斜面を上り下りする質点と、斜めに打ち出した質点の軌跡",
      minutes: 25,
      blocks: [
        {
          title: "斜面上で静止する条件",
          items: [
            { id: "(1)", name: "垂直抗力の大きさ N", pt: 2, unit: "h-sci-phyb-hosoku", ans: "N ＝ mg cosθ", why: "斜面に垂直な向きの力のつり合い。" },
            { id: "(2)", name: "静止摩擦係数 μ を、すべり出す直前の角 θ₀ で表す", pt: 3, unit: "h-sci-phyb-hosoku", ans: "μ ＝ tanθ₀", why: "θ₀ では最大静止摩擦力と重力の斜面方向の成分がつり合う：mg sinθ₀＝μmg cosθ₀。" },
          ],
        },
        {
          title: "まっすぐ上へ打ち出した場合",
          items: [
            { id: "(3)", name: "上るときの加速度 a₁", pt: 3, unit: "h-sci-phyb-hosoku", ans: "a₁ ＝ −g(sinθ ＋ μ′cosθ)", why: "上るときは、動摩擦力も重力の斜面方向の成分も下向き（y 軸の負の向き）。" },
            { id: "(4)", name: "最高点の座標 Y を a₁, t₁ で表す", pt: 3, unit: "h-sci-phyb-undo", ans: "Y ＝ −(1/2)a₁t₁²", why: "最高点で速度0だから u＝−a₁t₁。Y＝ut₁＋(1/2)a₁t₁² に入れる。a₁＜0 なので Y＞0 になる。" },
            { id: "(5)", name: "下るときの加速度 a₂", pt: 3, unit: "h-sci-phyb-hosoku", ans: "a₂ ＝ −g(sinθ − μ′cosθ)", why: "下るときは速度が下向きなので、動摩擦力は上向きに変わる。" },
            { id: "(6)", name: "Y を a₂, t₂ で表す", pt: 2, unit: "h-sci-phyb-undo", ans: "Y ＝ −(1/2)a₂t₂²", why: "最高点で速度0から、加速度 a₂ で距離 Y だけ下る。" },
            { id: "(7)", name: "t₁ と t₂、|a₁| と |a₂| の大小（選択）", pt: 2, unit: "h-sci-phyb-undo", ans: "イ（t₁＜t₂ かつ |a₁|＞|a₂|）", why: "(3)(5) より |a₁|＞|a₂|。同じ距離 Y なので (4)(6) から |a₁|t₁²＝|a₂|t₂²、加速度の大きい上りの方が短い時間ですむ。" },
            { id: "(8)", name: "r＝t₁/t₂ を μ′ と θ で表す", pt: 4, unit: "h-sci-phyb-undo", ans: "r ＝ √((tanθ − μ′)/(tanθ ＋ μ′))", why: "r²＝t₁²/t₂²＝a₂/a₁＝(sinθ−μ′cosθ)/(sinθ＋μ′cosθ)。分子と分母を cosθ でわる。μ′＝0 なら r＝1 になることで確かめられる。" },
            { id: "(9)", name: "往復で摩擦によって失われる力学的エネルギー W", pt: 4, unit: "h-sci-phyb-energy", ans: "W ＝ (1/2)mu²(1 − r²)", why: "戻ったときの速さは |a₂|t₂、はじめの速さは u＝|a₁|t₁。比は (|a₂|/|a₁|)·(t₂/t₁)＝r²·(1/r)＝r なので、戻りの速さは ru。高さは同じなので、運動エネルギーの差が W。" },
          ],
        },
        {
          title: "斜めに打ち出した場合",
          items: [
            { id: "(10)", name: "加速度 a(t) をベクトルの式で表す", pt: 4, unit: "h-sci-phy-undoryo", ans: "a(t) ＝ −(g sinθ)e_y − (μ′g cosθ)·v(t)/|v(t)|", why: "重力の斜面方向の成分は −y の向き。動摩擦力は大きさ μ′mg cosθ で、向きは速度と逆。2つの力の和を m でわる。" },
            {
              id: "(11)",
              name: "軌跡のグラフを選び、その理由を言えるか（公表の正解は選択のみ）",
              pt: 5,
              unit: "h-sci-phy-undoryo",
              steps: [
                ["最高点が Y より低いことを、エネルギーで説明して選択肢をしぼる", 2],
                ["x 方向の速さがへり続けるので、頂点が中央より右になると判断し、キを選ぶ", 3],
              ],
              ex: [
                "同じ速さで斜めに打ち出すと、最高点でも水平方向（x 方向）の運動エネルギーが残る。上るまでの道のりも、同じ高さなら長いので、摩擦で失う分も多い。だから最高点は Y より低い（キ・ク・ケにしぼれる）。",
                "摩擦力には x 方向の成分があり、つねに v_x をへらす。v_x は前半の方が大きい。そのうえ y 方向は上りの減速が大きく、下りの加速は小さい。",
                "前半は v_x が大きく、後半は小さいので、下りの曲線の方が急になり、頂点は中央より右へよる。コンピュータで軌跡を計算しても同じ形になる。よってキ。",
              ],
            },
          ],
        },
      ],
    },
    {
      no: "Ⅱ",
      theme: "コイルの磁場とコンデンサーの電場で曲げられる電子",
      minutes: 25,
      blocks: [
        {
          title: "電場だけの場合",
          items: [
            { id: "(1)(あ)", name: "金属板の間の電場の強さ E", pt: 2, unit: "h-sci-phy-denba", ans: "V/d", why: "一様な電場では、電位差＝電場×距離。" },
            { id: "(1)(い)", name: "電子にはたらく力の大きさ", pt: 2, unit: "h-sci-phy-denba", ans: "eV/d", why: "力の大きさは eE。" },
            { id: "(1)(う)", name: "その力の向き（選択）", pt: 2, unit: "h-sci-phy-denba", ans: "ウ（y 軸の正方向）", why: "電場は y 軸の負の向き。電子の電荷は負なので、力は電場と逆向き。" },
            { id: "(1)(え)", name: "通過後の、z 軸に垂直な速度成分の大きさ", pt: 3, unit: "h-sci-phy-denba", ans: "eVa/(mdv)", why: "z 方向は速さ v のまま。通過にかかる時間は a/v。加速度 eV/(md) をかける。" },
          ],
        },
        {
          title: "磁場だけの場合",
          items: [
            { id: "(2)(お)", name: "鉄心の間の磁束密度 B", pt: 2, unit: "h-sci-phy-jiba", ans: "μnI", why: "ソレノイドの内部の磁場 H＝nI に、鉄心の透磁率をかける。問題文より、鉄心の間でも同じ大きさ。" },
            { id: "(2)(か)", name: "電子にはたらく力の大きさ", pt: 2, unit: "h-sci-phy-jiba", ans: "evμnI", why: "ローレンツ力 evB。" },
            { id: "(2)(き)", name: "その力の向き（選択）", pt: 2, unit: "h-sci-phy-jiba", ans: "ア（x 軸の正方向）", why: "電子の動きは z の正の向きなので、電流とみなす向きは z の負の向き。磁場は y の正の向き。フレミングの左手の法則で、力は x の正の向き（奥向き）。" },
            { id: "(2)(く)", name: "通過後の、z 軸に垂直な速度成分の大きさ", pt: 2, unit: "h-sci-phy-jiba", ans: "aeμnI/m", why: "加速度 evμnI/m に、通過時間 a/v をかける。v は消える。" },
          ],
        },
        {
          title: "交流をかけた場合",
          items: [
            { id: "(3)(け)", name: "Q からみた P の電位", pt: 2, unit: "h-sci-phy-koryu", ans: "ωLI₀cosωt", why: "電流は P から Q へ流れるので、電位差は L×(電流の時間変化)。" },
            { id: "(3)(こ)", name: "R からみた Q の電位", pt: 2, unit: "h-sci-phy-koryu", ans: "−(I₀/(ωC))cosωt", why: "コンデンサーの電圧の位相は、電流より π/2 おくれる：(I₀/(ωC))sin(ωt−π/2)。" },
            { id: "(3)(さ)", name: "R からみた P の電位", pt: 2, unit: "h-sci-phy-koryu", ans: "(ωL − 1/(ωC))I₀cosωt", why: "(け) と (こ) の和。" },
            { id: "(3)(し)", name: "鉄心の間の磁束密度", pt: 2, unit: "h-sci-phy-koryu", ans: "μnI₀sinωt", why: "(お) の I を I₀sinωt に変える。" },
            { id: "(3)(す)", name: "極板の間の電場", pt: 2, unit: "h-sci-phy-koryu", ans: "−(I₀/(ωCd))cosωt", why: "(こ) の電位差を d でわる。この符号は、電場を y 軸の正の向きにはかったもの（公表された正解と同じ）。図の E の矢印の向き（下向き）を正にとると、符号は逆になる。" },
            { id: "(3)(せ)", name: "スクリーン上の電子の軌跡（選択）", pt: 3, unit: "h-sci-phy-koryu", ans: "エ（だ円）", why: "x は磁束密度に比例して sinωt、y は電場に比例して cosωt の形で変わる。(x/A)²＋(y/B)²＝1 となるので、だ円。電場の符号を逆にとっても、形は同じ。" },
          ],
        },
      ],
    },
    {
      no: "Ⅲ",
      theme: "ピストンでつながれた2つの気体の、定圧・等温・断熱変化",
      minutes: 25,
      blocks: [
        {
          title: "気体 A だけの場合",
          items: [
            { id: "(1)", name: "加熱後の温度 T_A1", pt: 2, unit: "h-sci-phy-netsurikigaku", ans: "T_A1 ＝ T₀ ＋ 2Q_A1/(5R)", why: "外気の圧力とつり合ったまま動くので定圧変化。Q_A1＝(5/2)R(T_A1−T₀)。" },
            { id: "(2)", name: "気体がした仕事 W_A1 を温度で表す", pt: 2, unit: "h-sci-phy-netsurikigaku", ans: "W_A1 ＝ R(T_A1 − T₀)", why: "状態方程式 p₀V_A1＝RT_A1、p₀V₀＝RT₀ の差をとる。" },
            { id: "(3)", name: "W_A1 を Q_A1 で表す", pt: 2, unit: "h-sci-phy-netsurikigaku", ans: "W_A1 ＝ (2/5)Q_A1", why: "(1) の T_A1−T₀ を (2) に入れる。" },
          ],
        },
        {
          title: "気体 B が等温の場合",
          items: [
            { id: "(4)", name: "V_B2 を V₀ で表す", pt: 3, unit: "h-sci-phy-kitai", ans: "V_B2 ＝ (1/2)V₀", why: "ピストンがつながっているので体積の和は 2V₀ のまま。3：1 に分けると V_B2 は 2V₀ の4分の1。" },
            { id: "(5)", name: "気体 A, B の圧力と体積の変化のグラフ（選択）", pt: 4, unit: "h-sci-phy-netsurikigaku", ans: "ウ", why: "断面積が等しいピストンのつり合いから、2つの気体の圧力はいつも等しい（ウかカ）。B は等温変化なので、反比例の、下にふくらんだ曲線。A の曲線は B を V₀ で左右に折り返した形になる。" },
            { id: "(6)", name: "T_A2 を T₀ で表す", pt: 3, unit: "h-sci-phy-kitai", ans: "T_A2 ＝ 3T₀", why: "B はボイルの法則で圧力が 2p₀。A も 2p₀ で、体積は (3/2)V₀。2×(3/2)＝3倍。" },
            { id: "(7)", name: "気体 A がした仕事 W_A2", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "W_A2 ＝ Q_A2 − 3RT₀", why: "内部エネルギーの増加は (3/2)R(3T₀−T₀)＝3RT₀。熱力学第一法則で、残りが仕事。" },
            { id: "(8)", name: "Q_A2 − Q_B2", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "3RT₀", why: "B の温度は変わらないので、B がされた仕事はすべて熱 Q_B2 として出る。外気の圧力がする仕事は左右で打ち消し合うので、A がした仕事＝B がされた仕事。よって W_A2＝Q_B2。" },
            { id: "(9)", name: "Q_A2 を R, T₀ で表す", pt: 4, unit: "h-sci-phy-netsurikigaku", ans: "Q_A2 ＝ (3 ＋ log2)RT₀", why: "B がされた仕事は RT₀log(V₀/V_B2)＝RT₀log2。これが Q_B2 なので、(8) に加える。" },
          ],
        },
        {
          title: "気体 B が断熱の場合",
          items: [
            { id: "(10)", name: "T_A3 を V₀, V_B3, T_B3 で表す", pt: 3, unit: "h-sci-phy-kitai", ans: "T_A3 ＝ (2V₀/V_B3 − 1)T_B3", why: "圧力が等しいので T_A3/V_A3＝T_B3/V_B3。V_A3＝2V₀−V_B3 を入れる。" },
            { id: "(11)", name: "V_B3 を V₀, T₀, T_B3 で表す", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "V_B3 ＝ (T₀/T_B3)^(3/2)·V₀", why: "pV^(5/3) が一定で p＝RT/V だから、TV^(2/3) も一定。V について解く。" },
            { id: "(12)", name: "気体 A, B の内部エネルギーの合計", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "3RT₀ ＋ Q_A3", why: "はじめの合計は (3/2)RT₀×2＝3RT₀。全体が断熱されていて、外気がする仕事は左右で打ち消すので、加えた熱がそのまま増える。" },
          ],
        },
      ],
    },
  ],
};
