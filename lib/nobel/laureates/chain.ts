import type { NobelLaureate } from "../types";

// エルンスト・チェイン（1945年 生理学・医学賞、フレミング・フローリーと3分の1ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1945年の summary）で確かめた（2026-12-05）。
// 政治のことは、biographical にある「1933年にイギリスへ移った」という短い事実だけにする。亡くなった場所は facts だけなので書かない。
// 写真はウェルカム・コレクションの集合写真から切りぬいた肖像（CC BY 4.0、撮影者不明）。

export const CHAIN: NobelLaureate = {
  id: "chain",
  group: "world",
  name: "エルンスト・チェイン",
  reading: "えるんすと・ちぇいん",
  nameEn: "Ernst Boris Chain",
  year: 1945,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of penicillin and its curative effect in various infectious diseases",
  motivationJa:
    "ペニシリンの発見と、いろいろな感染症に対するその治療の効果を見つけたことに対して（フレミング、フローリーと3分の1ずつ）",
  living: false,
  hitokoto:
    "フレミングが見つけたペニシリンを、フローリーたちとともに純粋な形でとり出し、くすりとして使えるようにする道をひらいた化学者。",
  photo: {
    src: "/media/nobel/chain.jpg",
    width: 400,
    height: 493,
    alt: "口ひげのある男性の白黒の写真",
    caption: "エルンスト・チェイン（オックスフォードでの集合写真から）",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "撮影者不明",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Ernst_Boris_Chain.jpg",
    },
  },
  data: [
    ["生まれ", "1906年6月19日、ドイツのベルリン"],
    ["亡くなった日", "1979年8月12日"],
    [
      "受賞",
      "1945年 ノーベル生理学・医学賞（フレミング、フローリーと3分の1ずつ）",
    ],
    ["受賞のときの所属", "オックスフォード大学（イギリス）"],
    ["学び", "ベルリン大学（1930年 化学を卒業）"],
    [
      "しごと",
      "1933年 イギリスのケンブリッジ大学、1935年 オックスフォード大学、1948年 ローマの研究センターの所長、1961年 ロンドン大学インペリアル・カレッジの生化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1928年、フレミングはペニシリンを見つけた。しかし、ペニシリンはこわれやすく、純粋な形でとり出すのがむずかしかった。",
      fig: "chain-question",
    },
    {
      title: "どう考えたか",
      body: "1939年、チェインはフローリーとともに、細菌をおさえる物質を順に調べる研究を始め、ペニシリンをもう一度調べなおした。",
      fig: "chain-purify",
    },
    {
      title: "どう確かめられたか",
      body: "1940年代のはじめ、フローリーたちとともにペニシリンを純粋な形でとり出し、その性質をくわしく調べた。病気をなおすはたらきがあることがわかり、のちに多くの量をつくれるようになった。",
      fig: "chain-medicine",
    },
  ],
  stories: [
    {
      title: "父の研究所で化学に夢中",
      body: "父は化学者で、工場も経営していた。父の研究所や工場をたずねるうちに、化学に興味をもった。",
    },
    {
      title: "ベルリンからイギリスへ",
      body: "ベルリンで化学を学んだあと、1933年にイギリスへ移り、ケンブリッジ大学で研究をつづけた。",
    },
    {
      title: "音楽も楽しみ",
      body: "楽しみのひとつは音楽だった。",
    },
  ],
  impact: {
    lead: "ペニシリンを純粋な形でとり出したことで、感染症をなおすくすりとして使う道がひらけました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ペニシリンの研究を始めた年",
        value: "1939年",
        note: "フローリーとともに、細菌をおさえる物質を順に調べる研究を始めた。",
        source: {
          label: "NobelPrize.org「Ernst B. Chain – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1945/chain/biographical/",
        },
      },
      {
        label: "純粋なペニシリン",
        value: "1940年代のはじめ",
        note: "フローリーたちとともに純粋な形でとり出し、のちに多くの量をつくれるようになった。",
        source: {
          label: "NobelPrize.org「Ernst B. Chain – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1945/chain/facts/",
        },
      },
    ],
    moneyNote:
      "ペニシリンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    {
      label: "フレミング（ペニシリンを見つけた・同じ年の受賞）",
      href: "/learn/nobel/fleming",
    },
    {
      label: "ホプキンス（ケンブリッジでの先生）",
      href: "/learn/nobel/hopkins",
    },
    { label: "高校理科（生物・免疫と病原体）", href: "/learn/ko-rika" },
    {
      label: "フローリー（いっしょに研究・同じ年の受賞）",
      href: "/learn/nobel/florey",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1945」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/summary/",
    },
    {
      label: "NobelPrize.org「Ernst B. Chain – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/chain/facts/",
    },
    {
      label: "NobelPrize.org「Ernst B. Chain – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/chain/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
