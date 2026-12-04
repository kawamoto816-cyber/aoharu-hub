import type { KyotoSpot } from "../types";

// 六波羅蜜寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化遺産オンライン「木造十一面観音立像（本堂安置）」、るるぶ&more.、美術手帖の特別展「空也上人と六波羅蜜寺」紹介、六波羅蜜寺 公式サイトで確認（2026-12-03）。
// 本堂の指定は資料で分かれる（るるぶ：重要文化財／文化庁の解説文：国宝の本堂）ので、指定の種別は書かない。宗派は今回の資料で確かめられず書かない。
// 仏像の写真は使わない。

export const ROKUHARAMITSUJI: KyotoSpot = {
  id: "rokuharamitsuji",
  kind: "tera",
  name: "六波羅蜜寺",
  reading: "ろくはらみつじ",
  formal: "補陀洛山 六波羅蜜寺",
  hitokoto:
    "疫病がはやった平安京で、念仏を広めた空也が開いた寺。国宝の本尊と、運慶一門の鎌倉彫刻が伝わる。",
  data: [
    ["開いた人", "空也（903〜972年）"],
    [
      "はじまり",
      "951年（天暦5年）に開いた西光寺。空也の没後に六波羅蜜寺と改めた",
    ],
    ["本尊", "十一面観音立像（国宝）。12年に1度、辰年に開帳"],
    ["空也上人立像", "鎌倉時代、運慶の息子・康勝の作。重要文化財"],
    ["札所", "西国三十三所の第17番"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/rokuharamitsuji.jpg",
    width: 1280,
    height: 961,
    alt: "六波羅蜜寺の門と、奥に見える瓦屋根のお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Rokuharamitsu-ji_(Higashiyama-ku,_Kyoto)_Temple_hdsr_S5_36.jpg",
    },
  },
  official: {
    label: "六波羅蜜寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.rokuhara.or.jp/",
  },
  points: [
    {
      title: "疫病を退けるための観音",
      body: "本尊の十一面観音立像（国宝）は、951年ごろに造られたと考えられています。平安京に疫病がはやったとき、空也がその退散を願って造ったと伝えられます。高さは約2.6メートルあります。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/rokuharamitsuji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "朱色の柱と白いかべの本堂。手前に銅の灯籠が立つ",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Rokuharamitsuji1.jpg",
        },
      },
    },
    {
      title: "念仏を唱える空也の像",
      body: "宝物館の空也上人立像（重要文化財）は、念仏を唱える空也の姿を表した鎌倉時代の像です。作ったのは、運慶の息子の康勝です。",
      kata: ["butsuzo", "sakuhin"],
    },
    {
      title: "運慶一門ゆかりの寺",
      body: "寺には、運慶の作の地蔵菩薩坐像や、平清盛と伝えられる坐像（重要文化財）なども伝わります。鎌倉時代の彫刻を、1つの寺で見くらべられます。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "念仏を広めた空也",
      body: "空也は、平安京で疫病がはやったときに、念仏を人々に広めた僧です。972年に70歳で亡くなりました。",
    },
    {
      title: "源平の史跡",
      body: "公式サイトは、この寺を「源平両氏の中心史蹟」と紹介しています。平清盛と伝わる像も、この寺に伝わっています。",
      image: {
        src: "/media/kyoto/rokuharamitsuji-s1.jpg",
        width: 1280,
        height: 960,
        alt: "道から見た寺。さくのむこうに朱色の本堂と松の木が見える",
        caption: "道から見た六波羅蜜寺",
        credit: {
          via: "Wikimedia Commons",
          author: "先従隗始",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Rokuharamitsu-ji_Temple_20200909.jpg",
        },
      },
    },
    {
      title: "踊りながらの念仏",
      body: "寺には「空也踊躍念仏」という念仏の行事が伝わり、国の重要無形民俗文化財になっています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "951年に開かれた" },
    {
      key: "文化財",
      score: 5,
      why: "本尊が国宝。空也上人立像など重要文化財が多い",
    },
    { key: "歴史の舞台", score: 4, why: "空也の念仏と、源平の史跡" },
    { key: "技", score: 5, why: "運慶一門の鎌倉時代の彫刻" },
    { key: "影響", score: 4, why: "西国三十三所の札所。念仏の広まり" },
  ],
  compare: [
    {
      id: "kuramadera",
      text: "鞍馬寺の仁王像は湛慶の作と伝わり、六波羅蜜寺の空也上人像は康勝の作。どちらも運慶の息子です。運慶一門の仕事を比べましょう。",
    },
    {
      id: "yasaka",
      text: "八坂神社は疫病をしずめる神、六波羅蜜寺は疫病の中で念仏を広めた空也の寺。災いへの祈りの形を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "案内を読もう。六波羅蜜寺を開いた僧はだれ？",
      choices: ["空海", "最澄", "空也", "法然"],
      answer: 2,
      reveal: "空也。疫病がはやったとき、念仏を人々に広めました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "宝物館で空也上人立像を見よう。この像を作った仏師は？",
      choices: ["運慶", "快慶", "康勝", "定朝"],
      answer: 2,
      reveal: "康勝。運慶の息子で、鎌倉時代の仏師です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本尊の十一面観音立像の高さは、およそどれくらい？",
      choices: ["約1メートル", "約2.6メートル", "約5メートル", "約15メートル"],
      answer: 1,
      reveal: "約2.6メートル。951年ごろに造られたと考えられる国宝です。",
    },
  ],
  quiz: [
    {
      q: "六波羅蜜寺を開いたのはだれですか。",
      a: "空也",
      why: "951年に西光寺を開いた。空也の没後に六波羅蜜寺と改めた。",
    },
    {
      q: "空也上人立像を作った仏師はだれですか。",
      a: "康勝（運慶の息子）",
      why: "鎌倉時代の像で、重要文化財。",
    },
    {
      q: "本尊の十一面観音が開帳されるのは、何年に1度ですか。",
      a: "12年に1度（辰年）",
      why: "本尊は国宝。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「木造十一面観音立像（本堂安置）」",
      url: "https://online.bunka.go.jp/db/heritages/detail/200520",
    },
    {
      label: "るるぶ&more.「六波羅蜜寺」",
      url: "https://rurubu.jp/andmore/spot/80026711",
    },
    {
      label: "美術手帖「空也上人と六波羅蜜寺」（東京国立博物館、2022年）",
      url: "https://bijutsutecho.com/exhibitions/9544",
    },
    { label: "六波羅蜜寺 公式サイト", url: "https://www.rokuhara.or.jp/" },
  ],
  checkedAt: "2026-12-03",
};
