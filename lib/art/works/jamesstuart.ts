import type { ArtWork } from "../types";

// リッチモンド＝レノックス公ジェームズ・ステュアート（ヴァン・ダイク）。基本データはメトロポリタン美術館の公式 API（objects/436252）、内容は作品ページで確認（2026-12-02）。
// 1633〜35年ごろ・油彩・カンヴァス・215.9×127.6cm・1889年ヘンリー・G・マーカンド寄贈（89.15.16）・
// 作品ページ：貴族らしい落ち着きと気取らなさの手本として描いた・流行の金髪の「ラブロック」がレースの襟にかかる・イングランド最高の騎士団ガーター勲章の記章をつける（1633年11月の受章の記念かもしれない）・
// 公の腰に鼻先をのせるグレーハウンドは、忠誠の徳と、貴族の楽しみである狩りをほのめかす・いとこのチャールズ1世を支え、宮廷で高い役職についた・1633年11月6日にガーター騎士、1641年にリッチモンド公。
// 音声ガイドは書き起こしなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：サザビーズ（ロンドン）2009年12月「最後の自画像」830万ポンド（手数料込み。ArtFixDaily・ARTinvestment がヴァン・ダイクの記録と報道）。ドルは ArtFixDaily が同じ売り立ての総額に示した換算（1,510万ポンド＝2,460万ドル）で換算。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const JAMESSTUART: ArtWork = {
  id: "jamesstuart",
  group: "seiyo",
  title: "リッチモンド＝レノックス公ジェームズ・ステュアート",
  artist: "アンソニー・ヴァン・ダイク",
  hitokoto:
    "黒い衣に銀の星の勲章、足元に寄りそう大きな犬。気取らない落ち着きで描かれた、王のいとこの肖像。",
  data: [
    ["制作", "1633〜35年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦215.9×横127.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/jamesstuart.jpg",
    width: 713,
    height: 1200,
    alt: "黒い衣装に白いレースの襟の若い男性が、腰に手を当てて立つ全身の肖像。マントに銀の星の記章、足元に大きな犬が鼻先を寄せる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アンソニー・ヴァン・ダイク",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:James_Stuart_(1612–1655),_Duke_of_Richmond_and_Lennox_MET_DT5475.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「James Stuart (1612–1655), Duke of Richmond and Lennox」",
    url: "https://www.metmuseum.org/en/art/collection/search/436252",
  },
  points: [
    {
      title: "寄りそうグレーハウンド",
      body: "公の腰に鼻先をのせる大きな犬はグレーハウンド。忠誠の徳と、貴族の楽しみである狩りをほのめかしています。",
      kata: ["sym", "icon"],
    },
    {
      title: "銀の星の勲章",
      body: "マントの銀の星は、イングランド最高の騎士団、ガーター勲章の記章です。この肖像は、1633年11月に公がこの勲章を受けたことを記念したものかもしれません。",
      kata: ["icon", "place"],
    },
    {
      title: "気取らない落ち着き",
      body: "腰に手を当て、少し体をひねって立つ姿。ヴァン・ダイクは公を、貴族らしい落ち着きと気取らなさの手本として描きました。レースの襟にかかる金髪は、当時流行の「ラブロック」です。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "王のいとこ",
      body: "ジェームズ・ステュアートは、いとこである国王チャールズ1世を支え、宮廷で高い役職につきました。1633年にガーター騎士となり、1641年にはリッチモンド公になりました。",
    },
    {
      title: "流行の髪型",
      body: "レースの襟に流れる金髪の一房「ラブロック」は、当時の流行の髪型でした。服装や髪型にも、宮廷の流行が描きこまれています。",
    },
    {
      title: "ニューヨークへ",
      body: "1889年、ヘンリー・G・マーカンドがメトロポリタン美術館に寄贈しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "気取らない姿で、貴族の落ち着きを表した",
    },
    { key: "技術", score: 5, why: "黒い衣、レース、犬の毛並みを描き分ける" },
    { key: "希少性", score: 4, why: "ヴァン・ダイクの等身大に近い全身肖像" },
    { key: "物語", score: 4, why: "ガーター勲章と、忠誠を表す犬" },
    { key: "影響", score: 4, why: "王のいとこを描いた宮廷の肖像" },
  ],
  price: {
    anchor: {
      title: "最後の自画像",
      artist: "アンソニー・ヴァン・ダイク",
      sale: "2009年12月、サザビーズ（ロンドン）。手数料込み830万ポンド",
      year: 2009,
      usd: 13_520_000,
      usdLabel:
        "約1,352万ドル（ArtFixDaily が同じ売り立ての総額に示したドル換算の比で換算）",
      source: {
        label:
          "ArtFixDaily「Van Dyck self-portrait soars to record price」（2009年。ヴァン・ダイクの記録と報道）",
        url: "https://artfixdaily.com/news_feed/2009/12/10/van-dyck-self-portrait-soars-to-record-price",
      },
      rule: "① 同じ作者の作品。ヴァン・ダイクの落札最高額（2009年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響2",
      views: 16_393,
      viewsNote:
        "基準の作品の記事がないため、作者「アンソニー・ヴァン・ダイク」の記事でくらべた",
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
      id: "rubensfamily",
      text: "ヴァン・ダイクと同じアントウェルペンのルーベンス。同じころの、画家自身と家族の肖像です。",
    },
    {
      id: "pareja",
      text: "同じ17世紀の肖像。イングランドの宮廷の公と、スペインの画家の助手を比べましょう。",
    },
  ],
  kata: ["sym", "icon", "place", "comp", "style"],
  quiz: [
    {
      q: "公の足元のグレーハウンドは、何の徳を表していますか。",
      a: "忠誠",
      why: "貴族の楽しみである狩りもほのめかす。",
    },
    {
      q: "マントの銀の星は、何という勲章の記章ですか。",
      a: "ガーター勲章",
      why: "イングランド最高の騎士団。1633年に受章した。",
    },
    {
      q: "ジェームズ・ステュアートが支えた国王はだれですか。",
      a: "チャールズ1世（いとこ）",
      why: "宮廷で高い役職についた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「James Stuart (1612–1655), Duke of Richmond and Lennox」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436252",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436252）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436252",
    },
    {
      label:
        "ARTinvestment.RU「Self-portrait by Van Dyck set a record at Sotheby's」（2009年）",
      url: "https://artinvestment.ru/en/news/auctnews/20091210_van_dyck_at_sothebys.html",
    },
  ],
  checkedAt: "2026-12-02",
};
