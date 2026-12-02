import type { ArtWork } from "../types";

// 樹色平遠図（郭熙）。基本データはメトロポリタン美術館の公式 API（objects/39668）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 「おそらく晩年の作」「友を送る集まりか」は、ラベルも推定として書いている。款記はない。音声ガイド7440（文字起こしなし）。
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。巻物の一部（木とあずまやの部分）。

export const JUSHOKU: ArtWork = {
  id: "jushoku",
  group: "sekai",
  title: "樹色平遠図",
  reading: "じゅしょくへいえんず",
  artist: "郭熙（北宋）",
  hitokoto:
    "葉の落ちた木と、深まる霧。秋の川べりを、2人の老人があずまやへ歩いていく。",
  data: [
    ["制作", "1080年ごろ（北宋）"],
    ["形", "巻物（手巻）"],
    ["材料", "絹本墨画淡彩（絹に墨と淡い色）"],
    ["大きさ", "画面 縦35.6×横104.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/jushoku.jpg",
    width: 1400,
    height: 713,
    alt: "茶色くなった絹に墨で描いた風景。岩の上に、枝をくねらせた葉のない木々。そのむこうにあずまや、左の岸辺に小さな人かげ。左はしに後世の書",
    note: "巻物の一部",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "郭熙",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E5%AE%8B_%E9%83%AD%E7%86%99_%E6%A8%B9%E8%89%B2%E5%B9%B3%E9%81%A0%E5%9C%96_%E5%8D%B7_-Old_Trees,_Level_Distance_MET_DP167812.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Old Trees, Level Distance」",
    url: "https://www.metmuseum.org/en/art/collection/search/39668",
  },
  points: [
    {
      title: "手前の木、遠くの谷",
      body: "手前に高い木を置き、そのむこうに広い川の谷をひろげています。「平遠（へいえん）」とよばれる、山水画の型の一つです。",
      kata: ["comp", "byobu"],
    },
    {
      title: "葉のない木と霧",
      body: "巻物の終わりのほうでは、葉の落ちた木と深まる霧が、秋のさびしい空気をつくっています。",
      kata: ["light", "style"],
    },
    {
      title: "小さな2人",
      body: "2人の老人が、あずまやへ向かっています。友だちを見送る集まりに加わるところかもしれない、と美術館は読んでいます。",
      kata: ["order", "icon"],
    },
  ],
  stories: [
    {
      title: "気持ちを風景にする",
      body: "郭熙は、11世紀後半を代表する山水画家です。詩のようなイメージや気持ちに形をあたえ、季節や時刻のわずかな変化を描こうとしました。",
    },
    {
      title: "引退する同僚へ",
      body: "この絵は、おそらく郭熙の晩年の作で、同僚の役人が引退する前に、その人のために描かれたと考えられています。",
    },
    {
      title: "長い巻物",
      body: "この絵は巻物です。全体は表装をふくめて長さ8.5メートルほどあり、絵のあとには後の時代の人の書がつづいています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "気持ちや季節の変化を風景で表した" },
    { key: "技術", score: 5, why: "葉のない木と霧で、秋の空気を描く" },
    { key: "希少性", score: 5, why: "11世紀の山水画家・郭熙の巻物" },
    { key: "物語", score: 4, why: "引退する同僚を送る絵とされる" },
    { key: "影響", score: 4, why: "「平遠」の型を使った山水画の代表例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "soshun",
      text: "同じ郭熙の「早春図」。春の山を見上げる縦長の絵と、秋の川べりを見わたす横長の巻物を比べましょう。",
    },
    {
      id: "shoyahaku",
      text: "同じ中国の巻物。唐の馬の絵と、北宋の山水画を比べましょう。",
    },
  ],
  kata: ["order", "comp", "light", "style", "byobu"],
  quiz: [
    {
      q: "手前に高い木、むこうに広い谷を置く構図の型を何といいますか。",
      a: "平遠（へいえん）",
      why: "山水画の型の一つ。",
    },
    {
      q: "この絵の季節は、いつごろですか。",
      a: "秋",
      why: "葉の落ちた木と深まる霧。",
    },
    {
      q: "この絵は、だれのために描かれたと考えられていますか。",
      a: "引退する同僚の役人",
      why: "おそらく晩年の作。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Old Trees, Level Distance」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/39668",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/39668）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/39668",
    },
  ],
  checkedAt: "2026-12-02",
};
