import type { NobelLaureate } from "../types";

// 天野浩（2014年 物理学賞。赤崎勇、中村修二と3人で受賞、取り分は3分の1）。
// 事実は nobelprize.org（facts・Popular information）で確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 図と写真（青色LED）は赤崎勇のページと同じもの。

export const AMANO: NobelLaureate = {
  id: "amano",
  name: "天野浩",
  reading: "あまの ひろし",
  nameEn: "Hiroshi Amano",
  year: 2014,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the invention of efficient blue light-emitting diodes which has enabled bright and energy-saving white light sources",
  motivationJa:
    "明るく省エネルギーな白い光源を可能にした、効率のよい青色発光ダイオードの発明（赤崎勇、中村修二と3人で受賞）",
  living: true,
  hitokoto:
    "名古屋大学で、先生の赤崎勇といっしょに「青いLED」にいどんだ人。質のよい結晶づくりと、p型の層づくりという2つのかべをこえ、1992年に青く光るダイオードを発表した。",
  data: [
    ["生まれ", "1960年9月11日、浜松"],
    ["受賞", "2014年 ノーベル物理学賞（赤崎勇、中村修二と3人で、3分の1ずつ）"],
    ["受賞のときの所属", "名古屋大学"],
    ["大学", "名古屋大学で電気工学を学ぶ。1989年 名古屋大学で博士号"],
    ["研究の場所", "2002年 名城大学の教授。そののち名古屋大学へ"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "赤・緑・青の3色の光がそろうと、白い光ができる。赤いLEDは1950年代の終わりに発明され、赤と緑のLEDは半世紀近く前からあった。ところが、青いLEDだけが、30年ものあいだ作れなかった。青がなければ、LEDで白い明かりを作ることができない。",
      fig: "led-rgb",
    },
    {
      title: "どう考えたか",
      body: "LEDは、電子が多い「n型」の層と、電子が足りない「p型」の層を重ねたもの。電子と、電子のぬけた穴がまん中で出会うと、光が出る。青い光を出すには「窒化ガリウム」が向いていたが、きれいな結晶を育てるのも、p型の層を作るのも、ほとんど不可能だと考えられていた。天野は名古屋大学で、先生の赤崎勇といっしょにこの材料にいどんだ。1986年、サファイアの板の上に、まず窒化アルミニウムの層をのせ、その上に窒化ガリウムを育てることで、質のよい結晶を作ることに成功した。",
      fig: "led-layers",
    },
    {
      title: "どう確かめられたか",
      body: "1980年代の終わり、2人はp型の層でも突破口をひらいた。たまたま、電子顕微鏡で見ていると材料が強く光ることに気づき、電子のビームがp型の層のはたらきをよくしているとわかったのだ。1992年、2人は明るく青く光る最初のダイオードを発表した。青いLEDから白いLEDが生まれ、同じ電気で、電球よりずっと明るく、ずっと長く使える明かりができた。",
      fig: "led-compare",
    },
  ],
  stories: [
    {
      title: "博士号より前の成果",
      body: "質のよい結晶ができたのは1986年。天野が名古屋大学で博士号をとったのは、その3年後の1989年である。",
    },
    {
      title: "たまたま気づいた光",
      body: "p型の層の手がかりは、ぐうぜんから生まれた。電子顕微鏡で材料を見ていると、ふだんより強く光っていたのだ。のちに中村修二が、電子のビームが、じゃまをしていた水素をとりのぞいていたのだと説明した。",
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
    { label: "赤崎勇（先生。いっしょに受賞）", href: "/learn/nobel/akasaki" },
    { label: "中村修二（いっしょに受賞）", href: "/learn/nobel/nakamura" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Hiroshi Amano – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2014/amano/facts/",
    },
    {
      label: "NobelPrize.org「2014年物理学賞 Popular information」",
      url: "https://nobelprize.org/prizes/physics/2014/popular-information",
    },
  ],
  checkedAt: "2026-12-04",
};
