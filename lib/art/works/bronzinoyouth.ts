import type { ArtWork } from "../types";

// 本を持つ若い男性の肖像（ブロンズィーノ）。基本データはメトロポリタン美術館の公式 API（objects/435802）、内容は作品ページで確認（2026-12-02）。
// 1530年代・油彩・板・95.6×74.9cm・1929年H・O・ハヴマイヤー夫人遺贈（ハヴマイヤー・コレクション、29.100.16）・
// 作品ページ：この傲慢そうな若者がだれかはわからない・フィレンツェのブロンズィーノの親しい文学仲間の1人で、おそらく詩の本を持つ・
// テーブルと椅子の頭部や、ズボンのひだにほとんど隠れた仮面のような顔に、古代ローマの空想的な装飾「グロテスク」を使う・怪物のような顔は若者の整った顔立ちと対照をなし、念入りにつくった見た目もまた一種の仮面かもしれない。
// 音声ガイド5102（文字起こしなし）、2217・2231（服装）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2023年1月31日ごろ、サザビーズ（ニューヨーク）「羽根ペンと紙を持つ若い男性の肖像」1,070万ドル、ブロンズィーノの世界最高額（artdaily）。
// 画像は Wikimedia Commons（メトロポリタン美術館の画像、PD-Art）。推定価格は docs/art-price.md の規則。

export const BRONZINOYOUTH: ArtWork = {
  id: "bronzinoyouth",
  group: "seiyo",
  title: "本を持つ若い男性の肖像",
  artist: "ブロンズィーノ",
  hitokoto:
    "黒い服で腰に手をあて、すました顔の若者。机や椅子にひそむ怪物の顔は、若者の「仮面」を表しているのかもしれない。",
  data: [
    ["制作", "1530年代"],
    ["材料", "油彩・板"],
    ["大きさ", "縦95.6×横74.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/bronzinoyouth.jpg",
    width: 946,
    height: 1200,
    alt: "灰色の室内で、黒い服と黒い帽子の若い男性が腰に手をあてて立つ。左手は机の上の本に指をはさむ。机の脚と右の椅子に彫られた顔",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館）",
      author: "ブロンズィーノ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Bronzino_(Agnolo_di_Cosimo_di_Mariano)_-_Portrait_of_a_Young_Man_-_The_Metropolitan_Museum_of_Art.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Portrait of a Young Man」",
    url: "https://www.metmuseum.org/en/art/collection/search/435802",
  },
  points: [
    {
      title: "ひそむ怪物の顔",
      body: "机の脚や右の椅子をよく見ると、怪物のような顔が彫られています。ズボンのひだにも、ほとんど隠れた仮面のような顔があります。古代ローマの空想的な飾り「グロテスク」です。",
      kata: ["icon", "sym"],
    },
    {
      title: "整った顔と仮面",
      body: "怪物の顔は、若者の整った顔立ちと対照的です。美術館は、念入りにつくった若者の見た目もまた、一種の「仮面」なのかもしれないと説明しています。",
      kata: ["sym", "compare"],
    },
    {
      title: "指をはさんだ本",
      body: "若者は、机の上の本に指をはさんで見せています。おそらく詩の本で、若者が文学を好む人物であることを示しています。",
      kata: ["icon"],
    },
  ],
  stories: [
    {
      title: "名前のわからない若者",
      body: "この少しえらそうな若者がだれなのかは、わかっていません。フィレンツェで、ブロンズィーノの親しい文学仲間の1人だったと考えられています。",
    },
    {
      title: "服装も見どころ",
      body: "メトロポリタン美術館には、この絵の服装を解説する音声ガイドもあります。黒い服や白い襟にも注目しましょう。",
    },
    {
      title: "2023年の記録",
      body: "2023年、ブロンズィーノの別の若い男性の肖像がニューヨークのオークションで1,070万ドルで落札され、ブロンズィーノの世界最高額になりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "飾りの怪物の顔で、人物の内面をほのめかした",
    },
    { key: "技術", score: 5, why: "黒い服のひだと、なめらかな肌を描き分ける" },
    { key: "希少性", score: 4, why: "16世紀の板に描かれた肖像" },
    { key: "物語", score: 4, why: "名前のわからない若者と、隠れた顔" },
    { key: "影響", score: 4, why: "2023年に世界最高額を記録した画家の作品" },
  ],
  price: {
    anchor: {
      title: "羽根ペンと紙を持つ若い男性の肖像",
      artist: "ブロンズィーノ",
      sale: "2023年1月、サザビーズ（ニューヨーク）",
      year: 2023,
      usd: 10_700_000,
      usdLabel: "約1,070万ドル（記事の金額）",
      source: {
        label:
          "artdaily「New auction record set for Bronzino during Sotheby's $100M Masters Week」",
        url: "https://artdaily.com/news/154054/New-auction-record-set-for-Bronzino-during-Sotheby-s--100M-Masters-Week",
      },
      rule: "① 同じ作者の作品。ブロンズィーノの落札最高額（記事の時点）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響3",
      views: 5_024,
      viewsNote:
        "基準の作品の記事がないため、作者「アーニョロ・ブロンズィーノ」の記事でくらべた",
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
      id: "grandtour",
      text: "どちらも、名前のわからない若者の肖像。16世紀フィレンツェと18世紀ローマで、若者は何を見せたかったのでしょう。",
    },
    {
      id: "luther",
      text: "同じ16世紀の黒い服の肖像。宗教改革者ルターと、フィレンツェの若者を比べましょう。",
    },
  ],
  kata: ["icon", "sym", "compare"],
  quiz: [
    {
      q: "机や椅子に彫られた、古代ローマ風の空想的な飾りを何とよびますか。",
      a: "グロテスク",
      why: "怪物のような顔が若者の整った顔と対照をなす。",
    },
    {
      q: "若者が手にしている本は、何の本だと考えられていますか。",
      a: "詩の本",
      why: "ブロンズィーノの文学仲間の1人とみられる。",
    },
    {
      q: "この若者がだれなのかは、わかっていますか。",
      a: "わかっていない",
      why: "フィレンツェの文学仲間の1人と考えられている。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Portrait of a Young Man」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435802",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435802）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435802",
    },
  ],
  checkedAt: "2026-12-02",
};
