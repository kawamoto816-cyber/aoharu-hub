import type { ArtWork } from "../types";

// タヒチの風景（ポール・ゴーギャン）。基本データはメトロポリタン美術館の公式 API（objects/436451）、内容は作品ページで確認（2026-12-02）。
// 1892年・油彩・カンヴァス・64.5×47.3cm・1939年匿名寄贈（39.182）・
// 作品ページ：かつて作者が疑われたが、洗浄と再調査で、ゴーギャンが最初のタヒチ滞在中に描いた風景画の1つと確かめられた・熱帯の緑の中の小さな人物と小屋・
// 絵の中の2人と馬に関係する素描があり、土地の細部への目を示す・メトロポリタン美術館に入った最初のゴーギャンの絵（1939年の寄贈）。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は iaorana.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const TAHITIANLANDSCAPE: ArtWork = {
  id: "tahitianlandscape",
  group: "seiyo",
  title: "タヒチの風景",
  artist: "ポール・ゴーギャン",
  hitokoto:
    "山と熱帯の木々の下、並んで歩く2人と草を食む馬。一時は作者が疑われた、ゴーギャンの最初のタヒチ滞在の風景画。",
  data: [
    ["制作", "1892年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦64.5×横47.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/tahitianlandscape.jpg",
    width: 891,
    height: 1200,
    alt: "雲のかかる山と茂る木々の下、左手前に並んで立つ2人、まん中に草を食む茶色の馬。足もとに赤や黄色の地面",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ポール・ゴーギャン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tahitian_Landscape_MET_DT1955.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Tahitian Landscape」",
    url: "https://www.metmuseum.org/en/art/collection/search/436451",
  },
  points: [
    {
      title: "2人と馬",
      body: "左手前に並ぶ2人と、まん中で草を食む馬。この2人と馬には、関係する素描が残っています。ゴーギャンが土地の細かなようすをよく見ていたことがわかります。",
      kata: ["icon", "place"],
    },
    {
      title: "熱帯の緑",
      body: "茂る木々と、雲のかかる山。熱帯の緑の中に、小さな人物と小屋が描かれています。",
      kata: ["place", "comp"],
    },
    {
      title: "色の地面",
      body: "手前の地面は、赤や黄色、緑で塗り分けられています。色の組み合わせに注目しましょう。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "作者が疑われた絵",
      body: "この絵は、かつて本当にゴーギャンが描いたのか疑われたことがありました。洗浄と再調査で、最初のタヒチ滞在中に描いた風景画の1つだと確かめられました。",
    },
    {
      title: "メトロポリタン美術館の最初のゴーギャン",
      body: "この絵は1939年の寄贈で、メトロポリタン美術館に入った最初のゴーギャンの絵です。",
    },
    {
      title: "同じ滞在の大作",
      body: "同じ最初のタヒチ滞在のころ、ゴーギャンは大作「イア・オラナ・マリア」も描いています。人物が主役の大作と、風景の中の小さな人物を比べてみましょう。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "南の島の風景を、色を塗り分けて描いた",
    },
    { key: "技術", score: 3, why: "素描をもとに、人物と馬を画面に配した" },
    { key: "希少性", score: 3, why: "最初のタヒチ滞在の風景画の1点" },
    { key: "物語", score: 4, why: "作者が疑われ、確かめられた絵" },
    { key: "影響", score: 3, why: "美術館に入った最初のゴーギャン" },
  ],
  price: {
    anchor: {
      title: "マテルニテ II",
      artist: "ポール・ゴーギャン",
      sale: "2022年11月、クリスティーズ（ニューヨーク）。ポール・アレン・コレクション",
      year: 2022,
      usd: 105_700_000,
      usdLabel: "約1億570万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "HENI「The Painting That Set Paul Gauguin's Auction Record But Not His Artist's Record」",
        url: "https://heni.com/news/article/paul-gauguin-maternite-ii-2022-11-09",
      },
      rule: "① 同じ作者の作品。ゴーギャンの落札最高額（オークションでの記録。私的な売買はふくまない）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 87_552,
      viewsNote:
        "基準の作品の記事がないため、作者「ポール・ゴーギャン」の記事でくらべた",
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
      id: "iaorana",
      text: "同じゴーギャンの、最初のタヒチ滞在のころの大作。風景の小さな人物と、画面いっぱいの人物を比べましょう。",
    },
    {
      id: "jalais",
      text: "どちらも丘と道と人の風景。ピサロのフランスの田園と、ゴーギャンのタヒチを比べましょう。",
    },
  ],
  kata: ["icon", "place", "comp", "style"],
  quiz: [
    {
      q: "この絵は、ゴーギャンのどの時期に描かれましたか。",
      a: "最初のタヒチ滞在中",
      why: "かつて作者が疑われたが、再調査で確かめられた。",
    },
    {
      q: "この絵の中で、関係する素描が残っているものは何ですか。",
      a: "2人の人物と馬",
      why: "土地の細かなようすを見ていたことがわかる。",
    },
    {
      q: "この絵は、メトロポリタン美術館にとってどんな意味のある絵ですか。",
      a: "美術館に入った最初のゴーギャンの絵",
      why: "1939年の寄贈。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Tahitian Landscape」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436451",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436451）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436451",
    },
  ],
  checkedAt: "2026-12-02",
};
