import type { ArtWork } from "../types";

// 東大寺 執金剛神立像（法華堂、秘仏）。奈良時代（天平）・塑造・像高1.70m・国宝指定名「塑造執金剛神立像〈法華堂安置〉」・造像の時期は諸説あり・
// 良弁の命日とされる12月16日だけ拝観できる秘仏・金剛杵を振り下ろそうとする姿、インドで釈迦を守り、のちの金剛力士・仁王につながるとされる・
// 本尊の不空羂索観音と背中合わせに黒い厨子に安置、内陣で北向きはこの像だけ・良弁の念持仏と伝わる・
// 『東大寺縁起絵詞』の伝説（平将門の乱のとき大きな蜂になって将門を刺した、そのとき切られて髪のひもが1本ない）・国家鎮護の守護神として信仰・
// 東京芸大と東京理科大の顔料分析で造像当時は極彩色、左腕の朱と緑がとくに鮮やか、は nippon.com「仏像にまみえる」（六田知弘）で確認（2026-12-02）。
// 画像は Wikimedia Commons（1910年刊『Japanese Temples and Their Treasures』の写真、PD-old-100）。推定価格は docs/art-price.md の規則。

export const SHUKONGO: ArtWork = {
  id: "shukongo",
  group: "kokuho",
  title: "東大寺 執金剛神立像",
  reading: "とうだいじ しゅこんごうじんりゅうぞう",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "1年に1日、12月16日だけ扉が開く秘仏。いまにも武器を振り下ろしそうな、天平の土の守護神。",
  data: [
    ["時代", "奈良時代（天平時代）"],
    ["形", "立像 1軀"],
    ["材料", "塑造（土）、彩色"],
    ["大きさ", "像高1.70m"],
    ["所蔵", "東大寺（法華堂、秘仏）"],
  ],
  image: {
    src: "/media/art/shukongo.jpg",
    width: 892,
    height: 1200,
    alt: "目をむいて口を開き、右手に武器をふりかざす、よろい姿の像の白黒写真",
    note: "1910年の本に載った写真",
    credit: {
      via: "Wikimedia Commons",
      author:
        "作者不明（『Japanese Temples and Their Treasures』審美書院、1910年）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:%E3%80%8EJapanese_Temples_and_Their_Treasures%E3%80%8F%E3%80%8A%E5%9F%B7%E9%87%91%E5%89%9B%E7%A5%9E%E7%AB%8B%E5%83%8F%E3%80%8B8%E4%B8%96%E7%B4%80%E3%80%81%E5%A5%88%E8%89%AF%E6%99%82%E4%BB%A3%E3%80%81%E6%9D%B1%E5%A4%A7%E5%AF%BA%EF%BC%88%E6%B3%95%E8%8F%AF%E5%A0%82%E6%89%80%E5%9C%A8%EF%BC%89%E3%80%81%E5%A5%88%E8%89%AF.jpg",
    },
  },
  official: {
    label: "nippon.com「仏像にまみえる 東大寺 執金剛神立像」",
    url: "https://www.nippon.com/ja/japan-topics/b10931/",
  },
  points: [
    {
      title: "振り下ろす直前",
      body: "右手に持った金剛杵（仏の敵をうつ武器）を、いまにも振り下ろそうとする瞬間の姿です。目、口、腕の筋肉の緊張を見てみましょう。",
      kata: ["style", "order"],
    },
    {
      title: "土でつくった像",
      body: "木や金属ではなく、土（粘土）を盛り上げてつくる「塑造」。細かな表情や衣のしわまで、土で表しています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "本当は極彩色",
      body: "大学の研究で表面の顔料を調べたところ、つくられた当時は色あざやかだったことが分かりました。とくに左腕の朱と緑がよく残っています。",
      kata: ["color", "light"],
    },
  ],
  stories: [
    {
      title: "1年に1日だけ",
      body: "東大寺を開いた良弁の命日とされる12月16日だけ、拝観できます。良弁が日ごろ拝んだ仏（念持仏）と伝わります。",
    },
    {
      title: "背中合わせの仏",
      body: "法華堂の本尊・不空羂索観音と背中合わせに、黒い厨子の中にまつられています。お堂の中で北を向いているのは、この像だけです。",
    },
    {
      title: "蜂になった守護神",
      body: "平将門の乱のとき、この像が大きな蜂になって将門を刺したという伝説があります。そのとき将門に切られたため、髪のひもが1本ない、と語られます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "動きの一瞬を、土の像で表した",
    },
    { key: "技術", score: 5, why: "塑造で、筋肉の緊張と表情を写す" },
    { key: "希少性", score: 5, why: "天平の塑像の名品で、年に1日だけの秘仏" },
    { key: "物語", score: 5, why: "良弁の念持仏と、蜂になった伝説" },
    {
      key: "影響",
      score: 3,
      why: "のちの金剛力士（仁王）につながる姿とされる",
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
      rule: "② 同じ分野（日本の仏像）の落札記録。奈良時代の仏像で、出典のある落札記録が見つからなかったため",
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
      why: "国宝・寺の所蔵品として、来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "fukuken",
      text: "法華堂で背中合わせにまつられる本尊。静かな観音と、怒りの守護神です。",
    },
    {
      id: "niou",
      text: "執金剛神の姿は、のちの金剛力士につながるとされます。天平の土の像と、鎌倉の巨大な木の像を比べましょう。",
    },
  ],
  kata: ["style", "order", "mat", "color", "compare"],
  quiz: [
    {
      q: "東大寺の執金剛神立像を拝観できるのは、1年のうちいつですか。",
      a: "12月16日",
      why: "東大寺を開いた良弁の命日とされる日。",
    },
    {
      q: "土（粘土）を盛り上げて像をつくる技法を何といいますか。",
      a: "塑造",
      why: "執金剛神立像は塑造。",
    },
    {
      q: "執金剛神が手に持つ、仏の敵をうつ武器を何といいますか。",
      a: "金剛杵",
      why: "いまにも振り下ろそうとする姿。",
    },
  ],
  sources: [
    {
      label: "nippon.com「仏像にまみえる 東大寺 執金剛神立像」（六田知弘）",
      url: "https://www.nippon.com/ja/japan-topics/b10931/",
    },
  ],
  checkedAt: "2026-12-02",
};
