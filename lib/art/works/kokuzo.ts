import type { ArtWork } from "../types";

// 虚空蔵菩薩像（東京国立博物館）。平安時代12世紀・絹本着色 1幅・132.0×84.4cm・
// 虚空は広大な空間の意味で無限の徳や知恵を表す・8世紀ころから信仰され、本尊として修行すると無限の記憶力が増すと考えられた・
// 虚空蔵の画像の中で最も古く、完成度が最も高い作品として知られる・岩の上の蓮華に坐り、胸の前の左手に宝珠・体を包む丸い光背・
// 截金（金箔を細い線に切って1本ずつ貼る）・ほのかに赤らむ白い肌・いまは黒く変色しているが銀を多く使ったと考えられる・12世紀は日本の仏画が最も成熟した時期は、
// 文化遺産オンライン（569176）の解説で確認（2026-12-02）。
// 画像は Wikimedia Commons（パブリックドメイン、Google Art Project）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const KOKUZO: ArtWork = {
  id: "kokuzo",
  group: "kokuho",
  title: "虚空蔵菩薩像",
  reading: "こくうぞうぼさつぞう",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "金の細い線が、衣の模様をつくる。祈れば記憶力が増すと信じられた仏の、いちばん古く美しい絵。",
  data: [
    ["時代", "平安時代・12世紀"],
    ["形", "掛軸 1幅"],
    ["材料", "絹本着色、截金"],
    ["大きさ", "132.0×84.4cm"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/kokuzo.jpg",
    width: 707,
    height: 1200,
    alt: "大きな丸い光の中で、蓮の台に座る菩薩。下に緑の岩山",
    credit: {
      via: "Wikimedia Commons（Google Art Project）",
      author: "作者不詳",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Kokuzo_Bosatsu_(Akasagarbha)_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「虚空蔵菩薩像」",
    url: "https://online.bunka.go.jp/heritages/detail/569176",
  },
  points: [
    {
      title: "左手の宝珠",
      body: "胸の前で上に向けた左手に、宝珠をのせています。この宝珠で、虚空蔵菩薩だと見分けられます。",
      kata: ["icon", "sym"],
    },
    {
      title: "金の糸のような線",
      body: "衣の模様は「截金」で描かれています。金箔を細い線に切り、1本ずつ模様の形に貼っていく技法です。近づいて見たい細かさです。",
      kata: ["mat", "kogei"],
    },
    {
      title: "黒くなった銀",
      body: "いまは黒っぽく見える部分は、もとは銀がたくさん使われていたと考えられています。静かで落ち着いた雰囲気をねらったものとされます。",
      kata: ["color", "light"],
    },
  ],
  stories: [
    {
      title: "記憶力の仏",
      body: "「虚空」は果てしない空間のこと。無限の徳や知恵をもつことを表します。8世紀ころから信仰され、この菩薩を本尊として修行すると、記憶力がはてしなく増すと考えられました。",
    },
    {
      title: "いちばん古く、いちばん美しい",
      body: "たくさんある虚空蔵菩薩の絵の中で、最も古く、完成度が最も高い作品として知られています。",
    },
    {
      title: "仏画が成熟した12世紀",
      body: "ほのかに赤らむ白い肌、色の細かなグラデーション、截金の模様。こうした緻密な表現は、日本の仏教絵画が最も成熟した12世紀の特色とされます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "截金と銀で、静かな光の仏を描いた",
    },
    { key: "技術", score: 5, why: "截金の細い線と、肌のグラデーション" },
    { key: "希少性", score: 5, why: "虚空蔵の絵で最も古い国宝" },
    { key: "物語", score: 4, why: "記憶力が増すと信じられた信仰" },
    {
      key: "影響",
      score: 3,
      why: "平安仏画の名品として紹介される",
    },
  ],
  price: {
    anchor: {
      title: "大日如来坐像",
      artist: "運慶（とされる）",
      sale: "2008年3月、クリスティーズ（ニューヨーク）",
      year: 2008,
      usd: 14_377_000,
      usdLabel: "約1,438万ドル（手数料こみ）",
      source: {
        label:
          "The Art Wolf「Dainichi Nyorai sold」（2008年3月20日。日本美術の落札記録と報じた）",
        url: "https://theartwolf.com/news/dainichi-nyorai-sold/",
      },
      rule: "③ 日本の前近代の美術の落札記録。平安時代の仏画で、出典のある大きな落札記録が見つからなかったため（普賢菩薩像と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "fugen",
      text: "どちらも東京国立博物館の、平安時代の菩薩の国宝。白い象に乗る普賢と、丸い光の中の虚空蔵です。",
    },
    {
      id: "kujaku",
      text: "どちらも12世紀の仏画の国宝。截金や色の重ね方を見くらべましょう。",
    },
  ],
  kata: ["icon", "sym", "mat", "color", "compare"],
  quiz: [
    {
      q: "虚空蔵菩薩を本尊として修行すると、何が増すと考えられましたか。",
      a: "記憶力",
      why: "8世紀ころから信仰された。",
    },
    {
      q: "金箔を細い線に切り、1本ずつ貼って模様をつくる技法を何といいますか。",
      a: "截金",
      why: "虚空蔵菩薩像の衣の模様に使われている。",
    },
    {
      q: "この絵で、虚空蔵菩薩と見分ける手がかりになる、左手の持ち物は何ですか。",
      a: "宝珠",
      why: "胸の前で上に向けた左手にのせている。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「虚空蔵菩薩像」",
      url: "https://online.bunka.go.jp/heritages/detail/569176",
    },
  ],
  checkedAt: "2026-12-02",
};
