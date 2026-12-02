import type { ArtWork } from "../types";

// 干し草の山：秋（ジャン＝フランソワ・ミレー）。基本データはメトロポリタン美術館の公式 API（objects/437097）、内容は作品ページで確認（2026-12-02）。
// 1874年ごろ・油彩・カンヴァス・85.1×110.2cm・1959年リリアン・S・ティムケン遺贈（60.71.12）・
// 作品ページ：1868年（4月）にアルザスの実業家フレデリック・アルトマンが注文した「四季」の連作の1点・ミレーはそれから7年間、とぎれとぎれに描いた・
// 秋、収穫が終わり、落ち穂拾いの人たちは去り、羊が残って草を食む・干し草の山の向こうにシャイイの平原とバルビゾンの屋根・
// ゆるく下絵のような仕上げは晩年の特徴・暗いライラック色がかったピンクの下地がところどころ見え、干し草の山と羊の輪郭に下描きが見える。音声ガイド6082（文字起こしなし）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2024年10月9日、クリスティーズ（ニューヨーク）「子を見守る農婦」（1858年）30万2,400ドル（手数料込み）。HENI の記事。記録ではなく近年の落札例。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const HAYSTACKS: ArtWork = {
  id: "haystacks",
  group: "seiyo",
  title: "干し草の山：秋",
  artist: "ジャン＝フランソワ・ミレー",
  hitokoto:
    "暗い雲の空、大きな干し草の山、草を食む羊の群れ。収穫の終わった畑の秋を描いた「四季」の1枚。",
  data: [
    ["制作", "1874年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦85.1×横110.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/haystacks.jpg",
    width: 1400,
    height: 1093,
    alt: "暗い雲の空の下、平らな畑に3つの大きな干し草の山。手前に羊の群れが広がって草を食み、右奥に村の屋根",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン＝フランソワ・ミレー",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Haystacks-_Autumn_MET_DP124093.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Haystacks: Autumn」",
    url: "https://www.metmuseum.org/en/art/collection/search/437097",
  },
  points: [
    {
      title: "収穫のあとの畑",
      body: "秋、収穫が終わり、落ち穂拾いの人たちも去った畑。残された羊たちが草を食んでいます。人のいない畑に、季節の終わりが感じられます。",
      kata: ["place", "icon"],
    },
    {
      title: "向こうに見える村",
      body: "干し草の山の向こうには、シャイイの平原と、バルビゾン村の屋根が見えます。ミレーが亡くなったバルビゾンのあたりの風景です。",
      kata: ["place", "order"],
    },
    {
      title: "下絵が見える",
      body: "ゆるく、下絵のような仕上げは、ミレーの晩年の特徴です。干し草の山や羊の輪郭には下描きの線が、ところどころに暗いピンク色の下地が見えています。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "「四季」の注文",
      body: "1868年、アルザスの実業家フレデリック・アルトマンが、四季を描く連作をミレーに注文しました。この絵はその「秋」です。",
    },
    {
      title: "7年がかりの連作",
      body: "ミレーは、それから7年間、とぎれとぎれにこの連作を描きつづけました。ミレーは1875年にバルビゾンで亡くなっています。",
    },
    {
      title: "落ち穂拾いが去ったあと",
      body: "美術館は、この絵を「収穫が終わり、落ち穂拾いの人たちが去ったあと」の場面だと説明しています。人の姿はなく、羊だけが残った畑を描いています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "人のいない畑で、季節の終わりを描いた",
    },
    { key: "技術", score: 4, why: "暗い空と光る干し草の山の対比" },
    { key: "希少性", score: 4, why: "晩年の「四季」連作の1点" },
    { key: "物語", score: 4, why: "四季の注文と、7年がかりの制作" },
    { key: "影響", score: 4, why: "晩年の連作の1点" },
  ],
  price: {
    anchor: {
      title: "子を見守る農婦",
      artist: "ジャン＝フランソワ・ミレー",
      sale: "2024年10月、クリスティーズ（ニューヨーク）",
      year: 2024,
      usd: 302_400,
      usdLabel: "約30万ドル（記事の金額、手数料込み）",
      source: {
        label:
          "HENI「Jean Francois Millet Leads Christie's $1.92m 'European Art' Auction in New York」",
        url: "https://heni.com/news/article/jean-francois-millet-leads-christie-s-1-92m-european-art-auction-in-new-york-2024-10-09t10-00-00-04",
      },
      rule: "① 同じ作者の作品。ミレーの近年の落札例（落札最高額は確かめられなかった）",
      scoreTotal: 12,
      scoreWhy: "革新性2・技術3・希少性2・物語3・影響2",
      views: 65_986,
      viewsNote:
        "基準の作品の記事がないため、作者「ジャン＝フランソワ・ミレー」の記事でくらべた",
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
      id: "lilies",
      text: "同じフランスの、連作で描かれた自然。ミレーの四季と、モネの睡蓮を比べましょう。",
    },
    {
      id: "horsefair",
      text: "同じ19世紀フランスの、動物の群れ。ボヌールの馬と、ミレーの羊です。",
    },
  ],
  kata: ["place", "icon", "order", "style"],
  quiz: [
    {
      q: "この絵は、何という連作の1点ですか。",
      a: "四季",
      why: "1868年に実業家フレデリック・アルトマンが注文した。",
    },
    {
      q: "干し草の山の向こうに見える村は、どこですか。",
      a: "バルビゾン",
      why: "シャイイの平原の先に屋根が見える。",
    },
    {
      q: "畑に残って草を食んでいる動物は何ですか。",
      a: "羊",
      why: "収穫が終わり、落ち穂拾いの人たちは去った。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Haystacks: Autumn」（作品ページ・音声ガイド 6082）",
      url: "https://www.metmuseum.org/en/art/collection/search/437097",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437097）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437097",
    },
  ],
  checkedAt: "2026-12-02",
};
