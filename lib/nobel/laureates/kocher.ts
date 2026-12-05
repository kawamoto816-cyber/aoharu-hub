import type { NobelLaureate } from "../types";

// テオドール・コッハー（1909年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1909年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 手術の死亡率・手術の件数・コッハー鉗子・賞金の使い道は、読んだページにないので書かない。
// 1912年の20万スイスフランの寄付は、賞金からとは書かれていないので「寄付した」とだけ書く。
// 甲状腺をすべてとったあとの症状は、スピーチの言い方（筋力の低下・むくみ・貧血など）で書く。病名（クレチン症）は全摘の結果としては書かない。

export const KOCHER: NobelLaureate = {
  id: "kocher",
  group: "world",
  name: "テオドール・コッハー",
  reading: "ておどーる・こっはー",
  nameEn: "Emil Theodor Kocher",
  year: 1909,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his work on the physiology, pathology and surgery of the thyroid gland",
  motivationJa: "甲状腺のはたらき・病気・手術の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "首にある甲状腺の手術を、安全なものにした外科医。甲状腺を全部とってしまうと重い障害が出ることから、甲状腺が体に欠かせないはたらきをしていることを明らかにした。",
  photo: {
    src: "/media/nobel/kocher.jpg",
    width: 400,
    height: 515,
    alt: "白いあごひげの年配の男性が座っている、セピア色の肖像写真",
    caption: "テオドール・コッハー（ベルンのL. Zumbühl撮影）",
    credit: {
      via: "Wikimedia Commons（Wellcome Collection）",
      author: "L. Zumbühl",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Theodor_Kocher._Photograph_by_L._Zumb%C3%BChl,_Bern._Wellcome_V0026649.jpg",
    },
  },
  data: [
    ["生まれ", "1841年8月25日、スイスのベルン"],
    ["亡くなった日", "1917年7月27日、ベルン"],
    ["受賞", "1909年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ベルン大学"],
    ["学び", "1865年 博士。ビルロートやランゲンベックらのもとで外科を学ぶ"],
    [
      "しごと",
      "1866年 リュッケの助手。1872年 ベルン大学の外科の教授、大学の外科クリニックの所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "甲状腺は首にある。はれて大きくなる（甲状腺腫）と、重いときは息がしにくくなる。そこで手術でとる試みがあったが、危険で、重い健康の問題を起こすことがあった。",
      fig: "kocher-neck",
    },
    {
      title: "どう考えたか",
      body: "消毒の方法が広まると、手術そのもので亡くなる人は大きくへり、甲状腺を全部とる手術がふえた。ところが、手術のあとしばらくして、筋力が弱くなる、手足や顔がむくむ、貧血になるなどの重い障害が出ることがあった。",
      fig: "kocher-total",
    },
    {
      title: "どう確かめられたか",
      body: "コッハーは1883年、甲状腺が体のはたらきに欠かせないことを示し、手術では、はたらける甲状腺の一部を必ずのこすべきだと示した。授賞式のスピーチによると、この原則はその後の手術でずっと守られ、何千人もの人が彼の手術で健康をとりもどした。",
      fig: "kocher-keep",
    },
  ],
  stories: [
    {
      title: "ベルンからはなれなかった",
      body: "1872年にベルン大学の外科の教授になり、外国の大学からいくつもさそわれたが、ことわってベルンにのこった。",
    },
    {
      title: "消毒から無菌へ",
      body: "はじめは消毒の方法に力を入れ、消毒した糸（カットグート）などを研究した。そのあと、菌をはじめから入れない「無菌」の手術へ、いちばん早く進んだ人の1人とされる。",
    },
    {
      title: "いろいろな手術",
      body: "甲状腺のほか、ヘルニア、胃や腸、胆石などの手術も研究した。手術の教科書は6版を重ね、多くの言葉に訳された。",
    },
    {
      title: "大学への寄付",
      body: "受賞から3年後の1912年、ベルン大学に20万スイスフランを寄付し、生物学の研究所に使われた。",
    },
  ],
  impact: {
    lead: "甲状腺の一部をのこす手術の原則は、多くの患者の命と健康を守りました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "健康をとりもどした人",
        value: "何千人",
        note: "授賞式のスピーチは、コッハーの手術で何千人もの人が健康をとりもどしたとのべている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1909年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1909/ceremony-speech/",
        },
      },
      {
        label: "大学への寄付",
        value: "20万スイスフラン",
        note: "1912年、ベルン大学に寄付し、生物学の研究所に使われた。",
        source: {
          label: "NobelPrize.org「Theodor Kocher – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1909/kocher/biographical/",
        },
      },
    ],
    moneyNote:
      "甲状腺の手術の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（ヒトのからだのつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・ホルモン）", href: "/learn/ko-rika" },
    {
      label: "インスリンの発見（ホルモンの病気）",
      href: "/learn/nobel/insulin",
    },
    {
      label: "ケンダル（甲状腺の物質チロキシンをとり出した）",
      href: "/learn/nobel/kendall",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1909」",
      url: "https://www.nobelprize.org/prizes/medicine/1909/summary/",
    },
    {
      label: "NobelPrize.org「Theodor Kocher – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1909/kocher/facts/",
    },
    {
      label: "NobelPrize.org「Theodor Kocher – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1909/kocher/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1909年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1909/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
