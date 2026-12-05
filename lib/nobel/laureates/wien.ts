import type { NobelLaureate } from "../types";

// ヴィルヘルム・ヴィーン（1911年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1911年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 生まれた町は facts「ガフケン」、biographical「フィッシュハウゼン」でちがうので、「東プロイセン」とだけ書く。
// 放射の分布の式を出した年は、スピーチ「1894年」、biographical「1896年」でちがうので年は書かない。式そのものもページにないので書かない。
// 「温度が上がると、いちばん強い放射が短い波長のほうへうつる」は、スピーチ（ラングレーの観測の説明）の言い方による。

export const WIEN: NobelLaureate = {
  id: "wien",
  group: "world",
  name: "ヴィルヘルム・ヴィーン",
  reading: "ゔぃるへるむ・ゔぃーん",
  nameEn: "Wilhelm Wien",
  year: 1911,
  field: "physics",
  share: 1,
  motivationEn:
    "for his discoveries regarding the laws governing the radiation of heat",
  motivationJa: "熱放射の法則に関する発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "熱い物が出す光（熱放射）を研究し、温度が上がると、いちばん強く出る光の波長が短いほうへうつる「変位則」を見つけた人。プランクの量子の考えへの道をひらいた。",
  photo: {
    src: "/media/nobel/wien.jpg",
    width: 400,
    height: 476,
    alt: "口ひげの男性の、古い白黒の肖像写真",
    caption: "ヴィルヘルム・ヴィーン（1911年）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Nobelprijswinnaars,_W._Wien,_SFA022815725.jpg",
    },
  },
  data: [
    ["生まれ", "1864年1月13日、東プロイセン"],
    ["亡くなった日", "1928年8月30日、ドイツのミュンヘン"],
    ["受賞", "1911年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ヴュルツブルク大学"],
    [
      "学び",
      "ゲッティンゲン大学、ベルリン大学。ヘルムホルツの研究室で学び、1886年 博士",
    ],
    [
      "しごと",
      "1896年 アーヘン、1899年 ギーセン、1900年 ヴュルツブルク、1920年 ミュンヘンの物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "熱い物は光（熱放射）を出す。温度によって、どの色（波長）の光がどれだけ強く出るのか。その決まりは、まだわかっていなかった。",
      fig: "wien-glow",
    },
    {
      title: "どう考えたか",
      body: "ヴィーンは1893年、熱放射の理論の論文で「変位則」を発表した。温度と、いちばん強く出る放射の波長との関係を示す法則だ。授賞式のスピーチは、温度が上がると、いちばん強い放射が短い波長のほうへうつることを説明している。",
      fig: "wien-shift",
    },
    {
      title: "どう確かめられたか",
      body: "そのあと、黒体の放射がどの波長にどれだけ分かれるかを表す式も出した。この式は短い波長では実験とよく合ったが、長い波長では合わなかった。1900年、プランクが、長い波長でもよく合う式を発表した。",
      fig: "wien-planck",
    },
  ],
  stories: [
    {
      title: "農場をつぐはずが",
      body: "父は土地をもつ農場主で、ヴィーンも農場で生きると思われていた。けれど、経済の危機と、自分のやりたいことへの思いから、大学に進んだ。父が病気になると、1886年から1890年まで、家の土地の管理を手伝った。",
    },
    {
      title: "量子の門の前まで",
      body: "biographical によると、ヴィーンの研究は、プランクが量子の考えで放射の問題をとく道をひらいた。物理学者のラウエは「彼は私たちを量子物理学の門の前までみちびいた」とのべた。",
    },
    {
      title: "陰極線とカナル線",
      body: "陰極線が、マイナスの電気をもつ速い粒（電子）でできていることを確かめ、その粒が水素の原子より約2000倍軽いとした。プラスの電気をもつ「カナル線」も研究した。",
    },
  ],
  impact: {
    lead: "熱放射の法則は、量子の物理が生まれるきっかけの1つになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "変位則",
        value: "1893年",
        note: "温度と、いちばん強く出る放射の波長との関係を示した。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1911年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1911/ceremony-speech/",
        },
      },
      {
        label: "電子の軽さ",
        value: "水素原子の約2000分の1",
        note: "陰極線の粒の重さを、トムソンとは別の方法でしらべた。",
        source: {
          label: "NobelPrize.org「Wilhelm Wien – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1911/wien/biographical/",
        },
      },
    ],
    moneyNote:
      "熱放射の法則の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光と熱）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と光の粒）", href: "/learn/ko-rika" },
    { label: "プランク（量子のはじまり）", href: "/learn/nobel/planck" },
    { label: "J・J・トムソン（電子の発見）", href: "/learn/nobel/jjthomson" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1911」",
      url: "https://www.nobelprize.org/prizes/physics/1911/summary/",
    },
    {
      label: "NobelPrize.org「Wilhelm Wien – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1911/wien/facts/",
    },
    {
      label: "NobelPrize.org「Wilhelm Wien – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1911/wien/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1911年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1911/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
