import type { ArtWork } from "../types";

// ミラノ大司教フィリッポ・アルキント（ティツィアーノ）。基本データはメトロポリタン美術館の公式 API（objects/437823）、内容は作品ページで確認（2026-12-02）。
// 1550年代半ば・油彩・カンヴァス・118.1×94cm・1913年ベンジャミン・アルトマン遺贈（14.40.650）・
// 作品ページ：ミラノ出身の力をもつカトリックの聖職者で、トレント公会議に参加し、異端と熱心に戦った・本を手に眉を寄せ、意志の強い知的な人物・
// 白い衣と深紅のモゼッタ（肩かけ）の質感を、生き生きした筆で描く・ヴェネツィアの教皇大使だったときに描いた・のちにミラノ大司教に任命されたが、地元の教会の人々が町に入れないようはかり、亡命先で亡くなった・
// ページの説明文：1553年に教皇ユリウス3世がヴェネツィアに教皇大使として送り、1556年まで住んだ・1863年までミラノの一族のもとにあった。音声ガイド5077・5078（文字起こしなし）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は adonis.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const ARCHINTO: ArtWork = {
  id: "archinto",
  group: "seiyo",
  title: "ミラノ大司教フィリッポ・アルキント",
  artist: "ティツィアーノ・ヴェチェッリオ",
  hitokoto:
    "本を手に、眉を寄せた白いひげの聖職者。ティツィアーノが、白い衣と深紅の肩かけを生き生きした筆で描いた肖像。",
  data: [
    ["制作", "1550年代半ば"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦118.1×横94cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/archinto.jpg",
    width: 950,
    height: 1200,
    alt: "暗い背景に、白いひげの年配の男性が椅子に座る。白い衣に暗い色の肩かけ、手に赤い表紙の本",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ティツィアーノ・ヴェチェッリオ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Filippo_Archinto_(born_about_1500,_died_1558),_Archbishop_of_Milan_MET_DT5147.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Filippo Archinto, Archbishop of Milan」",
    url: "https://www.metmuseum.org/en/art/collection/search/437823",
  },
  points: [
    {
      title: "寄せた眉",
      body: "本を手に、眉を寄せた表情。美術館は、意志が強く知的な人物として描かれていると説明しています。",
      kata: ["icon"],
    },
    {
      title: "白い衣と深紅の肩かけ",
      body: "白い衣と、深紅のモゼッタ（聖職者の肩かけ）。ティツィアーノは、布の質感を生き生きした筆づかいで描き分けました。",
      kata: ["style"],
    },
    {
      title: "手もとの本",
      body: "手には本を持っています。手の表情にも注目しましょう。",
      kata: ["icon", "comp"],
    },
  ],
  stories: [
    {
      title: "異端と戦った聖職者",
      body: "アルキントはミラノ出身の力をもつカトリックの聖職者で、トレント公会議に参加し、教会が異端とみなした考えと熱心に戦いました。",
    },
    {
      title: "ヴェネツィアの教皇大使",
      body: "1553年、教皇ユリウス3世はアルキントを教皇大使としてヴェネツィアへ送りました。ティツィアーノはそのころ、この肖像を描いています。",
    },
    {
      title: "町に入れなかった大司教",
      body: "アルキントはのちにミラノ大司教に任命されました。ところが地元の教会の人々が町に入れないようにはかり、アルキントは亡命先で亡くなりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "表情と筆づかいで人物の内面を表した",
    },
    { key: "技術", score: 5, why: "白い衣と深紅の肩かけの質感" },
    { key: "希少性", score: 4, why: "1550年代のティツィアーノの肖像" },
    { key: "物語", score: 4, why: "教皇大使と、町に入れなかった大司教" },
    { key: "影響", score: 4, why: "トレント公会議の時代の聖職者を伝える" },
  ],
  price: {
    anchor: {
      title: "エジプトへの逃避途上の休息",
      artist: "ティツィアーノ・ヴェチェッリオ",
      sale: "2024年7月、クリスティーズ（ロンドン）",
      year: 2024,
      usd: 22_180_000,
      usdLabel: "約2,218万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "HENI「Titian Sells For $22.18M, New Auction Record for Italian Old Master」（2024年）",
        url: "https://heni.com/news/article/auction-record-set-for-titian-2024-07-02",
      },
      rule: "① 同じ作者の作品。ティツィアーノの落札最高額（2024年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 23_848,
      viewsNote:
        "基準の作品の記事がないため、作者「ティツィアーノ・ヴェチェッリオ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "日本語版 Wikipedia の記事の中身をこの絵のものと確かめていないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "adonis",
      text: "同じティツィアーノの1550年代の作品。神話の場面と、実在の聖職者の肖像を比べましょう。",
    },
    {
      id: "cardinal",
      text: "ティツィアーノの肖像を知っていたエル・グレコが描いた、赤い衣の聖職者。2つの肖像を比べましょう。",
    },
  ],
  kata: ["icon", "style", "comp"],
  quiz: [
    {
      q: "アルキントが参加した、カトリック教会の大きな会議は何ですか。",
      a: "トレント公会議",
      why: "異端と熱心に戦った。",
    },
    {
      q: "ティツィアーノがこの肖像を描いたころ、アルキントはどこで何の役についていましたか。",
      a: "ヴェネツィアで教皇大使",
      why: "1553年に教皇ユリウス3世が送った。",
    },
    {
      q: "アルキントは、ミラノ大司教になったあと、どうなりましたか。",
      a: "町に入れず、亡命先で亡くなった",
      why: "地元の教会の人々がはかった。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Filippo Archinto, Archbishop of Milan」（作品ページ・音声ガイド 5077・5078）",
      url: "https://www.metmuseum.org/en/art/collection/search/437823",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437823）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437823",
    },
  ],
  checkedAt: "2026-12-02",
};
