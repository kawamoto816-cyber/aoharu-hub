import type { NobelLaureate } from "../types";

// 福井謙一（1981年 化学賞・ホフマンと2人で共同受賞）。事実は nobelprize.org と京都大学のページで確かめた（2026-12-03）。

export const FUKUI: NobelLaureate = {
  id: "fukui",
  name: "福井謙一",
  reading: "ふくい けんいち",
  nameEn: "Kenichi Fukui",
  year: 1981,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their theories, developed independently, concerning the course of chemical reactions",
  motivationJa:
    "化学反応がどのように進むかについて、それぞれ別々に理論を築いた功績（2人の共同受賞）",
  living: false,
  hitokoto:
    "化学反応のゆくえは、分子の中の「いちばん外側にある電子」がにぎっている、と見ぬいた人。日本人ではじめてのノーベル化学賞。",
  photo: {
    src: "/media/nobel/fukui.jpg",
    width: 464,
    height: 696,
    alt: "めがねをかけた福井謙一の白黒の肖像写真",
    caption: "福井謙一（1981年、ノーベル財団の写真）",
    credit: {
      via: "Wikimedia Commons",
      author: "Nobel Foundation",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Kenichi_Fukui_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1918年10月4日、奈良"],
    ["亡くなった日", "1998年1月9日、京都"],
    ["受賞", "1981年 ノーベル化学賞（アメリカのホフマンと2人で共同受賞）"],
    ["受賞のときの所属", "京都大学"],
    ["大学", "1941年 京都帝国大学を卒業（工業化学科）"],
    [
      "研究の場所",
      "京都帝国大学の燃料化学科で、1943年 講師、1945年 助教授、1951年 教授",
    ],
    ["フロンティア軌道理論", "1952年に最初の論文"],
    [
      "そのほか",
      "1962年 日本学士院の賞、1981年 文化勲章。1982〜1988年 京都工芸繊維大学の学長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子どうしが反応するとき、なぜある場所だけで反応が起き、ほかの場所では起きないのか。反応の進み方を前もって見通す、わかりやすい物差しがなかった。",
      fig: "fukui-question",
    },
    {
      title: "どう考えたか",
      body: "福井は、分子の電子の中でも、いちばんゆるくつながっている電子のいる軌道と、いちばん入りやすい空いた軌道の2つが、反応を決めると考え、これを「フロンティア軌道」と名づけた。1952年、炭素と水素でできた分子で、この軌道の電子の多さと反応のしやすさが対応していることを示した。",
      fig: "fukui-frontier",
    },
    {
      title: "どう確かめられたか",
      body: "はじめはあまり注目されなかった。1960年代の半ば、福井とアメリカのホフマンは別々に、フロンティア軌道の対称性を使うと、それまで説明しにくかった反応の進み方がわかることを示した。2人の理論は、新しい薬を作る化学者などにも使われていると、ノーベル財団は発表している。",
      fig: "fukui-timeline",
    },
  ],
  stories: [
    {
      title: "化学は得意科目ではなかった",
      body: "本人の経歴によると、高校のころ化学はいちばん好きな科目ではなかった。父が京都帝国大学の喜多源逸教授に相談し、すすめられて工業化学科に入ったことが、化学の道に進むきっかけになった。",
    },
    {
      title: "「HO」と「LV」のメモ",
      body: "京都大学に残る研究資料では、1960年代から70年代のはじめ、研究室のノートでフロンティア軌道を「HO」「LV」と書いていた。これがのちに、今の教科書でも使われる「HOMO」「LUMO」という呼び名になった。",
    },
    {
      title: "卒業論文は理論ではなかった",
      body: "京都大学の資料によると、卒業論文は五塩化アンチモンと炭化水素の反応の研究、博士論文は化学工場の装置の中の温度の分布の研究で、どちらも量子化学の理論ではなかった。工業化学の実際の問題から出発して、理論にたどりついた。",
    },
    {
      title: "アジアではじめての化学賞",
      body: "京都大学の化学系の専攻は、福井をアジアではじめてのノーベル化学賞の受賞者と紹介している。研究資料には、湯川秀樹の『量子力学序説』の問題を解いたノートもある。",
    },
  ],
  impact: {
    lead: "フロンティア軌道の考え方は、分子や反応、材料を設計するときの基礎になっています。ノーベル財団は、新しい薬を作る化学者などにも使われていると発表しています。",
    items: [
      {
        label: "名前をのこす研究所",
        value: "京都大学 福井謙一記念研究センター",
        note: "1981年の受賞を記念してつくられた基礎化学研究所が、2002年に京都大学の施設になった。企業の研究者が、分子・反応・材料の設計に必要な基礎理論を学ぶ研修も行っている。",
        source: {
          label: "京都大学 福井謙一記念研究センター パンフレット",
          url: "https://www.fukui.kyoto-u.ac.jp/wp-content/themes/fifc/pdf/Pamphlet2020-2.pdf",
        },
      },
      {
        label: "公開された研究資料",
        value: "927フォルダと手稿16点",
        note: "2023年、京都大学が福井の書簡・研究メモ（1936〜1988年）を公開した。フロンティア軌道理論の構想メモもふくまれる。",
        source: {
          label: "京都大学「福井謙一研究資料」の公開（2023年4月27日）",
          url: "https://www.kyoto-u.ac.jp/ja/news/2023-04-27",
        },
      },
    ],
    moneyNote:
      "フロンティア軌道理論の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されている数字だけをのせています。",
    image: {
      src: "/media/nobel/fukui-monument.jpg",
      width: 1280,
      height: 967,
      alt: "木の下に置かれた石の記念碑。「福井謙一先生 ノーベル化学賞 受賞記念」と刻まれている",
      caption: "京都大学にある、福井謙一のノーベル化学賞の記念碑",
      credit: {
        via: "Wikimedia Commons",
        author: "サヤ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kenichi_Fukui_Monument_at_Kyoto_University.JPG",
      },
    },
  },
  related: [
    { label: "ウォルター・コーン、ジョン・ポープル（量子化学の計算）", href: "/learn/nobel/wkohn" },
    { label: "ロアルド・ホフマン（同じ年に受賞）", href: "/learn/nobel/hoffmann" },
    { label: "中学理科（原子・分子と化学変化）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・化学結合と反応）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Kenichi Fukui – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1981/fukui/facts/",
    },
    {
      label: "NobelPrize.org「Kenichi Fukui – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1981/fukui/biographical/",
    },
    {
      label:
        "NobelPrize.org「Press release: The 1981 Nobel Prize in Chemistry」",
      url: "https://www.nobelprize.org/prizes/chemistry/1981/press-release/",
    },
    {
      label: "京都大学 工学研究科 化学系「ノーベル賞受賞者」",
      url: "https://www.cse.t.kyoto-u.ac.jp/ja/information/nobel-laureates",
    },
    {
      label:
        "京都大学研究資源アーカイブ「アーカイブズと私（5）福井謙一研究資料」",
      url: "https://www.rra.museum.kyoto-u.ac.jp/study/3469/",
    },
    {
      label: "京都大学 福井謙一記念研究センター パンフレット",
      url: "https://www.fukui.kyoto-u.ac.jp/wp-content/themes/fifc/pdf/Pamphlet2020-2.pdf",
    },
    {
      label: "京都大学「福井謙一研究資料, 1936–1988」の公開（2023年4月27日）",
      url: "https://www.kyoto-u.ac.jp/ja/news/2023-04-27",
    },
  ],
  checkedAt: "2026-12-04",
};
