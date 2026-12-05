import type { NobelLaureate } from "../types";

// ベルナルド・ウサイ（1947年 生理学・医学賞、半分。のこり半分はコリ夫妻）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1947年の summary）で確かめた（2026-12-05）。
// 動物を使った実験のくわしいこと（手術など）は書かない。政治にかかわること（1943年に職を追われたことなど）は書かない。
// 亡くなった場所は facts だけなので書かない。
// 写真は1958年ごろ、顕微鏡のそばのウサイ（アルゼンチンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const HOUSSAY: NobelLaureate = {
  id: "houssay",
  group: "world",
  name: "ベルナルド・ウサイ",
  reading: "べるなるど・うさい",
  nameEn: "Bernardo Alberto Houssay",
  year: 1947,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discovery of the part played by the hormone of the anterior pituitary lobe in the metabolism of sugar",
  motivationJa:
    "脳下垂体の前葉から出るホルモンが、糖の使われ方にはたす役わりを発見したことに対して（半分。のこり半分はコリ夫妻）",
  living: false,
  hitokoto:
    "脳の下にある小さな器官「下垂体」から出るホルモンが、インスリンとつりあいをとりながら、体の糖の使われ方を調節していることを見つけた、アルゼンチンの生理学者。",
  photo: {
    src: "/media/nobel/houssay.jpg",
    width: 400,
    height: 528,
    alt: "めがねをかけた男性が、顕微鏡に手をそえている写真",
    caption: "ベルナルド・ウサイ（1958年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Bernardo_Alberto_Houssay.jpg",
    },
  },
  data: [
    ["生まれ", "1887年4月10日、アルゼンチンのブエノスアイレス"],
    ["亡くなった日", "1971年9月21日"],
    ["受賞", "1947年 ノーベル生理学・医学賞（半分）"],
    [
      "受賞のときの所属",
      "生物学・実験医学研究所（アルゼンチン・ブエノスアイレス）",
    ],
    [
      "学び",
      "ブエノスアイレス大学（14歳で薬学部に入り1904年に卒業、1911年 医学の学位論文）",
    ],
    [
      "しごと",
      "1910年 ブエノスアイレス大学獣医学部の教授、1919年 医学部の生理学の教授・生理学研究所をつくる",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体がエネルギーを得るには、糖をうまく使えなければならない。それには、すい臓でつくられるインスリンが大切な役わりをしている。では、脳の下にある「下垂体」も、糖の使われ方にかかわっているのだろうか。",
      fig: "houssay-question",
    },
    {
      title: "どう考えたか",
      body: "ウサイは、1911年の学位論文から一生をかけて下垂体を研究した。1940年代のはじめには、イヌやヒキガエルを使った実験で、下垂体が糖の使われ方にどうかかわるかを調べた。",
      fig: "houssay-pituitary",
    },
    {
      title: "どう確かめられたか",
      body: "下垂体の一部がはたらかないと、少しのインスリンにもとても敏感になることがわかった。下垂体の前の部分（前葉）からは、インスリンのはたらきとつりあいをとるホルモンが出ていることを示した。",
      fig: "houssay-balance",
    },
  ],
  stories: [
    {
      title: "14歳で大学へ",
      body: "とても早く、14歳でブエノスアイレス大学の薬学部に入り、1904年に卒業した。",
    },
    {
      title: "500をこえる論文",
      body: "血液の流れや呼吸、消化、ヘビやクモの毒など、生理学のほとんどすべての分野を研究し、500をこえる論文を書いた。",
    },
    {
      title: "フランスから来た家族",
      body: "フランスからアルゼンチンにわたった両親の、8人きょうだいのひとりとして生まれた。父は弁護士だった。",
    },
  ],
  impact: {
    lead: "下垂体のホルモンとインスリンのつりあいがわかり、体の糖の使われ方や糖尿病の理解が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "書いた論文",
        value: "500以上",
        note: "生理学のさまざまな分野について書いた。",
        source: {
          label: "NobelPrize.org「Bernardo Houssay – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1947/houssay/biographical/",
        },
      },
      {
        label: "名誉学位",
        value: "25の大学",
        note: "多くの大学から名誉学位を受けた。",
        source: {
          label: "NobelPrize.org「Bernardo Houssay – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1947/houssay/biographical/",
        },
      },
    ],
    moneyNote:
      "下垂体のホルモンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応・ホルモン）", href: "/learn/chu-rika" },
    { label: "インスリンの発見（1923年の受賞）", href: "/learn/nobel/insulin" },
    {
      label: "カール・コリ（同じ年の受賞）",
      href: "/learn/nobel/ccori",
    },
    {
      label: "ゲルティー・コリ（同じ年の受賞）",
      href: "/learn/nobel/gcori",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1947」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/summary/",
    },
    {
      label: "NobelPrize.org「Bernardo Houssay – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/houssay/facts/",
    },
    {
      label: "NobelPrize.org「Bernardo Houssay – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/houssay/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
