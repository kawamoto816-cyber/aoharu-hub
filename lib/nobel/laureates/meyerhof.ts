import type { NobelLaureate } from "../types";

// オットー・マイヤーホフ（1922年 生理学・医学賞、ヒルと2人で受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-05）。facts によると、実際にさずけられたのは1923年。
// 1938年にドイツをはなれた理由は、biographical の「状況がきびしくなった」以上は書かれていないので、それ以上は書かない。
// ATP の発見は「弟子のローマン」と biographical にあるので、マイヤーホフ本人の発見とは書かない。

export const MEYERHOF: NobelLaureate = {
  id: "meyerhof",
  group: "world",
  name: "オットー・マイヤーホフ",
  reading: "おっとー・まいやーほふ",
  nameEn: "Otto Fritz Meyerhof",
  year: 1922,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discovery of the fixed relationship between the consumption of oxygen and the metabolism of lactic acid in the muscle",
  motivationJa:
    "筋肉で、酸素のつかわれる量と乳酸の変化との間に決まった関係があることを発見したことに対して（イギリスのヒルと2人で受賞）",
  living: false,
  hitokoto:
    "筋肉がはたらくと、糖から乳酸ができ、休んで回復するときには、酸素をつかって乳酸の一部が糖にもどることを示した人。",
  photo: {
    src: "/media/nobel/meyerhof.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "オットー・マイヤーホフ（1923年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Otto_Fritz_Meyerhof.jpg",
    },
  },
  data: [
    ["生まれ", "1884年4月12日、ドイツのハノーファー"],
    ["亡くなった日", "1951年10月6日、アメリカのフィラデルフィア"],
    [
      "受賞",
      "1922年 ノーベル生理学・医学賞（ヒルと2人で受賞。実際にさずけられたのは1923年）",
    ],
    ["受賞のときの所属", "キール大学"],
    [
      "学び",
      "フライブルク、ベルリン、ストラスブール、ハイデルベルクで医学（1909年 卒業）",
    ],
    [
      "しごと",
      "1912年 キール、1924年 ベルリン・ダーレム、1929年 ハイデルベルクの研究所長、1940年 アメリカのペンシルベニア大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "筋肉が動くとき、体の中ではどんな化学変化が起きているのか。糖や乳酸、酸素は、どうかかわっているのか。",
      fig: "meyerhof-question",
    },
    {
      title: "どう考えたか",
      body: "マイヤーホフは、1910年代の終わり、カエルの筋肉で、出る熱と、つかわれる酸素の量をはかった。そして、筋肉の中で糖や乳酸がどう変わっていくかを調べた。",
      fig: "meyerhof-measure",
    },
    {
      title: "どう確かめられたか",
      body: "筋肉がはたらくと、糖から乳酸ができる。回復するときには、乳酸の一部が酸素で燃やされ、残りは糖にもどる。酸素の量と乳酸の変化には、決まった関係があった。",
      fig: "meyerhof-cycle",
    },
  ],
  stories: [
    {
      title: "病気の日々と読書",
      body: "16歳のころ、腎臓の病気で長いあいだベッドですごした。そのあいだにたくさんの本を読み、詩を書いた。医学を学んだあと、はじめは心理学や哲学を研究した。",
    },
    {
      title: "ワールブルクとの出会い",
      body: "ハイデルベルクで、オットー・ワールブルクの影響を受け、細胞のはたらきの研究に進んだ。",
    },
    {
      title: "ドイツからアメリカへ",
      body: "1938年、状況がきびしくなり、ドイツをはなれてパリへうつった。1940年、ドイツ軍がフランスに入ると、スペインを通ってアメリカへのがれ、ペンシルベニア大学で研究を続けた。",
    },
  ],
  impact: {
    lead: "筋肉の糖と乳酸の研究は、体がエネルギーをつくるしくみを理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "筋肉から酵素を取り出す",
        value: "1925年",
        note: "グリコーゲンから乳酸までの変化を、試験管の中で再現できるようにした。",
        source: {
          label: "NobelPrize.org「Otto Meyerhof – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1922/meyerhof/biographical/",
        },
      },
      {
        label: "研究した体の中の変化",
        value: "糖 → 乳酸",
        note: "のちに「エムデン・マイヤーホフの解糖の理論」の土台になった。",
        source: {
          label: "NobelPrize.org「Otto Meyerhof – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1922/meyerhof/biographical/",
        },
      },
    ],
    moneyNote:
      "筋肉の化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・呼吸と発酵）", href: "/learn/ko-rika" },
    { label: "ヒル（筋肉の熱）", href: "/learn/nobel/hill" },
    { label: "ホプキンズ（ビタミン）", href: "/learn/nobel/hopkins" },
    { label: "カール・コリ（コリ回路）", href: "/learn/nobel/ccori" },
    { label: "リップマン（研究室の助手だった）", href: "/learn/nobel/lipmann" },
    {
      label: "オチョア（ハイデルベルクでいっしょに研究）",
      href: "/learn/nobel/ochoa",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1922」",
      url: "https://www.nobelprize.org/prizes/medicine/1922/summary/",
    },
    {
      label: "NobelPrize.org「Otto Meyerhof – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1922/meyerhof/facts/",
    },
    {
      label: "NobelPrize.org「Otto Meyerhof – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1922/meyerhof/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
