import type { NobelLaureate } from "../types";

// アンドレ・クルナン（1956年 生理学・医学賞、3分の1。フォルスマン、リチャーズとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1956年の summary）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。戦争のこと、家族が亡くなったことは書かない。
// フォルスマンが自分の体で試したことは、facts の1文だけを短く書く。
// 写真は1956年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン）。

export const COURNAND: NobelLaureate = {
  id: "cournand",
  group: "world",
  name: "アンドレ・クルナン",
  reading: "あんどれ・くるなん",
  nameEn: "André Frédéric Cournand",
  year: 1956,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning heart catheterization and pathological changes in the circulatory system",
  motivationJa:
    "心臓カテーテル法と、血液の通り道（循環系）の病気による変化についての発見に対して（フォルスマン、リチャーズとともに）",
  living: false,
  hitokoto:
    "細い管（カテーテル）を血管から心臓まで入れて、心臓から肺へ向かう血の圧力や酸素の量を、はじめて測れるようにした人。",
  photo: {
    src: "/media/nobel/cournand.jpg",
    width: 280,
    height: 396,
    alt: "ほおに手をあてた男性の白黒の肖像写真",
    caption: "アンドレ・クルナン（1956年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Andr%C3%A9_Fr%C3%A9d%C3%A9ric_Cournand_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1895年9月24日、フランスのパリ"],
    ["亡くなった日", "1988年2月19日"],
    [
      "受賞",
      "1956年 ノーベル生理学・医学賞（フォルスマン、リチャーズとともに。3分の1）",
    ],
    [
      "受賞のときの所属",
      "コロンビア大学 ベルビュー病院 心肺研究室（アメリカ）",
    ],
    ["学び", "1930年 パリ大学医学部で医学博士"],
    [
      "しごと",
      "1930年 ニューヨークのベルビュー病院、1941年 アメリカの国籍をとる、1951年 コロンビア大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1929年、フォルスマンは細い管（カテーテル）を自分の心臓に入れることに成功した。けれども、このような研究を続けることには、大きなためらいがあった。",
      fig: "cournand-question",
    },
    {
      title: "どう考えたか",
      body: "クルナンは1930年から、リチャーズといっしょに、呼吸と、心臓・肺のはたらきを研究した。そして、カテーテルを使って心臓の中を調べる方法を確かなものにしようとした。",
      fig: "cournand-catheter",
    },
    {
      title: "どう確かめられたか",
      body: "1941年から、2人は一連の研究を発表した。心臓の上の部屋までカテーテルがとどくので、心臓から肺へ向かう血の圧力や酸素の量を測れるようになった。それまでは、できなかったことだ。",
      fig: "cournand-measure",
    },
  ],
  stories: [
    {
      title: "文学と科学の両方を学ぶ",
      body: "パリのソルボンヌで、1913年に文学部の学位を、1914年に物理・化学・生物の修了証をとった。",
    },
    {
      title: "スポーツと山登り",
      body: "若いころはサッカーとテニスが大好きで、高い山の登山もはじめた。フランスとアメリカの山岳会の会員だった。",
    },
    {
      title: "アメリカで研究を続ける",
      body: "1930年、ニューヨークのベルビュー病院に来て、リチャーズとの研究にさそわれたことから、アメリカに住むことを決めた。1941年にアメリカの国籍をとった。",
    },
  ],
  impact: {
    lead: "心臓カテーテル法で、心臓と肺のはたらきを体の中から測れるようにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "研究の発表",
        value: "1941年から",
        note: "心臓カテーテル法を確かなものにする一連の研究を発表した。",
        source: {
          label: "NobelPrize.org「André F. Cournand – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1956/cournand/facts/",
        },
      },
      {
        label: "測れるようになったもの",
        value: "血の圧力・酸素の量",
        note: "心臓から肺へ向かうとちゅうの血の圧力と酸素の量を測れるようになった。",
        source: {
          label: "NobelPrize.org「André F. Cournand – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1956/cournand/facts/",
        },
      },
    ],
    moneyNote:
      "心臓カテーテル法の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（心臓と血液の循環）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・循環と呼吸）", href: "/learn/ko-rika" },
    { label: "エイントホーフェン（心電図）", href: "/learn/nobel/einthoven" },
    { label: "クローグ（毛細血管）", href: "/learn/nobel/krogh" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1956」",
      url: "https://www.nobelprize.org/prizes/medicine/1956/summary/",
    },
    {
      label: "NobelPrize.org「André F. Cournand – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1956/cournand/facts/",
    },
    {
      label: "NobelPrize.org「André F. Cournand – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1956/cournand/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
