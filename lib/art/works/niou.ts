import type { ArtWork } from "../types";

// 金剛力士立像（東大寺南大門）。年・作り手・像高・1988年からの修理と納入品・南大門は東大寺の公式サイト（英語版「Nandai-mon」）、
// 向かい合う配置は nippon.com（2023年）、寄木造と部材の数・20人の分業はサライ.jp（2022年）で確認（2026-12-01）。
// 69日は「〜と伝わる」と書く。画像と推定価格は、パソコン側から Commons と閲覧数を取れるようになってから足す。

export const NIOU: ArtWork = {
  id: "niou",
  group: "kokuho",
  title: "金剛力士立像（東大寺南大門）",
  reading: "こんごうりきしりゅうぞう",
  artist: "運慶・快慶・定覚・湛慶ら",
  kokuho: true,
  hitokoto:
    "高さ8.4mの2体の仁王。運慶と快慶たちが、わずか69日で彫り上げたと伝わる。",
  data: [
    ["時代", "鎌倉時代・1203年（建仁3）"],
    ["形", "立像 2体（阿形・吽形）"],
    ["材料", "木造（寄木造）"],
    ["大きさ", "像高 約8.4m（2体とも）"],
    ["所蔵", "東大寺（奈良市。南大門に安置）"],
  ],
  image: {
    src: "/media/art/niou.jpg",
    width: 798,
    height: 1200,
    alt: "口を閉じた吽形の金剛力士像。筋肉の張った体で立つ",
    note: "吽形",
    credit: {
      via: "Wikimedia Commons",
      author: "Bamse（写真）",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Nio_Ungyo_at_Todaiji_Nandaimon.jpg",
    },
  },
  official: {
    label: "東大寺「Nandai-mon（南大門）」",
    url: "https://www.todaiji.or.jp/en/information/nandaimon/",
  },
  points: [
    {
      title: "口を開けた阿形、閉じた吽形",
      body: "1体は口を開け（阿形）、もう1体は口を閉じています（吽形）。この2体の組を「阿吽」とよびます。2体の顔や手の形のちがいを比べてみましょう。",
      kata: ["butsuzo", "compare"],
    },
    {
      title: "門の中で向かい合う",
      body: "ふつうとは異なり、南大門の2体は、門の通路をはさんで向かい合って立っています。門をくぐる人は、両側から見下ろされることになります。",
      kata: ["place", "comp"],
    },
    {
      title: "約3,000の部材を組む",
      body: "たくさんの木を組み合わせる寄木造で、1体に約3,000点もの部材が使われています。20人ほどの仏師が分業でつくりました。材木は、いまの山口県から運ばれました。",
      kata: ["mat"],
    },
  ],
  stories: [
    {
      title: "焼けた東大寺の復興",
      body: "1180年の戦火で東大寺は大きく焼けました。僧の重源が復興を進め、南大門は1199年に棟が上がり、1203年に仁王像とともに完成しました。南大門自体も国宝です。",
    },
    {
      title: "像の中から出てきた名前",
      body: "1988年から5年をかけて修理が行われ、像の中から経典や文書が見つかりました。その中の経典には、重源や、制作にかかわった仏師たちの名前が書かれていました。",
    },
    {
      title: "日記のような記録",
      body: "像の中の記録から、制作は1203年7月24日に始まり、8月7日に阿形が立てられ、翌日に経典を書いて吽形の胸に納めたことが分かっています。2体は同時に進められていました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "鎌倉時代の力強く写実的な彫刻を、巨大な門の像で示した",
    },
    {
      key: "技術",
      score: 5,
      why: "約3,000の部材を組み、8mを超す像を短期間で仕上げた",
    },
    {
      key: "希少性",
      score: 5,
      why: "運慶・快慶らの名が像の中の記録に残る、8mを超す仁王像",
    },
    {
      key: "物語",
      score: 5,
      why: "東大寺の復興、69日の伝え、修理で見つかった仏師の名",
    },
    {
      key: "影響",
      score: 5,
      why: "運慶・快慶の代表作として紹介されつづけている",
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
      rule: "① 同じ作者（運慶）の作品の落札額。国宝でない、運慶とされる大日如来坐像。金剛力士立像は運慶・快慶らの共作",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この像だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "ashura",
      text: "どちらも仏法を守る神の像。奈良時代の静かな阿修羅と、鎌倉時代の力強い仁王です。",
    },
    {
      id: "fujin",
      text: "どちらも筋肉や動きで力を表す、神々の姿。彫刻と屏風で比べましょう。",
    },
  ],
  kata: ["butsuzo", "place", "mat", "compare", "style"],
  quiz: [
    {
      q: "東大寺南大門の金剛力士像を作った中心の仏師2人はだれですか。",
      a: "運慶と快慶",
      why: "定覚や運慶の長男・湛慶も加わった。",
    },
    {
      q: "口を開けた像と閉じた像の組み合わせを、何といいますか。",
      a: "阿吽（阿形と吽形）",
      why: "南大門の2体は、門の中で向かい合って立つ。",
    },
    {
      q: "南大門の金剛力士像は、何日で作られたと伝わっていますか。",
      a: "69日",
      why: "約3,000の部材を、20人ほどの仏師が分業で組んだ。",
    },
  ],
  related: [
    {
      label: "中学美術：縄文・古墳の造形と仏像",
      href: "/learn/lecture/j-art-jomon-butsuzo",
    },
  ],
  sources: [
    {
      label: "東大寺「Nandai-mon（南大門）」",
      url: "https://www.todaiji.or.jp/en/information/nandaimon/",
    },
    {
      label: "nippon.com「東大寺」（2023年）",
      url: "https://www.nippon.com/ja/guide-to-japan/gu900248/",
    },
    {
      label: "サライ.jp「運慶」（2022年）",
      url: "https://serai.jp/hobby/1069122",
    },
  ],
  checkedAt: "2026-12-01",
};
