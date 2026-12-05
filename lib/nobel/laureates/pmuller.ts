import type { NobelLaureate } from "../types";

// パウル・ミュラー（1948年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1948年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。戦争にかかわる部分は書かない。
// DDT ののちの問題は、facts にある「食物連鎖で濃縮され、ほかの動物や人に害をあたえた」を短くのせる。
// 写真は1951年にバート・シャッヘンで撮られた肖像（Willy Pragher、CC BY 3.0 DE）。

export const PMULLER: NobelLaureate = {
  id: "pmuller",
  group: "world",
  name: "パウル・ミュラー",
  reading: "ぱうる・みゅらー",
  nameEn: "Paul Hermann Müller",
  year: 1948,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discovery of the high efficiency of DDT as a contact poison against several arthropods",
  motivationJa:
    "DDT が、いくつもの節足動物（昆虫など）にふれるだけでよくきく毒であることを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "DDT が虫をよく殺すことを見つけ、マラリアなど虫が広める病気をおさえる道をひらいた化学者。のちに DDT には深刻な問題があることもわかった。",
  photo: {
    src: "/media/nobel/pmuller.jpg",
    width: 400,
    height: 587,
    alt: "木の前でほほえむ、スーツの男性の白黒の写真",
    caption: "パウル・ミュラー（1951年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 3.0 DE",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/de/",
      source:
        "https://commons.wikimedia.org/wiki/File:Bad_Schachen_Portr%C3%A4t%3B_Paul_H._M%C3%BCller_-_W134Nr.020185_-_Willy_Pragher.jpg",
    },
  },
  data: [
    ["生まれ", "1899年1月12日、スイスのオルテン"],
    ["亡くなった日", "1965年10月12日"],
    ["受賞", "1948年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ガイギー社の研究所（スイスのバーゼル）"],
    ["学び", "バーゼル大学（1925年 博士）"],
    [
      "しごと",
      "1916年 化学の会社の実験助手、1925年 ガイギー社、1946年 植物を守る薬の研究の副部長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "いくつもの重い病気は、虫が広める。たとえば、マラリアは蚊が、発疹チフスは衣服につくシラミが広める。虫によくきく薬はないだろうか。",
      fig: "pmuller-question",
    },
    {
      title: "どう考えたか",
      body: "1935年、ミュラーは、虫にふれるだけできく新しい薬（接触殺虫剤）の研究を始めた。4年間いろいろな物質をつくって試し、DDT という物質にたどりついた。",
      fig: "pmuller-search",
    },
    {
      title: "どう確かめられたか",
      body: "DDT は、イエバエだけでなく、シラミ、コロラドハムシ、蚊など、たくさんの虫によくきいた。1940年にスイスの特許がみとめられ、1942年に DDT を使った製品が売り出された。マラリアや発疹チフスが広がるのをおさえるのに役立った。",
      fig: "pmuller-effect",
    },
  ],
  stories: [
    {
      title: "17歳で実験助手に",
      body: "1916年、17歳のときに化学の会社で実験助手として働きはじめた。そのあと大学に入る資格をとり、バーゼル大学で博士になった。",
    },
    {
      title: "70年近く前につくられていた物質",
      body: "DDT は、1873年にオーストリアの学生がはじめてつくっていた。しかし、そのときは特に注目されなかった。",
    },
    {
      title: "のちにわかった問題",
      body: "DDT には、あとから深刻な影響があることがわかった。食物連鎖の中で濃くなり、ほかの動物や人に害をあたえた。",
    },
  ],
  impact: {
    lead: "虫が広める病気をおさえる力を見せた一方で、環境への深刻な影響もわかりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "DDT の効果の発見",
        value: "1942年",
        note: "DDT が虫を殺すのによくきくことを見つけた（facts による）。",
        source: {
          label: "NobelPrize.org「Paul Müller – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1948/muller/facts/",
        },
      },
      {
        label: "マラリア",
        value: "多くの島でなくなった",
        note: "DDT の製品は、発疹チフスやマラリアとのたたかいで大きな役割をはたし、多くの島の地域でマラリアがなくなった。",
        source: {
          label: "NobelPrize.org「Paul Müller – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1948/muller/biographical/",
        },
      },
      {
        label: "のちの問題",
        value: "食物連鎖で濃くなる",
        note: "ほかの動物や人に害をあたえることがわかった。",
        source: {
          label: "NobelPrize.org「Paul Müller – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1948/muller/facts/",
        },
      },
    ],
    moneyNote:
      "DDT の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（生物と環境・食物連鎖）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・生態系）", href: "/learn/ko-rika" },
    {
      label: "ロス（マラリアと蚊）",
      href: "/learn/nobel/ross",
    },
    {
      label: "ラヴラン（マラリアの原虫を見つけた）",
      href: "/learn/nobel/laveran",
    },
    {
      label: "ニコル（シラミと発疹チフス）",
      href: "/learn/nobel/nicolle",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1948」",
      url: "https://www.nobelprize.org/prizes/medicine/1948/summary/",
    },
    {
      label: "NobelPrize.org「Paul Müller – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1948/muller/facts/",
    },
    {
      label: "NobelPrize.org「Paul Müller – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1948/muller/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
