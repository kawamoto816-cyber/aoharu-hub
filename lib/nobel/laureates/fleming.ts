import type { NobelLaureate } from "../types";

// アレクサンダー・フレミング（1945年 生理学・医学賞。フローリー、チェーンと3人で、3分の1ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（3人の facts、1945年の summary、授賞式のスピーチ）、英国王立内科医協会（RCP）の人物伝、Singapore Medical Journal の記事（2015年）、MIT レメルソンの人物紹介で確かめた（2026-12-04）。
// ノーベル財団の経歴ページと講演の本文は読めなかった。耐性菌についての警告は、読めた資料にないので書かない。
// 資格をとった年（1906年／1908年）、リゾチームの年（1922年＝RCP・SMJ／1921年＝MIT）、オックスフォードの研究が始まった年（1938年＝授賞式／1939年＝MIT／1940年＝SMJ）は資料でちがう。
//   → 資格は「1906年に医師の資格、1908年に学位」、リゾチームは1922年（2つの資料）、オックスフォードは授賞式のスピーチの1938年と書く。
// 休暇から帰ってきたら、という話は MIT だけなので、そのことがわかる書き方にする。うすめた倍率は授賞式のスピーチの「500〜800倍」。
// マウスの数、最初の患者の名前、生産量の数字は、読めた資料にないので書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1945年を入れていないので、「賞金の重み」は出ない。医療の話なので、治療をすすめる書き方はしない。

export const FLEMING: NobelLaureate = {
  id: "fleming",
  group: "world",
  name: "アレクサンダー・フレミング",
  reading: "あれくさんだー・ふれみんぐ",
  nameEn: "Sir Alexander Fleming",
  year: 1945,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of penicillin and its curative effect in various infectious diseases",
  motivationJa:
    "ペニシリンの発見と、さまざまな感染症に対するその治療効果の発見（フローリー、チェーンと3人の共同受賞）",
  living: false,
  hitokoto:
    "細菌を育てていた皿に、たまたまカビが生えた。そのまわりだけ細菌が消えているのを見のがさず、世界で最初の抗生物質「ペニシリン」を見つけた人。",
  photo: {
    src: "/media/nobel/fleming.jpg",
    width: 845,
    height: 1200,
    alt: "白衣を着て実験台にむかうフレミング。手に丸い培養の皿をもっている",
    caption: "1943年、ロンドンのセント・メアリー病院の研究室のフレミング",
    credit: {
      via: "Wikimedia Commons",
      author: "イギリス政府の公式カメラマン（帝国戦争博物館の所蔵）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Synthetic_Production_of_Penicillin_TR1468.jpg",
    },
  },
  data: [
    ["生まれ", "1881年8月6日、スコットランドのロッホフィールド（農場）"],
    ["亡くなった日", "1955年3月11日、ロンドン"],
    [
      "受賞",
      "1945年 ノーベル生理学・医学賞（フローリー、チェーンと3人で、3分の1ずつ）",
    ],
    ["受賞のときの所属", "ロンドン大学"],
    [
      "学び",
      "船会社の事務所で4年はたらいたあと、1901年にロンドンのセント・メアリー病院の医学校に入学。1906年に医師の資格、1908年に学位",
    ],
    [
      "しごと",
      "セント・メアリー病院でアルムロス・ライトの研究室に入る。第一次世界大戦では軍の医療部隊で研究。1928年 細菌学の教授。1944年 ナイトの称号",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細菌が体に入って起こす感染症は、人間にとっていちばんおそろしい病気の1つだった。パスツールやコッホのあと、ワクチンや血清による治療は進んだ。ある微生物を使って、別の微生物をやっつけられないか。そういう試みは1899年ごろからあったが、よい結果は出ていなかった。フレミングも、細菌のふえるのをふせぐ物質をさがしていて、1922年には、なみだやだ液の中にある「リゾチーム」を見つけていた。",
      fig: "fleming-plate",
    },
    {
      title: "どう考えたか",
      body: "1928年9月。フレミングは、ブドウ球菌という細菌を皿で育てていた。その1枚に、たまたまカビが生えた。ふつうなら、失敗としてすてる皿だ。ところがフレミングは、カビのまわりだけ、細菌のかたまりがすきとおって、とけるように消えていることに気づいた。カビが、細菌をやっつける何かを出しているのではないか。彼はこのカビを育てて、液の中でふやし、1週間後にこして、その液をためした。",
      fig: "fleming-dilute",
    },
    {
      title: "どう確かめられたか",
      body: "カビを育てた液は、500〜800倍にうすめても、ブドウ球菌がふえるのを完全におさえた。白血球には害がなく、マウスに注射しても、ほとんど害がなかった。カビはペニシリウム（アオカビ）のなかまだったので、フレミングはこの物質を「ペニシリン」と名づけ、1929年に論文にした。しかし、ペニシリンはこわれやすく、純粋に取り出すことができなかった。それをなしとげたのが、オックスフォード大学のフローリーとチェーンである。2人は1938年にこの研究を始めることを決め、取り出したペニシリンを細菌に感染させたマウスに使った。使ったマウスは90%以上が回復し、使わなかったマウスはすべて死んだ。人への最初の使用の結果は、1941年8月に発表された。",
      fig: "fleming-timeline",
    },
  ],
  stories: [
    {
      title: "休暇のあいだに生えたカビ",
      body: "MITの人物紹介によると、1928年、フレミングは実験台をかたづけないまま2週間の休暇に出かけた。帰ってくると、ブドウ球菌の皿にカビが生えていた、という。王立内科医協会の人物伝は、彼がブドウ球菌についての本の章を書くために皿を調べていたときに気づいた、と書いている。",
      image: {
        src: "/media/nobel/fleming-mould.jpg",
        width: 1200,
        height: 972,
        alt: "金色の金具のついた小さな箱。丸い窓の中に、カビの生えた標本が見える。「PENICILLIUM MOULD FROM PROFESSOR ALEXANDER FLEMING 1935」ときざまれている",
        caption:
          "フレミングが1935年に人におくった、ペニシリンのカビの標本（ロンドンの科学博物館）",
        credit: {
          via: "Wikimedia Commons",
          author: "Science Museum London / Science and Society Picture Library",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source:
            "https://commons.wikimedia.org/wiki/File:Sample_of_penicillin_mould_presented_by_Alexander_Fleming_to_Douglas_Macleod,_1935_(9672239344).jpg",
        },
      },
    },
    {
      title: "「私たちは化学者ではなかった」",
      body: "フレミングたちは、ペニシリンを濃くしようとしたが、うまくいかなかった。王立内科医協会の人物伝は、ノーベル賞の講演でのフレミングのことばを引いている。「私たちは細菌学者であって、化学者ではなかった。私たちのかんたんなやり方では、役に立たなかった」。発見から、薬として使えるようになるまでに、10年あまりかかった。",
    },
    {
      title: "農場から、船会社、そして医者へ",
      body: "フレミングは、スコットランドの農場に生まれた。ロンドンに出て、船会社の事務所で4年はたらいたあと、1901年に医学校に入った。",
    },
    {
      title: "3人で分けた賞",
      body: "1945年のノーベル賞は、カビに気づいたフレミングと、それを薬にしたオックスフォード大学のフローリー（オーストラリア生まれ）、チェーン（ドイツ生まれ）の3人が、3分の1ずつ受けた。フローリーがアメリカにはたらきかけ、戦争のあいだに、アメリカでたくさんのペニシリンがつくれるようになった。",
    },
    {
      title: "きかない病気もある",
      body: "1945年の授賞式のスピーチは、ペニシリンが「ある種の病気にはきわめて価値が高い」とのべるいっぽうで、結核、腸チフス、ポリオなどにはきかないことも、はっきりのべている。薬の力をたしかめるのに「4年は短い」とも語った。",
    },
  ],
  impact: {
    lead: "ペニシリンは、細菌による病気の治療を大きく変えました。資料に書かれている、公表された事実だけをのせます。",
    items: [
      {
        label: "動物での実験",
        value: "90%以上が回復",
        note: "細菌に感染させたマウスのうち、ペニシリンを使ったものは90%以上が回復し、使わなかったものはすべて死んだ。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1945年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1945/ceremony-speech/",
        },
      },
      {
        label: "純粋なペニシリン",
        value: "100万倍にうすめても細菌をおさえる",
        note: "オックスフォードで取り出されたペニシリンは、100万倍以上にうすめてもブドウ球菌をおさえた。それでも、その中にふくまれるペニシリンは、まだわずかな割合だった。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1945年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1945/ceremony-speech/",
        },
      },
      {
        label: "救われた命",
        value: "「数百万人」と書かれる",
        note: "Singapore Medical Journal の記事と MIT の人物紹介は、ペニシリンが数百万人の命を救ったと書いている（くわしい数字の出どころは書かれていない）。",
        source: {
          label:
            "Singapore Medical Journal（2015年）「Alexander Fleming (1881–1955)」",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4520913",
        },
      },
    ],
    moneyNote:
      "この発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。このページは学習のための説明で、薬や治療についての案内ではありません。",
  },
  related: [
    { label: "中学理科（生物・細胞と微生物）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫と病原体）", href: "/learn/ko-rika" },
    {
      label: "大村智（土の中の菌から薬を見つけた人）",
      href: "/learn/nobel/omura",
    },
    { label: "レントゲン（世界の受賞者）", href: "/learn/nobel/rontgen" },
    {
      label: "バンティングとマクラウド（インスリンの発見）",
      href: "/learn/nobel/insulin",
    },
    { label: "ドーマク（サルファ剤）", href: "/learn/nobel/domagk" },
    {
      label: "チェイン（ペニシリンを純粋にとり出した）",
      href: "/learn/nobel/chain",
    },
    {
      label: "フローリー（ペニシリンをくすりにした）",
      href: "/learn/nobel/florey",
    },
    { label: "ワクスマン（結核にきく抗生物質）", href: "/learn/nobel/waksman" },
    {
      label: "ドロシー・ホジキン（ペニシリンの構造）",
      href: "/learn/nobel/dhodgkin",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Sir Alexander Fleming – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/fleming/facts/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1945」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1945年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1945/ceremony-speech/",
    },
    {
      label: "NobelPrize.org「Sir Howard Florey – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/florey/facts/",
    },
    {
      label: "NobelPrize.org「Ernst B. Chain – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/chain/facts/",
    },
    {
      label: "英国王立内科医協会（RCP）「Sir Alexander Fleming」",
      url: "https://history.rcp.ac.uk/inspiring-physicians/sir-alexander-fleming",
    },
    {
      label:
        "Singapore Medical Journal（2015年）「Alexander Fleming (1881–1955)」",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4520913",
    },
    {
      label: "MIT レメルソン「Alexander Fleming」",
      url: "https://lemelson.mit.edu/resources/alexander-fleming",
    },
  ],
  checkedAt: "2026-12-04",
};
