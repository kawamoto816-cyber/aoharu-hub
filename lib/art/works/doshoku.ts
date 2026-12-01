import type { ArtWork } from "../types";

// 動植綵絵（伊藤若冲・30幅）。事実は文化遺産オンライン、キヤノン綴プロジェクト、美術手帖（2026年11月）、J-CAST（2021年）で確認（2026-12-01）。
// 推定価格は、同じ作者の1幅の落札額 × 30幅（数の補正。12/1 に式へ足した）。

export const DOSHOKU: ArtWork = {
  id: "doshoku",
  group: "kokuho",
  title: "動植綵絵",
  reading: "どうしょくさいえ",
  artist: "伊藤若冲",
  kokuho: true,
  hitokoto:
    "鶏の羽1枚、魚のうろこ1枚まで。10年かけて描いた30幅の、生きものの宇宙。",
  data: [
    [
      "時代",
      "江戸時代・18世紀（40歳を過ぎたころから、およそ10年かけて描きついだ）",
    ],
    ["形", "掛軸 30幅"],
    ["材料", "絹本著色"],
    ["大きさ", "各幅 縦およそ142cm×横およそ79〜80cm"],
    ["所蔵", "皇居三の丸尚蔵館（東京）"],
    ["国宝の指定", "2021年"],
  ],
  image: {
    src: "/media/art/doshoku.jpg",
    width: 694,
    height: 1200,
    alt: "縦長の掛軸。赤い実のなる南天の木の下に、黒い雄鶏が身をそらして立つ",
    note: "30幅のうちの1幅（黒い雄鶏と南天）",
    credit: {
      via: "Wikimedia Commons",
      author: "伊藤若冲",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:It%C5%8D_Jakuch%C5%AB_-_Black_rooster_and_nandin_(Colorful_Realm_of_Living_Beings).jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「動植綵絵」",
    url: "https://online.bunka.go.jp/index.php/heritages/detail/573012",
  },
  points: [
    {
      title: "近づいて、羽の1枚まで",
      body: "鶏の羽、魚のうろこ、花びらの1枚1枚まで、細かく描きこまれています。画面に近づいて、どこまで描いてあるかを確かめてみましょう。",
      kata: ["mat", "order"],
    },
    {
      title: "白い点で雪を降らせる",
      body: "雪中錦鶏図では、胡粉（貝殻からつくる白い絵の具）を散らして、積もった雪の質感を表しています。",
      kata: ["mat", "color"],
    },
    {
      title: "30幅をならべて見る",
      body: "鶏、鶴、魚、貝、虫、花。30幅を並べると、陸・海・空の生きものがそろった、ひとつの世界のように見えてきます。",
      kata: ["compare", "place"],
    },
  ],
  stories: [
    {
      title: "青物問屋の主人が描いた",
      body: "若冲は、京都・錦小路の青物問屋に生まれました。40歳を過ぎたころから、およそ10年をかけて、この連作を描きつぎました。",
    },
    {
      title: "お寺へ寄進、そして皇室へ",
      body: "若冲は、自分で描いた「釈迦三尊像」とともに、この30幅を京都の相国寺に寄進し、儀式に使われました。明治22年（1889年）に相国寺から皇室に献上されました。",
    },
    {
      title: "皇室の宝が国宝に",
      body: "皇室の持ち物（御物）は、長いあいだ国宝などの指定の対象外でした。2018年の宮内庁の有識者懇談会の提言をきっかけに、2021年に国宝に指定されました。",
    },
    {
      title: "早い時期の「青」",
      body: "分析によると、若冲はプルシアンブルーという青い絵の具を、早い段階で使っていたとされます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "細密な観察と大胆な色と構図を、30幅の連作にまとめた",
    },
    {
      key: "技術",
      score: 5,
      why: "羽・うろこの一つずつまで描き、胡粉などで質感を出す",
    },
    { key: "希少性", score: 5, why: "30幅がそろって伝わる国宝" },
    { key: "物語", score: 5, why: "寺への寄進、皇室への献上、御物から国宝へ" },
    {
      key: "影響",
      score: 4,
      why: "若冲ブームの中心として、多くの展覧会やデザインに登場",
    },
  ],
  price: {
    anchor: {
      title: "鶏図（花の間の鶏）",
      artist: "伊藤若冲",
      sale: "2025年11月、サザビーズ（香港）。952.5万香港ドル",
      year: 2025,
      usd: 1_223_000,
      usdLabel:
        "約122万ドル（同じ記事の歌麿の換算 5,527.5万香港ドル＝710万ドルの比で換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」（若冲の鶏図の落札額も記載）',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "① 同じ作者の作品（若冲の鶏の掛軸1幅）の落札額",
      scoreTotal: 16,
      scoreWhy: "革新性4・技術5・希少性3・物語2・影響2",
    },
    popularityFixed: {
      value: 1,
      why: "基準の作品に記事がなく、作者も同じなので1倍",
    },
    quantity: { value: 30, why: "基準は1幅、この作品は30幅の連作" },
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kohakubai",
      text: "同じ江戸時代の花の絵。光琳は形を模様にし、若冲は細部まで描きこみます。",
    },
    {
      id: "pearl",
      text: "近づくほど発見がある絵どうし。若冲の羽、フェルメールの光の点を比べましょう。",
    },
  ],
  kata: ["mat", "order", "color", "compare", "place"],
  quiz: [
    {
      q: "動植綵絵は全部で何幅ありますか。",
      a: "30幅",
      why: "およそ10年かけて描きつがれた連作。",
    },
    {
      q: "若冲が動植綵絵をいっしょに寄進した、自分で描いた仏画は何ですか。",
      a: "釈迦三尊像",
      why: "京都の相国寺に寄進し、儀式に使われた。",
    },
    {
      q: "動植綵絵が国宝に指定されたのは何年ですか。",
      a: "2021年",
      why: "皇室の持ち物（御物）だったため、長く指定の対象外だった。",
    },
  ],
  related: [
    { label: "中学美術：質感と材料", href: "/learn/lecture/j-art-shitsukan" },
    {
      label: "中学美術：配色と色の感じ方",
      href: "/learn/lecture/j-art-haishoku",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「動植綵絵」",
      url: "https://online.bunka.go.jp/index.php/heritages/detail/573012",
    },
    {
      label: "キヤノン 綴プロジェクト「動植綵絵」（原本の情報・相国寺と皇室）",
      url: "https://global.canon/ja/tsuzuri/works/doshokusaie/",
    },
    {
      label: "美術手帖「国宝 動植綵絵 いろどりの世界」（2026年11月）",
      url: "https://bijutsutecho.com/magazine/news/exhibition/33307",
    },
    {
      label: "J-CAST トレンド「若冲が『国宝画家』に大出世」（2021年）",
      url: "https://www.j-cast.com/trend/amp/2021/08/14418224.html",
    },
  ],
  checkedAt: "2026-12-01",
};
