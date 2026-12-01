import type { ArtWork } from "../types";

// 二人の姉妹（テラスにて）（ルノワール）。基本データ・解説・来歴はシカゴ美術館の公式 API（artworks/14655）と作品ページ、
// モデル・題名の変遷・X線でわかった描き直しは同館の学術カタログ（publications.artic.edu/node/135639、Cat. 11、前半の本文）で確認（2026-12-02）。
// 1881年・油彩・カンヴァス・100.4×80.9cm・右下に「Renoir '81」・1933年にコバーン夫人の遺贈（1933.455）・
// シャトゥのレストラン・フルネーズのテラス・1882年の第7回印象派展に「二人の姉妹」の題で出品・姉妹ではなく報酬を払ったモデル・
// 年上は青いフランネルの舟遊びの服と赤い帽子、年下の花の帽子と籠の毛糸が響き合う・顔は磁器のような細かい筆、背景は淡い・
// 座る女性は当時18歳の女優志望ジャンヌ・ダルロー、少女はわかっていない・1881年7月に画商デュラン＝リュエルが1,500フランで買う、1925年にコバーン夫人が10万ドルで買う・
// X線・赤外線で：女性の頭と帽子を描き直し、左の小道の2人の歩行者を消して舟の漕ぎ手に、背景の大きな葉を細い葉と蔓に。
// 画像は Wikimedia Commons（Google Art Project、PD-Art）。推定価格は docs/art-price.md の規則。

export const SISTERS: ArtWork = {
  id: "sisters",
  group: "seiyo",
  title: "二人の姉妹（テラスにて）",
  artist: "ピエール＝オーギュスト・ルノワール",
  hitokoto:
    "題名は「姉妹」。でも本当は、姉妹ではなかった。セーヌ川を見おろすテラスの、赤い帽子と花の帽子。",
  data: [
    ["制作", "1881年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦100.4×横80.9cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/sisters.jpg",
    width: 960,
    height: 1200,
    alt: "川を見おろすテラスで、赤い帽子に紺の服の若い女性と、花飾りの帽子の少女が並ぶ。手前に毛糸の入った籠",
    credit: {
      via: "Wikimedia Commons（Google Art Project）",
      author: "ピエール＝オーギュスト・ルノワール",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Pierre-Auguste_Renoir_-_Two_Sisters_(On_the_Terrace)_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「Two Sisters (On the Terrace)」",
    url: "https://www.artic.edu/artworks/14655/two-sisters-on-the-terrace",
  },
  points: [
    {
      title: "くっきりした顔、ぼんやりした背景",
      body: "2人の顔は、ていねいな筆で磁器のようになめらかに描かれています。その向こうの川やボート、花の咲く木々は、淡くやわらかなタッチ。2つの描き方の差を見くらべましょう。",
      kata: ["mat", "light"],
    },
    {
      title: "赤と青と花の色",
      body: "年上の女性は、舟遊び用の青いフランネルの服に赤い帽子。少女の花飾りの帽子は、手をそえた籠の中の色とりどりの毛糸と響き合っています。",
      kata: ["color", "comp"],
    },
    {
      title: "消された人たち",
      body: "X線などで調べると、左の川べりの小道には最初2人の歩行者が描かれていて、のちに舟をこぐ人に描きかえられたことがわかりました。背景の大きな葉も、細い葉と蔓に変えられています。",
      kata: ["order", "compare"],
    },
  ],
  stories: [
    {
      title: "姉妹ではなかった",
      body: "1882年の第7回印象派展には「二人の姉妹」の題で出されました。でも、モデルは姉妹ではなく、ルノワールが報酬を払って頼んだ人たちです。座っている女性は当時18歳の女優志望ジャンヌ・ダルロー。少女がだれなのかはわかっていません。",
    },
    {
      title: "セーヌ河畔のレストラン",
      body: "場所は、パリ郊外シャトゥのセーヌ川沿いにあるレストラン・フルネーズのテラス。ルノワールが好んで通った、自然と仲間を楽しめる場所でした。",
    },
    {
      title: "1,500フランから10万ドルへ",
      body: "1881年7月、画商デュラン＝リュエルが1,500フランで買いました。1925年にシカゴのコバーン夫人が10万ドルで手に入れ、1933年に美術館に遺贈しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "細密な顔と、印象派の淡い背景を1枚に合わせた",
    },
    { key: "技術", score: 5, why: "磁器のような肌と、光にとける背景" },
    {
      key: "希少性",
      score: 4,
      why: "第7回印象派展に出た、ルノワールの代表作の一つ",
    },
    { key: "物語", score: 4, why: "姉妹ではない「姉妹」と、消された歩行者" },
    {
      key: "影響",
      score: 4,
      why: "美術館の人気作として広く知られる",
    },
  ],
  price: {
    anchor: {
      title: "ムーラン・ド・ラ・ギャレットの舞踏会（小さい版）",
      artist: "ピエール＝オーギュスト・ルノワール",
      sale: "1990年5月、サザビーズ（ニューヨーク）",
      year: 1990,
      usd: 78_100_000,
      usdLabel: "約7,810万ドル",
      source: {
        label:
          "ギネス世界記録「Most expensive painting by Renoir sold at auction」（小さい版であることは HENI の記事による）",
        url: "https://www.guinnessworldrecords.com/world-records/769008-most-expensive-painting-by-renoir-sold-at-auction",
      },
      rule: "① 同じ作者の作品。ルノワールの絵画の落札最高額（ギネス世界記録）",
      scoreTotal: 22,
      scoreWhy: "革新性4・技術5・希少性4・物語5・影響4",
      views: 33_261,
      viewsNote: "同じ題のオルセー美術館の版の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "rainyday",
      text: "同じシカゴ美術館の、同じころの印象派の絵。都会の雨の日と、川辺の晴れた日を比べましょう。",
    },
    {
      id: "pearl",
      text: "どちらも人物の顔の描き方が見どころ。フェルメールの少女と、ルノワールの少女たちです。",
    },
  ],
  kata: ["mat", "light", "color", "comp", "order"],
  quiz: [
    {
      q: "この絵の2人は、本当に姉妹ですか。",
      a: "いいえ。報酬を払って頼んだモデル",
      why: "座る女性は女優志望のジャンヌ・ダルロー。少女はわかっていない。",
    },
    {
      q: "この絵が描かれたテラスは、パリ郊外のどの町にありますか。",
      a: "シャトゥ",
      why: "セーヌ川沿いのレストラン・フルネーズ。",
    },
    {
      q: "X線などの調査で、左の小道の2人の歩行者は何に描きかえられたとわかりましたか。",
      a: "舟をこぐ人",
      why: "背景の大きな葉も、細い葉と蔓に変えられた。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館「Two Sisters (On the Terrace)」（作品ページ）",
      url: "https://www.artic.edu/artworks/14655/two-sisters-on-the-terrace",
    },
    {
      label: "シカゴ美術館 公式 API（artworks/14655、来歴）",
      url: "https://api.artic.edu/api/v1/artworks/14655",
    },
    {
      label:
        "シカゴ美術館 学術カタログ「Two Sisters (On the Terrace), 1881」（Cat. 11）",
      url: "https://publications.artic.edu/node/135639",
    },
    {
      label:
        "HENI「The Cafe Scene That Set Pierre-Auguste Renoir's Auction Record」（1990年の落札は小さい版）",
      url: "https://heni.com/news/article/pierre-auguste-renoir-au-moulin-de-la-galette-1990-05-17",
    },
  ],
  checkedAt: "2026-12-02",
};
