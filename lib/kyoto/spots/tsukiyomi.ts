import type { KyotoSpot } from "../types";

// 月読神社（京都市西京区松室山添町15）。松尾大社の摂社。京田辺市の月読神社とは別。
// 事実は、松尾大社「月読神社」（公式）・松尾大社「摂社・末社」（公式）、タビマグ「月読神社」、
// とっておきの京都プロジェクト「安産祈願の社・月読神社」、るるぶ&more.「月読神社」で確かめた（2026-12-05）。クチコミは使わない。
// 始まりは「487年」（松尾大社・るるぶ）と「平安時代以前」（タビマグ）で書き方がちがうので、出典名をつけて書く。
// 月延石の写真は、人の名前を書いた石が写るので使わない。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const TSUKIYOMI: KyotoSpot = {
  id: "tsukiyomi",
  kind: "jinja",
  name: "月読神社",
  reading: "つきよみじんじゃ",
  hitokoto:
    "松尾山の南のふもとにある、松尾大社の摂社。月読尊をまつり、神功皇后ゆかりの「月延石」で、安産の神社として知られる。",
  data: [
    ["始まり", "487年（顕宗天皇3年）と伝えられる（松尾大社・るるぶ&more.）"],
    ["まつる神", "月読尊"],
    ["松尾大社との関係", "摂社"],
    ["場所", "京都市西京区松室山添町15"],
  ],
  image: {
    src: "/media/kyoto/tsukiyomi.jpg",
    width: 1280,
    height: 831,
    alt: "石段の上の、木々にかこまれた本殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tsukiyomi-jinja_(Kyoto,_Kyoto)_honden.JPG",
    },
  },
  official: {
    label: "松尾大社「月読神社」",
    url: "https://www.matsunoo.or.jp/tukiyomi/index/",
  },
  tour: [
    {
      src: "/media/kyoto/tsukiyomi-t1.jpg",
      width: 1280,
      height: 851,
      alt: "石段の下に立つ朱色の鳥居",
      caption: "鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Tsukiyomi-jinja_(Kyoto,_Kyoto)_torii.JPG",
      },
    },
    {
      src: "/media/kyoto/tsukiyomi-t2.jpg",
      width: 1280,
      height: 851,
      alt: "白い砂の境内と、柱だけの建物",
      caption: "境内",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Tsukiyomi-jinja_(Kyoto,_Kyoto)_keidai.JPG",
      },
    },
  ],
  points: [
    {
      title: "安産の月延石",
      body: "松尾大社によると、境内の月延石は、神功皇后がおなかをなでて無事に子どもを産んだという石で、安産の神様として信仰されています。戌の日には安産の特別な祈祷が行われます。",
      kata: ["kurashi"],
    },
    {
      title: "聖徳太子社",
      body: "松尾大社によると、境内には、月読尊をうやまった聖徳太子の徳をたたえてまつった聖徳太子社があります。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/tsukiyomi-p1.jpg",
        width: 1280,
        height: 848,
        alt: "石垣の前に立つ小さなお社",
        caption: "聖徳太子社",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tsukiyomi-jinja_(Kyoto,_Kyoto)_Shotokutaishi-sha.JPG",
        },
      },
    },
    {
      title: "御船社",
      body: "松尾大社によると、境内の御船社には天鳥船神がまつられ、毎年、松尾大社の神幸祭の前に、神輿が無事に進むよう祈るお祭りが行われます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/tsukiyomi-p2.jpg",
        width: 1280,
        height: 830,
        alt: "木々の下の、石の台の上にある小さなお社",
        caption: "御船社",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tsukiyomi-jinja_(Kyoto,_Kyoto)_Mifune-sha.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "桂川の近くから山のふもとへ",
      body: "松尾大社によると、はじめは桂川ぞいの土地にまつられていましたが、856年（斉衡3年）、水害をさけて松尾山の南のふもとの今の場所に移りました。タビマグも、856年に今の場所に移ったと書いています。",
    },
    {
      title: "487年か、平安時代より前か",
      body: "松尾大社とるるぶ&more.は、始まりを487年（顕宗天皇3年）としています。タビマグでは「平安時代以前」とされ、壱岐島の月讀神社から神をむかえたと伝えられる、と書かれています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "487年の始まりと伝えられる" },
    { key: "文化財", score: 2, why: "神功皇后ゆかりの月延石" },
    { key: "歴史の舞台", score: 3, why: "856年に今の場所へ" },
    { key: "技", score: 2, why: "山のふもとの静かな社殿" },
    { key: "影響", score: 3, why: "安産の神社として知られる" },
  ],
  compare: [
    {
      id: "matsunoo",
      text: "月読神社は、松尾大社の摂社です（松尾大社）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "安産の祈りがこめられた、神功皇后ゆかりの石の名前は？",
      choices: ["月延石", "恋占いの石", "なで牛", "さざれ石"],
      answer: 0,
      reveal: "月延石です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "聖徳太子の徳をたたえてまつった、境内の小さなお社の名前は？",
      choices: ["聖徳太子社", "御船社", "天神社", "稲荷社"],
      answer: 0,
      reveal: "聖徳太子社です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "月読神社が今の場所に移ったのは、何をさけるためだった？",
      choices: ["水害", "火事", "地震", "雪"],
      answer: 0,
      reveal: "水害です。856年に移りました（松尾大社）。",
    },
  ],
  quiz: [
    {
      q: "月読神社にまつられている神は、だれですか。",
      a: "月読尊",
      why: "松尾大社、タビマグによる。",
    },
    {
      q: "月読神社は、どの神社の摂社ですか。",
      a: "松尾大社",
      why: "松尾大社、タビマグ、るるぶ&more.による。",
    },
    {
      q: "安産の特別な祈祷が行われるのは、何の日ですか。",
      a: "戌の日",
      why: "松尾大社による。",
    },
  ],
  sources: [
    {
      label: "松尾大社「月読神社」",
      url: "https://www.matsunoo.or.jp/tukiyomi/index/",
    },
    {
      label: "松尾大社「摂社・末社」",
      url: "https://www.matsunoo.or.jp/guide07/",
    },
    {
      label: "タビマグ「月読神社」",
      url: "https://tabi-mag.jp/ky0062/",
    },
    {
      label: "とっておきの京都プロジェクト「安産祈願の社・月読神社」",
      url: "https://totteoki.kyoto.travel/9540/",
    },
    {
      label: "るるぶ&more.「月読神社」",
      url: "https://rurubu.jp/andmore/spot/80027389",
    },
  ],
  checkedAt: "2026-12-05",
};
