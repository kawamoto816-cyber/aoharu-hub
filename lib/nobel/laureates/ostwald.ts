import type { NobelLaureate } from "../types";

// オストワルト（1909年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1909年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// アンモニアから硝酸をつくる「オストワルト法」、希釈律の式は、読んだページにないので書かない（希釈律は名前だけ）。
// 亡くなった場所は facts「ライプツィヒ」、biographical「ライプツィヒ近くの田舎の家」なので「ライプツィヒの近く」と書く。授賞式に出たかは書かない。
// 写真は Smithsonian Institution の「既知の著作権の制限なし」（Flickr Commons）。

export const OSTWALD: NobelLaureate = {
  id: "ostwald",
  group: "world",
  name: "オストワルト",
  reading: "おすとわると",
  nameEn: "Wilhelm Ostwald",
  year: 1909,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of his work on catalysis and for his investigations into the fundamental principles governing chemical equilibria and rates of reaction",
  motivationJa:
    "触媒の研究と、化学平衡や反応の速さを決める基本の原理の研究をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "自分は変わらずに、反応の速さだけを変える「触媒」のはたらきを明らかにした人。物理化学という分野を育て、アレニウスやヴァント・ホッフ、ネルンストら、のちのノーベル賞受賞者を育てた。",
  photo: {
    src: "/media/nobel/ostwald.jpg",
    width: 800,
    height: 880,
    alt: "白いひげの男性が、あごに手をそえて横を向いている白黒の写真",
    caption: "オストワルト",
    credit: {
      via: "Wikimedia Commons",
      author: "Smithsonian Institution",
      license: "既知の著作権の制限なし",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_Wilhelm_Ostwald_(1853-1932),_Chemist_(2551039509).jpg",
    },
  },
  data: [
    ["生まれ", "1853年9月2日、リガ（当時はロシア帝国、いまのラトビア）"],
    ["亡くなった日", "1932年4月4日、ドイツのライプツィヒの近く"],
    ["受賞", "1909年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ライプツィヒ大学"],
    ["学び", "1872年 ドルパト大学（いまのタルトゥ）で化学"],
    [
      "しごと",
      "1881年 リガの工科大学の教授、その6年後 ライプツィヒ大学の物理化学の教授（1906年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1835年、ベルツェリウスは「触媒」という言葉をつくった。少しの物質が、自分は変わらないまま反応を進めるように見える。でも、そのしくみははっきりせず、言葉もいったんは使われなくなった。",
      fig: "ostwald-question",
    },
    {
      title: "どう考えたか",
      body: "1880年代、オストワルトは、酸や塩基があるときの反応をふくめ、たくさんの化学反応の速さをはかった。反応の速さを比べることで、酸や塩基の強さをくらべる方法の土台もつくった。",
      fig: "ostwald-speed",
    },
    {
      title: "どう確かめられたか",
      body: "1894年、オストワルトは触媒のはたらきを、「自分は最後にできるものの一部にならずに、反応の速さを変える」ことだと示した。授賞式のスピーチは、速さを上げることもあれば下げることもある、と説明している。",
      fig: "ostwald-catalyst",
    },
  ],
  stories: [
    {
      title: "ノーベル賞学者を育てた",
      body: "ノーベル財団の経歴ページは、オストワルトの教え子として、アレニウス（1903年）、ヴァント・ホッフ（1901年）、ネルンスト（1920年）など、のちのノーベル賞受賞者の名前をあげている。",
    },
    {
      title: "アレニウスの考えを確かめた",
      body: "オストワルトは、電気の流れやすさをはかって、「酸や塩基は水の中でイオンに分かれる」というアレニウスの電離説を確かめた。多くの場合で、理論どおりだった。",
    },
    {
      title: "物理化学の雑誌",
      body: "1887年、物理化学の専門の雑誌を創刊し、1922年まで100巻を編集した。ライプツィヒ大学には物理化学の講座をつくった。",
    },
    {
      title: "色の研究も",
      body: "オストワルトは、亡くなるまで色の研究を続け、色の本をいくつも書いた。平和運動や教育の改革にもかかわった。",
    },
  ],
  impact: {
    lead: "オストワルトは、物理化学という新しい分野の土台をつくりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "触媒の定義",
        value: "1894年",
        note: "触媒は、自分は最後にできるものの一部にならずに、反応の速さを変える。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1909年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1909/ceremony-speech/",
        },
      },
      {
        label: "物理化学の雑誌",
        value: "100巻",
        note: "1887年に創刊し、1922年まで100巻を編集した。",
        source: {
          label: "NobelPrize.org「Wilhelm Ostwald – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1909/ostwald/biographical/",
        },
      },
    ],
    moneyNote:
      "触媒の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（化学変化）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・反応の速さと平衡）", href: "/learn/ko-rika" },
    { label: "アレニウス（電離説）", href: "/learn/nobel/arrhenius" },
    { label: "野依良治（触媒の研究）", href: "/learn/nobel/noyori" },
    {
      label: "ネルンスト（熱から化学平衡を計算）",
      href: "/learn/nobel/nernst",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1909」",
      url: "https://www.nobelprize.org/prizes/chemistry/1909/summary/",
    },
    {
      label: "NobelPrize.org「Wilhelm Ostwald – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1909/ostwald/facts/",
    },
    {
      label: "NobelPrize.org「Wilhelm Ostwald – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1909/ostwald/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1909年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1909/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
