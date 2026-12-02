import type { ArtWork } from "../types";

// 男性の肖像（ジャン＝エティエンヌ・リオタール）。基本データはメトロポリタン美術館の公式 API（objects/338430）、内容は作品ページで確認（2026-12-02）。
// 1755〜65年・赤と黒のチョーク・紙（裏面にも黒チョーク）・24.1×18.7cm・2000年チャールズ・ライツマン夫人寄贈（2000.7）・素描・版画部門・展示されていない・
// 作品ページ：ジュネーヴ生まれでほぼ独学・人生の多くを旅して、ヨーロッパの上流階級の姿を描いた・肖像はふつうチョークかパステルで、ほとんど科学的なほど明晰な観察・
// 赤と黒のチョークのやわらかな線の網が、光の当たり方で見える顔の起伏をなぞる・遠くを見る目、落ち着いた威厳・人物はだれか確かではない（前の持ち主の家の言い伝えでは、ジュネーヴとパリの銀行家アンドレ家の一員）・
// こうした紙は完成作とみなされた・裏面の髪・肌・服にあたる部分に色をのせた・1999年までアンドレ家、1999年1月28日クリスティーズ（ニューヨーク）でライツマンへ。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2012年6月、サザビーズ（パリ）パステル「ルイーズ・ジャケ嬢の肖像」146万4,750ユーロ（185万3,509ドル）、リオタールの世界最高額（artdaily）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const LIOTARD: ArtWork = {
  id: "liotard",
  group: "seiyo",
  title: "男性の肖像",
  artist: "ジャン＝エティエンヌ・リオタール",
  hitokoto:
    "赤と黒のチョークだけで描いた、遠くを見る男性。光の当たり方まで、科学のように細かく観察した素描。",
  data: [
    ["制作", "1755〜65年"],
    ["材料", "赤と黒のチョーク・紙"],
    ["大きさ", "縦24.1×横18.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/liotard.jpg",
    width: 944,
    height: 1200,
    alt: "クリーム色の紙に、白い髪を後ろで結んだ男性の胸から上。黒い上着に、花模様のベスト。右を見ている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン＝エティエンヌ・リオタール",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_a_Man_MET_DT4529.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Portrait of a Man」",
    url: "https://www.metmuseum.org/en/art/collection/search/338430",
  },
  points: [
    {
      title: "2色のチョーク",
      body: "使っているのは、赤と黒のチョークだけ。やわらかな線を重ねて、光の当たり方で見える顔のでこぼこをなぞっています。",
      kata: ["style"],
    },
    {
      title: "落ち着いた目",
      body: "男性は、遠くをまっすぐ見つめています。美術館は、この姿から「落ち着いた威厳」が伝わると説明しています。",
      kata: ["icon"],
    },
    {
      title: "裏からの色",
      body: "リオタールは、紙の裏の、髪・肌・服にあたる部分にも色をのせました。紙の裏まで使った、ていねいな仕事です。",
      kata: ["style", "compare"],
    },
  ],
  stories: [
    {
      title: "旅する肖像画家",
      body: "リオタールはジュネーヴ（今のスイス）生まれで、ほぼ独学で絵を学びました。人生の多くを旅に過ごし、ヨーロッパの上流階級の人々の肖像を描きました。",
    },
    {
      title: "この人はだれ？",
      body: "描かれた男性がだれかは、はっきりわかっていません。前の持ち主の家には、ジュネーヴとパリの銀行家、アンドレ家の一員だという言い伝えがありました。",
    },
    {
      title: "これで完成",
      body: "こうしたチョークの肖像は、下絵ではなく、完成した作品とみなされていました。この紙は1999年までアンドレ家に伝わっていたといいます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "紙の裏からも色をのせる工夫",
    },
    { key: "技術", score: 5, why: "2色のチョークで、光と顔の起伏を表す" },
    { key: "希少性", score: 3, why: "旅の画家が描いた肖像素描の1点" },
    {
      key: "物語",
      score: 3,
      why: "名前のわからない男性と、銀行家の家の言い伝え",
    },
    { key: "影響", score: 3, why: "ヨーロッパの上流階級を描いた画家の作品" },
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
      id: "grandtour",
      text: "同じ18世紀、ヨーロッパの上流階級の肖像。バトーニの油彩の全身像と、リオタールのチョークの胸像です。",
    },
    {
      id: "madamegrand",
      text: "同じ18世紀の肖像。ヴィジェ＝ルブランの油彩と、2色のチョークだけの素描を比べましょう。",
    },
  ],
  kata: ["style", "icon", "compare"],
  quiz: [
    {
      q: "この肖像は、何で描かれていますか。",
      a: "赤と黒のチョーク",
      why: "やわらかな線で、顔の起伏をなぞった。",
    },
    {
      q: "リオタールは、紙のどこにも色をのせる工夫をしましたか。",
      a: "紙の裏（髪・肌・服にあたる部分）",
      why: "こうした紙は完成作とみなされた。",
    },
    {
      q: "リオタールが生まれた町はどこですか。",
      a: "ジュネーヴ",
      why: "ほぼ独学で、人生の多くを旅に過ごした。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Portrait of a Man」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/338430",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/338430）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/338430",
    },
  ],
  checkedAt: "2026-12-02",
};
