import type { ArtWork } from "../types";

// 唐獅子図屏風（狩野永徳）。事実は文化遺産オンライン、キヤノン綴プロジェクト、山口県文書館の資料、アイエム（2024年）で確認（2026-12-01）。
// 秀吉が毛利家に贈ったという話は、確かめたどの資料にもないので書かない。常信と永徳の続柄は資料で食い違うので書かない。

export const KARAJISHI: ArtWork = {
  id: "karajishi",
  group: "kokuho",
  title: "唐獅子図屏風",
  reading: "からじしずびょうぶ",
  artist: "狩野永徳（左隻は狩野常信）",
  kokuho: true,
  hitokoto:
    "高さ2m超えの金の画面を、2頭の獅子がのし歩く。天下人の時代の「強さ」を絵にした。",
  data: [
    ["時代", "右隻は安土桃山時代・16世紀、左隻は江戸時代・17世紀"],
    ["形", "六曲一双の屏風（右隻が国宝、左隻は国宝の附）"],
    ["材料", "紙本金地著色"],
    ["大きさ", "右隻 縦223.6×横451.8cm、左隻 縦224.0×横453.5cm"],
    ["所蔵", "皇居三の丸尚蔵館（東京）"],
    ["国宝の指定", "2021年"],
  ],
  image: {
    src: "/media/art/karajishi.jpg",
    width: 1200,
    height: 593,
    alt: "金地の六曲屏風に、うずまく毛並みの2頭の唐獅子が、岩のあいだを並んで歩いている",
    note: "右隻（狩野永徳）",
    credit: {
      via: "Wikimedia Commons",
      author: "狩野永徳",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Kano_Eitoku_002.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「紙本金地著色唐獅子図〈狩野永徳筆／六曲屛風〉」",
    url: "https://online.bunka.go.jp/heritages/detail/543468",
  },
  points: [
    {
      title: "画面からはみ出しそうな大きさ",
      body: "屏風の高さは2mを超えます。その画面いっぱいに、2頭の唐獅子が大きく描かれています。実物の前に立つと、見上げるような迫力です。",
      kata: ["comp", "place"],
    },
    {
      title: "うずまく毛並みと太い輪郭",
      body: "たてがみや尾は、渦を巻く形でくり返し描かれ、体は太い線でくっきり縁どられています。力強い筆づかいと明るい色が、桃山時代らしい豪快さを生んでいます。",
      kata: ["style", "mat"],
    },
    {
      title: "右と左で、時代がちがう",
      body: "右隻は永徳、左隻は江戸時代に狩野常信が右隻に合わせて描いたものです。左隻の獅子はかわいらしく、滝や波で奥行きを出しています。2つを見比べると、時代による画風のちがいが分かります。",
      kata: ["compare", "style"],
    },
  ],
  stories: [
    {
      title: "毛利家から皇室へ",
      body: "江戸時代には萩藩（長州藩）の毛利家に伝わり、明治21年（1888年）、新しい皇居ができたときに、旧藩主の毛利元徳から皇室に献上されました。",
    },
    {
      title: "献上の年の写真",
      body: "1888年4月に、美術展覧会に出品されたときの写真が残っているとされます。",
    },
    {
      title: "皇室の宝から国宝へ",
      body: "動植綵絵などとともに、2021年に国宝に指定されました。右隻が国宝、左隻はそれに附属するもの（附）として指定されています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "巨大な画面に獣を大きく置く、桃山の大画様式の代表",
    },
    { key: "技術", score: 4, why: "太い輪郭と渦の毛並みで、量感と動きを出す" },
    { key: "希少性", score: 5, why: "永徳の代表作で国宝" },
    { key: "物語", score: 4, why: "毛利家から皇室へ、そして国宝へ" },
    {
      key: "影響",
      score: 5,
      why: "桃山文化を体現する作品として紹介されつづけている",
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
      rule: "③ 日本の前近代の美術の落札記録。永徳や桃山時代の屏風で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 9_495,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "rakuchu",
      text: "同じ永徳の国宝。細かい町の地図と、大きな2頭の獅子。同じ作者とは思えないちがいです。",
    },
    {
      id: "shorin",
      text: "同じ桃山時代の屏風。金と色の豪快さと、墨だけの静けさを比べましょう。",
    },
  ],
  kata: ["comp", "style", "mat", "compare", "place"],
  quiz: [
    {
      q: "唐獅子図屏風の左隻を、江戸時代に描いた絵師はだれですか。",
      a: "狩野常信",
      why: "右隻の永徳の図柄に合わせて描いた。",
    },
    {
      q: "唐獅子図屏風は、明治時代にどの家から皇室に献上されましたか。",
      a: "毛利家（旧萩藩主）",
      why: "明治21年（1888年）、新しい皇居の落成のときに献上された。",
    },
    {
      q: "唐獅子図屏風の右隻と左隻のうち、国宝に指定されているのはどちらですか。",
      a: "右隻（左隻は附として指定）",
      why: "右隻が狩野永徳の筆。",
    },
  ],
  related: [{ label: "中学美術：形と構図", href: "/learn/lecture/j-art-kozu" }],
  sources: [
    {
      label:
        "文化遺産オンライン「紙本金地著色唐獅子図〈狩野永徳筆／六曲屛風〉」",
      url: "https://online.bunka.go.jp/heritages/detail/543468",
    },
    {
      label: "キヤノン 綴プロジェクト「唐獅子図屏風」（原本の情報）",
      url: "https://global.canon/ja/tsuzuri/works/karajishizu",
    },
    {
      label: "山口県文書館の資料（毛利家から皇室への献上）",
      url: "https://archives.pref.yamaguchi.lg.jp/user_data/upload/File/ags/3-1-6-020.pdf",
    },
    {
      label: "アイエム「皇居三の丸尚蔵館 名品展」（2024年）",
      url: "https://www.museum.or.jp/report/116569",
    },
  ],
  checkedAt: "2026-12-01",
};
