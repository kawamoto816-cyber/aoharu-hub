import type { ArtWork } from "../types";

// 平治物語絵巻 六波羅行幸巻（東京国立博物館）。年・大きさ・材料・描かれた場面・4つの段・ほかに残る巻・詞書の筆跡は
// 東京国立博物館の Google Arts & Culture の解説、国宝であること・伝来・「軍記物絵巻の最高傑作」は Business Insider Japan（2025年、東博研究員への取材）、
// 一群の巻の所在は文化遺産オンライン「平治物語絵（常盤巻）」の解説で確認（2026-12-01）。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則。

export const HEIJI: ArtWork = {
  id: "heiji",
  group: "kokuho",
  title: "平治物語絵巻 六波羅行幸巻",
  reading: "へいじものがたりえまき ろくはらぎょうこうのまき",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "女房の姿に変装した天皇が、牛車で御所をぬけ出す。平治の乱の緊迫した場面を描いた絵巻。",
  data: [
    ["時代", "鎌倉時代・13世紀"],
    ["形", "絵巻 1巻（全4段）"],
    ["材料", "紙本着色"],
    ["大きさ", "縦42.2×長さ952.9cm"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/heiji.jpg",
    width: 1200,
    height: 414,
    alt: "御所の大きな屋根の下で、よろいを着た武士たちが動き回る場面",
    note: "部分",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不詳",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Heiji_Monogatari_Emaki_-_Rokuhara_scroll_part_2.jpg",
    },
  },
  official: {
    label:
      "東京国立博物館「平治物語絵巻 六波羅行幸巻」（Google Arts & Culture）",
    url: "https://artsandculture.google.com/asset/vQHjIQ9Rd11v-Q",
  },
  points: [
    {
      title: "牛車の簾をはね上げる武士",
      body: "第1段では、天皇と中宮が乗った牛車の簾を武士たちがはね上げ、中をあらためます。中にいるのは、女房の姿に変装した二条天皇。見つかるかどうかの緊張感を読み取りましょう。",
      kata: ["order", "words"],
    },
    {
      title: "4つの場面を順に",
      body: "天皇の脱出（第1段）、美福門院の御幸（第2段）、かけつける公家たち（第3段）、うろたえる藤原信頼（第4段）。絵巻は右から左へ、時間の流れにそって読んでいきます。",
      kata: ["byobu", "order"],
    },
    {
      title: "詞書の筆跡",
      body: "絵の前の文章（詞書）は、弘誓院教家（1194〜1255年）の晩年の筆とされ、そこから13世紀なかごろの制作と考えられています。",
      kata: ["sho", "style"],
    },
  ],
  stories: [
    {
      title: "1159年、平治の乱",
      body: "1159年に起きた平治の乱を描いた絵巻です。この巻では、二条天皇が女房に変装してぬけ出し、平清盛の六波羅の屋敷へ移るまでが描かれます。",
    },
    {
      title: "ばらばらになった絵巻",
      body: "もとはもっと多くの巻がありましたが、いまは3巻と十数点の断片しか残っていません。ほかの巻は、ボストン美術館の「三条殿夜討巻」、静嘉堂文庫美術館の「信西巻」です。",
    },
    {
      title: "大名家から博物館へ",
      body: "江戸時代には豊後日出藩の木下家に伝わり、その後、出雲松江藩の松平治郷（不昧）のものになりました。いまは東京国立博物館が所蔵し、「軍記物絵巻の最高傑作」と紹介されています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "戦乱の緊張を、人の動きと表情で描いた軍記物の絵巻",
    },
    { key: "技術", score: 5, why: "大勢の武士や公家を、細かく描き分ける" },
    {
      key: "希少性",
      score: 5,
      why: "3巻しか残らない平治物語絵巻の1巻で、国宝",
    },
    {
      key: "物語",
      score: 5,
      why: "天皇の変装脱出、ばらばらになった巻、大名家の伝来",
    },
    {
      key: "影響",
      score: 4,
      why: "軍記物絵巻の代表として紹介されつづけている",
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
      rule: "③ 同じ時代（鎌倉）の日本の美術の落札記録。絵巻で、出典のある大きな落札記録が見つからなかったため（伴大納言絵巻など、ほかの絵巻と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote:
        "基準の作品の記事がないため、作者「運慶」の記事でくらべた。この作品は「平治物語絵巻」の記事（3巻まとめての記事）",
    },
    views: 8_444,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "bandainagon",
      text: "どちらも事件を描いた絵巻。応天門の炎と、平治の乱の武士たちです。",
    },
    {
      id: "moko",
      text: "どちらも武士の戦いを描いた鎌倉時代の絵巻。描き方のちがいを比べましょう。",
    },
  ],
  kata: ["order", "byobu", "words", "sho", "compare"],
  quiz: [
    {
      q: "六波羅行幸巻で、二条天皇はどんな姿に変装して御所をぬけ出しましたか。",
      a: "女房（宮仕えの女性）の姿",
      why: "平清盛の六波羅の屋敷へ移った。",
    },
    {
      q: "平治物語絵巻が描いている戦乱は、何年に起きましたか。",
      a: "1159年（平治の乱）",
      why: "いまは3巻と断片しか残っていない。",
    },
    {
      q: "平治物語絵巻のうち、ボストン美術館にある巻は何ですか。",
      a: "三条殿夜討巻",
      why: "静嘉堂文庫美術館には「信西巻」がある。",
    },
  ],
  related: [{ label: "中学美術：絵巻物", href: "/learn/lecture/j-art-emaki" }],
  sources: [
    {
      label:
        "東京国立博物館「平治物語絵巻 六波羅行幸巻」（Google Arts & Culture）",
      url: "https://artsandculture.google.com/asset/vQHjIQ9Rd11v-Q",
    },
    {
      label: "Business Insider Japan「平治物語絵巻 六波羅行幸巻」（2025年）",
      url: "https://www.businessinsider.jp/article/heijimonogatari_must-see-in-a-lifetime/",
    },
    {
      label: "文化遺産オンライン「紙本著色平治物語絵（常盤巻）」",
      url: "https://online.bunka.go.jp/db/heritages/detail/180182",
    },
  ],
  checkedAt: "2026-12-01",
};
