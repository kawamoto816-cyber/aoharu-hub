import type { NobelLaureate } from "../types";

// シリル・ヒンシェルウッド（1956年 化学賞、半分。のこり半分はセミョーノフ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1956年の summary）で確かめた（2026-12-06）。
// 生まれた月は「5月19日」（facts）と「6月19日」（biographical）でちがうので、出典名をつけて書く。
// 亡くなった場所は書かない（ほかの人とそろえる）。
// 写真は1956年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const HINSHELWOOD: NobelLaureate = {
  id: "hinshelwood",
  group: "world",
  name: "シリル・ヒンシェルウッド",
  reading: "しりる・ひんしぇるうっど",
  nameEn: "Cyril Norman Hinshelwood",
  year: 1956,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for their researches into the mechanism of chemical reactions",
  motivationJa: "化学反応のしくみの研究に対して（セミョーノフと半分ずつ）",
  living: false,
  hitokoto:
    "化学反応が、どんな順番で、どんな条件のときに進むのかを研究した人。とくに、反応がつぎつぎにつながって進む「連鎖反応」を理論で調べた。",
  photo: {
    src: "/media/nobel/hinshelwood.jpg",
    width: 280,
    height: 396,
    alt: "しまのスーツの男性の白黒の肖像写真",
    caption: "シリル・ヒンシェルウッド（1956年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Cyril_Norman_Hinshelwood_Nobel.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1897年、イギリスのロンドン（facts では5月19日、biographical では6月19日）",
    ],
    ["亡くなった日", "1967年10月9日"],
    ["受賞", "1956年 ノーベル化学賞（セミョーノフとともに。半分）"],
    ["受賞のときの所属", "オックスフォード大学（イギリス）"],
    ["学び", "オックスフォード大学"],
    [
      "しごと",
      "1921〜1937年 オックスフォード大学トリニティ・カレッジのチューター、1937年 オックスフォード大学の化学の教授、1955〜1960年 王立協会の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応では、原子や分子が組みかわって、新しい組み合わせができる。反応でできた分子が、はじめからある分子とすぐに反応すると、反応がつぎつぎにつながる「連鎖反応」が起こる。火が燃えるのも、その例だ。",
      fig: "hinshelwood-question",
    },
    {
      title: "どう考えたか",
      body: "1930年代、ヒンシェルウッドは、連鎖反応がどんな条件で、どんな順番で進むのかを、理論から調べた。",
      fig: "hinshelwood-chain",
    },
    {
      title: "どう確かめられたか",
      body: "理論から出した結果は、水素と酸素の反応を実際に観察したようすと合っていた。のちには細菌の細胞の中の化学変化も研究し、まわりの環境の変化に細菌がどうこたえるのかを、化学で説明した。",
      fig: "hinshelwood-h2o",
    },
  ],
  stories: [
    {
      title: "たくさんの言葉を話す",
      body: "たくさんの言葉を話すことができた。趣味は絵をかくこと、中国の陶磁器を集めること、外国の文学だった。",
    },
    {
      title: "反応の速さの本",
      body: "1926年に『The Kinetics of Chemical Change（化学変化の速さ）』という本を書いた。1940年には第4版が出た。",
    },
    {
      title: "細菌の研究の本",
      body: "1946年には、細菌の細胞の中の化学変化についての本を出した。この研究は、のちの抗生物質や薬の研究にとって大切なものになった。",
    },
  ],
  impact: {
    lead: "化学反応が進むしくみ、とくに連鎖反応を理論で明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "連鎖反応の理論",
        value: "1930年代",
        note: "連鎖反応が起こる条件や順番を理論から調べた。",
        source: {
          label: "NobelPrize.org「Cyril Hinshelwood – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1956/hinshelwood/facts/",
        },
      },
      {
        label: "水素と酸素",
        value: "理論と観察が一致",
        note: "理論の結果が、水素と酸素の反応の観察と合っていた。",
        source: {
          label: "NobelPrize.org「Cyril Hinshelwood – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1956/hinshelwood/facts/",
        },
      },
    ],
    moneyNote:
      "化学反応のしくみの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（化学変化と原子・分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・反応の速さ）", href: "/learn/ko-rika" },
    { label: "ネルンスト（物理化学）", href: "/learn/nobel/nernst" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1956」",
      url: "https://www.nobelprize.org/prizes/chemistry/1956/summary/",
    },
    {
      label: "NobelPrize.org「Cyril Hinshelwood – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1956/hinshelwood/facts/",
    },
    {
      label: "NobelPrize.org「Cyril Hinshelwood – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1956/hinshelwood/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
