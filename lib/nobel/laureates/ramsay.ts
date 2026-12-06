import type { NobelLaureate } from "../types";

// ラムゼー（1904年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1904年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// ヘリウム（1895年）とネオン・クリプトン・キセノン（1898年）の年は biographical のとおり。共同で見つけた人の名前は資料にないので書かない（ソディはラジウムからのヘリウムの共同研究者として書く）。
// 授賞式に出たかは書かない。写真は Smithsonian Institution の「既知の著作権の制限なし」（Flickr Commons）。

export const RAMSAY: NobelLaureate = {
  id: "ramsay",
  group: "world",
  name: "ラムゼー",
  reading: "らむぜー",
  nameEn: "William Ramsay",
  year: 1904,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of his services in the discovery of the inert gaseous elements in air, and his determination of their place in the periodic system",
  motivationJa:
    "空気の中にある、ほかのものと反応しにくい気体の元素を見つけ、周期表の中での位置を決めた功績をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "空気の中にかくれていた、反応しにくい気体（アルゴン・ヘリウム・ネオン・クリプトン・キセノン）を次々に見つけ、周期表に新しい「列」を加えた人。",
  photo: {
    src: "/media/nobel/ramsay.jpg",
    width: 653,
    height: 1000,
    alt: "実験の装置の前で、ひげのある男性がガラスの器具に手をそえている白黒の写真",
    caption: "実験室のラムゼー",
    credit: {
      via: "Wikimedia Commons",
      author: "Smithsonian Institution",
      license: "既知の著作権の制限なし",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_William_Ramsay_(1852-1916),_Chemist_(2551068777).jpg",
    },
  },
  data: [
    ["生まれ", "1852年10月2日、スコットランドのグラスゴー"],
    ["亡くなった日", "1916年7月23日、イギリスのハイ・ウィコム"],
    ["受賞", "1904年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ロンドンのユニバーシティ・カレッジ"],
    ["学び", "グラスゴー、1870年からドイツのテュービンゲン（博士）"],
    [
      "しごと",
      "1880年 ブリストルのユニバーシティ・カレッジ、1887年 ロンドンのユニバーシティ・カレッジの無機化学の教授（1913年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "レイリー卿は、空気からとった窒素と、化合物からとった窒素の重さ（密度）が、ほんの少しちがうことに気づいていた。空気の中に、まだ知られていない気体がまじっているのではないか。",
      fig: "ramsay-question",
    },
    {
      title: "どう考えたか",
      body: "ラムゼーはレイリーと別々の研究室で実験し、ほぼ毎日結果を伝えあった。そして1894年、空気の中から新しい気体「アルゴン」を見つけたと発表した。1895年には鉱物の中からヘリウムを、1898年には、液体にした空気を分けて、ネオン・クリプトン・キセノンを見つけた。",
      fig: "ramsay-gases",
    },
    {
      title: "どう確かめられたか",
      body: "授賞式のスピーチは、この5つの気体が、周期表のハロゲンとアルカリ金属のあいだの空いていた所をうめる、自然なひとつの「族」になると説明している。ラムゼーは、新しい元素を見つけただけでなく、周期表の中での位置まで決めたのだ。",
      fig: "ramsay-table",
    },
  ],
  stories: [
    {
      title: "同じ年に物理学賞と化学賞",
      body: "いっしょにアルゴンを見つけたレイリー卿は、同じ1904年にノーベル物理学賞を受けた。ノーベル財団のページによると、ラムゼーが気体の研究を始めたのは、レイリーの講演を聞いたあとだった。",
    },
    {
      title: "ラジウムからヘリウム",
      body: "1903年、ラムゼーはソディとともに、ラジウムが出すものの中からヘリウムを見つけた。",
    },
    {
      title: "ドイツで博士に",
      body: "ラムゼーはグラスゴーで学んだあと、当時研究で世界をリードしていたドイツへわたり、テュービンゲンで有機化学の博士号をとった。",
    },
  ],
  impact: {
    lead: "ラムゼーの発見で、周期表に新しい列が加わりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "見つけた気体",
        value: "5つの元素",
        note: "アルゴン（レイリーと、1894年）、ヘリウム（1895年）、ネオン・クリプトン・キセノン（1898年）。",
        source: {
          label: "NobelPrize.org「William Ramsay – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1904/ramsay/biographical/",
        },
      },
      {
        label: "周期表",
        value: "新しい族",
        note: "授賞式のスピーチは、5つの気体がハロゲンとアルカリ金属のあいだをうめる、自然な族になると説明している。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1904年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1904/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "貴ガスの発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（気体の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・周期表）", href: "/learn/ko-rika" },
    {
      label: "レイリー（アルゴンをともに発見）",
      href: "/learn/nobel/rayleigh",
    },
    { label: "キュリー（放射能）", href: "/learn/nobel/curie" },
    { label: "ラザフォード（原子核の発見）", href: "/learn/nobel/rutherford" },
    {
      label: "ソディ（ラジウムからヘリウム・同位体）",
      href: "/learn/nobel/soddy",
    },
    {
      label: "ヘイロフスキー（ロンドンで教えた学生）",
      href: "/learn/nobel/heyrovsky",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1904」",
      url: "https://www.nobelprize.org/prizes/chemistry/1904/summary/",
    },
    {
      label: "NobelPrize.org「William Ramsay – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1904/ramsay/facts/",
    },
    {
      label: "NobelPrize.org「William Ramsay – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1904/ramsay/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1904年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1904/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
