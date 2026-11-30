import type { ArtWork } from "../types";

// 神奈川沖浪裏。基本データはメトロポリタン美術館の所蔵品（JP1847）の作品ページで確認（2026-12-01）。
// 版画なので、同じ版から刷られたものが世界の美術館にある。データはメトロポリタン美術館の1枚のもの。
// 画像：メトロポリタン美術館が CC0 で公開した別の刷り（JP2569）の画像（Commons）。

export const WAVE: ArtWork = {
  id: "wave",
  group: "sekai",
  title: "神奈川沖浪裏",
  reading: "かながわおきなみうら",
  artist: "葛飾北斎（「富嶽三十六景」より）",
  hitokoto:
    "いちばん大きい波と、いちばん小さい富士山。大きさの逆転で目をつかむ。",
  data: [
    ["制作", "1830〜32年ごろ"],
    ["形", "木版画（錦絵）。同じ版から刷られたものが、国内外の美術館に残る"],
    ["大きさ", "縦25.7×横37.9cm（メトロポリタン美術館所蔵の1枚・JP1847）"],
    ["所蔵の例", "メトロポリタン美術館（ニューヨーク）ほか"],
  ],
  image: {
    src: "/media/art/wave.jpg",
    width: 1200,
    height: 820,
    alt: "大きな波が舟におおいかぶさり、波の向こうに小さな富士山が見える木版画",
    note: "メトロポリタン美術館所蔵の1枚（JP2569）。同館が CC0 で公開",
    credit: {
      via: "Wikimedia Commons",
      author: "葛飾北斎",
      license: "CC0",
      source:
        "https://commons.wikimedia.org/wiki/File:%E3%80%8C%E5%AF%8C%E5%B6%BD%E4%B8%89%E5%8D%81%E5%85%AD%E6%99%AF_%E7%A5%9E%E5%A5%88%E5%B7%9D%E6%B2%96%E6%B5%AA%E8%A3%8F%E3%80%8D-Under_the_Wave_off_Kanagawa_(Kanagawa_oki_nami_ura),_or_The_Great_Wave,_from_the_series_Thirty-six_Views_of_Mount_Fuji_(Fugaku_sanj%C5%ABrokkei)_MET_DP141042.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Under the Wave off Kanagawa」（JP1847）",
    url: "https://www.metmuseum.org/art/collection/search/45434",
  },
  points: [
    {
      title: "近くを大きく、遠くを小さく",
      body: "手前の大波を画面いっぱいに、遠くの富士山をとても小さく描いています。大きさの差が、遠近と迫力を生みます。",
      kata: ["comp"],
    },
    {
      title: "波頭のかたち",
      body: "波の先が、つめのように割れています。一瞬の形を、型のようにはっきり描いています。",
      kata: ["comp", "style"],
    },
    {
      title: "新しい青",
      body: "輸入された化学的な絵の具、プルシアンブルー（ベロ藍）が多く使われています。鮮やかな青が刷れるようになり、1830年代の「青の流行」を代表する1枚になりました。",
      kata: ["color", "mat"],
    },
  ],
  stories: [
    {
      title: "何枚も刷られた",
      body: "浮世絵は、絵師・彫師・摺師などの分業で、同じ版からたくさん刷って売られました。そのため、同じ「神奈川沖浪裏」が、世界の何か所もの美術館にあります。",
    },
    {
      title: "作曲家の楽譜の表紙に",
      body: "フランスの作曲家ドビュッシーはこの版画を持っていて、管弦楽曲『海』の1905年の楽譜の表紙に、この波の絵が使われました。",
    },
    {
      title: "フランスの画家にも",
      body: "この版画は、モネなどフランスの画家にも影響を与えたとされます。大波の下で身をかがめる舟のこぎ手たちにも注目すると、人の小ささが迫力をつくっていることが分かります。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "手前の大波と遠くの富士山という、大胆な大きさの対比",
    },
    {
      key: "技術",
      score: 4,
      why: "絵師・彫師・摺師の分業で、細い線と鮮やかな青を刷り出す",
    },
    {
      key: "希少性",
      score: 2,
      why: "版画なので何枚も刷られた。ただし初期の刷りは貴重",
    },
    { key: "物語", score: 4, why: "ドビュッシーの楽譜など、海をこえた広がり" },
    {
      key: "影響",
      score: 5,
      why: "ヨーロッパの画家や作曲家に影響を与え、今も世界中で引用される",
    },
  ],
  price: {
    anchor: {
      title: "神奈川沖浪裏（別の刷りの1枚）",
      artist: "葛飾北斎",
      sale: "2023年3月、クリスティーズ（ニューヨーク）",
      year: 2023,
      usd: 2_800_000,
      usdLabel: "約280万ドル",
      source: {
        label:
          "artnet「A Rare Version of Hokusai's 'Great Wave' Sells for a Record $2.8 Million」",
        url: "https://news.artnet.com/market/great-wave-hokusai-asia-week-new-york-2023-2278321",
      },
      rule: "① 同じ作者・同じ作品の別の刷り（版画なので、同じ作品が何枚もある）",
      scoreTotal: 20,
      scoreWhy: "同じ作品の別の刷りなので、この作品と同じ点数",
    },
    popularityFixed: {
      value: 1,
      why: "基準が同じ作品の別の刷りなので、知名度は同じとして1倍",
    },
    condition: {
      value: 1,
      why: "刷りの状態は1枚ずつちがう。ここでは基準と同じとした",
    },
  },
  compare: [
    {
      id: "starry",
      text: "ゴッホは日本の浮世絵に強くひかれた画家です。波と空、二つのうねりを比べてみましょう。",
    },
    {
      id: "chojugiga",
      text: "どちらも線の勢いで動きを見せます。絵巻は時間の流れ、北斎は一瞬を切りとります。",
    },
  ],
  kata: ["comp", "color", "mat", "style", "compare"],
  quiz: [
    {
      q: "神奈川沖浪裏で多く使われた、輸入された化学的な青い絵の具を何といいますか。",
      a: "プルシアンブルー（ベロ藍）",
      why: "鮮やかな青が刷れるようになった。",
    },
    {
      q: "神奈川沖浪裏が、世界の何か所もの美術館にあるのはなぜですか。",
      a: "木版画で、同じ版から何枚も刷られたから",
      why: "浮世絵は分業で、たくさん刷って売られた。",
    },
    {
      q: "神奈川沖浪裏は、何という連作のうちの1枚ですか。",
      a: "富嶽三十六景",
      why: "富士山をさまざまな場所から描いた連作。",
    },
  ],
  related: [
    { label: "中学美術：浮世絵", href: "/learn/lecture/j-art-ukiyoe" },
    {
      label: "中学美術：版画の種類としくみ",
      href: "/learn/lecture/j-art-hanga",
    },
  ],
  sources: [
    {
      label:
        "The Metropolitan Museum of Art「Under the Wave off Kanagawa…」（JP1847）",
      url: "https://www.metmuseum.org/art/collection/search/45434",
    },
    {
      label:
        "Wikipedia「The Great Wave off Kanagawa」（プルシアンブルー・ドビュッシー）",
      url: "https://en.wikipedia.org/wiki/The_Great_Wave_off_Kanagawa",
    },
  ],
  checkedAt: "2026-12-01",
};
