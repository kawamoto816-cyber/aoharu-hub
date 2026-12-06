import type { NobelLaureate } from "../types";

// アルバート・マイケルソン（1907年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1907年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 干渉計をつくった年は biographical「1881年」と facts「1880年代半ば」でちがうので、年は書かない。
// 「アメリカ人で初めて」「エーテル」は読んだページにないので書かない。
// 1907年の授賞式は国王オスカル2世の死で取りやめになった（スピーチの注）。本人が出席したかは書かない。

export const MICHELSON: NobelLaureate = {
  id: "michelson",
  group: "world",
  name: "アルバート・マイケルソン",
  reading: "あるばーと・まいけるそん",
  nameEn: "Albert Abraham Michelson",
  year: 1907,
  field: "physics",
  share: 1,
  motivationEn:
    "for his optical precision instruments and the spectroscopic and metrological investigations carried out with their aid",
  motivationJa:
    "光を使った精密な測定器と、それを使った分光学・計量学（ものさしの学問）の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "光の波が重なって強め合ったり弱め合ったりする「干渉」を使う装置、干渉計をつくった人。光の波長をものさしにして、1メートルの長さや光の速さ、星の大きさまで、とても精密にはかった。",
  photo: {
    src: "/media/nobel/michelson.jpg",
    width: 400,
    height: 587,
    alt: "海軍の制服と帽子の、口ひげの男性が座っている白黒の写真",
    caption: "アルバート・マイケルソン（1918年、海軍の制服で）",
    credit: {
      via: "Wikimedia Commons",
      author: "Harris & Ewing",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Albert_Abraham_Michelson_1918.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1852年12月19日、プロイセンのシュトレルノ（今のポーランドのストシェルノ）",
    ],
    ["亡くなった日", "1931年5月9日、アメリカ・カリフォルニア州パサデナ"],
    ["受賞", "1907年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "シカゴ大学"],
    [
      "学び",
      "アメリカ海軍兵学校。1873年に卒業し、のちに同じ学校で物理と化学を教えた",
    ],
    [
      "しごと",
      "1883年 ケース応用科学校、1890年 クラーク大学、1892年 シカゴ大学の物理の教授（初代の学科長）。1929年からウィルソン山天文台",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光の波長はとても短く、ふつうのものさしでは、はかれない。光の速さや長さを、もっと正確にはかる方法がほしかった。",
      fig: "michelson-interfere",
    },
    {
      title: "どう考えたか",
      body: "マイケルソンは、半分だけ光を通す鏡で光を2つに分け、別々の道を通してから、また重ねる装置（干渉計）をつくった。2つの道の長さが少しちがうだけで、光は強め合ったり弱め合ったりして、しま模様ができる。しまの数をかぞえれば、光の波長を単位にして長さがはかれる。",
      fig: "michelson-device",
    },
    {
      title: "どう確かめられたか",
      body: "国際度量衡委員会にたのまれて、1メートルの長さをカドミウムという物質が出す光の波長ではかった。結果は1メートル＝1,553,164.03波長。のちにパリの国際度量衡局が別の方法ではかった値との差は0.1波長（0.00006mm）だった。授賞式のスピーチは、光の波長で1メートルを確かめ、つくり直せることを初めて示したとたたえている。",
      fig: "michelson-meter",
    },
  ],
  stories: [
    {
      title: "2歳でアメリカへ",
      body: "プロイセンで生まれ、2歳のとき家族でアメリカにうつった。ネバダ州のバージニアシティや、サンフランシスコでそだった。",
    },
    {
      title: "海軍から物理へ",
      body: "アメリカ海軍兵学校を出て、2年間の航海のあと、兵学校で物理と化学を教えた。1880年にはベルリンやパリなどヨーロッパで学び、1883年に海軍をやめて大学の教授になった。",
    },
    {
      title: "モーリーとの実験",
      body: "化学者モーリーといっしょに、干渉計で地球の動きが光の速さにえいきょうするかを調べた。biographical によると、この研究で、光はどの慣性系（等速で動くものの上）でも同じ速さで進むことが示された。",
    },
    {
      title: "星の大きさをはかる",
      body: "1920年、干渉計を発展させた装置で、オリオン座のベテルギウスの直径をはかった。正確といえる星の大きさの、初めての測定とされている。",
    },
  ],
  impact: {
    lead: "光の波長をものさしにする考え方は、精密な長さの測定の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1メートル",
        value: "1,553,164.03波長",
        note: "カドミウムの光の波長ではかった1メートルの長さ。別の方法の値との差は0.1波長（0.00006mm）。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1907年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1907/ceremony-speech/",
        },
      },
      {
        label: "星の大きさ",
        value: "1920年",
        note: "干渉計の発展型で、ベテルギウスの直径をはかった。",
        source: {
          label: "NobelPrize.org「Albert A. Michelson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1907/michelson/biographical/",
        },
      },
    ],
    moneyNote:
      "干渉計や精密測定の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・波の干渉）", href: "/learn/ko-rika" },
    { label: "ゼーマン（光と磁石）", href: "/learn/nobel/zeeman" },
    {
      label: "レイリー（気体の密度の精密な測定）",
      href: "/learn/nobel/rayleigh",
    },
    {
      label: "リップマン（干渉で色をのこす写真）",
      href: "/learn/nobel/lippmann",
    },
    {
      label: "ギヨーム（温度でのびない合金インバー）",
      href: "/learn/nobel/guillaume",
    },
    {
      label: "ゼルニケ（光の波のずれを使う顕微鏡）",
      href: "/learn/nobel/zernike",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1907」",
      url: "https://www.nobelprize.org/prizes/physics/1907/summary/",
    },
    {
      label: "NobelPrize.org「Albert A. Michelson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1907/michelson/facts/",
    },
    {
      label: "NobelPrize.org「Albert A. Michelson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1907/michelson/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1907年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1907/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
