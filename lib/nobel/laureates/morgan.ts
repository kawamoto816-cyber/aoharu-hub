import type { NobelLaureate } from "../types";

// トーマス・ハント・モーガン（1933年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1933年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// ショウジョウバエの研究を始めた年は、biographical が1909年、授賞式のスピーチが1910年。両方を書く。
// 白い目のハエが見つかった年は、読めたページに書かれていないので書かない。
// 「12日ごと」「30世代」「1000こ」「4つ」の数は授賞式のスピーチのとおり。
// フランシス・スコット・キーとの関係、ノーベル講演、賞金の使い道は、読めたページにないので書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1933年を入れていないので、「賞金の重み」は出ない。

export const MORGAN: NobelLaureate = {
  id: "morgan",
  group: "world",
  name: "トーマス・ハント・モーガン",
  reading: "とーます・はんと・もーがん",
  nameEn: "Thomas Hunt Morgan",
  year: 1933,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discoveries concerning the role played by the chromosome in heredity",
  motivationJa: "遺伝で染色体がはたす役わりについての発見（単独受賞）",
  living: false,
  hitokoto:
    "小さなショウジョウバエを何十世代もかけ合わせて、親から子へ性質を伝える遺伝子が、細胞の中の染色体の上に一列にならんでいることを示した人。",
  photo: {
    src: "/media/nobel/morgan.jpg",
    width: 900,
    height: 1200,
    alt: "背広にネクタイ姿の、わかいころのモーガンの白黒の肖像写真",
    caption:
      "わかいころのモーガン（1891年ごろ、ジョンズ・ホプキンス大学の記念アルバムのための写真）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Thomas_Hunt_Morgan.jpg",
    },
  },
  data: [
    ["生まれ", "1866年9月25日、アメリカ・ケンタッキー州のレキシントン"],
    ["亡くなった日", "1945年12月4日、アメリカ・カリフォルニア州のパサデナ"],
    ["受賞", "1933年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア工科大学（パサデナ）"],
    [
      "学び",
      "1886年 ケンタッキー大学を卒業。ジョンズ・ホプキンス大学で動物の形と体のはたらきを学び、1890年に博士",
    ],
    [
      "しごと",
      "1891年 ブリンマー大学（女子大学）、1904年 コロンビア大学（ニューヨーク）の実験動物学の教授、1928年 カリフォルニア工科大学の生物学の教授・研究所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "メンデルは1866年に、親の性質が決まったきまりで子に伝わることを発表したが、その研究は長く忘れられ、1900年ごろにふたたび見つけ出された。1903年から1904年にかけて、サットンとボーベリは、細胞の核の中にある「染色体」こそが遺伝をになっている、という考えを出した。けれども、それを実験で確かめた人はまだいなかった。モーガン自身も、はじめはメンデルの考えに批判的だった。",
      fig: "morgan-fly",
    },
    {
      title: "どう考えたか",
      body: "モーガンは、せまい研究室でも安く、たくさん育てられる生き物をさがしていた。そこで選んだのが、小さなショウジョウバエだった（1909年から。授賞式のスピーチでは1910年）。このハエは一年中ふえ、およそ12日で次の世代が生まれ、メスは1000こほどの卵を産む。研究を始めてまもなく、目立った変わり者（変異）がつぎつぎにあらわれた。最初の論文は、白い目のハエの性質が、オスとメスで伝わり方がちがう「伴性遺伝」をあつかったものだった。",
      fig: "morgan-white",
    },
    {
      title: "どう確かめられたか",
      body: "モーガンと教え子たちは、ハエのかけ合わせの結果を、統計の方法でくわしく調べた。いっしょに伝わりやすい性質（連鎖）があること、2本の染色体が一部を入れかえる「乗換え」がおこることがわかった。入れかわる割合から、遺伝子が染色体の上に、首かざりの玉のように一列にならんでいる「地図」を作ることができた。この考えは、1915年の本『メンデル遺伝のしくみ』にまとめられた。",
      fig: "morgan-map",
    },
  ],
  stories: [
    {
      title: "授賞式には来られなかった",
      body: "1933年12月10日の授賞式に、モーガンは出席できなかった。スピーチは「モーガン教授がご本人で来られないのを、とても残念に思う」とのべ、賞はアメリカの代表が代わりに受けとった。",
    },
    {
      title: "教え子たちもノーベル賞",
      body: "授賞式のスピーチは、教え子としてスターテバント、マラー、ブリッジズの名をあげている。コロンビア大学でいっしょに研究したマラーは、のちに、X線で変異をおこす研究で1946年のノーベル生理学・医学賞を受けた。",
    },
    {
      title: "カエルやヤドカリも",
      body: "モーガンはハエの研究の前に、動物の発生や「再生」も調べていた。カエルの卵が2つに分かれたときの研究や、ヤドカリの体の再生の研究がある。若いころにはイタリア・ナポリの臨海実験所にも行き、のちにアメリカのウッズホールの海洋生物学研究所でも長く研究した。",
    },
    {
      title: "妻も研究の仲間",
      body: "1904年、モーガンはブリンマー大学の元学生のリリアン・ボーン・サンプソンと結婚した。リリアンは、しばしば彼の研究を手伝った。",
    },
  ],
  impact: {
    lead: "モーガンの研究は、遺伝学の土台となり、医学にも広がりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "遺伝子は染色体に",
        value: "細胞の核の中に",
        note: "ノーベル財団のページは、モーガンの研究が、遺伝子が細胞の核の中の染色体にしまわれていることを確かめた、と書いている。",
        source: {
          label: "NobelPrize.org「Thomas H. Morgan – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1933/morgan/facts/",
        },
      },
      {
        label: "人の病気の理解へ",
        value: "遺伝病の研究の土台",
        note: "授賞式のスピーチは、メンデルとモーガンの発見は、人の遺伝病を調べて理解するための土台であり、人の遺伝の研究はすでにモーガンの研究を大いに使っている、とのべている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1933年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1933/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エドワード・ルイス（ショウジョウバエの体づくりの遺伝子）", href: "/learn/nobel/eblewis" },
    { label: "中学理科（遺伝のきまり）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子と染色体）", href: "/learn/ko-rika" },
    { label: "DNAの二重らせん（遺伝子の正体）", href: "/learn/nobel/dna" },
    { label: "山中伸弥（細胞と遺伝子）", href: "/learn/nobel/yamanaka" },
    { label: "マラー（X線で突然変異）", href: "/learn/nobel/muller" },
    { label: "ビードル（遺伝子と酵素）", href: "/learn/nobel/beadle" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Thomas H. Morgan – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1933/morgan/facts/",
    },
    {
      label: "NobelPrize.org「Thomas H. Morgan – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1933/morgan/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1933」",
      url: "https://www.nobelprize.org/prizes/medicine/1933/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1933年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1933/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};
