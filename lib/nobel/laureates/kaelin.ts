import type { NobelLaureate } from "../types";

// ウィリアム・ケーリン（2019年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2019年 生理学・医学賞の press release、ウィリアム・ケーリンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const KAELIN: NobelLaureate = {
  id: "kaelin",
  group: "world",
  name: "ウィリアム・ケーリン",
  reading: "うぃりあむ・けーりん",
  nameEn: "William G. Kaelin Jr.",
  year: 2019,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of how cells sense and adapt to oxygen availability",
  motivationJa:
    "細胞が酸素の量を感じとり、それに合わせるしくみの発見に対して（ピーター・ラトクリフ、グレッグ・セメンザと3人で受賞）",
  living: true,
  hitokoto:
    "酸素がふつうにあるとき、HIF というたんぱく質がこわされるしくみを明らかにしたアメリカの医学者。小さいころから算数がとくいだった。",
  data: [
    ["生まれ", "1957年11月23日、アメリカのニューヨーク"],
    ["受賞", "2019年 ノーベル生理学・医学賞（ラトクリフ、セメンザと3分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学医学部、ハワード・ヒューズ医学研究所、ダナ・ファーバーがん研究所ほか（アメリカのボストン）"],
    ["学び", "デューク大学（化学と数学）、1982年 同大学で医学の学位"],
    ["しごと", "ジョンズ・ホプキンス大学で研修、1987年からダナ・ファーバーがん研究所、2002年からハーバード大学医学部の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞は、酸素を使ってエネルギーをつくる。酸素が少なくなったとき、細胞がどうやってそれに気づき、体の反応を変えているのかはわかっていなかった。",
      fig: "o2-question",
    },
    {
      title: "どう考えたか",
      body: "1991年、セメンザは低酸素で遺伝子のスイッチを入れるしくみの研究を発表し、1995年に HIF-1 というたんぱく質を見つけた。酸素が少ないと HIF-1α はこわされずに残り、赤血球をふやすホルモン（EPO）などの遺伝子のスイッチを入れる。2001年、ケーリンとラトクリフは、酸素がふつうにあるとき HIF-1α にしるしがつき、VHL というたんぱく質によってこわされるしくみを示した。",
      fig: "o2-hif",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、貧血やがんなど多くの病気とたたかう新しい方法につながると書いている。",
      fig: "o2-use",
    },
  ],
  stories: [
    {
      title: "算数がとくい",
      body: "小学校のころから算数がとくいで、夏には大学の科学のプログラムに参加し、コンピュータのプログラムを書いた。",
    },
    {
      title: "おもちゃの顕微鏡",
      body: "子どものころ、おもちゃの顕微鏡などの科学のおもちゃで遊び、レモネードの店も開いた。",
    },
    {
      title: "近所の子と遊ぶ",
      body: "近所の子どもたちと、自由にゲームをして遊んだ時間を思い出に残している。",
    },
  ],
  impact: {
    lead: "酸素を感じとるしくみの発見は、多くの病気の治療の研究につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "HIF がこわされるしくみ",
        value: "2001年",
        note: "酸素があるとき HIF-1α がこわされるしくみを示した。",
        source: {
          label: "NobelPrize.org「Press release（2019年10月7日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2019/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ピーター・ラトクリフ（同じ年に受賞）", href: "/learn/nobel/ratcliffe" },
    { label: "グレッグ・セメンザ（同じ年に受賞）", href: "/learn/nobel/semenza" },
    { label: "オットー・ワールブルク（細胞の呼吸）", href: "/learn/nobel/warburg" },
    { label: "中学理科（呼吸と血液のはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2019年10月7日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/press-release/",
    },
    {
      label: "NobelPrize.org「William G. Kaelin Jr. – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/kaelin/facts/",
    },
    {
      label: "NobelPrize.org「William G. Kaelin Jr. – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/kaelin/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
