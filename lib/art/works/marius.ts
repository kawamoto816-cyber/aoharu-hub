import type { ArtWork } from "../types";

// マリウスの凱旋（ジョヴァンニ・バッティスタ・ティエポロ）。基本データはメトロポリタン美術館の公式 API（objects/437788）、内容は作品ページで確認（2026-12-02）。
// 1729年・油彩・カンヴァス・558.8×326.7cm（変形の画面）・1965年ロジャーズ基金で購入（65.183.1）・
// 作品ページ：1725〜29年に、古代ローマの戦いの勝利を歴史の記録から描いた連作の1点・ヴェネツィアの外交と軍事の一族の邸宅で、一種の「政治の劇場」の役割をした・
// 紀元前104年、ローマの将軍マリウスの凱旋行列。戦車から立ち上がるマリウス、その前を鎖につながれたアフリカの王ユグルタが歩き、画面の中心を占める・捕虜や戦利品（彫刻・金属器・じゅうたん）も行進・
// 頭上の旗に記録の一節「ローマの人々は、鎖を負ったユグルタを見る」・そびえる縦長の画面から主題があふれ出す大胆な構図・左端に自画像を描きこんだ・音声ガイド5092は文字起こしなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2020年1月30日ごろ、サザビーズ（ニューヨーク）「ロザリオの聖母と天使たち」1,734万9,000ドル、ティエポロの最高額（artdaily）。CPI 2020 は BLS の表（258.811）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const MARIUS: ArtWork = {
  id: "marius",
  group: "seiyo",
  title: "マリウスの凱旋",
  artist: "ジョヴァンニ・バッティスタ・ティエポロ",
  hitokoto:
    "高さ5メートルをこえる縦長の画面に、古代ローマの勝利の行列があふれ出す。邸宅をかざった「政治の劇場」の一枚。",
  data: [
    ["制作", "1729年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦558.8×横326.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/marius.jpg",
    width: 705,
    height: 1200,
    alt: "上が山形になった縦長の画面。旗や軍旗が並ぶ空の下、戦車の上に将軍、手前に赤いマントの兵士、行列の人々や白い彫刻。上の旗に文字",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジョヴァンニ・バッティスタ・ティエポロ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Triumph_of_Marius_MET_DT9353.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Triumph of Marius」",
    url: "https://www.metmuseum.org/en/art/collection/search/437788",
  },
  points: [
    {
      title: "あふれ出す行列",
      body: "高さ5メートルをこえる縦長の画面。美術館は、そびえる画面から主題があふれ出すように描いた大胆な構図だと説明しています。",
      kata: ["comp", "order"],
    },
    {
      title: "頭上の旗の文字",
      body: "いちばん上の旗には、古代の記録の一節「ローマの人々は、鎖を負ったユグルタを見る」が書かれています。絵の中の文字が、場面を説明しています。",
      kata: ["sym", "icon"],
    },
    {
      title: "画家の自画像",
      body: "ティエポロは、画面の左端に自分の顔を描きこみました。大勢の人物の中から、画家をさがしてみましょう。",
      kata: ["icon"],
    },
  ],
  stories: [
    {
      title: "紀元前104年の凱旋",
      body: "ローマの将軍マリウスが、アフリカの王ユグルタに勝ち、ローマで凱旋の行列を行った場面です。戦車の上にマリウス、その前を鎖につながれたユグルタが歩きます。捕虜や、彫刻・金属器・じゅうたんなどの戦利品も行進しました。",
    },
    {
      title: "邸宅の「政治の劇場」",
      body: "この絵は、1725〜29年に古代ローマの戦いの勝利を描いた連作の1点です。ヴェネツィアで外交と軍事にたずさわった一族の邸宅にかざられ、一種の「政治の劇場」の役割をしたと美術館は説明しています。",
    },
    {
      title: "勝者と敗者",
      body: "美術館は、画面の中心を占めるのは、負けて鎖につながれたユグルタだと書いています。勝利をたたえる絵の中で、だれが中心に描かれているかを考えてみましょう。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "縦長の大画面から行列があふれる大胆な構図",
    },
    { key: "技術", score: 4, why: "大勢の人物と旗、空を明るい色でまとめる" },
    {
      key: "希少性",
      score: 4,
      why: "邸宅のための連作の1点で、5メートルをこえる",
    },
    { key: "物語", score: 4, why: "古代ローマの凱旋と、邸宅の政治の劇場" },
    { key: "影響", score: 4, why: "18世紀ヴェネツィアを代表する画家の大作" },
  ],
  price: {
    anchor: {
      title: "ロザリオの聖母と天使たち",
      artist: "ジョヴァンニ・バッティスタ・ティエポロ",
      sale: "2020年1月、サザビーズ（ニューヨーク）",
      year: 2020,
      usd: 17_349_000,
      usdLabel: "約1,735万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Masters Week kicks off with record-setting sales for Tiepolo, Mantegna & more」",
        url: "https://artdaily.com/news/120529/Sotheby-s-Masters-Week-kicks-off-with-record-setting-sales-for-Tiepolo--Mantegna---more",
      },
      rule: "① 同じ作者の作品。ティエポロの落札最高額（記事の時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 5_543,
      viewsNote:
        "基準の作品の記事がないため、作者「ジョヴァンニ・バッティスタ・ティエポロ」の記事でくらべた",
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
      id: "sanmarco",
      text: "同じ18世紀ヴェネツィアの画家。カナレットの街の景色と、ティエポロの歴史の大画面を比べましょう。",
    },
    {
      id: "adonis",
      text: "同じヴェネツィアの画家ティツィアーノ。16世紀の神話の絵と、18世紀の歴史の絵です。",
    },
  ],
  kata: ["comp", "order", "sym", "icon"],
  quiz: [
    {
      q: "この絵の上の旗には、どんな言葉が書かれていますか。",
      a: "「ローマの人々は、鎖を負ったユグルタを見る」",
      why: "古代の歴史の記録からの一節。",
    },
    {
      q: "ティエポロは、自分の顔を画面のどこに描きこみましたか。",
      a: "左端",
      why: "美術館の説明にある。",
    },
    {
      q: "この連作がかざられた邸宅で、絵はどんな役割をしたと説明されていますか。",
      a: "一種の「政治の劇場」",
      why: "外交と軍事にたずさわった一族の邸宅だった。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「The Triumph of Marius」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437788",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437788）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437788",
    },
  ],
  checkedAt: "2026-12-02",
};
