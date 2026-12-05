import type { KyotoSpot } from "../types";

// 来迎院（泉涌寺の塔頭。京都市東山区泉涌寺山内町）。大原の来迎院とは別の寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都市・京都市埋蔵文化財研究所「京都歴史散策マップ 34」と、るるぶ&more.「来迎院」で確かめた（2026-12-05）。
// 荒神坐像が重要文化財で「ゆな荒神」とよばれ安産の神とされることは、るるぶだけなので出典名をつける。
// 茶室を大石内蔵助が建てた話は、るるぶの「伝わる」の言い方にそろえる。赤穂浪士の討ち入りの場面は書かない。
// 創建の年・本尊・含翠庭のつくられた年は資料にないので書かない。料金・時間は書かない。

export const RAIGOIN: KyotoSpot = {
  id: "raigoin",
  kind: "tera",
  name: "来迎院",
  reading: "らいごういん",
  hitokoto:
    "泉涌寺の塔頭（境内の小さな寺）。弘法大師が荒神をまつったのが始まりとされ、大師ゆかりの湧き水「独鈷水」がある。大石内蔵助が建てたと伝わる茶室も。",
  data: [
    ["始まり", "弘法大師（空海）が荒神をまつったことによる"],
    ["名水", "弘法大師独鈷水"],
    ["茶室と庭", "含翠軒・含翠庭（大石内蔵助がつくったと伝わる）"],
    ["場所", "京都市東山区泉涌寺山内町"],
  ],
  image: {
    src: "/media/kyoto/raigoin.jpg",
    width: 1280,
    height: 960,
    alt: "木々の間の荒神堂",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Raigoin_(Higashiyama-ku,_Kyoto)_kojindo.jpg",
    },
  },
  official: {
    label: "るるぶ&more.「来迎院」",
    url: "https://rurubu.jp/andmore/spot/80026722",
  },
  tour: [
    {
      src: "/media/kyoto/raigoin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石灯籠の向こうのお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Raigoin_(Higashiyama-ku,_Kyoto)2.jpg",
      },
    },
    {
      src: "/media/kyoto/raigoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "緑の木々の間の石だたみの参道",
      caption: "参道",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Raigoin_(Higashiyama-ku,_Kyoto)3.jpg",
      },
    },
  ],
  points: [
    {
      title: "荒神堂と「ゆな荒神」",
      body: "京都市の散策マップによると、来迎院は、弘法大師が荒神をまつったことに始まります。るるぶ&more.によると、荒神堂の荒神坐像は国の重要文化財で、「ゆな荒神」とよばれ、安産の神として信仰されています。",
      kata: ["butsuzo"],
    },
    {
      title: "弘法大師の独鈷水",
      body: "荒神堂へ上がる石段の右がわには、「弘法大師独鈷水」という湧き水があります。京都市の散策マップも、大師ゆかりの独鈷水として紹介しています。",
      kata: ["ricchi"],
    },
    {
      title: "茶室「含翠軒」と庭「含翠庭」",
      body: "るるぶ&more.によると、庭は「含翠庭」とよばれ、静かで落ち着いたたたずまいです。庭にある茶室「含翠軒」とともに、大石内蔵助がつくったと伝わります。",
      kata: ["niwa", "tatemono"],
    },
  ],
  stories: [
    {
      title: "大石内蔵助と茶室",
      body: "京都市の散策マップは、境内の一角にある茶室「含翠軒」を、赤穂浪士の大石内蔵助が建てたものとして紹介しています。るるぶ&more.は「伝わる」と書いています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "弘法大師が荒神をまつったのが始まり" },
    { key: "文化財", score: 4, why: "荒神坐像が重要文化財" },
    { key: "歴史の舞台", score: 3, why: "大石内蔵助の茶室の言い伝え" },
    { key: "技", score: 3, why: "茶室と庭" },
    { key: "影響", score: 3, why: "安産の神として信仰される" },
  ],
  compare: [
    {
      id: "unryuin",
      text: "雲龍院も、泉涌寺の境内にある寺です。2つの寺の見どころを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "来迎院の始まりにかかわる人はだれ？",
      choices: ["弘法大師", "法然", "親鸞", "日蓮"],
      answer: 0,
      reveal: "弘法大師（空海）。荒神をまつったのが始まりとされます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "荒神堂へ上がる石段のわきにある湧き水の名前は？",
      choices: ["独鈷水", "閼伽水", "音羽の滝", "菊水"],
      answer: 0,
      reveal: "独鈷水。弘法大師ゆかりの湧き水です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "茶室「含翠軒」をつくったと伝わる人は？",
      choices: ["大石内蔵助", "千利休", "豊臣秀吉", "徳川家康"],
      answer: 0,
      reveal: "大石内蔵助です。",
    },
  ],
  quiz: [
    {
      q: "来迎院の荒神坐像は、何の神として信仰されていますか。",
      a: "安産の神",
      why: "「ゆな荒神」とよばれる（るるぶ&more.による）。",
    },
    {
      q: "来迎院の庭の名前は何ですか。",
      a: "含翠庭",
      why: "茶室の含翠軒とともに、大石内蔵助がつくったと伝わる。",
    },
    {
      q: "来迎院は、どの大きな寺の境内にありますか。",
      a: "泉涌寺",
      why: "その塔頭のひとつ。",
    },
  ],
  sources: [
    {
      label: "京都市「京都歴史散策マップ 34」",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000148/148088/34.pdf",
    },
    {
      label: "るるぶ&more.「来迎院」",
      url: "https://rurubu.jp/andmore/spot/80026722",
    },
  ],
  checkedAt: "2026-12-05",
};
