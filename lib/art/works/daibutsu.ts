import type { ArtWork } from "../types";

// 盧舎那仏坐像（東大寺・奈良の大仏）。詔・鋳造・火災・重源と公慶の修理・大仏殿は東大寺の公式サイト（英語版の歴史と大仏殿のページ）、
// 開眼供養の日・像高・材料の量・当初の部分・蓮弁の線刻は nippon.com（2025年）で確認（2026-12-01）。
// 画像は Wikimedia Commons（ライセンスは credit に記載。2026-12-01 に確認）。推定価格は docs/art-price.md の規則で計算（閲覧数は2026-12-01にPC側で取得）。

export const DAIBUTSU: ArtWork = {
  id: "daibutsu",
  group: "kokuho",
  title: "盧舎那仏坐像（奈良の大仏）",
  reading: "るしゃなぶつざぞう",
  artist: "聖武天皇の発願（国家の事業として造立）",
  kokuho: true,
  hitokoto:
    "高さ約15m、世界最大の銅造の仏。2度の戦火で焼け、そのたびに人々がつくり直してきた。",
  data: [
    ["時代", "奈良時代・752年に開眼（頭部は江戸時代、1692年に再び開眼）"],
    ["形", "坐像 1軀"],
    ["材料", "銅造（指定名称「銅造盧舎那仏坐像」）"],
    ["大きさ", "像高14.98m（推定の重さ約250トン）"],
    ["所蔵", "東大寺（奈良市。大仏殿に安置）"],
  ],
  image: {
    src: "/media/art/daibutsu.jpg",
    width: 1200,
    height: 800,
    alt: "大仏殿の中に座る、巨大な銅の盧舎那仏",
    credit: {
      via: "Wikimedia Commons",
      author: "Gilles Desjardins（写真）",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Daibutsu_Grand_bouddha_-_Tōdai-ji_-_Nara.jpg",
    },
  },
  official: {
    label: "東大寺「Daibutsu-den（大仏殿）」",
    url: "https://www.todaiji.or.jp/en/information/daibutsuden/",
  },
  points: [
    {
      title: "奈良時代の部分は、おなかから下",
      body: "いまの大仏のうち、奈良時代につくられた部分は、おなかから脚にかけてと、台座の蓮の花びら（蓮弁）などです。頭は江戸時代につくり直されたもの。時代のちがう部分を見分けてみましょう。",
      kata: ["style", "order"],
    },
    {
      title: "花びらに刻まれた世界",
      body: "台座の28枚の蓮弁には、1枚ずつ、中央の釈迦如来と左右の22体の菩薩、その下に広がる世界が線で刻まれています。『華厳経』の説く「蓮華蔵世界」です。地面の高さに複製が展示されています。",
      kata: ["icon", "mat"],
    },
    {
      title: "大仏のための巨大な建物",
      body: "大仏殿は、間口約57m、奥行き約50m、高さ約49m。いまの建物は1709年に完成し、もとの建物の約6割の幅で建て直されました。東大寺は、世界最大の木造建築と紹介しています。",
      kata: ["place", "kenchiku"],
    },
  ],
  stories: [
    {
      title: "天皇の詔と9年の大工事",
      body: "743年、聖武天皇が盧舎那仏をつくる詔を出しました。銅約500トン、金約440kg、水銀約2.5トンを使い、何段にも分けて鋳造しました。752年4月9日、インドの僧・菩提僊那が筆で目を描き入れる開眼供養が行われました。その筆はいまも正倉院に残っています。",
    },
    {
      title: "2度の戦火",
      body: "1180年、平重衡の軍の火で東大寺の大部分が焼けました。重源が復興を進め、中国（宋）の鋳物師・陳和卿の助けで頭と左手を直し、1185年に開眼。1567年には三好・松永の軍の戦で再び大仏殿が焼け、大仏は100年近く雨ざらしになりました。",
    },
    {
      title: "江戸時代の再建",
      body: "僧・公慶が再建を志し、1686年から頭と蓮弁18枚をつくり直して、1692年に再び開眼しました。大仏殿も1709年に完成し、いまの姿になりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "国をあげて、巨大な銅の仏を鋳造した",
    },
    { key: "技術", score: 5, why: "高さ約15mの銅像を、段に分けて鋳造した" },
    { key: "希少性", score: 5, why: "世界最大の銅造仏" },
    {
      key: "物語",
      score: 5,
      why: "聖武天皇の詔、2度の焼失、重源と公慶の再建",
    },
    {
      key: "影響",
      score: 5,
      why: "「奈良の大仏」として親しまれ、何度も再建されてきた",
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
      rule: "③ 日本の前近代の美術の落札記録。巨大な銅像の落札記録はないため、仏像の落札記録として運慶とされる大日如来坐像を使う",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote:
        "基準の作品の記事がないため、作者「運慶」の記事でくらべた（この作品は「東大寺盧舎那仏像」の記事）",
    },
    views: 79_010,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "niou",
      text: "同じ東大寺の国宝。重源の復興で生まれた仁王像と、奈良時代からの大仏です。",
    },
    {
      id: "byodoin",
      text: "どちらも国宝の大きな仏の坐像。銅の大仏と、木を組んだ平等院の阿弥陀です。",
    },
  ],
  kata: ["butsuzo", "style", "icon", "place", "compare"],
  quiz: [
    {
      q: "奈良の大仏をつくる詔を出した天皇はだれですか。",
      a: "聖武天皇",
      why: "743年に詔を出し、752年に開眼供養が行われた。",
    },
    {
      q: "いまの奈良の大仏で、奈良時代につくられた部分はどこですか。",
      a: "おなかから脚にかけてと、台座の蓮弁など",
      why: "頭は江戸時代（1692年に開眼）につくり直された。",
    },
    {
      q: "1180年に焼けた東大寺の復興を進めた僧はだれですか。",
      a: "重源",
      why: "宋の鋳物師・陳和卿の助けで大仏の頭と左手を直した。",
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
      label: "東大寺「Daibutsu-den（大仏殿）」",
      url: "https://www.todaiji.or.jp/en/information/daibutsuden/",
    },
    {
      label: "東大寺「History: Nara period」",
      url: "https://www.todaiji.or.jp/en/history/narajidai/",
    },
    {
      label: "東大寺「History: Kamakura period」",
      url: "https://www.todaiji.or.jp/en/history/kamakuraki/",
    },
    {
      label: "東大寺「History: Edo period」",
      url: "https://www.todaiji.or.jp/en/history/edoki/",
    },
    {
      label: "nippon.com「東大寺 盧舎那仏坐像」（2025年）",
      url: "https://www.nippon.com/ja/japan-topics/b10923/",
    },
  ],
  checkedAt: "2026-12-01",
};
