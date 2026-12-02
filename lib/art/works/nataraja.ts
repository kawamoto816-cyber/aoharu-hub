import type { ArtWork } from "../types";

// 踊るシヴァ神（ナタラージャ）。基本データはメトロポリタン美術館の公式 API（objects/39328）、内容は作品ページと音声ガイド（7961）で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const NATARAJA: ArtWork = {
  id: "nataraja",
  group: "sekai",
  title: "踊るシヴァ神（ナタラージャ）",
  artist: "インド・タミル・ナードゥ（チョーラ朝）",
  hitokoto:
    "炎の輪の中で踊る神。4本の手と足の1つ1つに意味があり、世界を生み、保ち、こわす役目を1つの像で表している。",
  data: [
    ["制作", "11世紀後半ごろ（インド・チョーラ朝）"],
    ["形", "神像 1体"],
    ["材料", "銅の合金"],
    ["大きさ", "高さ68.3cm、直径56.5cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/nataraja.jpg",
    width: 900,
    height: 1200,
    alt: "緑がかった金属の像。炎の飾りがならぶ輪の中で、4本の腕の神が片足を上げて踊る。髪は左右に長くなびき、足の下に小さな人をふんでいる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "インド・タミル・ナードゥの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT240.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Shiva as Lord of Dance (Nataraja)」",
    url: "https://www.metmuseum.org/en/art/collection/search/39328",
  },
  points: [
    {
      title: "4本の手",
      body: "右上の手は小さな太鼓。世界のはじまりの音を出します。左上の手は、世界をほろぼす火。右下の手は「おそれなくてよい」の形。左前の手は、上げた左足を指しています。",
      kata: ["icon", "sym"],
    },
    {
      title: "ふまれている小さな人",
      body: "足の下にいるのは、人を迷わせる「迷い」（無知）を表す小人です。神はそれをふみつけています。",
      kata: ["icon", "sym"],
    },
    {
      title: "なびく髪と、つり合い",
      body: "踊りのいきおいで、髪は左右になびいています。複雑な姿勢はリズムのある動きを感じさせますが、同時に、全体はぴたりとつり合っています。",
      kata: ["comp", "order"],
    },
  ],
  stories: [
    {
      title: "生み、保ち、こわす",
      body: "シヴァ神は、世界を生み出し、保ち、こわす神です。この像は、その3つの役目を1つの姿にまとめています。終わりのない時間の輪という、インドの考え方を表しています。",
    },
    {
      title: "炎の輪",
      body: "神は炎の輪の中で踊っています。音声ガイドは、まわりの炎を、宇宙のへりを表すものと説明しています。",
    },
    {
      title: "チョーラ朝で完成した形",
      body: "踊るシヴァの像は5世紀から彫刻に見られます。世界に知られる今の形は、南インドのチョーラ朝のもとでできあがりました。",
    },
  ],
  values: [
    { key: "革新性", score: 5, why: "3つの役目を1つの像にまとめた発明" },
    { key: "技術", score: 5, why: "動きとつり合いを両立させた金属の像" },
    { key: "希少性", score: 4, why: "チョーラ朝の11世紀の像" },
    { key: "物語", score: 5, why: "手と足の1つ1つに意味がある" },
    { key: "影響", score: 5, why: "世界に知られるシヴァ神の姿" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mathurabuddha",
      text: "同じインドの像。「おそれなくてよい」の手の形は、仏像にもシヴァ神にも出てきます。静かに立つ像と、踊る像を比べましょう。",
    },
    {
      id: "idia",
      text: "小さなしるしに意味をこめた作品どうし。シヴァ神の手の持ち物と、ベニンの仮面の冠の飾りを比べましょう。",
    },
  ],
  kata: ["order", "comp", "icon", "sym", "mat"],
  quiz: [
    {
      q: "右上の手が持っているものは何ですか。",
      a: "小さな太鼓",
      why: "世界のはじまりの音を出す。",
    },
    {
      q: "足の下の小さな人は、何を表していますか。",
      a: "人を迷わせる「迷い」（無知）",
      why: "神がふみつけている。",
    },
    {
      q: "今の形の踊るシヴァ像は、どの王朝のもとでできあがりましたか。",
      a: "チョーラ朝",
      why: "南インドの王朝。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Shiva as Lord of Dance (Nataraja)」（作品ページ・音声ガイド 7961）",
      url: "https://www.metmuseum.org/en/art/collection/search/39328",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/39328）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/39328",
    },
  ],
  checkedAt: "2026-12-02",
};
