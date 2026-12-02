import type { ArtWork } from "../types";

// トルコ風の服でソファに座る女性（ジャン＝エティエンヌ・リオタール）。基本データはメトロポリタン美術館の公式 API（objects/438120）、内容は作品ページで確認（2026-12-02）。
// 1751〜52年ごろ・パステル（下描きは赤チョーク）・羊皮紙・58.4×47.3cm・2019年 チャールズ・ライツマン夫人遺贈（2019.141.16）・現在は展示されていない・
// 作品ページ：ほかの画家がパステルで生き生きとした即興の効果をねらったのに対し、リオタールは動きをおさえ、よく仕上げ、本物そっくりに描いた・1738〜42年にイスタンブールに住み、「トルコの画家」を名のって、ひげとトルコの服で各地の宮廷をまわった・
// オスマン帝国で買った小道具でヨーロッパの客を描いた（19世紀のオリエンタリズムの大切な先がけ）・ふだんの品と肖像を組み合わせたこの有名な構図の別の版はとても人気があった。
// ページの説明（メタデータ）：少なくとも3つの版がある・年代や順番、モデルについては議論がある。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。リオタール2点目。基準は liotard.ts と同じ（パステルの記録）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const TURKISHDRESS: ArtWork = {
  id: "turkishdress",
  group: "seiyo",
  title: "トルコ風の服でソファに座る女性",
  artist: "ジャン＝エティエンヌ・リオタール",
  hitokoto:
    "トルコ風の服を着て、ほおづえをつく女性。パステルで、布の手ざわりまで本物そっくりに仕上げた。",
  data: [
    ["制作", "1751〜52年ごろ"],
    ["材料", "パステル・羊皮紙"],
    ["大きさ", "縦58.4×横47.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/turkishdress.jpg",
    width: 982,
    height: 1200,
    alt: "白い花柄の長い服の女性が、青いクッションのソファに座ってほおづえをつく。横にかごと本、床に赤と青の模様の絨毯",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン＝エティエンヌ・リオタール",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Woman_in_Turkish_Dress,_Seated_on_a_Sofa_-_MET_Wrightsman60-CROPPED.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Woman in Turkish Dress, Seated on a Sofa」",
    url: "https://www.metmuseum.org/en/art/collection/search/438120",
  },
  points: [
    {
      title: "本物そっくりのパステル",
      body: "ほかの画家はパステルで生き生きとした即興の感じを出しましたが、リオタールは動きをおさえ、よく仕上げて本物そっくりに描きました。",
      kata: ["style"],
    },
    {
      title: "トルコの小道具",
      body: "服や絨毯、クッションなど。リオタールは、オスマン帝国で買った小道具を使ってヨーロッパの客を描きました。",
      kata: ["icon"],
    },
    {
      title: "ふだんの品",
      body: "かごや本など、ふだんの品と肖像を組み合わせた構図です。この構図の別の版はとても人気がありました。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "「トルコの画家」",
      body: "リオタールは1738〜42年にイスタンブールに住みました。そして「トルコの画家」を名のり、ひげを生やしトルコの服を着て、ヨーロッパ各地の宮廷をまわって注文を受けました。",
    },
    {
      title: "いくつもの版",
      body: "この絵には少なくとも3つの版があります。描いた順番やモデルがだれかについては、今も議論があります。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "トルコの小道具でヨーロッパの客を描く" },
    { key: "技術", score: 5, why: "パステルで布や絨毯を本物そっくりに" },
    { key: "希少性", score: 3, why: "同じ構図の版がほかにもある" },
    { key: "物語", score: 4, why: "「トルコの画家」を名のった画家" },
    { key: "影響", score: 4, why: "19世紀のオリエンタリズムの先がけ" },
  ],
  price: {
    anchor: {
      title: "ルイーズ・ジャケ嬢の肖像（パステル）",
      artist: "ジャン＝エティエンヌ・リオタール",
      sale: "2012年6月、サザビーズ（パリ）。146万4,750ユーロ",
      year: 2012,
      usd: 1_853_509,
      usdLabel: "約185万ドル（記事のドル換算）",
      source: {
        label:
          "artdaily「World record for Jean-Etienne Liotard: Portrait of Mademoiselle Jacquet sold for $1,853,509」",
        url: "https://artdaily.com/news/56113/images/close.gif",
      },
      rule: "① 同じ作者の作品。リオタールの落札最高額（記事の時点、パステル画）",
      scoreTotal: 15,
      scoreWhy:
        "革新性3・技術4・希少性3・物語3・影響2（再発見されたパステル画）",
      views: 1_293,
      viewsNote:
        "基準の作品の記事がないため、作者「ジャン＝エティエンヌ・リオタール」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "liotard",
      text: "同じリオタール。2色のチョークの男性の肖像と、色あざやかなパステルを比べましょう。",
    },
    {
      id: "palms",
      text: "これも中東にかかわる絵。エジプトを旅したジェロームのヤシの木の習作と比べましょう。",
    },
  ],
  kata: ["style", "icon", "comp"],
  quiz: [
    {
      q: "この絵は何で描かれていますか。",
      a: "パステル",
      why: "羊皮紙に、赤チョークの下描きの上から描いた。",
    },
    {
      q: "リオタールが1738〜42年に住んだ町はどこですか。",
      a: "イスタンブール",
      why: "「トルコの画家」を名のった。",
    },
    {
      q: "リオタールは、ヨーロッパの客を何を使って描きましたか。",
      a: "オスマン帝国で買った小道具",
      why: "19世紀のオリエンタリズムの先がけとされる。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Woman in Turkish Dress, Seated on a Sofa」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/438120",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/438120）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/438120",
    },
  ],
  checkedAt: "2026-12-02",
};
