import type { NobelLaureate } from "../types";

// ロバート・ロビンソン（1947年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1947年の summary）で確かめた（2026-12-05）。
// 1917年に合成したアルカロイドの名は facts の表記（troponin）があいまいなので、名前は書かない。
// アルカロイドの例は、くすりとして知られるキニーネだけを書く。亡くなった場所は facts だけなので書かない。
// 写真は1947年ごろの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const ROBINSON: NobelLaureate = {
  id: "robinson",
  group: "world",
  name: "ロバート・ロビンソン",
  reading: "ろばーと・ろびんそん",
  nameEn: "Robert Robinson",
  year: 1947,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his investigations on plant products of biological importance, especially the alkaloids",
  motivationJa:
    "生きものにとって大切な植物の物質、とくにアルカロイドについての研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "植物がつくる「アルカロイド」という物質のなかまを調べた化学者。植物の色素の研究から始め、むずかしい物質をかんたんな物質から組み立てた。",
  photo: {
    src: "/media/nobel/robinson.jpg",
    width: 280,
    height: 396,
    alt: "横を向いた男性の白黒の肖像写真",
    caption: "ロバート・ロビンソン",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Robert_Robinson_organic_chemist.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1886年9月13日、イギリスのチェスターフィールドの近くのラフォード",
    ],
    ["亡くなった日", "1975年2月8日"],
    ["受賞", "1947年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "オックスフォード大学（イギリス）"],
    ["学び", "マンチェスター大学（1906年 卒業、1910年 理学博士）"],
    [
      "しごと",
      "1912年 シドニー大学の教授、1915年 リバプール大学、1922年 マンチェスター大学、1930〜1955年 オックスフォード大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "植物は「アルカロイド」という、窒素をふくむ物質のなかまをつくる。人の体に強くはたらくものが多く、キニーネもそのひとつだ。植物は、どのようにしてアルカロイドをつくるのだろうか。",
      fig: "robinson-question",
    },
    {
      title: "どう考えたか",
      body: "ロビンソンは、植物の色素（アントシアニン）のつくりを調べるうちに、アルカロイドに興味をもった。植物の中で、アミノ酸がアルカロイドづくりに大切な役わりをしていることを示した。",
      fig: "robinson-amino",
    },
    {
      title: "どう確かめられたか",
      body: "1917年、あるアルカロイドを、3つのかんたんな分子から合成することに成功した。それまでは、たくさんの段階の複雑な反応が必要だった。この成果は、化学・生物学・医学に大きな意味をもった。",
      fig: "robinson-synthesis",
    },
  ],
  stories: [
    {
      title: "山登りが大好き",
      body: "若いころは山登りに熱心で、アルプスやピレネー、ノルウェー、ニュージーランドの山にのぼった。",
    },
    {
      title: "チェスの名人",
      body: "チェスにも熱心で、1950〜1953年にはイギリスのチェス連盟の会長をつとめた。写真や音楽も趣味だった。",
    },
    {
      title: "機械を発明した父",
      body: "父は手術用の包帯などをつくる会社をいとなみ、包帯や紙箱をつくる機械を自分で発明した。",
    },
  ],
  impact: {
    lead: "植物の物質のつくりを明らかにし、組み立てる方法を示したことで、くすりの研究にもつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アルカロイドの合成",
        value: "1917年",
        note: "3つのかんたんな分子から、あるアルカロイドを合成した。",
        source: {
          label: "NobelPrize.org「Robert Robinson – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1947/robinson/facts/",
        },
      },
      {
        label: "名誉博士",
        value: "20をこえる大学",
        note: "イギリスや外国の大学から名誉博士の学位を受けた。",
        source: {
          label: "NobelPrize.org「Robert Robinson – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1947/robinson/biographical/",
        },
      },
    ],
    moneyNote:
      "アルカロイドの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    {
      label: "ヴィルシュテッター（植物の色素の研究）",
      href: "/learn/nobel/willstatter",
    },
    { label: "中学理科（植物のつくりとはたらき）", href: "/learn/chu-rika" },
    {
      label: "トッド（オックスフォードでいっしょに研究）",
      href: "/learn/nobel/todd",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1947」",
      url: "https://www.nobelprize.org/prizes/chemistry/1947/summary/",
    },
    {
      label: "NobelPrize.org「Robert Robinson – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1947/robinson/facts/",
    },
    {
      label: "NobelPrize.org「Robert Robinson – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1947/robinson/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
