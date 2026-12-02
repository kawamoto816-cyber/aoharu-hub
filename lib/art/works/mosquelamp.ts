import type { ArtWork } from "../types";

// スルタン・バルクークのモスク・ランプ。基本データはメトロポリタン美術館の公式 API（objects/447004）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MOSQUELAMP: ArtWork = {
  id: "mosquelamp",
  group: "sekai",
  title: "スルタン・バルクークのモスク・ランプ",
  artist: "マムルーク朝（エジプトかシリア）",
  hitokoto:
    "ガラスに青いエナメルと金。スルタンにささげられた、モスクを照らすランプ。",
  data: [
    ["制作", "1382〜99年ごろ（エジプトかシリア、マムルーク朝）"],
    ["形", "モスク・ランプ"],
    ["材料", "吹きガラス。足と取っ手をつけ、エナメルと金でかざった"],
    ["大きさ", "高さ37.1cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/mosquelamp.jpg",
    width: 988,
    height: 1200,
    alt: "首が広がった花びんのような形のガラスのランプ。青いエナメルで大きな文字の帯が描かれ、胴に小さな取っ手がいくつもつき、首に丸い紋章がある",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "マムルーク朝のガラス職人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Mosque_Lamp_of_Sultan_Barquq_MET_DP123180.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Mosque Lamp of Sultan Barquq」",
    url: "https://www.metmuseum.org/en/art/collection/search/447004",
  },
  points: [
    {
      title: "大きな文字の帯",
      body: "胴には、青い地に大きな文字の帯がめぐっています。文字そのものが、かざりになっています。",
      kata: ["words", "comp"],
    },
    {
      title: "丸い紋章",
      body: "首と胴には丸い紋章があります。この時代のスルタンが使った、文字で作る種類の紋章です。",
      kata: ["icon", "sym"],
    },
    {
      title: "器の下側まで",
      body: "この時代までに、ガラス職人は器の下側にエナメルをつけるむずかしさを解決していました。足もとの文様も見ましょう。",
      kata: ["mat", "order"],
    },
  ],
  stories: [
    {
      title: "スルタン・バルクーク",
      body: "このランプは、スルタン・バルクーク（在位1382〜89年、1390〜99年）にささげられたものです。",
    },
    {
      title: "もっと大きく",
      body: "14世紀の終わりには、ガラス職人はさらに大きな器を作ろうと工夫を続けていました。このランプの大胆なデザインがそれを示しています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "器の下側までエナメルでかざる" },
    { key: "技術", score: 5, why: "吹きガラスにエナメルと金" },
    { key: "希少性", score: 4, why: "14世紀末のスルタンのランプ" },
    { key: "物語", score: 3, why: "スルタンへのささげもの" },
    { key: "影響", score: 4, why: "マムルーク朝のガラスを知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mihrab",
      text: "イスラームの祈りの場の作品どうし。タイルのミフラーブと、ガラスのランプを比べましょう。",
    },
    {
      id: "tughra",
      text: "スルタンのしるしどうし。オスマン朝の花押と、マムルーク朝の紋章を比べましょう。",
    },
  ],
  kata: ["words", "comp", "icon", "sym", "mat", "kogei"],
  quiz: [
    {
      q: "このランプはだれにささげられましたか。",
      a: "スルタン・バルクーク",
      why: "在位1382〜89年、1390〜99年。",
    },
    {
      q: "材料は何ですか。",
      a: "ガラス（エナメルと金でかざる）",
      why: "吹きガラスで作った。",
    },
    {
      q: "丸い紋章は、何で作られていますか。",
      a: "文字",
      why: "この時代のスルタンが使った種類。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Mosque Lamp of Sultan Barquq」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/447004",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/447004）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/447004",
    },
  ],
  checkedAt: "2026-12-02",
};
