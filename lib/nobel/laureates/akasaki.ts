import type { NobelLaureate } from "../types";

// 赤崎勇（2014年 物理学賞。天野浩、中村修二と3人で受賞、取り分は3分の1）。2021年4月1日に亡くなった（ノーベル財団の facts）。
// 事実は nobelprize.org（facts・Popular information）で確かめた（2026-12-04）。私生活にはふれない。
// 図は天野浩・中村修二のページでも使えるように「led-」とした。青色レーザーの年は Popular information に書かれていないので書かない。
// 写真は文部科学省（大臣官房人事課、CC BY 4.0）と Hi-Res Images of Chemical Elements（CC BY 3.0）。

export const AKASAKI: NobelLaureate = {
  id: "akasaki",
  name: "赤崎勇",
  reading: "あかさき いさむ",
  nameEn: "Isamu Akasaki",
  year: 2014,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the invention of efficient blue light-emitting diodes which has enabled bright and energy-saving white light sources",
  motivationJa:
    "明るく省エネルギーな白い光源を可能にした、効率のよい青色発光ダイオードの発明（天野浩、中村修二と3人で受賞）",
  living: false,
  hitokoto:
    "30年ものあいだ、だれにも作れなかった「青いLED」。むずかしいとされた材料・窒化ガリウムにこだわりつづけ、教え子の天野浩といっしょに、青く光らせることに成功した人。",
  photo: {
    src: "/media/nobel/akasaki.jpg",
    width: 704,
    height: 1033,
    alt: "めがねをかけ、スーツにネクタイをしめた赤崎勇の肖像写真",
    caption: "赤崎勇（2011年11月）",
    credit: {
      via: "Wikimedia Commons",
      author: "文部科学省 大臣官房人事課",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Isamu_Akasaki_201111_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1929年1月30日、知覧"],
    ["亡くなった日", "2021年4月1日、名古屋"],
    ["受賞", "2014年 ノーベル物理学賞（天野浩、中村修二と3人で、3分の1ずつ）"],
    ["受賞のときの所属", "名城大学、名古屋大学"],
    ["大学", "京都大学で電気工学を学ぶ。1964年 名古屋大学で博士号"],
    [
      "研究の場所",
      "神戸工業、松下で長くはたらく。1981年 名古屋大学の教授。そののち名城大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "赤・緑・青の3色の光がそろうと、白い光ができる。赤いLEDは1950年代の終わりに発明され、赤と緑のLEDは半世紀近く前からあった。ところが、青いLEDだけが、30年ものあいだ作れなかった。青がなければ、LEDで白い明かりを作ることができない。",
      fig: "led-rgb",
    },
    {
      title: "どう考えたか",
      body: "LEDは、電子が多い「n型」の層と、電子が足りない「p型」の層を重ねたもの。電子と、電子のぬけた穴がまん中で出会うと、光が出る。光の色は、材料の半導体で決まる。青い光を出すには「窒化ガリウム」が向いていたが、きれいな結晶を育てるのも、p型の層を作るのも、ほとんど不可能だと考えられていた。赤崎は、名古屋大学で教え子の天野浩といっしょに、この材料にいどんだ。1986年、サファイアの板の上に、まず窒化アルミニウムの層をのせ、その上に窒化ガリウムを育てることで、質のよい結晶を作ることに成功した。",
      fig: "led-layers",
    },
    {
      title: "どう確かめられたか",
      body: "1980年代の終わり、2人はp型の層でも突破口をひらいた。たまたま、電子顕微鏡で見ていると材料が強く光ることに気づき、電子のビームがp型の層のはたらきをよくしているとわかったのだ。1992年、2人は明るく青く光る最初のダイオードを発表した。同じころ、徳島の会社にいた中村修二も、別の方法で質のよい結晶とp型の層を作ることに成功している。青いLEDから白いLEDが生まれ、同じ電気で、電球よりずっと明るく、ずっと長く使える明かりができた。",
      fig: "led-compare",
    },
  ],
  stories: [
    {
      title: "「むりだ」と言われた材料",
      body: "ノーベル財団によると、窒化ガリウムのよい結晶を育てるための土台を作ることは「望みのない試み」と見られていた。p型の層を作ることも、事実上不可能だと考えられていた。それでも赤崎たちは、この材料をえらびつづけた。",
      image: {
        src: "/media/nobel/led-blue.jpg",
        width: 1000,
        height: 1000,
        alt: "暗い青の背景に、輪になったチューブの中で青く光る小さなLEDがならぶ",
        caption: "青色LED（窒化ガリウムなどの半導体を使う）",
        credit: {
          via: "Wikimedia Commons",
          author: "Hi-Res Images of Chemical Elements",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Blue_LEDs_in_front_of_a_white_painted_wall.jpg",
        },
      },
    },
    {
      title: "たまたま気づいた光",
      body: "p型の層の手がかりは、ぐうぜんから生まれた。電子顕微鏡で材料を見ていると、ふだんより強く光っていたのだ。のちに中村修二が、電子のビームが、じゃまをしていた水素をとりのぞいていたのだと説明した。",
    },
    {
      title: "会社から大学へ",
      body: "赤崎は京都大学で電気工学を学んだあと、神戸工業や松下で長くはたらいた。1964年に名古屋大学で博士号をとり、1981年に名古屋大学の教授になっている。",
    },
    {
      title: "青い光はディスクにも",
      body: "3人は青色のレーザーも発明した。ノーベル財団によると、青い光を使うと、赤外線の光にくらべて、同じ面積に4倍の情報を記録できる。ブルーレイディスクの技術である。",
    },
  ],
  impact: {
    lead: "青色LEDは、世界の明かりを変えました。ノーベル財団は、電気の使い方にかかわる数字を挙げています。",
    items: [
      {
        label: "明るさの効率",
        value: "電球の16に対し、LEDは300あまり（ルーメン／ワット）",
        note: "LEDの最近の記録は300ルーメン毎ワットあまり。ふつうの電球は16、蛍光灯は70近くである。",
        source: {
          label: "NobelPrize.org 2014年物理学賞 Popular information",
          url: "https://nobelprize.org/prizes/physics/2014/popular-information",
        },
      },
      {
        label: "寿命",
        value: "電球1,000時間、LED 100,000時間",
        note: "白熱電球は約1,000時間、蛍光灯は約10,000時間、LEDは100,000時間もつことがある。",
        source: {
          label: "NobelPrize.org 2014年物理学賞 Popular information",
          url: "https://nobelprize.org/prizes/physics/2014/popular-information",
        },
      },
      {
        label: "世界の電気",
        value: "約4分の1が明かりに使われている",
        note: "世界の電気の約4分の1は、明かりのために使われている。効率のよいLEDは、その節約につながる。電力の網がとどかない15億人以上の人びとにも、少ない電気でつく明かりをとどけられるとされる。",
        source: {
          label: "NobelPrize.org 2014年物理学賞 Popular information",
          url: "https://nobelprize.org/prizes/physics/2014/popular-information",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されている効率や時間の数字だけをのせています。",
  },
  related: [
    { label: "中学理科（電流・光とエネルギー）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・半導体と光）", href: "/learn/ko-rika" },
    { label: "天野浩（教え子。いっしょに受賞）", href: "/learn/nobel/amano" },
    {
      label: "江崎玲於奈（半導体の研究で物理学賞）",
      href: "/learn/nobel/esaki",
    },
    { label: "中村修二（いっしょに受賞）", href: "/learn/nobel/nakamura" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Isamu Akasaki – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2014/akasaki/facts/",
    },
    {
      label: "NobelPrize.org「2014年物理学賞 Popular information」",
      url: "https://nobelprize.org/prizes/physics/2014/popular-information",
    },
  ],
  checkedAt: "2026-12-04",
};
