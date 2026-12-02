import type { ArtWork } from "../types";

// 玉座の王の浮き彫り。基本データはメトロポリタン美術館の公式 API（objects/313240）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MAYARELIEF: ArtWork = {
  id: "mayarelief",
  group: "sekai",
  title: "玉座の王の浮き彫り",
  artist: "チャカルテ（マヤの彫刻家）",
  hitokoto:
    "玉座の王に、地方の支配者がかぶりものをさしだす。彫った人の名前までわかる、マヤの石の浮き彫り。",
  data: [
    ["制作", "770年（マヤ、グアテマラのラ・パサディタ）"],
    ["形", "浮き彫り（入口の上の横石と考えられる）"],
    ["材料", "石灰岩、顔料"],
    ["大きさ", "縦88.9×横87.6×厚さ7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/mayarelief.jpg",
    width: 1188,
    height: 1200,
    alt: "赤みのある四角い石の浮き彫り。右に玉座に座る王、左に羽かざりの人物たちが立ち、かぶりものをさしだしている。左上と右上に文字が彫られている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "チャカルテ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Relief_with_Enthroned_Ruler_MET_DP104826.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Relief with enthroned ruler」",
    url: "https://www.metmuseum.org/en/art/collection/search/313240",
  },
  points: [
    {
      title: "残った色",
      body: "表面には顔料がたくさん残っています。赤、黄だいだい、青緑の色を探しましょう。",
      kata: ["color", "mat"],
    },
    {
      title: "玉座の王とさしだす人",
      body: "右の玉座に座るのがヤシュチランの王、盾ジャガー4世です。左から、ラ・パサディタの支配者ティロームが、かぶりものをさしだしています。",
      kata: ["order", "comp"],
    },
    {
      title: "文字",
      body: "石の上のほうには、マヤの文字が彫られています。絵と文字がいっしょになっています。",
      kata: ["words", "icon"],
    },
  ],
  stories: [
    {
      title: "入口の上の石",
      body: "この石は、グアテマラ北部のラ・パサディタで、入口の上にわたした横石（まぐさ）だったと考えられています。",
    },
    {
      title: "二つの王国のあいだ",
      body: "8世紀のラ・パサディタは、ヤシュチランとピエドラス・ネグラスという二つの大きな王国の力争いにはさまれていました。ヤシュチランの王は、地方の味方と儀式をする場面を彫らせました。",
    },
    {
      title: "名前を残した彫刻家",
      body: "この石を彫ったのはチャカルテという彫刻家で、名前を残しています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "王と地方の支配者の関係を一つの場面に" },
    { key: "技術", score: 5, why: "細かな羽かざりや衣の浮き彫り" },
    { key: "希少性", score: 5, why: "顔料がたくさん残るマヤの石" },
    { key: "物語", score: 5, why: "二つの王国にはさまれた町の物語" },
    { key: "影響", score: 4, why: "名前のわかるマヤの彫刻家の作" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "beninplaque",
      text: "王の宮廷の浮き彫りどうし。ベニンの真鍮の板と、マヤの石の板を比べましょう。",
    },
    {
      id: "olmec",
      text: "メソアメリカの作品どうし。オルメカの土の像と、マヤの石の浮き彫りを比べましょう。",
    },
  ],
  kata: ["color", "mat", "order", "comp", "words", "icon"],
  quiz: [
    {
      q: "玉座に座っているのはだれですか。",
      a: "ヤシュチランの王、盾ジャガー4世",
      why: "左から地方の支配者がかぶりものをさしだす。",
    },
    {
      q: "この石は、もとは建物のどこにあったと考えられていますか。",
      a: "入口の上の横石",
      why: "ラ・パサディタの建物。",
    },
    {
      q: "この浮き彫りを彫った人の名前は何ですか。",
      a: "チャカルテ",
      why: "名前を残した彫刻家。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Relief with enthroned ruler」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/313240",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/313240）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/313240",
    },
  ],
  checkedAt: "2026-12-02",
};
