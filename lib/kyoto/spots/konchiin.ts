import type { KyotoSpot } from "../types";

// 金地院（南禅寺の塔頭。京都市左京区南禅寺福地町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは資料に見当たらなかったので、ニッポン旅マガジン「金地院」、All About「金地院」、和樂web（2017年）で確かめた（2026-12-05）。
// 方丈を「家康から」「家光から」たまわったかは資料でちがうので書かない。明智門の移築年もゆれるので「明治のはじめ」と書く。
// 方丈・茶室は特別拝観（予約が必要な時期がある）。料金・時間は書かない。

export const KONCHIIN: KyotoSpot = {
  id: "konchiin",
  kind: "tera",
  name: "金地院",
  reading: "こんちいん",
  hitokoto:
    "南禅寺の塔頭（境内の小さな寺）。徳川家康にまねかれて幕府の政治にかかわり「黒衣の宰相」とよばれた以心崇伝の寺で、小堀遠州がつくった「鶴亀の庭」は国の特別名勝になっている。",
  data: [
    ["寺の種類", "南禅寺の塔頭"],
    ["鶴亀の庭", "小堀遠州の作。国の特別名勝"],
    ["重要文化財", "方丈・茶室「八窓席」・東照宮"],
    ["場所", "京都市左京区南禅寺福地町"],
  ],
  image: {
    src: "/media/kyoto/konchiin.jpg",
    width: 1280,
    height: 853,
    alt: "白い砂の庭と、緑の刈りこみ",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:091128_Konchiin_Nanzenji_Kyoto_Japan12s3.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「金地院」",
    url: "https://tabi-mag.jp/ky0274/",
  },
  tour: [
    {
      src: "/media/kyoto/konchiin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "反りのある屋根の門と、奥の紅葉",
      caption: "明智門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:091128_Konchiin_Nanzenji_Kyoto_Japan04s3.jpg",
      },
    },
    {
      src: "/media/kyoto/konchiin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "障子のあいだから見える庭",
      caption: "方丈から見た庭",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:091128_Konchiin_Nanzenji_Kyoto_Japan15s.jpg",
      },
    },
  ],
  points: [
    {
      title: "鶴亀の庭",
      body: "小堀遠州がつくった枯山水の庭で、国の特別名勝です。旅マガジンによると、白い砂で海を、石で鶴島と亀島をあらわし、後ろの刈りこみで深い山と谷をあらわしています。1632年ごろに完成しました。",
      kata: ["niwa"],
    },
    {
      title: "東照宮",
      body: "徳川家康をまつる東照宮で、国の重要文化財です。旅マガジンによると、1628年、以心崇伝が家康の遺言によって、家康の遺髪と念持仏をまつったと伝わります。All Aboutによると、京都にのこるただ1つの権現造りで、拝殿の天井には狩野探幽の「鳴龍」がえがかれています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/konchiin-p1.jpg",
        width: 1280,
        height: 853,
        alt: "色あざやかな、動物と花のほりもの",
        caption: "東照宮のほりもの",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:091128_Konchiin_Nanzenji_Kyoto_Japan08sss.jpg",
        },
      },
    },
    {
      title: "茶室「八窓席」",
      body: "小堀遠州ごのみの茶室で、国の重要文化財です。旅マガジンによると、はじめは窓が8つありましたが、明治時代の改築でいまは6つです。大徳寺の孤篷庵、曼殊院の茶室とならぶ「京都三名席」の1つとされます。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "黒衣の宰相・以心崇伝",
      body: "以心崇伝は、南禅寺の住職をつとめた僧で、1608年に徳川家康にまねかれ、幕府の政治にかかわりました。武家諸法度の起草にもかかわり、「黒衣の宰相」とよばれました。",
    },
    {
      title: "鷹ヶ峯から南禅寺へ",
      body: "旅マガジンによると、金地院は室町時代の応永年間に、足利義持が京都の北の鷹ヶ峯につくったのが始まりです。1605年ごろ、以心崇伝が南禅寺の塔頭として、いまの場所にうつしました。",
    },
    {
      title: "明智門",
      body: "明智光秀が、母をとむらうために大徳寺に建てた門が、明治のはじめにここにうつされました。「明智門」とよばれます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "室町時代の応永年間に始まる" },
    { key: "文化財", score: 5, why: "特別名勝の庭と、3つの重要文化財" },
    { key: "歴史の舞台", score: 5, why: "家康にまねかれた以心崇伝の寺" },
    { key: "技", score: 5, why: "小堀遠州の庭と茶室" },
    { key: "影響", score: 4, why: "鶴亀の庭は枯山水の名庭として知られる" },
  ],
  compare: [
    {
      id: "nanzenji",
      text: "金地院は南禅寺の境内にある塔頭です。以心崇伝は南禅寺の住職もつとめました。2つをあわせて歩いてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "枯山水の庭で、2つの島をさがそう。何と何をあらわしている？",
      choices: ["鶴と亀", "竜と虎", "松と竹", "月と日"],
      answer: 0,
      reveal: "鶴と亀。鶴亀の庭とよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "金地院の東照宮にまつられているのはだれ？",
      choices: ["徳川家康", "織田信長", "豊臣秀吉", "足利義持"],
      answer: 0,
      reveal: "徳川家康。以心崇伝が家康の遺言でまつりました。",
    },
    {
      id: "m3",
      kind: "find",
      task: "明智光秀にゆかりのある門をさがそう。何とよばれる？",
      choices: ["明智門", "三門", "勅使門", "唐門"],
      answer: 0,
      reveal: "明智門。大徳寺からうつされました。",
    },
  ],
  quiz: [
    {
      q: "「黒衣の宰相」とよばれた、金地院の僧はだれですか。",
      a: "以心崇伝",
      why: "徳川家康にまねかれ、幕府の政治にかかわった。",
    },
    {
      q: "鶴亀の庭をつくったのはだれですか。",
      a: "小堀遠州",
      why: "国の特別名勝。",
    },
    {
      q: "八窓席は、いま窓がいくつありますか。",
      a: "6つ",
      why: "はじめは8つだったが、明治時代の改築でへった。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「金地院」",
      url: "https://tabi-mag.jp/ky0274/",
    },
    {
      label: "All About「金地院」",
      url: "https://allabout.co.jp/gm/gc/76806/2/",
    },
    {
      label: "和樂web「金地院」（2017年）",
      url: "https://intojapanwaraku.com/rock/travel-rock/1184/",
    },
  ],
  checkedAt: "2026-12-05",
};
