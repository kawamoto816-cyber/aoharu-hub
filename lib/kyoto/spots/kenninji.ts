import type { KyotoSpot } from "../types";

// 建仁寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は建仁寺 公式サイト、GOOD LUCK TRIP（監修：建仁寺）、キヤノン「綴プロジェクト」の建仁寺のページで確認（2026-12-03）。
// 「京都最古の禅寺」は寺の公式サイトの名乗り。風神雷神図屏風の原本は京都国立博物館に寄託、寺では高精細の複製を展示（GLT。作品ページ fujin と同じ）。

export const KENNINJI: KyotoSpot = {
  id: "kenninji",
  kind: "tera",
  name: "建仁寺",
  reading: "けんにんじ",
  hitokoto:
    "栄西が開いた、京都最古の禅寺（寺の名乗り）。法堂の天井いっぱいに、2匹の龍が描かれている。",
  data: [
    ["宗派", "臨済宗建仁寺派の大本山"],
    ["はじまり", "1202年（建仁2年）。開山は栄西、開基は源頼家"],
    ["法堂", "1765年に上棟。天井に「双龍図」（2002年）"],
    ["方丈", "1599年に安芸の安国寺から移した。海北友松の襖絵"],
    [
      "風神雷神図屏風",
      "俵屋宗達の国宝。原本は京都国立博物館に寄託、寺では複製を展示",
    ],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/kenninji.jpg",
    width: 1280,
    height: 851,
    alt: "建仁寺の法堂。2重の屋根をもつ禅宗のお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Asturio Cantabrio",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kennin-ji_hatto_ac.jpg",
    },
  },
  official: {
    label: "建仁寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.kenninji.jp/",
  },
  points: [
    {
      title: "天井の2匹の龍",
      body: "法堂の天井には、2匹の龍が描かれた「双龍図」があります。創建800年を記念して、2002年に小泉淳作が描きました。大きさは畳108枚分です。",
      kata: ["sakuhin"],
    },
    {
      title: "一直線にならぶ伽藍",
      body: "勅使門・三門・法堂・方丈が、一直線にならんでいます。勅使門（重要文化財）の柱や扉には戦いの矢の跡が残り、「矢の根門」ともよばれます。",
      kata: ["tatemono", "ricchi"],
    },
    {
      title: "本物と複製",
      body: "国宝の「風神雷神図屏風」（俵屋宗達）は建仁寺の宝ですが、原本は京都国立博物館に寄託されています。寺では、高精細のデジタル複製を見ることができます。本物を守りながら見せるくふうです。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "将軍が土地を寄進",
      body: "建仁寺は、鎌倉幕府の2代将軍・源頼家が土地を寄進し、栄西を開山にむかえて、建仁2年（1202年）に開かれました。",
    },
    {
      title: "海北友松の龍",
      body: "方丈の襖には、桃山時代の絵師・海北友松の絵が50面ありました。「雲龍図」は重要文化財で、法堂の双龍図と、時代のちがう龍を見くらべられます。",
    },
    {
      title: "八坂の塔も建仁寺の寺",
      body: "高台寺や法観寺（八坂の塔）は、建仁寺の末寺です。東山を歩くと、建仁寺とつながる寺にいくつも出会います。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1202年に開かれた" },
    {
      key: "文化財",
      score: 5,
      why: "風神雷神図屏風（国宝）、海北友松の襖絵、勅使門",
    },
    { key: "歴史の舞台", score: 4, why: "栄西と源頼家。京都五山の1つ" },
    { key: "技", score: 4, why: "畳108枚分の双龍図と、桃山の襖絵" },
    { key: "影響", score: 4, why: "臨済宗建仁寺派の大本山" },
  ],
  compare: [
    {
      id: "tofukuji",
      text: "東福寺も京都五山の1つの禅寺。どちらも鎌倉時代に開かれました。三門・法堂・方丈のならび方を比べましょう。",
    },
    {
      id: "sanjusangendo",
      text: "三十三間堂には風神・雷神の像、建仁寺には風神雷神の絵。同じ神を、彫刻と絵でどう表しているかを比べましょう。",
    },
  ],
  quiz: [
    {
      q: "法堂の天井に描かれている動物は何ですか。また、何匹ですか。",
      a: "龍が2匹",
      why: "「双龍図」。2002年に小泉淳作が描いた。",
    },
    {
      q: "風神雷神図屏風の原本は、いまどこに預けられていますか。",
      a: "京都国立博物館",
      why: "寺では高精細のデジタル複製を展示している。",
    },
    {
      q: "勅使門が「矢の根門」とよばれるのはなぜですか。",
      a: "柱や扉に、戦いの矢の跡が残っているから",
      why: "勅使門は重要文化財。",
    },
  ],
  related: [
    {
      label: "作品ページ：風神雷神図屏風（俵屋宗達）",
      href: "/learn/art/works/fujin",
    },
    {
      label: "作品ページ：三十三間堂 風神・雷神像",
      href: "/learn/art/works/fujinzo",
    },
  ],
  sources: [
    { label: "建仁寺 公式サイト", url: "https://www.kenninji.jp/" },
    {
      label: "GOOD LUCK TRIP「建仁寺」（監修：建仁寺）",
      url: "https://www.gltjp.com/ja/directory/item/11958/",
    },
    {
      label: "キヤノン 綴プロジェクト「建仁寺」",
      url: "https://global.canon/ja/tsuzuri/information/kenninji/",
    },
  ],
  checkedAt: "2026-12-03",
};
