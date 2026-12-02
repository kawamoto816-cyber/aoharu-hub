import type { ArtWork } from "../types";

// シャルパンティエ夫人と子どもたち（ルノワール）。基本データはメトロポリタン美術館の公式 API（objects/438815）、内容は作品ページで確認（2026-12-02）。
// 1878年・油彩・カンヴァス・153.7×190.2cm・1907年キャサリン・ロリラード・ウルフ基金で購入（07.122）・
// 作品ページ：プルーストは「優雅な家と、いまの時代の美しいドレスの詩」を表したと評した・パリの邸宅の日本風の居間・装飾とドレスが夫人の好みのよさを示す・
// 夫人は3歳の息子ポールのそば、ポールの髪はまだ切っていない・当時の流行どおり姉ジョルジェットと同じ服・ジョルジェットは家の犬に乗っている・
// 夫人はフロベール、ゴンクール兄弟、ゾラらが集う文学サロンを開いた・影響力を使い1879年のサロンでよい場所に飾らせた・夫ジョルジュはシャルパンティエ書店を1871年に父から受け継いだ出版人。
// 日本語版 Wikipedia の記事は中身を確かめられなかったので閲覧数は使わない → popularityFixed 1/3。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は sisters.ts と同じ）。

export const CHARPENTIER: ArtWork = {
  id: "charpentier",
  group: "seiyo",
  title: "シャルパンティエ夫人と子どもたち",
  artist: "ピエール＝オーギュスト・ルノワール",
  hitokoto:
    "日本風の居間でくつろぐ、出版人の妻と2人の子。おそろいの服の、どちらが男の子？",
  data: [
    ["制作", "1878年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦153.7×横190.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/charpentier.jpg",
    width: 1400,
    height: 1129,
    alt: "黒いドレスの女性がソファに座り、そばに青い服の幼い子。左では同じ服の女の子が白黒の大きな犬に腰かける。背景に鳥の絵の屏風のような壁",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ピエール＝オーギュスト・ルノワール",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Madame_Georges_Charpentier_(Marguérite-Louise_Lemonnier,_1848–1904)_and_Her_Children,_Georgette-Berthe_(1872–1945)_and_Paul-Émile-Charles_(1875–1895)_MET_DT49.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Madame Georges Charpentier and Her Children」",
    url: "https://www.metmuseum.org/en/art/collection/search/438815",
  },
  points: [
    {
      title: "おそろいの2人",
      body: "ソファで母のそばにいるのは3歳の息子ポール。髪はまだ切っておらず、当時の流行どおり姉ジョルジェットと同じ服を着ています。姉は家の犬の上に腰かけています。",
      kata: ["order", "words"],
    },
    {
      title: "日本風の居間",
      body: "ここはパリの邸宅の、日本風にしつらえた居間。壁の鳥の絵や家具、夫人のドレスが、夫人の好みのよさを伝えています。",
      kata: ["place", "style"],
    },
    {
      title: "黒いドレスと青い服",
      body: "画面の中心は、夫人の大きな黒いドレス。そのまわりに、子どもたちの青と白の服、花や絨毯の明るい色が置かれています。色の配置を見てみましょう。",
      kata: ["color", "comp"],
    },
  ],
  stories: [
    {
      title: "サロンの女主人",
      body: "シャルパンティエ夫人は、フロベール、ゴンクール兄弟、ゾラといった作家たちが集う文学サロンを開いていました。夫ジョルジュは、父から出版社を受け継いだ出版人です。",
    },
    {
      title: "よい場所に飾らせた",
      body: "夫人は自分の影響力を使って、この絵が1879年のサロン（公式の展覧会）で目立つ場所に飾られるようにしました。",
    },
    {
      title: "プルーストの言葉",
      body: "作家プルーストは、この絵が「優雅な家と、いまの時代の美しいドレスの詩」を表していると書きました。1907年にメトロポリタン美術館が購入しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "家族の肖像を、くつろいだ室内の場面として描く",
    },
    { key: "技術", score: 4, why: "黒いドレスと明るい色の取り合わせ" },
    { key: "希少性", score: 4, why: "ルノワールの大きな家族の肖像" },
    { key: "物語", score: 5, why: "文学サロンの女主人と、サロン展での扱い" },
    { key: "影響", score: 4, why: "メトロポリタン美術館の代表作の1つ" },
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
      why: "日本語版 Wikipedia の記事の中身をこの絵のものと確かめられなかったため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "sisters",
      text: "同じルノワールの子どもの絵。テラスの姉妹と、居間の母と子を比べましょう。",
    },
    {
      id: "madamex",
      text: "同じメトロポリタン美術館の、パリのサロン（展覧会）に出された女性の肖像。くつろぐ母子と、横を向く社交界の女性です。",
    },
  ],
  kata: ["order", "place", "style", "color", "words"],
  quiz: [
    {
      q: "母のそばに座る子どもは、男の子・女の子のどちらですか。",
      a: "男の子（3歳の息子ポール）",
      why: "当時の流行で、姉と同じ服を着ている。",
    },
    {
      q: "姉ジョルジェットが腰かけているものは何ですか。",
      a: "家の犬",
      why: "大きな白黒の犬。",
    },
    {
      q: "この絵が出品された、1879年の公式の展覧会を何といいますか。",
      a: "サロン",
      why: "夫人が影響力を使って、よい場所に飾らせた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Madame Georges Charpentier and Her Children」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/438815",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/438815）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/438815",
    },
  ],
  checkedAt: "2026-12-02",
};
