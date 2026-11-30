import type { ArtWork } from "../types";

// 風神雷神図屏風（俵屋宗達）。基本データはキヤノン「綴プロジェクト」の原本情報と文化遺産オンラインで確認（2026-12-01）。
// 画像：Commons のパブリックドメインのファイル（左右の隻を並べたもの）。

export const FUJIN: ArtWork = {
  id: "fujin",
  group: "kokuho",
  title: "風神雷神図屏風",
  reading: "ふうじんらいじんずびょうぶ",
  artist: "俵屋宗達",
  kokuho: true,
  hitokoto:
    "金一色の何もない空間に、風の神と雷の神だけ。描かない場所が、いちばん広い。",
  data: [
    ["時代", "江戸時代・17世紀"],
    ["形", "二曲一双の屏風"],
    ["材料", "紙本金地着色"],
    ["大きさ", "各隻 縦154.5×横169.8cm"],
    ["所蔵", "建仁寺（京都）。京都国立博物館に寄託"],
  ],
  image: {
    src: "/media/art/fujin.jpg",
    width: 1200,
    height: 547,
    alt: "金地の二曲一双の屏風。右に太鼓の輪を背負った雷神、左に風袋をかついだ風神が、雲に乗って向かいあう",
    note: "左隻と右隻を並べた画像",
    credit: {
      via: "Wikimedia Commons",
      author: "俵屋宗達",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Wind_God_and_Thunder_God_Screens_by_Tawaraya_Sotatsu_low-res.png",
    },
  },
  official: {
    label:
      "文化遺産オンライン（光琳の模写のページ。宗達の原本との関係が書かれています）",
    url: "https://online.bunka.go.jp/heritages/detail/538828",
  },
  points: [
    {
      title: "真ん中が空っぽ",
      body: "左右の端に神を寄せ、中央に大きな金の余白を残しています。2体のあいだの「間」が、これから起こる嵐の緊張を生みます。",
      kata: ["comp", "order"],
    },
    {
      title: "画面からはみ出す",
      body: "雷神の太鼓の輪や風神の布が、画面の端で切れています。枠の外にも世界が続いているように見せる工夫です。",
      kata: ["comp", "byobu"],
    },
    {
      title: "にじむ雲",
      body: "雲は、墨や絵の具が乾く前に別の色を落としてにじませる「たらし込み」で描かれています。ふわりとした雲の重さが出ます。",
      kata: ["mat"],
    },
  ],
  stories: [
    {
      title: "3人の絵師に写しつがれた",
      body: "宗達の屏風を、のちに尾形光琳がほぼそのまま写し、さらに酒井抱一が光琳の屏風を写しました。同じ主題が3人の絵師に受けつがれたことが、のちに「琳派」とよばれる流れを考える手がかりになっています。",
    },
    {
      title: "光琳の写しの裏には",
      body: "光琳が写した風神雷神図屏風（東京国立博物館蔵・重要文化財）の裏には、のちに抱一が「夏秋草図屏風」を描き加えました。表の神々に、裏の草花で応えたような組み合わせです。",
    },
    {
      title: "お寺の宝として伝わった",
      body: "宗達の原本は京都の建仁寺に伝わり、いまは京都国立博物館に寄託されています。お寺には、高精細の複製が置かれています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "金地の大画面に2体だけを置き、余白で緊張をつくる構成",
    },
    {
      key: "技術",
      score: 4,
      why: "たらし込みのにじみで、雲の量感と動きを出している",
    },
    {
      key: "希少性",
      score: 5,
      why: "宗達の代表作で国宝。同じ作者の大作は限られる",
    },
    { key: "物語", score: 4, why: "光琳・抱一へと写しつがれた3代の物語" },
    {
      key: "影響",
      score: 5,
      why: "琳派の主題として受けつがれ、今もデザインに引用される",
    },
  ],
  price: {
    anchor: {
      title: "深川の雪",
      artist: "喜多川歌麿",
      sale: "2025年11月、サザビーズ（香港）。5,527.5万香港ドル",
      year: 2025,
      usd: 7_100_000,
      usdLabel: "約710万ドル（記事のドル換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。宗達の作品の落札は、工房作の小さな屏風（2016年、約9万ドル）などで、国宝と同じ格の代表作の記録がないため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    views: 31_671,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kakitsubata",
      text: "同じ金地の屏風。宗達は「間」、光琳は「くり返し」で画面をつくります。",
    },
  ],
  kata: ["order", "comp", "mat", "byobu", "compare"],
  quiz: [
    {
      q: "この屏風の雲に使われた、乾く前の墨や絵の具に別の色を落としてにじませる技法を何といいますか。",
      a: "たらし込み",
      why: "宗達が得意とした技法。ふわりとした雲の量感が出る。",
    },
    {
      q: "宗達の風神雷神図屏風を、のちにほぼそのまま写した江戸時代中期の絵師はだれですか。",
      a: "尾形光琳",
      why: "さらに酒井抱一が光琳の屏風を写した。",
    },
    {
      q: "この屏風の画面の中央には、何が描かれていますか。",
      a: "何も描かれていない（金の余白）",
      why: "2体の神を左右の端に寄せ、間に緊張をつくっている。",
    },
  ],
  related: [
    { label: "中学美術：形と構図", href: "/learn/lecture/j-art-kozu" },
    { label: "中学美術：工芸と生活", href: "/learn/lecture/j-art-kogei" },
  ],
  sources: [
    {
      label:
        "Apollo「The sophisticated Japanese paintings that have never gone out of style」（琳派の落札例・推定価格の基準選び）",
      url: "https://apollo-magazine.com/collectors-focus-japanese-rinpa-painting/",
    },
    {
      label: "キヤノン 綴プロジェクト「風神雷神図屏風」（原本の情報）",
      url: "https://global.canon/ja/tsuzuri/works/18.html",
    },
    {
      label:
        "文化遺産オンライン「風神雷神図屏風」（尾形光琳筆・東京国立博物館）",
      url: "https://online.bunka.go.jp/heritages/detail/538828",
    },
    {
      label: "Wikipedia「風神雷神図」（寄託先・抱一の模写）",
      url: "https://ja.wikipedia.org/wiki/%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E%E5%9B%B3",
    },
  ],
  checkedAt: "2026-12-01",
};
