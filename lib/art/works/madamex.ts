import type { ArtWork } from "../types";

// マダムX（サージェント）。基本データはメトロポリタン美術館の公式 API（objects/12127）、内容は作品ページと音声ガイド（685）で確認（2026-12-02）。
// 1883〜84年・油彩・カンヴァス・208.6×109.9cm・1916年購入（アーサー・ホッポック・ハーン基金、16.53）・モデルはルイジアナ生まれのヴィルジニー・アメリー・アヴェーニョ・ゴートロー（1859–1915）、パリで凝った装いで知られた・
// 依頼ではなく、評価を高めるためにモデルの協力を得て描いた・ドレスの右の肩ひもがずり落ちた姿で描いた・1884年のサロンで称賛より嘲笑が多かった・肩ひもを描き直し、30年以上手元に置いた・
// 美術館に売るとき「おそらく自分の最良の作品」と言い、モデルの名を伏せるよう求めた・音声ガイド：名は伏せても誰もがゴートロー夫人とわかった、ラベンダーがかった肌・紅をさした耳・横顔、「ゴートローの災難」とよびつつ作品は擁護した。
// 画像は Wikimedia Commons（PD-Art、額を除いたもの）。推定価格は docs/art-price.md の規則。

export const MADAMEX: ArtWork = {
  id: "madamex",
  group: "seiyo",
  title: "マダムX",
  artist: "ジョン・シンガー・サージェント",
  hitokoto:
    "黒いドレスに白い肌、つんと横を向く顔。パリ中を騒がせ、画家が「最良の作品」とよんだ肖像。",
  data: [
    ["制作", "1883〜84年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦208.6×横109.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/madamex.jpg",
    width: 618,
    height: 1200,
    alt: "黒いドレスの女性が、小さな机に右手をついて立ち、顔を横に向けている全身の肖像",
    credit: {
      via: "Wikimedia Commons",
      author: "ジョン・シンガー・サージェント",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Madame_X_(Madame_Pierre_Gautreau),_John_Singer_Sargent,_1884_(unfree_frame_crop).jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Madame X (Virginie Amélie Avegno Gautreau)」",
    url: "https://www.metmuseum.org/en/art/collection/search/12127",
  },
  points: [
    {
      title: "白い肌と黒いドレス",
      body: "ラベンダーがかった白い肌、紅をさした耳、くっきりした横顔。サージェントは、モデルのきわだった見た目を苦心して描きました。黒いドレスとの対比を見てみましょう。",
      kata: ["color", "light"],
    },
    {
      title: "描き直された肩ひも",
      body: "最初は、ドレスの右の肩ひもが肩からずり落ちた姿で描かれていました。展覧会で批判を受けたあと、サージェントは肩ひもを描き直しました。",
      kata: ["order", "words"],
    },
    {
      title: "横を向く顔",
      body: "体は正面に近いのに、顔はくっきりと横を向いています。この姿勢が、どんな印象をつくっているか考えてみましょう。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "頼まれずに描いた",
      body: "この肖像は注文ではありませんでした。サージェントは自分の評価を高めようと、パリで装いの華やかさで知られたゴートロー夫人に頼んでモデルになってもらいました。",
    },
    {
      title: "「ゴートローの災難」",
      body: "1884年のパリのサロンでは、称賛より嘲笑のほうが多く集まりました。名前は伏せられていましたが、だれもがゴートロー夫人だとわかったのです。サージェントはこれを「ゴートローの災難」とよびながらも、絵は手放さず守りました。",
    },
    {
      title: "「最良の作品」",
      body: "サージェントは30年以上この絵を手元に置き、1916年にメトロポリタン美術館へ売りました。そのとき「おそらく自分の描いた最良の作品」と言い、モデルの名前は伏せてほしいと頼みました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "注文ではなく、大胆な姿の肖像を自分から描いた",
    },
    {
      key: "技術",
      score: 5,
      why: "肌・ドレス・横顔を、限られた色で描き分ける",
    },
    { key: "希少性", score: 4, why: "画家が「最良」とよんだ代表作" },
    { key: "物語", score: 5, why: "サロンの騒ぎと、描き直された肩ひも" },
    {
      key: "影響",
      score: 4,
      why: "肖像画の名作として広く知られる",
    },
  ],
  price: {
    anchor: {
      title: "パラソルを持つ人々（シエスタ）",
      artist: "ジョン・シンガー・サージェント",
      sale: "2004年12月、サザビーズ（ニューヨーク）",
      year: 2004,
      usd: 21_000_000,
      usdLabel: "約2,100万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "HENI「The Holiday Painting That Set John Singer Sargent's Auction Record」",
        url: "https://heni.com/news/article/john-singer-sargent-group-with-parasols-2004-12-01",
      },
      rule: "① 同じ作者の作品。サージェントの落札最高額（記事の時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 15_161,
      viewsNote:
        "基準の作品の記事がないため、作者「ジョン・シンガー・サージェント」の記事でくらべた",
    },
    views: 120,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "monalisa",
      text: "どちらも女性の肖像の名作。正面でほほえむモナ・リザと、横を向くマダムXです。",
    },
    {
      id: "rembrandtself",
      text: "同じメトロポリタン美術館の肖像。飾らない自画像と、きらびやかな社交界の肖像を比べましょう。",
    },
  ],
  kata: ["color", "light", "order", "comp", "words"],
  quiz: [
    {
      q: "この肖像が1884年に出品され、騒ぎになった展覧会は何ですか。",
      a: "パリのサロン",
      why: "称賛より嘲笑が多かった。",
    },
    {
      q: "展覧会のあと、サージェントが描き直した部分はどこですか。",
      a: "ドレスの右の肩ひも",
      why: "最初はずり落ちた姿で描いていた。",
    },
    {
      q: "サージェントは、美術館に売るとき、この絵を何とよびましたか。",
      a: "おそらく自分の最良の作品",
      why: "モデルの名前は伏せるよう頼んだ。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Madame X (Virginie Amélie Avegno Gautreau)」（作品ページと音声ガイド）",
      url: "https://www.metmuseum.org/en/art/collection/search/12127",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/12127）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/12127",
    },
  ],
  checkedAt: "2026-12-02",
};
