import type { ArtWork } from "../types";

// サント＝タドレスのテラス（モネ、メトロポリタン美術館の題は「Garden at Sainte-Adresse」）。基本データはメトロポリタン美術館の公式 API（objects/437133）、内容は作品ページと音声ガイド（6410）で確認（2026-12-02）。
// 1867年・油彩・カンヴァス・98.1×129.9cm・1967年購入（67.241）・1867年夏、家族とル・アーヴル近くの海辺の保養地サント＝タドレスで過ごした・明るい余暇の場面、パナマ帽で座るのは父・
// 高い視点から、テラス・海・空を色の強い3つの帯にして画面の平らさを強めた、日本の版画への関心・1879年の第4回印象派展に「サント＝タドレスの庭」の題で出品・
// 音声ガイド：当時26歳、お金の問題、父になることを前にしていた・父、いとこ2人、おじがモデル・2階の窓から見下ろすような視点・右の三色旗は帯の構図にかけた機知かもしれない。
// 画像は Wikimedia Commons（PD-Art）。推定価格は docs/art-price.md の規則（基準は impression.ts と同じ）。

export const ADRESSE: ArtWork = {
  id: "adresse",
  group: "seiyo",
  title: "サント＝タドレスのテラス",
  artist: "クロード・モネ",
  hitokoto:
    "花のテラス、青い海、風にはためく旗。26歳のモネが、家族の夏を明るい色の帯で描いた。",
  data: [
    ["制作", "1867年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦98.1×横129.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/adresse.jpg",
    width: 1400,
    height: 1049,
    alt: "花の咲くテラスから見下ろす青い海。旗が2本はためき、手前のいすにパナマ帽の男性、奥に日傘の女性と男性。海に帆船や蒸気船",
    credit: {
      via: "Wikimedia Commons",
      author: "クロード・モネ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Jardin_%C3%A0_Sainte-Adresse.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Garden at Sainte-Adresse」",
    url: "https://www.metmuseum.org/en/art/collection/search/437133",
  },
  points: [
    {
      title: "3つの色の帯",
      body: "高いところから見下ろし、テラス・海・空を、色の強い3つの横の帯にしています。奥行きよりも、画面の平らさが強く感じられる描き方で、日本の版画への関心が表れています。",
      kata: ["comp", "style"],
    },
    {
      title: "2本の旗",
      body: "右の旗はフランスの三色旗。色の帯でできた旗が、3つの帯でできたこの絵の組み立てとかけてあるのかもしれない、と言われます。左の旗とも見くらべましょう。",
      kata: ["sym", "comp"],
    },
    {
      title: "日なたと日かげ",
      body: "黄色い日ざしと、青みがかった灰色の影がくっきり分かれています。どこに日が当たっているか探してみましょう。",
      kata: ["light", "color"],
    },
  ],
  stories: [
    {
      title: "家族がモデル",
      body: "パナマ帽をかぶって座っているのは、モネの父です。音声ガイドによると、いとこやおじも絵のモデルになりました。",
    },
    {
      title: "明るい絵の裏で",
      body: "このときモネは26歳。お金に困り、もうすぐ父親になるという時期でした。そんな不安は、この明るい絵からはほとんど感じられません。",
    },
    {
      title: "12年後の展覧会",
      body: "描いてから12年後の1879年、第4回印象派展に「サント＝タドレスの庭」の題で出品されました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "日本の版画に学び、画面を色の帯で組み立てた",
    },
    { key: "技術", score: 4, why: "強い日ざしと影を、明るい色で描き分ける" },
    { key: "希少性", score: 4, why: "印象派以前のモネの代表作" },
    { key: "物語", score: 4, why: "家族の夏と、モネの苦しい時期" },
    {
      key: "影響",
      score: 4,
      why: "モネと日本美術の関わりを示す絵として知られる",
    },
  ],
  price: {
    anchor: {
      title: "積みわら",
      artist: "クロード・モネ",
      sale: "2019年5月、サザビーズ（ニューヨーク）",
      year: 2019,
      usd: 110_747_000,
      usdLabel: "約1億1,075万ドル",
      source: {
        label:
          "サザビーズ「Monet's Meules Sells For Astonishing $110.7 Million, A New Artist Record」（2019年）",
        url: "https://www.sothebys.com/en/articles/monets-meules-sells-for-astonishing-110-7-million-a-new-artist-record",
      },
      rule: "① 同じ作者の作品。モネの落札最高額（2019年時点。印象・日の出と同じ基準）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 9_810,
      viewsNote: "連作「積みわら」の記事でくらべた",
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
      id: "wave",
      text: "モネが関心を寄せた日本の版画。北斎の波と、色の帯でできたモネの海を比べましょう。",
    },
    {
      id: "impression",
      text: "同じル・アーヴルのあたりの海を描いたモネの絵。明るい昼のテラスと、靄の朝の港です。",
    },
  ],
  kata: ["comp", "style", "sym", "light", "color"],
  quiz: [
    {
      q: "テラスでパナマ帽をかぶって座っているのはだれですか。",
      a: "モネの父",
      why: "家族がモデルになった。",
    },
    {
      q: "この絵の、テラス・海・空を色の帯にする描き方は、何への関心を表していますか。",
      a: "日本の版画",
      why: "高い視点から、画面の平らさを強めた。",
    },
    {
      q: "この絵は、描いてから何年後の印象派展に出品されましたか。",
      a: "12年後（1879年の第4回印象派展）",
      why: "「サント＝タドレスの庭」の題で出品された。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Garden at Sainte-Adresse」（作品ページと音声ガイド）",
      url: "https://www.metmuseum.org/en/art/collection/search/437133",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437133）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437133",
    },
  ],
  checkedAt: "2026-12-02",
};
