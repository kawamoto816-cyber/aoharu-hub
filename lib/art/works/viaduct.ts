import type { ArtWork } from "../types";

// サント＝ヴィクトワール山とアルク川の谷の陸橋（セザンヌ）。基本データはメトロポリタン美術館の公式 API（objects/435877）、内容は作品ページと音声ガイド（6326）で確認（2026-12-02）。
// 1882〜85年・油彩・カンヴァス・65.4×81.6cm・1929年 H・O・ハヴマイヤー夫人遺贈（29.100.64）・
// 作品ページ：妹の地所モンブリアンの家の裏の丘の上に立って描いた（隣の農家の壁がかすかに見える）・エクスの町の近く、アルク川の谷の上にそびえる山・
// 「自然の内なる幾何学」を表し「印象派を、美術館の芸術のように堅固で長続きするものに」しようとした・鉄道の陸橋はローマの水道橋を思わせ、プッサンの絵を思い出させる・
// 来歴：1899〜1901年ごろ画商ヴォラールが画家から250フランで購入、1901年ハヴマイヤーへ。
// 音声ガイド6326：子どものころから知る風景・1882〜90年にこの場所を描く最初の大きな取り組み・その中でいちばん描きこまれた作品・1本の木が画面を半分に断ち切る・
// 山の右の斜面が下の道と響き合う・署名も日付もないが完成しているようで、セザンヌは本質的に自分のために描いた。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は cards.ts と同じ）。

export const VIADUCT: ArtWork = {
  id: "viaduct",
  group: "seiyo",
  title: "サント＝ヴィクトワール山とアルク川の谷の陸橋",
  artist: "ポール・セザンヌ",
  hitokoto:
    "まん中を1本の木が断ち切る。その奥に、故郷の山と鉄道の陸橋。風景の「骨組み」を探そう。",
  data: [
    ["制作", "1882〜85年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦65.4×横81.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/viaduct.jpg",
    width: 1400,
    height: 1131,
    alt: "手前に背の高い木が1本立ち、左にも木々。奥に谷の畑と家、アーチの続く陸橋、その向こうに山がそびえる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ポール・セザンヌ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Mont_Sainte-Victoire_and_the_Viaduct_of_the_Arc_River_Valley_MET_DT889.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Mont Sainte-Victoire and the Viaduct of the Arc River Valley」",
    url: "https://www.metmuseum.org/en/art/collection/search/435877",
  },
  points: [
    {
      title: "画面を断ち切る1本の木",
      body: "まん中の1本の木が、谷と山の眺めをまっぷたつに分けています。ふつうならじゃまに見える木ですが、ゆっくり見ていくと、画面の奥へと目が広がっていきます。",
      kata: ["comp", "order"],
    },
    {
      title: "山と道の響き合い",
      body: "山の右の斜面の線が、下を通る道の線と響き合っています。セザンヌは、自然の奥にある「幾何学」、つまり骨組みを表そうとしました。似た線を探してみましょう。",
      kata: ["comp", "style"],
    },
    {
      title: "ローマの水道橋のような陸橋",
      body: "谷を横切る鉄道の陸橋。アーチの並びはローマの水道橋を思わせ、17世紀の画家プッサンの風景画を思い出させます。新しい鉄道と、古典の風景が重なっています。",
      kata: ["icon", "compare"],
    },
  ],
  stories: [
    {
      title: "妹の家の裏の丘から",
      body: "セザンヌは、エクス近くの妹の地所モンブリアンの、家の裏の丘の上に立ってこの景色を描きました。となりの農家の壁が、画面にかすかに見えています。",
    },
    {
      title: "子どものころから知る山",
      body: "サント＝ヴィクトワール山は、セザンヌが子どものころから知っていた風景です。1882〜90年、この場所を描く最初の大きな取り組みを行い、この絵はその中でいちばん描きこまれた1点です。",
    },
    {
      title: "自分のための絵",
      body: "署名も日付もありませんが、完成しているように見えます。学芸員は、セザンヌは本質的に自分のために描いたと語っています。のちに画商ヴォラールが250フランで買い、1901年にアメリカのハヴマイヤー夫妻へ送られました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "印象派を「美術館の芸術のように堅固なもの」にしようとした",
    },
    {
      key: "技術",
      score: 4,
      why: "この場所の作品の中で、いちばん描きこまれた1点",
    },
    { key: "希少性", score: 3, why: "同じ山をくり返し描いたうちの1点" },
    { key: "物語", score: 4, why: "妹の家の裏の丘と、子どものころからの山" },
    { key: "影響", score: 4, why: "自然の骨組みを描く考え方を示す" },
  ],
  price: {
    anchor: {
      title: "サント＝ヴィクトワール山",
      artist: "ポール・セザンヌ",
      sale: "2022年11月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 137_800_000,
      usdLabel: "約1億3,780万ドル",
      source: {
        label:
          "HENI「The Radical Landscape That Set Paul Cezanne's Auction Record」",
        url: "https://heni.com/news/article/paul-cezanne-la-montagne-sainte-victoire-2022-11-09",
      },
      rule: "① 同じ作者の作品。セザンヌの落札最高額（2022年時点）。同じ山を描いた作品",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術4・希少性4・物語3・影響4",
      views: 69_324,
      viewsNote:
        "基準の作品の記事がないため、作者「ポール・セザンヌ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "cards",
      text: "同じセザンヌ。人物を組み立てたカード遊びと、風景を組み立てた山を比べましょう。",
    },
    {
      id: "stacks",
      text: "同じころ、同じ主題をくり返し描いたモネの連作。光を追ったモネと、形を組み立てたセザンヌです。",
    },
  ],
  kata: ["comp", "order", "style", "icon", "compare"],
  quiz: [
    {
      q: "セザンヌがこの景色を描いた場所は、だれの地所でしたか。",
      a: "妹",
      why: "モンブリアンの、家の裏の丘の上から描いた。",
    },
    {
      q: "谷を横切る陸橋が思わせる、古代の建造物は何ですか。",
      a: "ローマの水道橋",
      why: "画家プッサンの絵も思い出させる。",
    },
    {
      q: "セザンヌが自然の中に表そうとしたものは何ですか。",
      a: "内なる幾何学（骨組み）",
      why: "印象派を堅固なものにしようとした。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Mont Sainte-Victoire and the Viaduct of the Arc River Valley」（作品ページ・来歴）",
      url: "https://www.metmuseum.org/en/art/collection/search/435877",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435877）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435877",
    },
    {
      label: "メトロポリタン美術館 音声ガイド 6326",
      url: "https://www.metmuseum.org/en/audio-guide/6326",
    },
  ],
  checkedAt: "2026-12-02",
};
