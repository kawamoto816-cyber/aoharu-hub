import type { ArtWork } from "../types";

// 周茂叔愛蓮図（狩野正信・九州国立博物館）。室町時代15世紀後半・紙本墨画淡彩 掛幅・84.5×33.0cm・国宝・
// 正信は1434年生、1530年に97歳で没と伝わる（狩野派の祖）・主題は周茂叔（周敦頤 1017〜1073）の「愛蓮説」、舟の上の左の高士が周茂叔・四愛図の一つ・
// 南宋絵画に由来する対角線の構図「辺角の景」・画賛なし・水墨のあと藍を木に点々と・広い意味で馬遠様・「正信」の白文鼎印で署名なし・
// 霞と柳が見どころ・柳の図柄が馬遠「柳下宿鷺」の模本とほぼ共通・注文主は不明は、artscape 影山幸一「アート・アーカイブ探求」で確認（2026-12-02）。
// 国宝の指定年は今回の資料にないので書かない。「狩野派の祖」は資料にないので書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const SHUMOSHUKU: ArtWork = {
  id: "shumoshuku",
  group: "kokuho",
  title: "周茂叔愛蓮図",
  reading: "しゅうもしゅくあいれんず",
  artist: "狩野正信",
  kokuho: true,
  hitokoto:
    "蓮を愛した中国の学者が、小舟から花をながめる。大きな柳と霞が、静かな時間をつくる。",
  data: [
    ["時代", "室町時代・15世紀後半"],
    ["形", "掛軸 1幅"],
    ["材料", "紙本墨画淡彩"],
    ["大きさ", "84.5×33.0cm"],
    ["所蔵", "九州国立博物館"],
  ],
  image: {
    src: "/media/art/shumoshuku.jpg",
    width: 473,
    height: 1200,
    alt: "霞のかかった水辺に、大きな柳の木が斜めにのびる。下の方に、蓮の葉の中を進む小舟と人物",
    credit: {
      via: "Wikimedia Commons",
      author: "狩野正信",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Zhou_Maoshu_Appreciating_Lotuses.jpg",
    },
  },
  official: {
    label: "artscape 影山幸一「狩野正信《周茂叔愛蓮図》」",
    url: "https://artscape.jp/study/art-achive/10114963_1982.html",
  },
  points: [
    {
      title: "かたよせた構図",
      body: "柳や岸を画面の片すみに寄せ、残りを広い水面と霞にしています。南宋の絵画に由来する「辺角の景」という対角線の構図です。",
      kata: ["comp", "style"],
    },
    {
      title: "柳と霞",
      body: "見どころは大きな柳と霞。水墨で描いたあと、柳に藍の色をリズミカルに点々と置いています。",
      kata: ["color", "light"],
    },
    {
      title: "小さな主人公",
      body: "主人公の周茂叔は、画面の下の小舟の上。左側に座る人物です。広い景色の中から見つけてみましょう。",
      kata: ["order", "icon"],
    },
  ],
  stories: [
    {
      title: "蓮を愛した学者",
      body: "周茂叔（周敦頤、1017〜1073）は中国の学者で、蓮の花を愛する文章「愛蓮説」を書きました。この絵はその文章をもとにしています。菊・蘭・梅を愛した人物を描く絵と合わせて「四愛図」とよばれる主題の一つです。",
    },
    {
      title: "名前のかわりに印",
      body: "署名はなく、「正信」の印が押されています。画の上に詩を書いた賛もありません。",
    },
    {
      title: "97歳まで生きた絵師",
      body: "狩野正信は1434年に生まれ、1530年に97歳で亡くなったと伝わります。柳の形は、中国・南宋の画家 馬遠の絵の写しとほぼ同じだと指摘されています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "中国の主題と構図を、日本の水墨で描いた",
    },
    { key: "技術", score: 4, why: "霞の広がりと、柳の藍の点の色づけ" },
    { key: "希少性", score: 5, why: "狩野正信の代表作で、国宝" },
    { key: "物語", score: 4, why: "愛蓮説と、97歳まで生きた絵師" },
    {
      key: "影響",
      score: 4,
      why: "室町の水墨画の名品として紹介される",
    },
  ],
  price: {
    anchor: {
      title: "大日如来坐像",
      artist: "運慶（とされる）",
      sale: "2008年3月、クリスティーズ（ニューヨーク）",
      year: 2008,
      usd: 14_377_000,
      usdLabel: "約1,438万ドル（手数料こみ）",
      source: {
        label:
          "The Art Wolf「Dainichi Nyorai sold」（2008年3月20日。日本美術の落札記録と報じた）",
        url: "https://theartwolf.com/news/dainichi-nyorai-sold/",
      },
      rule: "③ 同じ時代（室町）の日本の美術の落札記録。正信の作品の落札記録は見つからなかったため（雪舟の作品と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "haboku",
      text: "どちらも室町時代の水墨画の国宝。雪舟の破墨山水と、正信の周茂叔愛蓮図。霞の表し方を比べましょう。",
    },
    {
      id: "hyonen",
      text: "どちらも水辺と人物を描いた室町の水墨画。中国の画法をどう取り入れたかを見くらべましょう。",
    },
  ],
  kata: ["comp", "style", "color", "order", "compare"],
  quiz: [
    {
      q: "周茂叔が書いた、蓮の花を愛する文章を何といいますか。",
      a: "愛蓮説",
      why: "周茂叔愛蓮図はこの文章をもとにしている。",
    },
    {
      q: "画面の片すみに景色を寄せる、南宋絵画に由来する構図を何といいますか。",
      a: "辺角の景",
      why: "残りの広い部分が水面と霞になる。",
    },
    {
      q: "周茂叔愛蓮図を所蔵する国立博物館はどこですか。",
      a: "九州国立博物館",
      why: "狩野正信の作。",
    },
  ],
  related: [
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
  ],
  sources: [
    {
      label: "artscape 影山幸一「狩野正信《周茂叔愛蓮図》」",
      url: "https://artscape.jp/study/art-achive/10114963_1982.html",
    },
  ],
  checkedAt: "2026-12-02",
};
