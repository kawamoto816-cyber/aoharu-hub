import type { ArtWork } from "../types";

// 老人の肖像（ハンス・メムリンク）。基本データはメトロポリタン美術館の公式 API（objects/437055）、内容は作品ページで確認（2026-12-02）。
// 1475年ごろ・油彩・板・26.4×19.4cm（描かれた面25.4×18.4cm）・1913年ベンジャミン・アルトマン遺贈（14.40.648）・
// 作品ページ：かつて、ヒューストン美術館にある老女の肖像と二連画（ディプティク）をなしていた・祈りのための絵の一部ではなく、人生の終わりに近づいた人の姿を残すためのもの＝肖像画の「記念」の役割が大きくなったことを示す・
// 老人を「共感をこめて」描く・メムリンクは1465年にブルッヘに住んでから1494年に亡くなるまで、町でもっとも腕がよく求められた肖像画家。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2013年1月末、サザビーズ（ニューヨーク）「祝福するキリスト」411万4,500ドル、記事の時点でメムリンクの最高額（artdaily）。HENI によると2026年に記録が更新されている。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const OLDMAN: ArtWork = {
  id: "oldman",
  group: "seiyo",
  title: "老人の肖像",
  artist: "ハンス・メムリンク",
  hitokoto:
    "手のひらほどの小さな板に、白髪の老人の静かな顔。人生の終わりが近い人の姿を残すために描かれた肖像。",
  data: [
    ["制作", "1475年ごろ"],
    ["材料", "油彩・板"],
    ["大きさ", "縦26.4×横19.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/oldman.jpg",
    width: 883,
    height: 1200,
    alt: "暗い背景に、白髪で茶色の服の老人の胸から上。少し右を向き、下の端に組んだ手がのぞく",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ハンス・メムリンク",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_an_Old_Man_MET_DP336526.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Portrait of an Old Man」",
    url: "https://www.metmuseum.org/en/art/collection/search/437055",
  },
  points: [
    {
      title: "手のひらほどの板",
      body: "縦26.4cm、横19.4cmの小さな板の絵です。この小さな画面に、しわや白髪、目もとのたるみまで細かく描かれています。",
      kata: ["style"],
    },
    {
      title: "やさしいまなざし",
      body: "美術館は、この老人の描き方を「共感をこめた」ものだと説明しています。少しほほえんでいるようにも見える口もとに注目しましょう。",
      kata: ["icon", "style"],
    },
    {
      title: "画面の下の手",
      body: "画面のいちばん下に、組んだ手が少しだけ見えています。暗い背景の中で、顔と手が明るく浮かび上がります。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "老女と対になった絵",
      body: "この絵は、かつて老女の肖像と2枚1組（二連画）になっていました。老女の絵は今、アメリカのヒューストン美術館にあります。2枚は別々の美術館に分かれています。",
    },
    {
      title: "姿を残すための肖像",
      body: "この2枚は祈りのための絵の一部ではなく、人生の終わりに近づいた2人の姿を残すために描かれました。肖像画が「記念」の役割をもつようになったことを示す例だと美術館は説明しています。",
    },
    {
      title: "ブルッヘいちばんの肖像画家",
      body: "メムリンクは1465年にブルッヘ（今のベルギー）に住み、1494年に亡くなるまで、町でもっとも腕がよく、もっとも求められた肖像画家でした。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "人の姿を残す「記念」の肖像の例",
    },
    { key: "技術", score: 5, why: "小さな板に、しわや髪を細かく描く" },
    { key: "希少性", score: 4, why: "15世紀の板絵で、対の片方" },
    { key: "物語", score: 4, why: "老女の肖像と分かれた二連画" },
    { key: "影響", score: 3, why: "ブルッヘで人気の肖像画家の作品" },
  ],
  price: {
    anchor: {
      title: "祝福するキリスト",
      artist: "ハンス・メムリンク",
      sale: "2013年1月、サザビーズ（ニューヨーク）",
      year: 2013,
      usd: 4_114_500,
      usdLabel: "約411万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Old Masters Week sales bring more than $80 million; record set for Pompeo Girolamo Batoni」",
        url: "https://artdaily.com/news/60505/Sotheby-s-Old-Masters-Week-sales-bring-more-than--80-million--record-set-for-Pompeo-Girolamo-Batoni",
      },
      rule: "① 同じ作者の作品。メムリンクの落札最高額（2013年の記事の時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 3_824,
      viewsNote:
        "基準の作品の記事がないため、作者「ハンス・メムリンク」の記事でくらべた",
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
      id: "jerome",
      text: "同じ15世紀の板の絵。どちらもベンジャミン・アルトマンの遺贈です。イタリアのボッティチェリと、北のブルッヘのメムリンクを比べましょう。",
    },
    {
      id: "grandtour",
      text: "同じ肖像画でも、手のひらほどの胸像と、2.5メートル近い全身像。何を伝えたかったのかを比べましょう。",
    },
  ],
  kata: ["style", "icon", "comp"],
  quiz: [
    {
      q: "この絵は、かつてだれの肖像と2枚1組になっていましたか。",
      a: "老女の肖像",
      why: "今はアメリカのヒューストン美術館にある。",
    },
    {
      q: "この2枚の肖像は、何のために描かれたと考えられていますか。",
      a: "人生の終わりに近づいた人の姿を残すため",
      why: "祈りのための絵の一部ではない。",
    },
    {
      q: "メムリンクが肖像画家として活躍した町はどこですか。",
      a: "ブルッヘ（今のベルギー）",
      why: "1465年から1494年に亡くなるまで住んだ。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Portrait of an Old Man」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437055",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437055）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437055",
    },
  ],
  checkedAt: "2026-12-02",
};
