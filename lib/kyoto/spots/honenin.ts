import type { KyotoSpot } from "../types";

// 法然院（京都市左京区鹿ケ谷）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は るるぶ&more.、じゃらん観光ガイドで確認（2026-12-03）。公式サイトの URL はじゃらんの基本情報による（サイトそのものは開けなかった）。
// 宗派・墓所・襖絵は今回の資料にないので書かない。

export const HONENIN: KyotoSpot = {
  id: "honenin",
  kind: "tera",
  name: "法然院",
  reading: "ほうねんいん",
  hitokoto:
    "法然が弟子とともに念仏の行を勤めた草庵を、1680年に再興した寺。茅葺きの山門と、参道の白砂壇で知られる。",
  data: [
    ["はじまり", "法然が弟子と六時礼讃の行を勤めた草庵"],
    ["再興", "1680年"],
    ["建物", "本堂・方丈・経蔵・書院・鐘楼"],
    ["公開", "堂内はふだん非公開。春と秋に特別公開がある"],
    ["名物", "白砂壇と、中庭の椿"],
    ["場所", "京都市左京区鹿ケ谷"],
  ],
  image: {
    src: "/media/kyoto/honenin.jpg",
    width: 1280,
    height: 720,
    alt: "法然院の茅葺きの山門と石段",
    credit: {
      via: "Wikimedia Commons",
      author: "lamblukas",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Gate,_Hōnen-in_temple,_Kyoto_-_Dec_10,_2023.jpg",
    },
  },
  official: {
    label: "法然院 公式サイト（拝観の案内はこちら）",
    url: "http://www.honen-in.jp/",
  },
  points: [
    {
      title: "茅葺きの山門",
      body: "参道を進むと、茅葺きの屋根の山門が現れます。ほかの寺の瓦屋根の門とくらべて、素朴なつくりを確かめましょう。",
      kata: ["tatemono"],
    },
    {
      title: "水の流れを描く白砂壇",
      body: "山門をくぐると、参道の両わきに白い砂を盛った「白砂壇」があります。砂の上に描かれた模様は水の流れを表し、その間を通ることで心と体を清めるとされます。",
      kata: ["niwa", "kurashi"],
    },
    {
      title: "椿の寺",
      body: "法然院は椿の名所としても知られ、中庭には名高い椿があります。池のある庭もあります。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "法然の草庵から",
      body: "法然院は、法然が弟子とともに、「六時礼讃」の行を勤めた草庵を、1680年に再興した寺です。",
    },
    {
      title: "春と秋だけ開く堂内",
      body: "堂内はふだんは公開されていませんが、春と秋に特別公開があります。それ以外の日も境内は歩くことができます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "法然の草庵がはじまり。1680年に再興" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 3, why: "法然と弟子たちの念仏の行" },
    { key: "技", score: 4, why: "白砂壇と茅葺きの山門" },
    { key: "影響", score: 3, why: "念仏の行の場として知られる" },
  ],
  compare: [
    {
      id: "chionin",
      text: "知恩院も法然院も法然ゆかりの寺。大きな三門の知恩院と、茅葺きの山門の法然院。大きさのちがいを比べましょう。",
    },
    {
      id: "ginkakuji",
      text: "銀閣寺の銀沙灘も、法然院の白砂壇も、白い砂を使った形です。砂の盛り方と意味を比べましょう。",
    },
  ],
  quiz: [
    {
      q: "参道の両わきに白い砂を盛ったものを何といいますか。",
      a: "白砂壇",
      why: "砂の模様は水の流れを表す。",
    },
    {
      q: "法然院の山門の屋根は何でふかれていますか。",
      a: "茅（かや）",
      why: "茅葺きの素朴な山門。",
    },
    {
      q: "法然院が再興されたのは何年ですか。",
      a: "1680年",
      why: "法然が弟子と行を勤めた草庵を再興した。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「法然院」",
      url: "https://rurubu.jp/andmore/spot/80026184/",
    },
    {
      label: "じゃらん観光ガイド「法然院」",
      url: "https://www.jalan.net/kankou/spt_guide000000185739/",
    },
  ],
  checkedAt: "2026-12-03",
};
