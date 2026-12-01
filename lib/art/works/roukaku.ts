import type { ArtWork } from "../types";

// 楼閣山水図屏風（池大雅・東京国立博物館）。1764〜71年（明和年間）ごろとみられる・紙本金地墨画着色 六曲一双・各168.0×372.0cm・1952年国宝・
// 別名「岳陽楼・醉翁亭図屏風」・右隻は湖南省の岳陽楼と洞庭湖、左隻は安徽省の酔翁亭・原図は清の邵振先の画冊で、金地の大画面に拡大・再構成したとされる・
// 一橋徳川家に伝来・婚礼道具とする説・文人画の金地屏風は珍しい・1扇に和紙5枚、約10cm四方の箔・たらしこみ、金泥の線、点苔・
// 右隻は湖を見下ろす遠望、左隻は山中の楼閣のクローズアップで対比・右隻の舟の人々、左隻の赤い机を囲む4人・「九霞山人」「池無名印」の印で署名と年記はない・團伊能氏の寄贈は、
// artscape 影山幸一「アート・アーカイブ探求」で確認（2026-12-02）。婚礼道具は「説」と書く。
// 画像は Wikimedia Commons（パブリックドメイン。上が右隻、下が左隻）。推定価格は docs/art-price.md の規則（十便十宜図と同じ扱い。作品だけの記事がないので知名度1/3倍）。

export const ROUKAKU: ArtWork = {
  id: "roukaku",
  group: "kokuho",
  title: "楼閣山水図屏風",
  reading: "ろうかくさんすいずびょうぶ",
  artist: "池大雅",
  kokuho: true,
  hitokoto:
    "中国の名所を、金の屏風いっぱいに。文人画家・大雅が、小さな画冊の絵を大画面に描きかえた。",
  data: [
    ["時代", "江戸時代・1764〜71年（明和年間）ごろ"],
    ["形", "六曲一双の屏風"],
    ["材料", "紙本金地墨画着色"],
    ["大きさ", "各168.0×372.0cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1952年"],
  ],
  image: {
    src: "/media/art/roukaku.jpg",
    width: 1600,
    height: 1461,
    alt: "上の屏風は、大きな湖と帆船、右に高い楼閣。下の屏風は、木の茂る山の中にある亭と、そこに集まる人々",
    note: "上が右隻（岳陽楼）、下が左隻（酔翁亭）。2枚を上下に並べた",
    credit: {
      via: "Wikimedia Commons",
      author: "池大雅",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Chinese_landscape_screen.jpg",
    },
  },
  official: {
    label: "artscape 影山幸一「池大雅《楼閣山水図屏風》」",
    url: "https://artscape.jp/study/art-achive/10124507_1982.html",
  },
  points: [
    {
      title: "遠くと近く",
      body: "右隻は、湖を見下ろす遠くの眺め。左隻は、木の茂る山の中の楼閣を大きくクローズアップ。左右で見る距離を変えて、対比させています。",
      kata: ["comp", "compare"],
    },
    {
      title: "金地に墨と色",
      body: "金の地に、墨の点や線、たらしこみ、金泥の線、緑や群青の色を重ねています。墨の輪郭にとらわれずに色を置いているところを探してみましょう。",
      kata: ["mat", "color"],
    },
    {
      title: "楽しむ人々",
      body: "右隻の舟の上の人々、左隻の赤い机を囲む4人。山水の中で、酒や茶や琴を楽しむ人々が描かれています。",
      kata: ["order", "icon"],
    },
  ],
  stories: [
    {
      title: "中国の2つの名所",
      body: "別名は「岳陽楼・醉翁亭図屏風」。右隻は中国の湖南省にある岳陽楼と洞庭湖、左隻は安徽省の酔翁亭を描いています。清の画家の画冊をもとに、金地の大画面に描きかえたとされます。",
    },
    {
      title: "金の文人画",
      body: "文人画で金地の屏風というのは珍しく、日本ならではとされます。1扇に和紙を5枚つなぎ、約10cm四方の金箔を貼っています。",
    },
    {
      title: "将軍家の親戚に伝わる",
      body: "一橋徳川家に伝わり、昭和の初めまで同家にありました。京都の宮家から妻を迎えたときの嫁入り道具だったという説もあります。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "小さな画冊の絵を、金地の大屏風に描きかえた",
    },
    { key: "技術", score: 5, why: "たらしこみ、金泥、点苔を自在に使う" },
    {
      key: "希少性",
      score: 5,
      why: "大雅の代表作で、文人画では珍しい金地屏風",
    },
    { key: "物語", score: 4, why: "中国の名所と、一橋徳川家の伝来" },
    {
      key: "影響",
      score: 3,
      why: "江戸の文人画の名品として紹介される",
    },
  ],
  price: {
    anchor: {
      title: "深川の雪",
      artist: "喜多川歌麿",
      sale: "2025年11月、サザビーズ（香港）。5,527.5万香港ドル",
      year: 2025,
      usd: 7_100_000,
      usdLabel: "約710万ドル（記事のドル換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。大雅の作品で、国宝と格が近い落札記録は見つからなかったため（十便十宜図と同じ扱い）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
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
      id: "juben",
      text: "同じ池大雅の国宝。小さな画帖の十便図と、大きな金地の屏風を比べましょう。",
    },
    {
      id: "shuto",
      text: "どちらも中国の山水画に学んだ国宝。雪舟の水墨と、大雅の金地の山水です。",
    },
  ],
  kata: ["comp", "compare", "mat", "color", "order"],
  quiz: [
    {
      q: "楼閣山水図屏風の右隻に描かれている、中国の湖のほとりの建物は何ですか。",
      a: "岳陽楼",
      why: "洞庭湖とともに描かれている。左隻は酔翁亭。",
    },
    {
      q: "楼閣山水図屏風を描いた江戸時代の文人画家はだれですか。",
      a: "池大雅",
      why: "清の画家の画冊をもとに、金地の大画面に描きかえたとされる。",
    },
    {
      q: "この屏風が昭和の初めまで伝わっていた徳川家の一つはどこですか。",
      a: "一橋徳川家",
      why: "嫁入り道具だったという説もある。",
    },
  ],
  sources: [
    {
      label: "artscape 影山幸一「池大雅《楼閣山水図屏風》」",
      url: "https://artscape.jp/study/art-achive/10124507_1982.html",
    },
    {
      label: "Wikimedia Commons「Roukaku Sansui Zu.jpg」（左隻の画像）",
      url: "https://commons.wikimedia.org/wiki/File:Roukaku_Sansui_Zu.jpg",
    },
  ],
  checkedAt: "2026-12-02",
};
