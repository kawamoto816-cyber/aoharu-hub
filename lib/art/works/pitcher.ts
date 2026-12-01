import type { ArtWork } from "../types";

// 水差しを持つ若い女（フェルメール）。基本データ・解説はメトロポリタン美術館の作品ページ（437881）と音声ガイド（127）で確認（2026-12-02）。
// 1662年ごろ・油彩・カンヴァス・45.7×40.6cm・1889年ヘンリー・G・マーカンド寄贈（89.15.21）・開いた窓辺で金銀めっきの水差しと水盤を使って身支度を始める女性、ドレスと髪はリネンの布で覆う・
// アメリカの公的なコレクションに入った最初のフェルメール・人前に出る前の私的な時間をのぞき見るような視点・1662〜65年ごろの、女性が一人で描かれる小さな一群の一つ・
// 音声ガイド：現存するフェルメールは36点、メトロポリタン美術館に5点・白い布の質感、壁のやわらかな光、水差しと水盤の反射・壁の地図は外の広い世界、テーブルの絨毯はトルコからの輸入品・光のよい部屋の左の窓を多く描いた。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は pearl.ts と同じ）。

export const PITCHER: ArtWork = {
  id: "pitcher",
  group: "seiyo",
  title: "水差しを持つ若い女",
  artist: "ヨハネス・フェルメール",
  hitokoto:
    "窓を開け、身支度を始めるひととき。アメリカの美術館に初めて入ったフェルメール。",
  data: [
    ["制作", "1662年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦45.7×横40.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/pitcher.jpg",
    width: 1067,
    height: 1200,
    alt: "左の窓を開ける女性。白い布を頭と肩にかけ、右手で銀の水差しを持つ。テーブルに赤い絨毯と水盤、壁に地図",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ヨハネス・フェルメール",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Young_Woman_with_a_Water_Pitcher_MET_DP353257.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Young Woman with a Water Pitcher」",
    url: "https://www.metmuseum.org/en/art/collection/search/437881",
  },
  points: [
    {
      title: "左の窓の光",
      body: "左の窓から入るやわらかな光が、白い布、壁、水差しと水盤を照らしています。フェルメールは光のよい部屋の、左の窓をくり返し描きました。光の当たり方を追ってみましょう。",
      kata: ["light", "comp"],
    },
    {
      title: "白い布と銀の輝き",
      body: "頭と肩をおおうリネンの布の質感と、金銀めっきの水差し・水盤の反射。ちがう素材を、光だけで描き分けています。",
      kata: ["mat", "light"],
    },
    {
      title: "地図と絨毯",
      body: "壁の地図は外の広い世界を思わせ、テーブルにかけた絨毯はトルコからの輸入品とされます。小さな部屋の中に、遠い世界がのぞいています。",
      kata: ["sym", "icon"],
    },
  ],
  stories: [
    {
      title: "アメリカ初のフェルメール",
      body: "この絵は、アメリカの公的な美術館に入った最初のフェルメールです。1889年、ヘンリー・G・マーカンドがメトロポリタン美術館に寄贈しました。",
    },
    {
      title: "36点のうちの5点",
      body: "いま残るフェルメールの絵は36点。そのうち5点が、メトロポリタン美術館にあります。",
    },
    {
      title: "のぞき見るような視点",
      body: "人前に出る前の、ひとりの女性の私的な時間をのぞき見るような絵です。1662〜65年ごろ、フェルメールは女性が一人で部屋にいる絵を何点か描きました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "日常のひとときを、光で特別な場面にした",
    },
    { key: "技術", score: 5, why: "布・銀・壁を光だけで描き分ける" },
    { key: "希少性", score: 5, why: "現存36点しかないフェルメールの1点" },
    { key: "物語", score: 4, why: "アメリカに入った最初のフェルメール" },
    {
      key: "影響",
      score: 4,
      why: "フェルメールの室内画の代表として知られる",
    },
  ],
  price: {
    anchor: {
      title: "ヴァージナルの前に座る若い女",
      artist: "ヨハネス・フェルメール",
      sale: "2004年7月、サザビーズ（ロンドン）。1,620万ポンド",
      year: 2004,
      usd: 30_000_000,
      usdLabel: "約3,000万ドル（報道のドル換算）",
      source: {
        label: "Fox News「Vermeer Painting Sells for $30M at Auction」",
        url: "https://www.foxnews.com/story/vermeer-painting-sells-for-30m-at-auction",
      },
      rule: "① 同じ作者の作品。フェルメールの絵画の、近年の落札記録（真珠の耳飾りの少女と同じ基準）",
      scoreTotal: 15,
      scoreWhy:
        "革新性3・技術3・希少性4・物語3・影響2（フェルメール作かどうか議論があった）",
      views: 7_506,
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
      id: "pearl",
      text: "同じフェルメールの女性像。暗い背景の少女と、窓の光の中の女性を比べましょう。",
    },
    {
      id: "aristotle",
      text: "同じころのオランダの画家レンブラント。暗さの中の光と、窓からのやわらかな光です。",
    },
  ],
  kata: ["light", "comp", "mat", "sym", "icon"],
  quiz: [
    {
      q: "この絵の光は、画面のどちら側の窓から入っていますか。",
      a: "左",
      why: "フェルメールは左の窓をくり返し描いた。",
    },
    {
      q: "いま残るフェルメールの絵は、およそ何点ですか。",
      a: "36点",
      why: "そのうち5点がメトロポリタン美術館にある。",
    },
    {
      q: "この絵は、アメリカで何番目に公的な美術館に入ったフェルメールですか。",
      a: "最初（1番目）",
      why: "1889年にマーカンドが寄贈した。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Young Woman with a Water Pitcher」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437881",
    },
    {
      label: "メトロポリタン美術館 音声ガイド 127（ディレクターズ・ツアー）",
      url: "https://www.metmuseum.org/en/audio-guide/127",
    },
  ],
  checkedAt: "2026-12-02",
};
