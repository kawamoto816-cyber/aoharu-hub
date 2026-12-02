import type { ArtWork } from "../types";

// 戦士と従者の飾り板。基本データはメトロポリタン美術館の公式 API（objects/316393）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。1897年の出来事は作品ページの共通の解説で確認。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const BENINPLAQUE: ArtWork = {
  id: "beninplaque",
  group: "sekai",
  title: "戦士と従者の飾り板",
  artist: "イグン・エロンムウォン（ベニンの真鍮鋳造の職人組合）",
  hitokoto:
    "まん中に大きな戦士の長、まわりに小さな従者。王宮の柱をおおった真鍮の板。",
  data: [
    ["制作", "1540〜70年ごろ（ベニン王国の宮廷、今のナイジェリア）"],
    ["形", "飾り板（浮き彫り）"],
    ["材料", "真鍮"],
    ["大きさ", "縦47.6×横38.1×厚さ10.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/beninplaque.jpg",
    width: 960,
    height: 1200,
    alt: "真鍮の四角い板に、人物が浮き彫りで表されている。まん中に大きく、刀を持ち首飾りをつけた戦士。両側に盾と槍を持つ兵士、上と下に小さな従者",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "イグン・エロンムウォンの職人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Plaque-_Warrior_and_Attendants_MET_DT1231.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Plaque with Warrior and Attendants」",
    url: "https://www.metmuseum.org/en/art/collection/search/316393",
  },
  points: [
    {
      title: "大きさで表す身分",
      body: "人物の大きさは、身分の高さで決まっています。美術館はこれを「身分による大きさ」の決まりと説明しています。まん中の戦士の長がいちばん大きく、両側に身分の低い兵士が並びます。",
      kata: ["comp", "order"],
    },
    {
      title: "豹のしるし",
      body: "戦士の体には豹の斑点の形の傷あとのもようがあり、首には豹の歯の首飾りをつけています。豹は、ベニンの王の力を表す大切なしるしの一つです。",
      kata: ["icon", "sym"],
    },
    {
      title: "従者の持ち物",
      body: "まわりの従者は、戦士をあおぐうちわ、到着を知らせるラッパ、王へのお供えのコーラの実を入れた箱を持っています。",
      kata: ["icon", "order"],
    },
  ],
  stories: [
    {
      title: "王宮の柱",
      body: "16〜17世紀、ベニン・シティの王宮の外側を飾るために、四角い真鍮の板がたくさん作られました。17世紀のオランダ人ダッパーは、木の柱が真鍮の板でおおわれていたと書いています。",
    },
    {
      title: "人より身分",
      body: "作り手は、一人ひとりの顔かたちよりも、身分や位を伝えることを大切にしました。",
    },
    {
      title: "1897年",
      body: "1897年、イギリスがベニン王国の都に攻めこみました。王オヴォンラムウェンはカラバルに追放され、兵士たちが王宮の品を奪いました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "身分を人物の大きさで表す決まり" },
    { key: "技術", score: 5, why: "真鍮で鋳た細かな浮き彫り" },
    { key: "希少性", score: 4, why: "王宮の柱を飾った16世紀の板" },
    { key: "物語", score: 5, why: "王宮の美術と1897年の出来事" },
    { key: "影響", score: 4, why: "王宮を飾った一連の板の一つ" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "idia",
      text: "ベニン王国の宮廷の作品どうし。象牙の仮面と、真鍮の飾り板を比べましょう。",
    },
    {
      id: "lamassu",
      text: "宮殿を飾った作品どうし。アッシリアの門の像と、ベニンの柱の板を比べましょう。",
    },
  ],
  kata: ["comp", "order", "icon", "sym", "mat"],
  quiz: [
    {
      q: "人物の大きさは、何で決まっていますか。",
      a: "身分の高さ",
      why: "まん中の戦士の長がいちばん大きい。",
    },
    {
      q: "豹は、ベニンで何を表すしるしですか。",
      a: "王の力",
      why: "戦士は豹の歯の首飾りをつけている。",
    },
    {
      q: "この板はもともとどこを飾っていましたか。",
      a: "ベニン・シティの王宮の柱",
      why: "17世紀のオランダ人が書き残している。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Plaque with Warrior and Attendants」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/316393",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/316393）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/316393",
    },
  ],
  checkedAt: "2026-12-02",
};
