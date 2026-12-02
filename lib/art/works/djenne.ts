import type { ArtWork } from "../types";

// うずくまる人の像。基本データはメトロポリタン美術館の公式 API（objects/314362）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド1540は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const DJENNE: ArtWork = {
  id: "djenne",
  group: "sekai",
  title: "うずくまる人の像",
  artist: "ニジェール川中流域の作り手（マリ）",
  hitokoto:
    "ひざをかかえ、頭をひざにのせる人。700年以上前の西アフリカの土の像。",
  data: [
    ["制作", "13世紀（マリ、ニジェール川内陸デルタ地方）"],
    ["形", "人の像"],
    ["材料", "テラコッタ（素焼きの土）"],
    ["大きさ", "高さ25.4×幅24.8×奥行29.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/djenne.jpg",
    width: 1400,
    height: 1120,
    alt: "赤茶色の土でできた人の像。片ひざを立てて両うでで抱き、頭を横にしてひざにのせている。背中には丸いつぶが列になって並ぶ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ニジェール川中流域の作り手",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Seated_Figure_MET_DT1213.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Seated figure」",
    url: "https://www.metmuseum.org/en/art/collection/search/314362",
  },
  points: [
    {
      title: "体のかたち",
      body: "足を胸に引きよせ、頭をひざに落としています。うでと足がからみ合い、ひとつのかたまりになっています。",
      kata: ["comp", "order"],
    },
    {
      title: "二つに見える気持ち",
      body: "美術館は、この姿が、不安でかたくなった体にも、深い祈りに入りこんだ姿にも見えると説明しています。あなたにはどちらに見えますか。",
      kata: ["words"],
    },
    {
      title: "背中のつぶ",
      body: "背中には、つぶと丸が列になって並んでいます。こうした像には、かざりや服、体のしるしが表されています。重い病気のしるしに見えるものもあるとされますが、意味ははっきりしていません。",
      kata: ["icon", "mat"],
    },
  ],
  stories: [
    {
      title: "ジェンネ・ジェノ",
      body: "美術館の解説によると、この像はジェンネ・ジェノという遺跡から出たものです。サハラ砂漠より南のアフリカで、知られているなかで最も古い都市とされています。",
    },
    {
      title: "さかえて、消えた町",
      body: "ジェンネ・ジェノは9世紀にさかえましたが、やがておとろえ、1400年までに人がいなくなりました。",
    },
    {
      title: "わからないこと",
      body: "残っているのは、真ちゅうや鉄の品、土の器、そしてこのような像です。発掘からわかるのは、もとの意味のおおまかな輪郭だけだとされています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "体をひとつのかたまりにまとめた形" },
    { key: "技術", score: 4, why: "土で作った手足の重なり" },
    { key: "希少性", score: 5, why: "13世紀の西アフリカのテラコッタ" },
    { key: "物語", score: 4, why: "消えた都市の手がかり" },
    { key: "影響", score: 3, why: "西アフリカの古い彫刻を知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "idia",
      text: "西アフリカの作品どうし。13世紀の土の像と、16世紀ベニンの象牙の仮面を比べましょう。",
    },
    {
      id: "william",
      text: "土を焼いて作った像どうし。エジプトのカバと、マリの人の像を比べましょう。",
    },
  ],
  kata: ["comp", "order", "words", "icon", "mat"],
  quiz: [
    {
      q: "この像の材料は何ですか。",
      a: "テラコッタ（素焼きの土）",
      why: "13世紀に作られた。",
    },
    {
      q: "像は、どんな姿勢をしていますか。",
      a: "足を胸に引きよせ、頭をひざにのせている",
      why: "不安にも祈りにも見える。",
    },
    {
      q: "この像が出たとされる遺跡は、どこですか。",
      a: "ジェンネ・ジェノ（マリ）",
      why: "1400年までに人がいなくなった。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Seated figure」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/314362",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/314362）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/314362",
    },
  ],
  checkedAt: "2026-12-02",
};
