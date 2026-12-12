import type { KyotoSpot } from "../types";

// 猿ヶ辻（京都御苑の中、御所の外がこいの北東の角）。軒下に木の猿がいる場所。
// 事実は、観光庁 多言語解説文「猿ヶ辻」（H30-00821）の日本語の文で確かめた（2026-12-07）。クチコミは使わない。
// 1863年の事件（人が亡くなった話）は書かない。鬼門の話は、解説にある言い伝えとして短く書く。
// 料金・時間は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const SARUGATSUJI: KyotoSpot = {
  id: "sarugatsuji",
  kind: "iseki",
  name: "猿ヶ辻",
  reading: "さるがつじ",
  formal: "猿ヶ辻",
  hitokoto:
    "京都御所の外がこいの北東の角。へこんだ角の軒下に、烏帽子をかぶり御幣を持った木の猿がいる。",
  data: [
    ["場所", "京都府京都市上京区 京都御苑の中（御所の北東の角）"],
    ["見どころ", "軒下の木の猿（金網の中）"],
  ],
  image: {
    src: "/media/kyoto/sarugatsuji.jpg",
    width: 1280,
    height: 851,
    alt: "京都御所の猿ヶ辻。築地塀の角がへこんでいる",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kyoto-gosho_Sarugatsuji.JPG",
    },
  },
  official: {
    label: "観光庁 多言語解説文「猿ヶ辻」",
    url: "https://www.mlit.go.jp/tagengo-db/H30-00821.html",
  },
  points: [
    {
      title: "へこんだ角",
      body: "観光庁の解説によると、御所の外がこいの築地塀は、北東の角がへこんだ形になっています。",
      kata: ["tatemono"],
    },
    {
      title: "軒下の木の猿",
      body: "観光庁の解説によると、その角の軒下に、木でつくられた猿がいます。烏帽子をかぶり、御幣を持っています。",
      kata: ["sakuhin"],
    },
    {
      title: "金網の中",
      body: "観光庁の解説によると、猿は夜になると出歩いていたずらをしたといわれ、今は金網の中に入れられています。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "日枝山王神社の使い",
      body: "観光庁の解説によると、この猿は日枝山王神社の使いとされています。",
    },
    {
      title: "北東の方角",
      body: "観光庁の解説によると、北東は昔から「鬼門」とよばれる方角で、猿はその方角を守っているといわれています。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "御所の外がこいの一部" },
    { key: "文化財", score: 1, why: "指定は資料にない" },
    { key: "歴史の舞台", score: 2, why: "鬼門の言い伝え" },
    { key: "技", score: 3, why: "へこんだ角と木の猿" },
    { key: "影響", score: 2, why: "金網の中の猿の言い伝え" },
  ],
  compare: [
    {
      id: "konoetei",
      text: "近衛邸跡も京都御苑の中にあります。御苑の中の見どころを地図でたしかめてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "御所の外がこいの北東の角で、軒下の猿をさがそう。猿は何の中にいる？",
      choices: ["金網", "ガラスのケース", "木の箱", "石のほこら"],
      answer: 0,
      reveal: "金網の中にいます（観光庁の解説）。",
    },
    {
      id: "m2",
      kind: "find",
      task: "猿が手に持っているものは？",
      choices: ["御幣", "扇", "刀", "鈴"],
      answer: 0,
      reveal: "御幣です。頭には烏帽子をかぶっています（観光庁の解説）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "北東の方角は、昔から何とよばれる？",
      choices: ["鬼門", "表門", "正門", "裏口"],
      answer: 0,
      reveal: "鬼門です（観光庁の解説）。",
    },
  ],
  quiz: [
    {
      q: "猿ヶ辻の猿は、どこの神社の使いとされていますか。",
      a: "日枝山王神社",
      why: "観光庁の解説による。",
    },
    {
      q: "猿ヶ辻の猿が金網の中に入れられているのは、なぜといわれていますか。",
      a: "夜に出歩いていたずらをしたといわれるから",
      why: "観光庁の解説による。",
    },
    {
      q: "猿ヶ辻は、御所の外がこいのどの角にありますか。",
      a: "北東の角",
      why: "観光庁の解説による。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文「猿ヶ辻」（H30-00821）",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00821.html",
    },
  ],
  checkedAt: "2026-12-07",
};
