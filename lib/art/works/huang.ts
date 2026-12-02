import type { ArtWork } from "../types";

// 廉頗藺相如伝。基本データはメトロポリタン美術館の公式 API（objects/39918）、内容は作品ページと音声ガイド7450で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド7450は文字起こしなし。画像は巻物の一部。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const HUANG: ArtWork = {
  id: "huang",
  group: "sekai",
  title: "廉頗藺相如伝",
  reading: "れんぱりんしょうじょでん",
  artist: "黄庭堅",
  hitokoto:
    "長さ18メートル、約1200字の草書。二人の役人の争いを書き写し、とちゅうでぷつりと終わる巻物。",
  data: [
    ["制作", "1095年ごろ（中国・北宋）"],
    ["形", "巻物（書）"],
    ["材料", "紙に墨"],
    ["大きさ", "縦33.7×長さ1840.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/huang.jpg",
    width: 1400,
    height: 652,
    alt: "横長の紙に、墨で書いたくずした漢字が縦に並ぶ。線は長くのび、大きく曲がる。ところどころに赤い印",
    note: "長い巻物の一部分です。",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "黄庭堅",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E5%AE%8B_%E9%BB%83%E5%BA%AD%E5%A0%85_%E8%8D%89%E6%9B%B8%E5%BB%89%E9%A0%97%E8%97%BA%E7%9B%B8%E5%A6%82%E5%82%B3_%E5%8D%B7-Biographies_of_Lian_Po_and_Lin_Xiangru_MET_DP153769.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Biographies of Lian Po and Lin Xiangru」",
    url: "https://www.metmuseum.org/en/art/collection/search/39918",
  },
  points: [
    {
      title: "のびる線",
      body: "くずした字（草書）の線が、長くのびて大きく曲がります。一本の線を、始まりから終わりまで目でたどりましょう。",
      kata: ["style", "order"],
    },
    {
      title: "自然に書く",
      body: "黄庭堅は、書は自然で、自分を表すものであるべきだと考えていました。",
      kata: ["style", "words"],
    },
    {
      title: "赤い印",
      body: "ところどころに赤い印がおされています。墨の黒と印の赤を見くらべましょう。",
      kata: ["color", "icon"],
    },
  ],
  stories: [
    {
      title: "詩人で書家で禅の修行者",
      body: "黄庭堅は、詩人であり、書家であり、禅の修行者でもありました。",
    },
    {
      title: "二人の役人の争い",
      body: "この巻物は、名高い将軍の廉頗と、役人の藺相如の争いの話を書き写したものです。約1200字の、草書の傑作とされています。",
    },
    {
      title: "とちゅうで終わる",
      body: "書き写しは、藺相如の「二頭の虎が争えば、一頭は死ぬ」という言葉でぷつりと終わります。宋の政治の争いのなかで読むと、黄庭堅自身が1094年に都を追われた、仲間争いへの強い批判になる、と美術館は説明しています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "自然に自分を表す書" },
    { key: "技術", score: 5, why: "長くのびる草書の線" },
    { key: "希少性", score: 5, why: "約1200字の長い巻物" },
    { key: "物語", score: 5, why: "二人の争いと、作者自身の境遇" },
    { key: "影響", score: 4, why: "北宋の書を知る大切な例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mifu",
      text: "同じころの北宋の書どうし。米芾の書と、黄庭堅の書を比べましょう。",
    },
    {
      id: "gachou",
      text: "書の名人にかかわる作品どうし。王羲之を描いた絵と、黄庭堅の書を比べましょう。",
    },
  ],
  kata: ["style", "order", "words", "color", "icon"],
  quiz: [
    {
      q: "この巻物には約何字が書かれていますか。",
      a: "約1200字",
      why: "長さは約18メートル。",
    },
    {
      q: "書き写しは、だれの言葉で終わりますか。",
      a: "藺相如",
      why: "「二頭の虎が争えば、一頭は死ぬ」。",
    },
    {
      q: "黄庭堅は、書はどうあるべきだと考えましたか。",
      a: "自然で、自分を表すもの",
      why: "詩人・書家・禅の修行者。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Biographies of Lian Po and Lin Xiangru」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/39918",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/39918）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/39918",
    },
  ],
  checkedAt: "2026-12-02",
};
