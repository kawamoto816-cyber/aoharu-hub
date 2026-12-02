import type { ArtWork } from "../types";

// チャールズ・ルソー・バーニーの肖像（トマス・ゲインズバラ）。基本データはメトロポリタン美術館の公式 API（objects/436431）、内容は作品ページで確認（2026-12-02）。
// 1780年ごろ・油彩・カンヴァス・76.8×63.8cm・1950年 メアリー・スティルマン・ハークネス遺贈（50.145.16）・現在は展示されていない・
// 作品ページ：モデルは有名な音楽学者チャールズ・バーニー博士（1726–1814）の甥で弟子・1770年、子どものころから知っていたバーニー博士の長女エスター（ヘティ）と結婚・
// 作曲家で、名人級の演奏家でもあった・妻と2人でチェンバロを見事に弾いたと伝えられる。音声ガイドなし。楽譜を持つのは画像で確認。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。ゲインズバラ2点目。基準は woodgatherers.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const BURNEY: ArtWork = {
  id: "burney",
  group: "seiyo",
  title: "チャールズ・ルソー・バーニーの肖像",
  artist: "トマス・ゲインズバラ",
  hitokoto:
    "赤い上着で楽譜を手にする若い音楽家。妻と2人でチェンバロを見事に弾いたと伝えられる人。",
  data: [
    ["制作", "1780年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦76.8×横63.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/burney.jpg",
    width: 1004,
    height: 1200,
    alt: "白い髪に赤い上着の男性。胸元にひだのある白い襟。右手で楽譜を持ち、少し横を向く。背景は暗く、右に緑の布",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "トマス・ゲインズバラ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Charles_Rousseau_Burney_(1747%E2%80%931819)_MET_DP162157.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Charles Rousseau Burney (1747–1819)」",
    url: "https://www.metmuseum.org/en/art/collection/search/436431",
  },
  points: [
    {
      title: "手にした楽譜",
      body: "右手に楽譜を持っています。作曲家で演奏家でもあったモデルの仕事を伝える持ち物です。",
      kata: ["icon"],
    },
    {
      title: "赤い上着",
      body: "暗い背景の中で、あざやかな赤い上着と白い襟が目を引きます。",
      kata: ["style", "comp"],
    },
    {
      title: "横を見る目",
      body: "体は正面を向きながら、顔と目は少し横を向いています。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "音楽一家",
      body: "モデルのチャールズ・ルソー・バーニーは、有名な音楽学者チャールズ・バーニー博士の甥で、弟子でした。",
    },
    {
      title: "いとことの結婚",
      body: "1770年、子どものころから知っていたバーニー博士の長女エスター（ヘティ）と結婚しました。",
    },
    {
      title: "2人のチェンバロ",
      body: "作曲家で、名人級の演奏家でもありました。妻と2人でチェンバロを見事に弾いたと伝えられています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "楽譜を持たせて仕事を伝える肖像" },
    { key: "技術", score: 4, why: "赤い上着と白い襟の描き分け" },
    { key: "希少性", score: 3, why: "ゲインズバラの肖像はいくつも残る" },
    { key: "物語", score: 3, why: "音楽一家と、2人のチェンバロ" },
    { key: "影響", score: 3, why: "18世紀イギリスの肖像の1点" },
  ],
  price: {
    anchor: {
      title: "早朝、市場へ",
      artist: "トマス・ゲインズバラ",
      sale: "2019年7月、サザビーズ（ロンドン）",
      year: 2019,
      usd: 10_000_000,
      usdLabel: "約1,000万ドル（記事の金額）",
      source: {
        label:
          "Art & Object「Thomas Gainsborough Painting Sets New World Record for the Artist」",
        url: "https://artandobject.com/news/thomas-gainsborough-painting-sets-new-world-record-artist",
      },
      rule: "① 同じ作者の作品。ゲインズバラの落札最高額（記事の時点）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響4",
      views: 5_477,
      viewsNote:
        "基準の作品の記事がないため、作者「トマス・ゲインズバラ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "woodgatherers",
      text: "同じゲインズバラ。田舎の子どもたちの絵と、音楽家の肖像を比べましょう。",
    },
    {
      id: "grandtour",
      text: "同じ18世紀の肖像。ローマでバトーニが描いた、赤い上着の若者の全身像と比べましょう。",
    },
  ],
  kata: ["icon", "style", "comp"],
  quiz: [
    {
      q: "モデルが右手に持っているものは何ですか。",
      a: "楽譜",
      why: "作曲家で演奏家だった。",
    },
    {
      q: "モデルと妻は、2人でどの楽器を見事に弾いたと伝えられていますか。",
      a: "チェンバロ",
      why: "メトロポリタン美術館の解説より。",
    },
    {
      q: "モデルの先生で、おじでもあった人は何をしていた人ですか。",
      a: "音楽学者",
      why: "チャールズ・バーニー博士。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Charles Rousseau Burney (1747–1819)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436431",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436431）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436431",
    },
  ],
  checkedAt: "2026-12-02",
};
