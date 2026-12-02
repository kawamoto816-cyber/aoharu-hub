import type { ArtWork } from "../types";

// 青いコーランの1葉。基本データはメトロポリタン美術館の公式 API（objects/454662）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const BLUEQURAN: ArtWork = {
  id: "bluequran",
  group: "sekai",
  title: "青いコーランの1葉",
  artist: "北アフリカ（チュニジア、カイラワーンか）",
  hitokoto:
    "藍で染めた羊皮紙に、金の文字。行の長さをそろえるために字をのばし、読みやすさよりも美しさをえらんだ1枚。",
  data: [
    ["制作", "9世紀後半〜10世紀なかば"],
    ["形", "書（写本の1葉）"],
    ["材料", "藍で染めた羊皮紙に金と銀"],
    ["大きさ", "縦30.4×横40.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/bluequran.jpg",
    width: 1400,
    height: 1067,
    alt: "深い青色の横長の羊皮紙に、金色の角ばったアラビア文字が15行。文字は横に長くのばされ、行の長さがそろっている。右下に丸いしるし",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "北アフリカの書家",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Folio_from_the_%22Blue_Qur%27an%22_MET_DP167100.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Folio from the “Blue Qur'an”」",
    url: "https://www.metmuseum.org/en/art/collection/search/454662",
  },
  points: [
    {
      title: "そろった行",
      body: "どの行も、同じ長さにそろっています。そのために、文字を横にのばしたり、ちぢめたりしています。",
      kata: ["sho", "comp"],
    },
    {
      title: "青と金",
      body: "ページは藍で染め、文字は金のインクで書いています。節の区切りのしるしには銀が使われました。",
      kata: ["color", "mat"],
    },
    {
      title: "点のない文字",
      body: "文字を見分けるための点が、はぶかれています。そのため、この書は読むのがむずかしいと美術館は説明しています。",
      kata: ["sho"],
    },
  ],
  stories: [
    {
      title: "何巻もある豪華な本",
      body: "この1葉は、藍のページと銀のしるしをもつ、何巻にもなる豪華なコーランの一部でした。おそらく北アフリカで書き写されたものです。",
    },
    {
      title: "ビザンツの紫の本",
      body: "青と金の色づかいは、となりのビザンツ帝国で作られていた、紫に染めて金で書いた写本を意識したものと考えられています。",
    },
    {
      title: "角ばった書体",
      body: "書体は、角ばった形の「クーフィー体」です。この1葉は両面に書かれ、1面に15行あります。",
    },
  ],
  values: [
    { key: "革新性", score: 5, why: "紙を藍で染め、金で書くという発想" },
    { key: "技術", score: 5, why: "行をそろえるために文字の形をあやつる" },
    { key: "希少性", score: 5, why: "藍のページのコーランの1葉" },
    { key: "物語", score: 3, why: "ビザンツの写本との関係" },
    { key: "影響", score: 4, why: "イスラムの書の美しさを伝える1枚" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "shoyahaku",
      text: "どちらも「書」が大切にされた文化の作品。中国の絵に書きこまれた文字と、文字だけで美しさをつくるコーランを比べましょう。",
    },
    {
      id: "william",
      text: "青い色の作品どうし。エジプトの青い焼きものと、藍で染めた羊皮紙を比べましょう。",
    },
  ],
  kata: ["sho", "comp", "color", "mat"],
  quiz: [
    {
      q: "ページの青は、何で染めていますか。",
      a: "藍",
      why: "文字は金のインク。",
    },
    {
      q: "行の長さをそろえるために、どうしていますか。",
      a: "文字をのばしたり、ちぢめたりしている",
      why: "そのため読みにくい。",
    },
    {
      q: "青と金の色づかいは、どの国の写本を意識したと考えられていますか。",
      a: "ビザンツ帝国",
      why: "紫に染めて金で書いた写本。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Folio from the “Blue Qur'an”」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/454662",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/454662）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/454662",
    },
  ],
  checkedAt: "2026-12-02",
};
