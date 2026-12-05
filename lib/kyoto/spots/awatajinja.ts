import type { KyotoSpot } from "../types";

// 粟田神社（京都市東山区粟田口鍛冶町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、粟田神社 公式サイト（トップ・御由緒・神社案内・粟田祭）で確かめた（2026-12-05）。
// 始まりは、公式に2つの説（876年の創建由緒と、粟田氏の氏神とする説）があるので、両方をそのまま書く。
// 公式は「東山道・東海道」と書く（中山道とは書かない）。文化財の指定は読んだページにないので書かない。料金・時間は書かない。

export const AWATAJINJA: KyotoSpot = {
  id: "awatajinja",
  kind: "jinja",
  name: "粟田神社",
  reading: "あわたじんじゃ",
  hitokoto:
    "京都の東の出入り口「粟田口」にある神社。東海道・東山道を行き来する人が旅の安全をいのったことから、「旅立ちの神」として知られる。秋の粟田祭では、大きな剣鉾が町をめぐる。",
  data: [
    ["まつる神", "建速素盞嗚尊・大己貴命"],
    ["始まり", "876年（貞観18年）の創建由緒が伝わる"],
    ["ご利益", "旅行守護・厄除け など"],
    ["粟田祭", "10月。夜渡り神事・神幸祭・例大祭など"],
    ["場所", "京都市東山区粟田口鍛冶町"],
  ],
  image: {
    src: "/media/kyoto/awatajinja.jpg",
    width: 1280,
    height: 961,
    alt: "金色のかざりのある屋根と、幕のかかった社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "Public domain",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Awata-jinja_Shrine,_Kyoto.jpg",
    },
  },
  official: {
    label: "粟田神社 公式サイト",
    url: "https://awatajinja.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/awatajinja-t1.jpg",
      width: 1280,
      height: 960,
      alt: "赤いのぼりがならぶ、長い石段",
      caption: "社殿へつづく石段",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E7%B2%9F%E7%94%B0%E7%A5%9E%E7%A4%BE_-_%E7%9F%B3%E9%9A%8E%E6%AE%B5.jpg",
      },
    },
    {
      src: "/media/kyoto/awatajinja-t2.jpg",
      width: 1280,
      height: 960,
      alt: "白い鳥居と灯籠のある小さな社",
      caption: "北向稲荷神社",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E7%B2%9F%E7%94%B0%E7%A5%9E%E7%A4%BE_-_%E5%8C%97%E5%90%91%E7%A8%B2%E8%8D%B7%E7%A5%9E%E7%A4%BE.jpg",
      },
    },
  ],
  points: [
    {
      title: "旅立ちの神",
      body: "石段の下の道は、むかしの東海道・東山道で、「京の七口」の1つ・粟田口です。京都を出る人、帰ってきた人が、旅の安全をいのり、無事をお礼してお参りしたことから、「旅立ちの神・旅行安全の神」として知られるようになりました。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/awatajinja-p0.jpg",
        width: 1280,
        height: 960,
        alt: "石の鳥居の先にのびる、石だたみの参道",
        caption: "入り口の石鳥居",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E7%B2%9F%E7%94%B0%E7%A5%9E%E7%A4%BE_-_%E5%85%A5%E5%8F%A3%E7%9F%B3%E9%B3%A5%E5%B1%85.jpg",
        },
      },
    },
    {
      title: "剣鉾がめぐる粟田祭",
      body: "10月の粟田祭では、剣鉾という祭具が神輿の先に立ちます。公式サイトによると、剣鉾は重さ40〜60kg、長さ7〜8mあり、それを1人でかかえて歩きます。氏子の町には18基・44本の剣鉾があり、京都でいちばん多いとされます。",
      kata: ["kurashi"],
    },
    {
      title: "刀鍛冶の神社",
      body: "境内の鍛冶神社には、刀鍛冶の三条小鍛冶宗近や粟田口藤四郎吉光などがまつられています。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "老人のすがたの神",
      body: "公式サイトによると、876年、疫病や戦乱をしずめるため、藤原興世が祇園社でいのったところ、満願の夜に老人のすがたの大己貴神があらわれ、「祇園の東北の清らかな所にまつれ」とつげたといいます。そこで社がつくられました。公式サイトは、粟田氏の氏神として始まったという説ものせています。",
    },
    {
      title: "夜渡り神事",
      body: "粟田祭の夜渡り神事では、宝物の剣鉾「阿古陀鉾」「地蔵鉾」が行列し、瓜生石のまわりを3度めぐってから、氏子の町をまわります。2008年（平成20年）には、大きな灯籠「粟田大燈呂」が復活しました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "876年の創建由緒が伝わる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "京の七口の1つ、粟田口" },
    { key: "技", score: 4, why: "40〜60kgの剣鉾を1人でかかえる" },
    { key: "影響", score: 3, why: "旅立ちの神としてお参りされる" },
  ],
  compare: [
    {
      id: "yasaka",
      text: "粟田神社の始まりの話には、祇園社（八坂神社）が出てきます。例大祭には八坂神社から神職が来ます。2つの神社を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "粟田神社は、何の神として知られている？",
      choices: ["旅立ちの神", "学問の神", "縁結びだけの神", "商売だけの神"],
      answer: 0,
      reveal: "旅立ちの神。粟田口は京都の東の出入り口でした。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内の、刀鍛冶をまつる社をさがそう。何という社？",
      choices: ["鍛冶神社", "北向稲荷神社", "大神宮", "多賀社"],
      answer: 0,
      reveal: "鍛冶神社。三条小鍛冶宗近などがまつられています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "粟田祭で神輿の先に立つ、大きな祭具は何？",
      choices: ["剣鉾", "山車", "だんじり", "鉾の山"],
      answer: 0,
      reveal: "剣鉾。1人でかかえて歩きます。",
    },
  ],
  quiz: [
    {
      q: "粟田神社がある「粟田口」は、京都のどちらの出入り口ですか。",
      a: "東",
      why: "東海道・東山道が通っていた。",
    },
    {
      q: "粟田神社の氏子の町には、剣鉾が何本ありますか。",
      a: "44本（18基）",
      why: "公式サイトは、京都でいちばん多いと書いている。",
    },
    {
      q: "粟田神社の創建由緒で、あらわれた神は、どんなすがたでしたか。",
      a: "老人のすがた",
      why: "大己貴神が老人のすがたであらわれたと伝わる。",
    },
  ],
  sources: [
    {
      label: "粟田神社 公式サイト",
      url: "https://awatajinja.jp/",
    },
    {
      label: "粟田神社 公式サイト「御由緒」",
      url: "https://awatajinja.jp/history/",
    },
    {
      label: "粟田神社 公式サイト「神社案内」",
      url: "https://awatajinja.jp/precincts/",
    },
    {
      label: "粟田神社 公式サイト「粟田祭」",
      url: "https://awatajinja.jp/prayer/",
    },
  ],
  checkedAt: "2026-12-05",
};
