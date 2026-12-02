import type { ArtWork } from "../types";

// メズタン（ヴァトー）。基本データはメトロポリタン美術館の公式 API（objects/437926）、内容は作品ページで確認（2026-12-02）。
// 1718〜20年ごろ・油彩・カンヴァス・55.2×43.2cm・1934年マンジー基金で購入（34.138）・
// 作品ページ：イタリアのコメディア・デラルテのおなじみの喜劇の役で、パリの舞台で定着していたが、ヴァトーの時代の絵画では新しい主題・ヴァトーの好んだ草の茂る庭にいる・
// 衣装はしまの上着とひざ丈のズボン、くたっとした帽子、ひだ襟、短いマント・性格はおせっかい、ずる賢い、恋わずらいと変わる・恋わずらいは、背を向けた遠くの女性の像で示される・
// 繊細な筆づかいは、とくに手と衣服に見られ、とてもよく保たれている・ヴァトーは屋根職人の息子で、1702年ごろヴァランシエンヌからパリへ、ジローらの助手、演劇に興味をもち、ルーベンスに魅せられた。
// 音声ガイド5183は書き起こしなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：クリスティーズ（ロンドン）2008年7月「驚き」2,440万ドル（Artsetoile がヴァトーの最高額と報道。New York Sun は2,439万ドル。手数料の有無は書かれていない）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const MEZZETIN: ArtWork = {
  id: "mezzetin",
  group: "seiyo",
  title: "メズタン",
  artist: "アントワーヌ・ヴァトー",
  hitokoto:
    "庭でギターをかき鳴らし、空を見上げて歌う喜劇の役者。でも、うしろの女性の像は背を向けている。",
  data: [
    ["制作", "1718〜20年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦55.2×横43.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/mezzetin.jpg",
    width: 944,
    height: 1200,
    alt: "庭の石のベンチで、しま模様の衣装にひだ襟の男がギターを弾きながら上を見上げる。奥の木陰に女性の像が背を向けて立つ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アントワーヌ・ヴァトー",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Mezzetin_MET_DP170811.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Mezzetin」",
    url: "https://www.metmuseum.org/en/art/collection/search/437926",
  },
  points: [
    {
      title: "背を向けた像",
      body: "うしろの木陰には、背を向けた女性の像。メズタンの恋がかなわないことを、この像が示しています。歌う男と像の向きを見くらべましょう。",
      kata: ["sym", "order"],
    },
    {
      title: "おなじみの衣装",
      body: "しま模様の上着とひざ丈のズボン、くたっとした帽子、ひだ襟、短いマント。これが喜劇の役「メズタン」のお決まりの衣装です。",
      kata: ["icon", "place"],
    },
    {
      title: "手と衣服の筆づかい",
      body: "ギターを弾く手や、しまの衣服に、ヴァトーの繊細な筆づかいがよく残っています。近づいて見てみましょう。",
      kata: ["mat", "light"],
    },
  ],
  stories: [
    {
      title: "舞台の役を絵に",
      body: "メズタンは、イタリアの即興喜劇コメディア・デラルテのおなじみの役で、パリの舞台でも定着していました。けれども、ヴァトーの時代に絵の主題にするのは新しいことでした。",
    },
    {
      title: "おせっかいで、恋わずらい",
      body: "メズタンの性格は、おせっかい、ずる賢い、恋わずらいと、場面によって変わります。この絵では、かなわない恋に歌う姿です。",
    },
    {
      title: "屋根職人の息子",
      body: "ヴァトーは屋根職人の息子で、1702年ごろにパリへ出て、ほかの画家の助手として働きました。演劇に興味をもち、ルーベンスの絵に魅せられました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "舞台の喜劇の役を、絵画の主題にした",
    },
    { key: "技術", score: 4, why: "手と衣服の繊細な筆づかい" },
    { key: "希少性", score: 4, why: "保存状態のよいヴァトーの油彩" },
    { key: "物語", score: 4, why: "背を向けた像と、かなわない恋" },
    {
      key: "影響",
      score: 4,
      why: "メトロポリタン美術館の代表作に選ばれている",
    },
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
      id: "loveletter",
      text: "同じ18世紀フランスの、恋の物語の絵。フラゴナールの恋文と、ヴァトーのかなわない恋です。",
    },
    {
      id: "fernando",
      text: "見世物の世界を描いた絵。18世紀の喜劇の役者と、19世紀のサーカスを比べましょう。",
    },
  ],
  kata: ["sym", "order", "icon", "place", "mat"],
  quiz: [
    {
      q: "メズタンは、もともと何の登場人物ですか。",
      a: "イタリアの喜劇コメディア・デラルテの役",
      why: "パリの舞台でも定着していた。",
    },
    {
      q: "メズタンの恋がかなわないことは、絵の何で示されていますか。",
      a: "背を向けた遠くの女性の像",
      why: "歌うメズタンと反対を向いている。",
    },
    {
      q: "ヴァトーが魅せられた、前の世紀のフランドルの画家はだれですか。",
      a: "ルーベンス",
      why: "演劇にも興味をもっていた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Mezzetin」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437926",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437926）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437926",
    },
    {
      label:
        "The New York Sun「Rediscovered Watteau Sells for $24M」（2008年）",
      url: "https://www.nysun.com/article/arts-rediscovered-watteau-sells-for-24m",
    },
  ],
  checkedAt: "2026-12-02",
};
