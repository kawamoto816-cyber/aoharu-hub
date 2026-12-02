import type { ArtWork } from "../types";

// ポントワーズ、ジャレの丘（カミーユ・ピサロ）。基本データはメトロポリタン美術館の公式 API（objects/437299）、内容は作品ページと音声ガイド（6282）で確認（2026-12-02）。
// 1867年・油彩・カンヴァス・87×114.9cm・1951年ウィリアム・チャーチ・オズボーン遺贈（51.30.2）・展示されていない・
// 作品ページ：パリの北西すぐのポントワーズの景色で、田園風景の革新的な画家というピサロの評判を確立した・1868年のサロンにもう1点の田園の絵と出品され、批評家エミール・ゾラが熱心にほめた・
// ゾラ「これこそ現代の田園だ。人が通り、土を耕し切り開いたのが感じられる」「生命と力のまれな詩」・
// 音声ガイド6282（キース・クリスチャンセン、アッシャー・ミラー）：ポントワーズの家の近くのジャレの丘・曲線の網が目を画面の中心へ導く・道の曲線はいちばん広いところで画面の横幅いっぱい・右はしに丘、生け垣、ポプラへ続く縦の形・
// 師コローの影響がまだ見える・進歩的な批評家から高く評価された・1874年の第1回印象派展への参加を予告する。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は montmartre.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館の画像、PD-Art）。推定価格は docs/art-price.md の規則。

export const JALAIS: ArtWork = {
  id: "jalais",
  group: "seiyo",
  title: "ポントワーズ、ジャレの丘",
  artist: "カミーユ・ピサロ",
  hitokoto:
    "画面いっぱいにうねる道、畑の続く丘、大きな雲。作家ゾラが「現代の田園」とほめた、ピサロの出世作。",
  data: [
    ["制作", "1867年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦87×横114.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/jalais.jpg",
    width: 1400,
    height: 1058,
    alt: "白い雲の空の下、畑がつらなる丘と、木々の間の白い家々。手前に曲がった土の道、右に茂みの斜面、道を歩く人",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館）",
      author: "カミーユ・ピサロ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Camille_Pissarro_Jalais_Hill,_Pontoise_The_Metropolitan_Museum_of_Art.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Jalais Hill, Pontoise」",
    url: "https://www.metmuseum.org/en/art/collection/search/437299",
  },
  points: [
    {
      title: "曲線の網",
      body: "道、生け垣、丘の線。いくつもの曲線が、見る人の目を画面の中心へと導きます。手前の道は、いちばん広いところで画面の横幅いっぱいに広がっています。",
      kata: ["comp", "order"],
    },
    {
      title: "縦の形",
      body: "曲線の中に、家や木などの縦の形が並び、奥のポプラの木へと続いていきます。曲線と縦の線の組み合わせを見てみましょう。",
      kata: ["comp"],
    },
    {
      title: "人が耕した土地",
      body: "畑の区切りや道に、人が土地を耕し、切り開いたあとが見えます。ゾラはそこに「現代の田園」を感じました。",
      kata: ["place", "icon"],
    },
  ],
  stories: [
    {
      title: "ゾラの絶賛",
      body: "この絵は1868年のサロン（官展）に出品され、作家で批評家のエミール・ゾラが熱心にほめました。ゾラは「これこそ現代の田園だ」「生命と力のまれな詩」と書いています。",
    },
    {
      title: "家の近くの丘",
      body: "ジャレの丘は、パリの北西にあるポントワーズの、ピサロの家の近くでした。この絵で、ピサロは田園風景の新しい画家として認められていきます。",
    },
    {
      title: "印象派の前ぶれ",
      body: "この絵には、師コローの影響がまだ見られます。いっぽうで、数年後の1874年、ピサロが第1回印象派展に加わることを予告する絵でもあると、音声ガイドは話しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "人が手を入れた「現代の田園」を描いた",
    },
    { key: "技術", score: 4, why: "曲線と縦の形で、目を中心へ導く構図" },
    { key: "希少性", score: 4, why: "ピサロの評判を確立した出世作" },
    { key: "物語", score: 4, why: "ゾラの絶賛と、印象派の前ぶれ" },
    { key: "影響", score: 4, why: "田園風景の新しい描き方として評価された" },
  ],
  price: {
    anchor: {
      title: "モンマルトル大通り、春の朝",
      artist: "カミーユ・ピサロ",
      sale: "2014年2月、サザビーズ（ロンドン）。1,968万ポンド",
      year: 2014,
      usd: 32_100_000,
      usdLabel: "約3,210万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "HENI「The Painting Stolen by the Nazis That Set Camille Pissarro's Auction Record」",
        url: "https://heni.com/news/article/camille-pissarro-le-boulevard-montmartre-matinee-de-printemps-2014-02-05",
      },
      rule: "① 同じ作者・同じ連作の作品。ピサロの落札最高額（2014年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響2",
      views: 30_070,
      viewsNote:
        "基準の作品の記事がないため、作者「カミーユ・ピサロ」の記事でくらべた",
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
      id: "montmartre",
      text: "同じピサロ。30年後のパリの大通りと、若いころの田園の丘を比べましょう。",
    },
    {
      id: "haystacks",
      text: "同じ19世紀フランスの田園風景。ミレーの収穫のあとの畑と比べましょう。",
    },
  ],
  kata: ["comp", "order", "place", "icon"],
  quiz: [
    {
      q: "この絵を「これこそ現代の田園だ」とほめた作家はだれですか。",
      a: "エミール・ゾラ",
      why: "1868年のサロンに出品された。",
    },
    {
      q: "この絵の構図で、見る人の目を画面の中心へ導いているものは何ですか。",
      a: "道や丘の曲線",
      why: "道はいちばん広いところで画面の横幅いっぱい。",
    },
    {
      q: "ピサロが第1回印象派展に参加したのは何年ですか。",
      a: "1874年",
      why: "この絵はそれを予告するといわれる。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Jalais Hill, Pontoise」（作品ページ・音声ガイド 6282）",
      url: "https://www.metmuseum.org/en/art/collection/search/437299",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437299）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437299",
    },
  ],
  checkedAt: "2026-12-02",
};
