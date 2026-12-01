import type { ArtWork } from "../types";

// 鑑真和上坐像（唐招提寺）。日本最古の肖像彫刻・脱活乾漆造・763年・忍基・6回の挑戦・目を閉じた姿・公開日は観光庁の多言語解説文（鑑真和上坐像・御影堂、2019年）、
// 鑑真の生涯（揚州の人、753年に来日、5回の失敗、戒壇）は京都国立博物館の鑑賞ガイド（2021年）で確認（2026-12-01）。
// 像高は今回の資料にないので書かない。航海の回数は資料で数え方がちがう（失敗5回・挑戦6回）ので両方が合う書き方にする。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const GANJIN: ArtWork = {
  id: "ganjin",
  group: "kokuho",
  title: "鑑真和上坐像",
  reading: "がんじんわじょうざぞう",
  artist: "鑑真の弟子たち（忍基が中心となったとされる）",
  kokuho: true,
  hitokoto:
    "6回目の航海でようやく日本に来た、目の見えない唐の高僧。弟子たちがその姿を残した、日本最古の肖像彫刻。",
  data: [
    ["時代", "奈良時代・763年ごろ"],
    ["形", "坐像 1軀"],
    ["材料", "脱活乾漆造"],
    ["所蔵", "唐招提寺（奈良市。御影堂に安置）"],
  ],
  image: {
    src: "/media/art/ganjin.jpg",
    width: 960,
    height: 1200,
    alt: "目を閉じ、両手を組んで静かに座る僧の像",
    credit: {
      via: "Wikimedia Commons",
      author: "文化財協会（写真）",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Ganjin_Toshodai-ji.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「唐招提寺 鑑真和上坐像」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-00287.html",
  },
  points: [
    {
      title: "日本でいちばん古い肖像彫刻",
      body: "仏や神ではなく、実在した1人の人を写した像として、日本でもっとも古いものです。仏像とちがい、ひとりの人間の顔つきが表されています。",
      kata: ["butsuzo", "style"],
    },
    {
      title: "閉じた目",
      body: "鑑真は、日本へ渡ろうとする苦難の中で目が見えなくなりました。像の目が閉じているのは、そのためかもしれないと考えられています。",
      kata: ["icon", "words"],
    },
    {
      title: "いまも残る色",
      body: "阿修羅像と同じ脱活乾漆造。漆と麻布でつくられ、色がいまも鮮やかに残っています。",
      kata: ["mat", "color"],
    },
  ],
  stories: [
    {
      title: "12年、6回の挑戦",
      body: "唐の揚州の僧・鑑真は、聖武天皇の招きに応え、日本へ渡ろうとしました。5回失敗し、12年をかけた6回目の挑戦で、753年に日本に着きました。",
    },
    {
      title: "戒律を伝える",
      body: "鑑真は、僧が守るべききまり「戒律」を日本に伝え、東大寺の大仏殿の前で聖武天皇らに戒を授けました。日本で初めて戒壇（戒を授ける場）を立て、のちに唐招提寺を開きました。",
    },
    {
      title: "年に3日だけ",
      body: "像は、鑑真の命日の6月6日をはさむ3日間だけ、御影堂で公開されます。まわりの襖や壁には、東山魁夷が12年をかけて描いた絵があります。2013年につくられた写しは、開山堂で見られます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "実在の人の姿を写した、日本で最初の肖像彫刻",
    },
    {
      key: "技術",
      score: 4,
      why: "脱活乾漆で、人の顔つきを写し、鮮やかな色を残す",
    },
    { key: "希少性", score: 5, why: "日本最古の肖像彫刻" },
    {
      key: "物語",
      score: 5,
      why: "6回の挑戦、失明、戒律を伝えた生涯",
    },
    {
      key: "影響",
      score: 4,
      why: "奈良時代の肖像彫刻の代表として紹介されつづけている",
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
      rule: "③ 同じ時代（奈良〜鎌倉）の日本の美術の落札記録。奈良時代の乾漆像の落札記録は見つからなかったため、彫刻の落札記録として運慶とされる大日如来坐像を使う",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この像だけの Wikipedia の記事がない（「鑑真」は人物の記事）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "ashura",
      text: "同じ奈良時代の脱活乾漆の像。神の阿修羅と、実在した人の鑑真です。",
    },
    {
      id: "daibutsu",
      text: "鑑真は大仏殿の前で聖武天皇らに戒を授けました。同じ時代の2つの国宝です。",
    },
  ],
  kata: ["butsuzo", "style", "icon", "mat", "compare"],
  quiz: [
    {
      q: "鑑真和上坐像は、日本で最古の何とされていますか。",
      a: "肖像彫刻（実在の人の姿を写した彫刻）",
      why: "鑑真が亡くなった763年ごろ、弟子たちがつくった。",
    },
    {
      q: "鑑真が日本に伝えた、僧が守るべききまりを何といいますか。",
      a: "戒律",
      why: "日本で初めて戒壇を立て、戒を授けた。",
    },
    {
      q: "鑑真和上坐像が公開されるのは、1年のうちいつですか。",
      a: "命日の6月6日をはさむ3日間",
      why: "ふだんは唐招提寺の御影堂に安置されている。",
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
      label:
        "観光庁 多言語解説文データベース「唐招提寺 鑑真和上坐像」（2019年）",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00287.html",
    },
    {
      label: "観光庁 多言語解説文データベース「唐招提寺 御影堂」（2019年）",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00286.html",
    },
    {
      label: "京都国立博物館 鑑賞ガイド「戒律と鑑真さん」（2021年）",
      url: "https://www.kyohaku.go.jp/jp/learn/assets/guides/2021_kairitsu_guide_ja.pdf",
    },
  ],
  checkedAt: "2026-12-01",
};
