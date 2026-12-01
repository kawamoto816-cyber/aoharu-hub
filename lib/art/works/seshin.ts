import type { ArtWork } from "../types";

// 興福寺 世親菩薩立像（北円堂）。鎌倉時代・寄木造（世親は前後二材を継ぐ、無著は頭部と体部が一材）・像高190.9cm・国宝・
// 木の合わせ目に布を貼り、漆と砥の粉の下地に胡粉を塗って彩色・運慶の指導のもと、無著像は運助、世親像は運賀が担当・
// 世親は5〜6世紀のインドの学僧、兄の無著とともに唯識思想を体系化、はじめは上座部仏教の立場から大乗を批判したが兄に感化されて大乗に転じたとされる・
// 無著は右足をやや前、世親は左足を前にして対称的、無著は老齢・世親は壮年の顔つき、頭の形や左右非対称の目は肖像彫刻的、
// は nippon.com「仏像にまみえる」（六田知弘・村松哲文）で確認（2026-12-02）。
// 画像は Wikimedia Commons（1933年 奈良帝室博物館の刊行物の写真、PD-Japan-oldphoto）。推定価格は docs/art-price.md の規則。

export const SESHIN: ArtWork = {
  id: "seshin",
  group: "kokuho",
  title: "興福寺 世親菩薩立像",
  reading: "こうふくじ せしんぼさつりゅうぞう",
  artist: "運賀（運慶の指導のもと）",
  kokuho: true,
  hitokoto:
    "兄の無著と並んで立つ、壮年の学僧。運慶の指導のもとで彫られた、兄弟の像の弟。",
  data: [
    ["時代", "鎌倉時代"],
    ["形", "立像 1軀"],
    ["材料", "木造（寄木造）、彩色"],
    ["大きさ", "像高190.9cm"],
    ["所蔵", "興福寺（奈良市、北円堂）"],
  ],
  image: {
    src: "/media/art/seshin.jpg",
    width: 826,
    height: 1200,
    alt: "胸の前で右手を上げ、左手を差し出して立つ僧の姿の木の像の白黒写真",
    note: "1933年の本に載った写真",
    credit: {
      via: "Wikimedia Commons",
      author: "奈良帝室博物館（1933年）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Seshin_(Unkei)_Hokuendo_Kofukuji.jpg",
    },
  },
  official: {
    label: "nippon.com「仏像にまみえる 興福寺 世親菩薩立像」",
    url: "https://www.nippon.com/ja/articles/-/1387",
  },
  points: [
    {
      title: "兄と弟の顔",
      body: "兄の無著は年老いた顔、弟の世親は働きざかりの壮年の顔。2体を並べて、年齢のちがいがどこに表れているか探しましょう。",
      kata: ["compare", "words"],
    },
    {
      title: "左右対称の足",
      body: "無著は右足を少し前に、世親は左足を前に出しています。並んで立つと、2体の動きが鏡のように向かい合います。",
      kata: ["place", "order"],
    },
    {
      title: "本当にいた人のよう",
      body: "頭の形や、左右で少しちがう目。仏像というより、実在の人を写した肖像彫刻のような表し方です。",
      kata: ["style", "light"],
    },
  ],
  stories: [
    {
      title: "兄に導かれた弟",
      body: "世親は5〜6世紀のインドの学僧。はじめは大乗仏教を批判していましたが、兄の無著に感化されて大乗に転じたとされます。兄弟で「唯識」という考え方をまとめました。",
    },
    {
      title: "運慶のチームで分担",
      body: "運慶の指導のもと、無著像は運助、世親像は運賀が担当しました。",
    },
    {
      title: "見えない下地",
      body: "木の合わせ目に布を貼り、漆と砥の粉で下地をつくり、白い胡粉を塗ってから色をつけています。世親の体は、前と後ろの2つの材を継いで作られています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "兄弟の年齢のちがいまで彫り分けた写実",
    },
    { key: "技術", score: 5, why: "寄木造に下地と彩色を重ねる" },
    { key: "希少性", score: 5, why: "運慶が率いた北円堂の像で、国宝" },
    { key: "物語", score: 4, why: "兄に導かれた弟と、兄弟の像" },
    {
      key: "影響",
      score: 4,
      why: "鎌倉時代の写実的な彫刻の代表として知られる",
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
      rule: "② 同じ分野（鎌倉時代の日本の木彫）の落札記録。運慶の工房の作で、出典のある落札記録が見つからなかったため",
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
      id: "muchaku",
      text: "となりに立つ兄の無著。老いた兄と、壮年の弟の顔を見くらべましょう。",
    },
    {
      id: "enjoji",
      text: "運慶が20代で手がけた大日如来。運慶の出発点と、運慶が率いた工房の作を比べましょう。",
    },
  ],
  kata: ["compare", "words", "place", "order", "style"],
  quiz: [
    {
      q: "世親の兄で、となりに像が並ぶ学僧はだれですか。",
      a: "無著",
      why: "兄弟で唯識の考え方をまとめた。",
    },
    {
      q: "運慶の指導のもと、世親像を担当した仏師はだれですか。",
      a: "運賀",
      why: "無著像は運助が担当した。",
    },
    {
      q: "無著と世親がまとめた仏教の考え方を何といいますか。",
      a: "唯識",
      why: "興福寺の法相宗の教えの土台になった。",
    },
  ],
  sources: [
    {
      label: "nippon.com「仏像にまみえる 興福寺 世親菩薩立像」（六田知弘）",
      url: "https://www.nippon.com/ja/articles/-/1387",
    },
  ],
  checkedAt: "2026-12-02",
};
