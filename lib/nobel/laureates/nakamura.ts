import type { NobelLaureate } from "../types";

// 中村修二（2014年 物理学賞。赤崎勇、天野浩と3人で受賞、取り分は3分の1）。
// 事実は nobelprize.org（facts・Popular information）で確かめた（2026-12-04）。Popular information によるとアメリカ国籍。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。会社との特許をめぐる争いは、今回読んだページにないので書かない。
// 図と写真（青色LED）は赤崎勇のページと同じもの。

export const NAKAMURA: NobelLaureate = {
  id: "nakamura",
  name: "中村修二",
  reading: "なかむら しゅうじ",
  nameEn: "Shuji Nakamura",
  year: 2014,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the invention of efficient blue light-emitting diodes which has enabled bright and energy-saving white light sources",
  motivationJa:
    "明るく省エネルギーな白い光源を可能にした、効率のよい青色発光ダイオードの発明（赤崎勇、天野浩と3人で受賞）",
  living: true,
  hitokoto:
    "徳島の会社で「青いLED」にいどんだ人。ほかの研究者が別の材料をえらぶなか、むずかしい窒化ガリウムをえらび、自分のやり方で結晶とp型の層を作りあげた。",
  data: [
    ["生まれ", "1954年5月22日、伊方"],
    ["受賞", "2014年 ノーベル物理学賞（赤崎勇、天野浩と3人で、3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンタバーバラ校（アメリカ）"],
    ["大学", "徳島大学で電気工学を学ぶ。1994年 徳島大学で博士号"],
    [
      "研究の場所",
      "徳島の化学・電子の会社、日亜化学。1999年に会社をやめ、カリフォルニア大学サンタバーバラ校の教授に",
    ],
    ["青色LEDの開発", "1988年に開始。1990年に質のよい結晶、1992年にp型の層"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "赤・緑・青の3色の光がそろうと、白い光ができる。赤いLEDは1950年代の終わりに発明され、赤と緑のLEDは半世紀近く前からあった。ところが、青いLEDだけが、30年ものあいだ作れなかった。青がなければ、LEDで白い明かりを作ることができない。",
      fig: "led-rgb",
    },
    {
      title: "どう考えたか",
      body: "LEDは、電子が多い「n型」の層と、電子が足りない「p型」の層を重ねたもの。青い光を出すには「窒化ガリウム」が向いていたが、きれいな結晶を育てるのも、p型の層を作るのも、ほとんど不可能だと考えられていた。ほかの人たちは、もっと有望だと思われていたセレン化亜鉛をえらんでいた。中村は、徳島の日亜化学で、1988年に青いLEDの開発を始め、あえて窒化ガリウムをえらんだ。2年後、まず低い温度でうすい層を育て、そのあと高い温度で層を重ねるという自分の方法で、質のよい結晶を作ることに成功した。",
      fig: "led-layers",
    },
    {
      title: "どう確かめられたか",
      body: "p型の層について、赤崎と天野は、電子のビームをあてるとはたらきがよくなることを見つけていた。中村は、そのわけを説明した。電子のビームが、p型の層のじゃまをしていた水素をとりのぞいていたのだ。それなら、熱してもよい。中村は1992年、材料を熱するという方法で、はたらくp型の層を作ることに成功した。こうして青いLEDが生まれ、同じ電気で、電球よりずっと明るく、ずっと長く使える白い明かりができた。",
      fig: "led-compare",
    },
  ],
  stories: [
    {
      title: "人とちがう材料をえらぶ",
      body: "ノーベル財団によると、中村は、ほかの人たちがもっと有望だと考えていたセレン化亜鉛ではなく、窒化ガリウムをえらんだ。",
    },
    {
      title: "会社で生まれたノーベル賞",
      body: "ノーベル財団は、中村が受賞につながる研究をしたのは、徳島の会社・日亜化学だったと書いている。博士号をとったのは、青いLEDのあとの1994年である。",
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
    { label: "赤崎勇（いっしょに受賞）", href: "/learn/nobel/akasaki" },
    { label: "天野浩（いっしょに受賞）", href: "/learn/nobel/amano" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Shuji Nakamura – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2014/nakamura/facts/",
    },
    {
      label: "NobelPrize.org「2014年物理学賞 Popular information」",
      url: "https://nobelprize.org/prizes/physics/2014/popular-information",
    },
  ],
  checkedAt: "2026-12-04",
};
