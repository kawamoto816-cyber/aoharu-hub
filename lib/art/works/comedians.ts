import type { ArtWork } from "../types";

// フランスの喜劇役者たち（アントワーヌ・ヴァトー）。基本データはメトロポリタン美術館の公式 API（objects/437925）、内容は作品ページで確認（2026-12-02）。
// 1720年ごろ・油彩・カンヴァス・57.2×73cm・1949年ジュールズ・バッシュ・コレクション（49.7.54）・API のタグ：演劇、男性、女性、俳優・
// 作品ページ：フランスの役者の衣装と演目は、ヴァトーの好んだイタリアのコメディア・デラルテとは違う・中心の男性は古風で格式ある衣装で、18世紀には古代の主題にふさわしいものだった・
// ヴァトーらしく場面はまったくの想像で、知られたオペラや劇のどれとも合わない・舞台裏から入ってくるコメディア・デラルテのおなじみの役クリスパンが、ありえない場面であることを強める・
// 赤外線調査で下描きが見つかり、おそらく建築を描く専門の画家によるもの（舞台のような空間でヴァトーがよく使ったやり方）・ページの説明文：ヴァトーは絵に題をつけなかった、晩年の作品ではっきり演劇の主題。音声ガイド5220（文字起こしなし）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は mezzetin.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const COMEDIANS: ArtWork = {
  id: "comedians",
  group: "seiyo",
  title: "フランスの喜劇役者たち",
  artist: "アントワーヌ・ヴァトー",
  hitokoto:
    "アーチの下の舞台で、きらびやかな衣装の役者たち。でもこの場面は、どの劇にもない、ヴァトーの想像の舞台。",
  data: [
    ["制作", "1720年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦57.2×横73cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/comedians.jpg",
    width: 1400,
    height: 1113,
    alt: "石のアーチと柱の舞台。中央に羽根つき帽子と銀の衣装の男性、左に青いドレスの女性と顔をおおう女性、右に役者たち",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アントワーヌ・ヴァトー",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_French_Comedians_MET_DP120381.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The French Comedians」",
    url: "https://www.metmuseum.org/en/art/collection/search/437925",
  },
  points: [
    {
      title: "古風な衣装",
      body: "中心の男性は、古風で格式のある衣装を着ています。18世紀には、こうした衣装は古代の物語の劇にふさわしいものでした。",
      kata: ["icon", "sym"],
    },
    {
      title: "どの劇にもない場面",
      body: "ヴァトーらしく、この場面はまったくの想像です。知られているオペラや劇の、どの場面とも合いません。",
      kata: ["comp"],
    },
    {
      title: "建築の背景",
      body: "アーチや柱のある舞台のような空間。赤外線で調べると下描きが見つかり、おそらく建築を描く専門の画家によるものだと考えられています。",
      kata: ["place", "style"],
    },
  ],
  stories: [
    {
      title: "フランスの役者とイタリアの役者",
      body: "ヴァトーが好んで描いたのは、イタリアの即興喜劇コメディア・デラルテでした。フランスの役者の衣装や演目は、それとは違っていました。",
    },
    {
      title: "まぎれこんだクリスパン",
      body: "舞台の裏からは、コメディア・デラルテのおなじみの役クリスパンが入ってきています。そのことが、この場面がありえないものだと強めています。",
    },
    {
      title: "題のない絵",
      body: "ヴァトーは自分の絵に題をつけませんでした。この絵はヴァトーの晩年の作品で、はっきりと演劇を主題にしています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "実在しない舞台の場面を想像で描いた",
    },
    { key: "技術", score: 4, why: "きらびやかな衣装と舞台の空間" },
    { key: "希少性", score: 4, why: "晩年の演劇の絵" },
    { key: "物語", score: 4, why: "フランスの役者と、まぎれこんだクリスパン" },
    { key: "影響", score: 3, why: "演劇を描いたヴァトーの1点" },
  ],
  price: {
    anchor: {
      title: "驚き",
      artist: "アントワーヌ・ヴァトー",
      sale: "2008年7月、クリスティーズ（ロンドン）",
      year: 2008,
      usd: 24_400_000,
      usdLabel: "約2,440万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "Artsetoile「Quelle Surprise! Lost Watteau Sets Record」（2008年。ヴァトーの最高額と報道）",
        url: "https://artsetoile.com/2008/07/11/quelle-surprise-lost-watteau-sets-record/",
      },
      rule: "① 同じ作者の作品。ヴァトーの落札最高額（2008年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 9_653,
      viewsNote:
        "基準の作品の記事がないため、作者「アントワーヌ・ヴァトー」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "保存状態がよく、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "mezzetin",
      text: "同じヴァトーの、コメディア・デラルテの役メズタン。イタリアの役者とフランスの役者を比べましょう。",
    },
    {
      id: "spanishsinger",
      text: "アトリエや想像でつくった場面。マネの、衣装を着たモデルの絵と比べましょう。",
    },
  ],
  kata: ["icon", "sym", "comp", "place", "style"],
  quiz: [
    {
      q: "この絵の場面は、実在の劇のどの場面ですか。",
      a: "どの劇にもない、想像の場面",
      why: "知られたオペラや劇のどれとも合わない。",
    },
    {
      q: "舞台の裏から入ってくる、コメディア・デラルテのおなじみの役は何ですか。",
      a: "クリスパン",
      why: "ありえない場面であることを強めている。",
    },
    {
      q: "赤外線の調査で見つかった下描きは、だれが描いたと考えられていますか。",
      a: "建築を描く専門の画家",
      why: "舞台のような空間でヴァトーがよく使ったやり方。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「The French Comedians」（作品ページ・音声ガイド 5220）",
      url: "https://www.metmuseum.org/en/art/collection/search/437925",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437925）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437925",
    },
  ],
  checkedAt: "2026-12-02",
};
