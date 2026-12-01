import type { ArtWork } from "../types";

// 夜色楼台図（与謝蕪村・個人蔵）。年・大きさ・材料・2009年の国宝指定・描かれたもの・賛・署名・技法・蕪村の生涯は
// artscape 影山幸一「アート・アーカイブ探求」（2016年）で確認（2026-12-01）。
// 描いたときの年齢は記事の中で数字が合わない（63歳・65歳ごろ）ので書かない。山に親鸞や芭蕉を見る読み方は研究者の解釈なので書かない。
// 画像は Wikimedia Commons（パブリックドメイン、小さい画像）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const YASHOKU: ArtWork = {
  id: "yashoku",
  group: "kokuho",
  title: "夜色楼台図",
  reading: "やしょくろうだいず",
  artist: "与謝蕪村",
  kokuho: true,
  hitokoto:
    "雪の降る夜、山すそに並ぶ家々の窓に、ぽつりぽつりと灯り。俳人でもあった蕪村が晩年に描いた、横長の夜景。",
  data: [
    ["時代", "江戸時代・1778〜83年ごろ"],
    ["形", "掛軸 1幅（横長の画面）"],
    ["材料", "紙本墨画淡彩"],
    ["大きさ", "縦27.9×横130.0cm"],
    ["所蔵", "個人蔵"],
    ["国宝の指定", "2009年"],
  ],
  image: {
    src: "/media/art/yashoku.jpg",
    width: 800,
    height: 169,
    alt: "暗い夜空の下、雪をかぶった山すそに家々が横に長く連なる絵",
    credit: {
      via: "Wikimedia Commons",
      author: "与謝蕪村",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Snowclad_houses_in_the_night.jpg",
    },
  },
  official: {
    label: "artscape「与謝蕪村《夜色楼台図》」（2016年）",
    url: "https://artscape.jp/study/art-achive/10126054_1982.html",
  },
  points: [
    {
      title: "めずらしい夜景のパノラマ",
      body: "縦約28cm、横130cmの横長の画面に、雪の夜の町と山並みが続きます。夜景をパノラマで描いた絵はめずらしいものです。左から右へ、ゆっくり目を動かして見てみましょう。",
      kata: ["comp", "order"],
    },
    {
      title: "窓の灯り、屋根の雪",
      body: "家々の窓には赤茶色（代赭）が点じられ、窓からもれる灯りを表しています。屋根に積もる雪は、うすい墨の上に白い胡粉をひと刷き。闇と雪と灯りの対比を見ましょう。",
      kata: ["light", "color"],
    },
    {
      title: "水墨画の約束を破る",
      body: "夜空の濃い墨には「たらし込み」を使い、雪は胡粉を散らして表しています。紙全体に白い下塗りがされているとも考えられ、文人画ではふつう避ける技法をあえて使っています。",
      kata: ["mat", "style"],
    },
  ],
  stories: [
    {
      title: "「夜色楼台雪萬家」",
      body: "画面には「夜色楼台雪萬家」（夜の色の中、楼台も一万の家々も雪におおわれる）と書かれています。中国・明の詩人、李攀龍の詩の一句です。署名は「謝寅」。",
    },
    {
      title: "京都の雪の夜",
      body: "描かれているのは、京都の東山の夜の雪景色と重なると紹介されています。蕪村は晩年、京都で暮らしました。",
    },
    {
      title: "俳人で、画家",
      body: "与謝蕪村（1716〜83年）は、俳句と絵の両方で名を残しました。池大雅とともに日本の文人画を大成した画家とされます。夜色楼台図は2009年に国宝になりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "めずらしい夜景のパノラマを、文人画の約束を破る技法で描いた",
    },
    {
      key: "技術",
      score: 5,
      why: "たらし込み・胡粉・代赭で、闇と雪と灯りを描き分ける",
    },
    { key: "希少性", score: 5, why: "蕪村晩年の代表作で、国宝" },
    {
      key: "物語",
      score: 4,
      why: "俳人・蕪村の目に映った雪の夜、明の詩の一句",
    },
    {
      key: "影響",
      score: 4,
      why: "2009年に国宝になり、蕪村の代表作として紹介される",
    },
  ],
  price: {
    anchor: {
      title: "深川の雪",
      artist: "喜多川歌麿",
      sale: "2025年11月、サザビーズ（香港）。5,527.5万香港ドル",
      year: 2025,
      usd: 7_100_000,
      usdLabel: "約710万ドル（記事のドル換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。同じ雪の情景を描いた絵でもある。蕪村の作品で、国宝と格が近い落札記録は見つからなかったため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「与謝蕪村」は人物の記事）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "2006〜07年に修理されている",
    },
  },
  compare: [
    {
      id: "yukimatsu",
      text: "どちらも雪を描いた江戸の国宝。応挙は紙の白を残し、蕪村は胡粉で雪を置きました。",
    },
    {
      id: "juben",
      text: "同じ蕪村の国宝。昼の淡い色の十宜図と、夜の闇の夜色楼台図です。",
    },
  ],
  kata: ["comp", "light", "color", "mat", "compare"],
  quiz: [
    {
      q: "夜色楼台図で、窓からもれる灯りは何色で表されていますか。",
      a: "赤茶色（代赭）",
      why: "屋根の雪は、うすい墨の上の白い胡粉で表している。",
    },
    {
      q: "夜色楼台図の画面に書かれた7文字は何ですか。",
      a: "夜色楼台雪萬家",
      why: "中国・明の詩人、李攀龍の詩の一句。",
    },
    {
      q: "夜色楼台図が国宝に指定されたのは何年ですか。",
      a: "2009年",
      why: "個人が所蔵する国宝。",
    },
  ],
  related: [
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
  ],
  sources: [
    {
      label:
        "artscape 影山幸一「アート・アーカイブ探求」与謝蕪村《夜色楼台図》（2016年）",
      url: "https://artscape.jp/study/art-achive/10126054_1982.html",
    },
  ],
  checkedAt: "2026-12-01",
};
