import type { ArtWork } from "../types";

// ラ・シャトル伯爵夫人（エリザベート＝ルイーズ・ヴィジェ＝ルブラン）。基本データはメトロポリタン美術館の公式 API（objects/437900）、内容は作品ページで確認（2026-12-02）。
// 1789年・油彩・カンヴァス・114.3×87.6cm・1954年ジェシー・ウールワース・ドナヒュー寄贈（54.182）・
// 作品ページ：肖像画では、ファッションと画家の選び方で宮廷の好みをまねることが大事だった・ヴィジェ＝ルブランに何度も描かれたマリー・アントワネットが、この絵に見事に描かれたような簡素な白いモスリンのドレスをはやらせた・
// モデルはルイ15世の側近の高官の娘・新しいポーズは、おそらくイギリスの肖像、とくにロムニーのエマ・ハミルトン像に想を得た・モデルも画家も王室に近い王党派で、フランス革命のときに国外へ逃れた・
// ページの説明文：1778年に、ずっと年上の貴族ラ・シャトル伯爵（ナンセー伯）と結婚。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は madamegrand.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const CHATRE: ArtWork = {
  id: "chatre",
  group: "seiyo",
  title: "ラ・シャトル伯爵夫人",
  artist: "エリザベート＝ルイーズ・ヴィジェ＝ルブラン",
  hitokoto:
    "白いモスリンのドレスに、大きな帽子。王妃がはやらせた服を着て、本を手にくつろぐ伯爵夫人。フランス革命の年の肖像。",
  data: [
    ["制作", "1789年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦114.3×横87.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/chatre.jpg",
    width: 938,
    height: 1200,
    alt: "緑のソファにひじをかけて座る女性。白いドレスに紺の帯、紺のリボンのついた大きな麦わら帽子。手に赤い本",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "エリザベート＝ルイーズ・ヴィジェ＝ルブラン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Comtesse_de_la_Ch%C3%A2tre_(Marie_Charlotte_Louise_Perrette_Agla%C3%A9_Bontemps,_1762%E2%80%931848)_MET_DP320086.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Comtesse de la Châtre」",
    url: "https://www.metmuseum.org/en/art/collection/search/437900",
  },
  points: [
    {
      title: "白いモスリンのドレス",
      body: "簡素な白いモスリン（うすい木綿の布）のドレス。こうした服をはやらせたのは、ヴィジェ＝ルブランに何度も描かれた王妃マリー・アントワネットでした。",
      kata: ["icon", "style"],
    },
    {
      title: "新しいポーズ",
      body: "ソファにひじをかけ、くつろいだ姿。美術館は、このポーズはイギリスの肖像、とくに画家ロムニーが描いたエマ・ハミルトンの肖像に想を得たのだろうと説明しています。",
      kata: ["comp", "compare"],
    },
    {
      title: "宮廷の好み",
      body: "当時の肖像画では、服装や画家の選び方で、宮廷の好みをまねることが大切でした。この絵も、王妃がはやらせた服で描かれています。",
      kata: ["sym"],
    },
  ],
  stories: [
    {
      title: "宮廷の家の娘",
      body: "モデルは、ルイ15世の側近の高官の娘でした。1778年に、ずっと年上の貴族ラ・シャトル伯爵と結婚しています。",
    },
    {
      title: "革命の年に",
      body: "この肖像が描かれた1789年は、フランス革命が始まった年です。モデルも画家も王室に近い王党派で、革命のときにフランスを逃れました。",
    },
    {
      title: "王妃の画家",
      body: "ヴィジェ＝ルブランは、マリー・アントワネットの肖像を何度も描いた画家です。この絵のモデルも、王室に近い人でした。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "イギリスに学んだ、くつろいだ新しいポーズ",
    },
    { key: "技術", score: 5, why: "白いモスリンの布を見事に描く" },
    { key: "希少性", score: 3, why: "宮廷に近い人々の肖像の1点" },
    { key: "物語", score: 4, why: "王妃のファッションと、革命の年" },
    { key: "影響", score: 4, why: "宮廷の好みを伝える肖像" },
  ],
  price: {
    anchor: {
      title: "ムハンマド・ダルヴィーシュ・ハーンの肖像",
      artist: "エリザベート＝ルイーズ・ヴィジェ＝ルブラン",
      sale: "2019年1月、サザビーズ（ニューヨーク）",
      year: 2019,
      usd: 7_200_000,
      usdLabel: "約720万ドル",
      source: {
        label:
          "artnet News（2019年のサザビーズ「The Female Triumphant」の記事。画家のそれまでの最高額150万ドルを大きく超えたと報道）",
        url: "https://news.artnet.com/market/the-female-triumphant-sothebys-1456210",
      },
      rule: "① 同じ作者の作品。ヴィジェ＝ルブランの落札最高額（2019年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 29_324,
      viewsNote:
        "基準の作品の記事の中身を確かめていないため、作者「エリザベート＝ルイーズ・ヴィジェ＝ルブラン」の記事でくらべた",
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
      id: "madamegrand",
      text: "同じヴィジェ＝ルブランの6年前の肖像。目を上げたグラン夫人と、くつろぐ伯爵夫人を比べましょう。",
    },
    {
      id: "conch",
      text: "同じ王妃マリー・アントワネットに支えられた女性画家ヴァライエ＝コステル。肖像画と静物画です。",
    },
  ],
  kata: ["icon", "style", "comp", "compare", "sym"],
  quiz: [
    {
      q: "白いモスリンのドレスをはやらせたのはだれですか。",
      a: "王妃マリー・アントワネット",
      why: "ヴィジェ＝ルブランに何度も描かれた。",
    },
    {
      q: "この肖像のポーズは、どこの国の肖像に想を得たと考えられていますか。",
      a: "イギリス",
      why: "とくにロムニーのエマ・ハミルトン像。",
    },
    {
      q: "モデルと画家は、フランス革命のときどうしましたか。",
      a: "フランスを逃れた",
      why: "どちらも王室に近い王党派だった。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Comtesse de la Châtre」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437900",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437900）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437900",
    },
  ],
  checkedAt: "2026-12-02",
};
