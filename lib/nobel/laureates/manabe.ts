import type { NobelLaureate } from "../types";

// 真鍋淑郎（2021年 物理学賞。ハッセルマンと賞の半分を分け、取り分は4分の1。のこり半分はパリージ）。
// 事実は nobelprize.org（facts・プレスリリース）で確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。国籍は今回読んだページに書かれていないので書かない。
// 二酸化炭素が2倍になったときの気温の数字や、論文の年は、今回読んだページにないので書かない。

export const MANABE: NobelLaureate = {
  id: "manabe",
  name: "真鍋淑郎",
  reading: "まなべ しゅくろう",
  nameEn: "Syukuro Manabe",
  year: 2021,
  field: "physics",
  share: 0.25,
  motivationEn:
    "for the physical modelling of Earth's climate, quantifying variability and reliably predicting global warming",
  motivationJa:
    "地球の気候を物理のモデルであらわし、変動を数字でとらえ、地球温暖化を信頼できる形で予測したこと（ハッセルマンと賞の半分を分けた）",
  living: true,
  hitokoto:
    "地球の気候を、物理の式でコンピューターの中に再現した人。大気の中の二酸化炭素がふえると、地球の表面の気温が上がることを示した。",
  data: [
    ["生まれ", "1931年9月21日、愛媛県の新宮"],
    [
      "受賞",
      "2021年 ノーベル物理学賞（賞の半分をドイツのハッセルマンと分け、のこり半分はイタリアのパリージ）",
    ],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    ["大学", "1958年 東京大学で博士号"],
    ["受賞のときの肩書", "プリンストン大学の上席気象研究者"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "地球の気候は、太陽の光、大気、海、雲などがからみあう、とてもふくざつなしくみだ。大気の中の二酸化炭素がふえると、気温はどうなるのか。それを、かんや経験ではなく、物理の法則にもとづいて、数字でたしかめる方法が必要だった。",
      fig: "manabe-co2",
    },
    {
      title: "どう考えたか",
      body: "1960年代、真鍋は、地球の気候をあらわす物理のモデルづくりを引っぱった。地球には太陽からエネルギーが入り、宇宙へエネルギーが出ていく。このつりあい（放射のつりあい）と、空気のかたまりが上下に動いて熱を運ぶこと。真鍋は、この2つのかかわりを、はじめて調べた人だった。",
      fig: "manabe-column",
    },
    {
      title: "どう確かめられたか",
      body: "真鍋は、大気の中の二酸化炭素がふえると、地球の表面の気温が上がることを示した。ノーベル財団は、この仕事が、いまの気候モデルの土台になったと説明している。約10年後には、ハッセルマンが天気と気候をつなぐモデルをつくり、自然のはたらきと人間の活動が気候にのこす「指紋」を見分ける方法を開発した。2021年の物理学賞は、半分を真鍋とハッセルマンが分け、のこり半分をパリージが受けた。",
      fig: "manabe-share",
    },
  ],
  stories: [
    {
      title: "ふくざつなものを物理で",
      body: "2021年の物理学賞のテーマは「ふくざつな物理のしくみの理解」。気候のように、たくさんのものがからみあって、きちんと予測するのがむずかしいものを、物理であつかう道をひらいた3人がえらばれた。",
      image: {
        src: "/media/nobel/manabe-model.jpg",
        width: 1200,
        height: 643,
        alt: "世界地図。ほとんどの場所が黄色からオレンジ色で、北極のまわりは赤い。下に温度の目もり",
        caption:
          "気候モデルが計算した気温の変化の例（アメリカ海洋大気庁の研究所 GFDL のモデル CM2.1。1971〜2000年の平均とくらべた2050年代。排出のシナリオ A1B の場合）",
        credit: {
          via: "Wikimedia Commons",
          author: "NOAA Geophysical Fluid Dynamics Laboratory (GFDL)",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Projected_change_in_annual_mean_surface_air_temperature_from_the_late_20th_century_to_the_middle_21st_century,_based_on_SRES_emissions_scenario_A1B.png",
        },
      },
    },
    {
      title: "気象学者の物理学賞",
      body: "ノーベル財団の発表では、真鍋の肩書はプリンストン大学の上席気象研究者。気候の研究が、ノーベル物理学賞にえらばれた。",
    },
    {
      title: "人間の「指紋」",
      body: "いっしょに受賞したハッセルマンは、自然の現象と人間の活動が、それぞれ気候にのこす特有のしるし（指紋）を見分ける方法を開発した。真鍋のモデルとあわせて、地球温暖化の理解を支えている。",
    },
  ],
  impact: {
    lead: "この研究は、地球温暖化を理解し、予測するための土台になりました。ノーベル財団は、真鍋の仕事が、いまの気候モデルの開発の基礎をきずいたと説明しています。",
    items: [
      {
        label: "土台になったもの",
        value: "いまの気候モデル",
        note: "真鍋が1960年代につくった物理のモデルは、いま世界で使われている気候モデルの開発の基礎になった。",
        source: {
          label: "NobelPrize.org 2021年物理学賞 Press release",
          url: "https://www.nobelprize.org/prizes/physics/2021/press-release/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（天気の変化・地球と環境）", href: "/learn/chu-rika" },
    { label: "高校理科（地学・大気と気候）", href: "/learn/ko-rika" },
    { label: "梶田隆章（物理学賞）", href: "/learn/nobel/kajita" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Syukuro Manabe – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2021/manabe/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Physics 2021 – Press release」",
      url: "https://www.nobelprize.org/prizes/physics/2021/press-release/",
    },
  ],
  checkedAt: "2026-12-04",
};
