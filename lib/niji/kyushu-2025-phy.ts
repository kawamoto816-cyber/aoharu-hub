import type { NijiExam } from "./types";

// 九州大学 令和7年度 (2025) 一般選抜（前期日程）「物理」。設問の並びと、アオハルが解いて書いた考え方。
// 問題文は載せていない（大学の公開ページへリンクする。理科は4科目で1冊の PDF）。設問の名前は、内容を短く言いかえたもの。
// 大学が公表している「標準解答例」と答えを照らし合わせ、文章はアオハルが書いた。大問の配点は問題冊子のとおり。
// 計算は python（sympy）で検算した。

export const KYUSHU_2025_PHY: NijiExam = {
  id: "kyushu-2025-phy",
  univ: "九州大学",
  year: "2025年度",
  kind: "一般選抜（前期日程）",
  subject: "物理",
  minutes: 75,
  timeNote: "理科2科目で150分は、令和8年度の一般選抜募集要項の時間です（令和7年度の時間は確かめられていません）。1科目ぶんとして75分にしています。",
  total: 125,
  page: "https://www.kyushu-u.ac.jp/ja/admission/faculty/exam_question",
  qPage: "https://www.kyushu-u.ac.jp/f/61068/2025_rika_kyudai.pdf",
  pageLabel: "九州大学 令和7(2025)年度 一般選抜（前期日程） 物理（試験問題・標準解答例・出題意図）",
  pointsNote: "大問の配点（1科目125点満点）は問題冊子のとおりです。設問ごとの点は、アオハルの目安です。",
  checked: "答えは、九州大学が公表している「標準解答例」と合うことを確かめ、計算はコンピュータでも検算しました。考え方・解説は九州大学が公表したものではなく、アオハルが書いたものです。問題は理科4科目で1冊の PDF です。物理は冊子の1〜16ページにあります。",
  daimon: [
    {
      no: "1",
      theme: "2つの振り子の衝突と、くり返す衝突",
      minutes: 28,
      blocks: [
        {
          title: "問1　合体する衝突",
          items: [
            { id: "問1(1)", name: "角 θ の位置での小球 A の速さ", pt: 5, unit: "h-sci-phyb-energy", ans: "√(2gl(cosθ − cosθ₀))", why: "下がった高さは l(cosθ−cosθ₀)。糸の張力は仕事をしないので、力学的エネルギーが保存する。" },
            { id: "問1(2)", name: "完全非弾性衝突の直後の速さ", pt: 5, unit: "h-sci-phy-undoryo", ans: "(3/5)√(2gl(1 − cosθ₀))", why: "最下点での A の速さは (1) で θ＝0 としたもの。3m と 2m が一体になるので、運動量保存から 3/5 倍。" },
            { id: "問1(3)", name: "衝突で失われる力学的エネルギー", pt: 5, unit: "h-sci-phy-undoryo", ans: "(6/5)mgl(1 − cosθ₀)", why: "衝突前は 3mgl(1−cosθ₀)。衝突後は、質量 5m・速さ 3/5 倍なので、もとの (5/3)×(9/25)＝3/5 が残る。失われるのは 2/5。" },
            { id: "問1(4)", name: "衝突後に達する最高点の高さ", pt: 5, unit: "h-sci-phyb-energy", ans: "(9/25)l(1 − cosθ₀)", why: "高さは速さの2乗に比例する。速さが 3/5 倍なので、はじめの高さ l(1−cosθ₀) の 9/25 倍。" },
          ],
        },
        {
          title: "問2　くり返す非弾性衝突",
          items: [
            { id: "問2(1)", name: "1回目の衝突直後の、D に対する C の相対速度", pt: 5, unit: "h-sci-phy-undoryo", ans: "−ev₀", why: "衝突前の相対速度は v₀。反発係数の式から、大きさが e 倍になり向きが逆になる。" },
            { id: "問2(2)", name: "1回目から2回目の衝突までの時間", pt: 5, unit: "h-sci-phy-tanshindo", ans: "π√(l/g)", why: "C も D も同じ周期 2π√(l/g) の単振り子。最下点を出た2球は、速さがちがっても、半周期後に同時に最下点へもどって衝突する。" },
            { id: "問2(3)", name: "n 回目の衝突直後の運動量の和", pt: 5, unit: "h-sci-phy-undoryo", ans: "(−1)ⁿ⁻¹·3mv₀", why: "衝突の前後では運動量の和は変わらない。次の衝突までの半周期で、2球とも速度の向きだけが逆になるので、符号が毎回変わる。" },
            { id: "問2(4)", name: "n 回目の衝突直後の、D に対する C の相対速度", pt: 5, unit: "h-sci-phy-undoryo", ans: "−eⁿv₀", why: "直後の相対速度 −ev₀ は、半周期後に +ev₀ になって次の衝突をむかえる。衝突のたびに大きさが e 倍になり、直後の符号はいつも負。" },
            { id: "問2(5)", name: "衝突をくり返したあとの、小球 C の速さの極限", pt: 5, unit: "h-sci-phy-undoryo", ans: "v′ ＝ (3/5)v₀", why: "0＜e＜1 なので相対速度は0に近づき、2球は同じ速度になる。運動量の大きさ 3mv₀ を全体の質量 5m でわる。" },
          ],
        },
      ],
    },
    {
      no: "2",
      theme: "電場・磁場の中の荷電粒子と、磁場中を動くコイル",
      minutes: 25,
      blocks: [
        {
          title: "問1　荷電粒子の運動",
          items: [
            { id: "問1(1)", name: "電場から受ける力の大きさ", pt: 4, unit: "h-sci-phy-denba", ans: "qE", why: "電場の定義そのもの。速さにはよらない。" },
            { id: "問1(2)", name: "直進するときの磁束密度の大きさ", pt: 4, unit: "h-sci-phy-jiba", ans: "B ＝ E/v", why: "電場の力は y 軸の負の向き、ローレンツ力は正の向き。つり合い qvB＝qE から出す。" },
            { id: "問1(3)", name: "領域 P で電場がする仕事", pt: 5, unit: "h-sci-phy-denba", ans: "2qE_P x₁", why: "粒子は x 軸の負の向きに 2x₁ だけ進む。力 qE_P も同じ向きなので、仕事は正。" },
            { id: "問1(4)", name: "領域 P の電場の大きさ E_P", pt: 7, unit: "h-sci-phy-jiba", ans: "E_P ＝ (mv²/(4qx₁)){(B_W/B_V)² − 1}", why: "図のように閉じた軌跡になるには、2つの半円の半径が等しい。半径は mv/(qB_V) と mv′/(qB_W) なので v′＝(B_W/B_V)v。(3) の仕事＝運動エネルギーの増加 に入れる。戻りは電場の中を逆向きに通って、速さは v に戻る。" },
            { id: "問1(5)", name: "x 軸向きの磁場中の、y 座標の振幅と周期（選択）", pt: 6, unit: "h-sci-phy-jiba", ans: "A：(c) mw sinθ/(qB′)、T：(g) 2πm/(qB′)", why: "磁場に垂直な速さ w sinθ で等速円運動をしながら、x 方向へは w cosθ で進む（らせん運動）。はじめの速度は y の正の向きなので、円の中心は y＝0 の高さにあり、振幅は円の半径に等しい。" },
          ],
        },
        {
          title: "問2　場所で強さが変わる磁場中のコイル",
          items: [
            { id: "問2(1)", name: "コイルに流れる電流の大きさ", pt: 5, unit: "h-sci-phy-yudo", ans: "I ＝ Kv₁ab/R", why: "磁束の変化の速さ Kv₁ab が誘導起電力の大きさ。抵抗 R でわる。t によらず一定。" },
            { id: "問2(2)", name: "一定の速さで動かすのに必要な力の大きさ", pt: 5, unit: "h-sci-phy-yudo", ans: "IKab", why: "辺 AD と辺 BC の位置では、磁束密度の差が Kb。2辺が受ける力の差は I×(Kb)×a。辺 AB と DC の力は打ち消し合う。" },
            { id: "問2(3)", name: "t₀ までにコイルになされる仕事", pt: 4, unit: "h-sci-phy-yudo", ans: "RI²t₀", why: "速さが一定なので、外からの仕事はすべてジュール熱になる。(2) の力×v₁t₀ に、(1) の Kv₁ab＝RI を入れても同じ。" },
          ],
        },
      ],
    },
    {
      no: "3",
      theme: "等温変化と断熱変化でできた熱機関の効率",
      minutes: 22,
      blocks: [
        {
          title: "問1　A→B→C の変化",
          items: [
            { id: "問1(1)", name: "状態 B の圧力", pt: 2, unit: "h-sci-phy-kitai", ans: "p_B ＝ p_A V_A/V_B", why: "等温変化なので、圧力×体積が一定。" },
            { id: "問1(2)", name: "断熱膨張の説明の空欄（組み合わせの選択）", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "④", why: "断熱だから熱は0。膨張するので外へする仕事は正。その分だけ内部エネルギーがへり、温度が下がる。" },
            { id: "問1(3)", name: "内部エネルギーの変化量", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "ΔU ＝ (3/2)nR(T_CD − T_AB)", why: "A→B は等温で変化なし。B→C の温度変化だけで決まる。負の値になる。" },
            { id: "問1(4)", name: "体積の比 V_C/V_B", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "V_C/V_B ＝ (T_AB/T_CD)^(3/2)", why: "p＝nRT/V を pV^(5/3)＝一定に入れると、TV^(2/3)＝一定。体積の比は温度の比の 3/2 乗の逆。" },
          ],
        },
        {
          title: "問2　熱機関の効率",
          items: [
            { id: "問2(1)(ア)", name: "A→B で気体がした仕事", pt: 2, unit: "h-sci-phy-netsurikigaku", ans: "W_AB ＝ Q_in", why: "等温なので内部エネルギーは変わらず、得た熱がすべて仕事になる。" },
            { id: "問2(1)(イ)", name: "B→C で気体がした仕事", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "W_BC ＝ (3/2)nR(T_AB − T_CD)", why: "断熱なので、内部エネルギーがへった分だけ仕事をする。" },
            { id: "問2(1)(ウ)", name: "C→D で気体がした仕事", pt: 2, unit: "h-sci-phy-netsurikigaku", ans: "W_CD ＝ −Q_out", why: "等温で圧縮されるので、された仕事の分の熱を放出する。気体がした仕事は負。" },
            { id: "問2(1)(エ)", name: "D→A で気体がした仕事", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "W_DA ＝ (3/2)nR(T_CD − T_AB)", why: "断熱圧縮。W_BC と大きさが同じで符号が逆なので、1サイクルでは打ち消し合う。" },
            { id: "問2(2)", name: "Q_in と Q_out を体積の比で表す", pt: 5, unit: "h-sci-phy-netsurikigaku", ans: "Q_in ＝ nRT_AB logₑ(V_B/V_A)、Q_out ＝ nRT_CD logₑ(V_B/V_A)", why: "V_C/V_B と V_D/V_A はどちらも (T_AB/T_CD)^(3/2)。よって V_C/V_D＝V_B/V_A となり、2つの対数が同じになる。" },
            { id: "問2(3)", name: "熱機関Ⅰの熱効率", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "e_Ⅰ ＝ 1 − T_CD/T_AB", why: "e＝1−Q_out/Q_in で、対数の部分が約分される。2つの温度だけで決まる。" },
            { id: "問2(4)", name: "3つの熱機関の効率の大小（選択）", pt: 4, unit: "h-sci-phy-netsurikigaku", ans: "⑤（e_Ⅱ＜e_Ⅲ＝e_Ⅰ）", why: "Ⅲは、Ⅰと同じ2つの温度の等温変化と、断熱変化だけのサイクルなので効率はⅠと同じ。Ⅱは、得る熱はⅢと同じだが、E→F→C の部分がないぶん1サイクルの仕事が小さい。数値を入れて計算しても、この順になった。" },
          ],
        },
        {
          title: "問3　二原子分子の気体に変えた場合",
          items: [
            { id: "問3(1)", name: "体積の比 V_C′/V_C", pt: 4, unit: "h-sci-phy-netsurikigaku", ans: "V_C′/V_C ＝ T_AB/T_CD", why: "TV^(2/5)＝一定より V_C′/V_B＝(T_AB/T_CD)^(5/2)。単原子分子の 3/2 乗でわると、残りは1乗。" },
            { id: "問3(2)", name: "圧力−体積グラフの選択", pt: 3, unit: "h-sci-phy-netsurikigaku", ans: "(e)", why: "T_AB＞T_CD だから V_C′＞V_C。C′ と D′ は、もとの C・D と同じ温度なので、同じ等温線の上で右へずれる。D′ も D より右にくる。" },
          ],
        },
      ],
    },
  ],
};
