import type { KyotoSpot } from "../types";

// 高台寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は高台寺 公式サイト（歴史）、るるぶ&more.の高台寺の記事、京阪電車「豊臣ゆかりの地」東山エリアで確認（2026-12-03）。
// 庭の作者は「小堀遠州と伝えられる」（公式）。伏見城からの移築・ねねが大坂城の炎上を見た話は「伝わる」として書く。

export const KODAIJI: KyotoSpot = {
  id: "kodaiji",
  kind: "tera",
  name: "高台寺",
  reading: "こうだいじ",
  formal: "鷲峰山 高台寿聖禅寺",
  hitokoto:
    "秀吉の妻・ねね（北政所）が、秀吉の菩提をとむらうために開いた寺。霊屋の「高台寺蒔絵」が名高い。",
  data: [
    ["宗派", "臨済宗建仁寺派"],
    ["はじまり", "1606年（慶長11年）、北政所（ねね）が開いた"],
    ["目的", "豊臣秀吉の菩提をとむらう"],
    ["重要文化財", "開山堂・霊屋・傘亭・時雨亭・表門・観月台など"],
    ["庭", "開山堂を中心にした池の庭。小堀遠州の作と伝えられる"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/kodaiji.jpg",
    width: 1280,
    height: 853,
    alt: "高台寺のお堂。瓦屋根と白い壁、花頭窓",
    credit: {
      via: "Wikimedia Commons",
      author: "lumoplank",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kodai-ji,_Kyoto_-_Kodaiji7300.jpg",
    },
  },
  official: {
    label: "高台寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.kodaiji.com/",
  },
  tour: [
    {
      src: "/media/kyoto/kodaiji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "赤いもみじにかこまれた池",
      caption: "庭の池ともみじ",
      credit: {
        via: "Wikimedia Commons",
        author: "lumoplank",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kodai-ji,_Kyoto_-_Kodaiji7301.jpg",
      },
    },
    {
      src: "/media/kyoto/kodaiji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "こけの丘と池、屋根つきの廊下が見える庭",
      caption: "初夏の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Celuici",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kodai-ji_gardens,_May_2017_1.jpg",
      },
    },
    {
      src: "/media/kyoto/kodaiji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "石のあいだの水に、赤い落ち葉がうかぶ",
      caption: "水にうかぶ落ち葉",
      credit: {
        via: "Wikimedia Commons",
        author: "KimonBerlin",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Red_leaves_in_water,_Kodai-ji_(2645259938).jpg",
      },
    },
  ],
  points: [
    {
      title: "霊屋の高台寺蒔絵",
      body: "霊屋には秀吉と北政所の像がまつられ、北政所の像の下が墓所です。須弥壇や厨子は、黒漆の地に金や銀で絵を描く蒔絵でかざられ、「高台寺蒔絵」とよばれます。",
      kata: ["sakuhin", "butsuzo"],
    },
    {
      title: "龍の背中のような廊下",
      body: "臥龍池から霊屋へ、屋根のある階段の廊下「臥龍廊」がのびています。階段と屋根瓦が龍のうろこのように見えることから名づけられました。",
      kata: ["tatemono", "niwa"],
    },
    {
      title: "山の上の2つの茶室",
      body: "境内のいちばん上に、傘亭と時雨亭という2つの茶室があります（重要文化財）。どちらも伏見城から移したもので、千利休の好みと伝わります。",
      kata: ["tatemono", "kurashi"],
      image: {
        src: "/media/kyoto/kodaiji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "かやぶき屋根の小さな建物。丸い窓がある",
        caption: "傘亭・時雨亭",
        credit: {
          via: "Wikimedia Commons",
          author: "Ｈｉｒｏ２００６",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%AB%98%E5%8F%B0%E5%AF%BA_%E5%82%98%E4%BA%AD%E3%83%BB%E6%99%82%E9%9B%A8%E4%BA%AD.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "家康の援助",
      body: "高台寺を造るとき、徳川家康は政治的な考えから多くのお金を出して助けたといわれ、寺はたいへん立派になったと公式サイトは伝えています。",
    },
    {
      title: "時雨亭から見た大坂城",
      body: "1615年の大坂夏の陣のとき、北政所は時雨亭から大坂城が燃えるのをながめた、と伝えられています。",
    },
    {
      title: "船と車の天井",
      body: "開山堂の天井には、秀吉の御座船と御所車の天井を移したと伝わる部分があります。開山堂は、もとは持仏堂でした。",
      image: {
        src: "/media/kyoto/kodaiji-s2.jpg",
        width: 1280,
        height: 960,
        alt: "松の木のあいだに立つ、瓦屋根のお堂",
        caption: "開山堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Ｈｉｒｏ２００６",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%AB%98%E5%8F%B0%E5%AF%BA_%E9%96%8B%E5%B1%B1%E5%A0%82.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1606年に開かれた" },
    {
      key: "文化財",
      score: 4,
      why: "開山堂・霊屋・傘亭・時雨亭などが重要文化財",
    },
    {
      key: "歴史の舞台",
      score: 5,
      why: "秀吉とねね、家康の援助、大坂夏の陣の言い伝え",
    },
    { key: "技", score: 5, why: "霊屋をかざる高台寺蒔絵" },
    {
      key: "影響",
      score: 3,
      why: "北政所が亡くなるまで過ごした、豊臣家ゆかりの寺",
    },
  ],
  compare: [
    {
      id: "kenninji",
      text: "高台寺は建仁寺の三江和尚を開山にむかえた、臨済宗建仁寺派の寺です。本山の建仁寺と比べてみましょう。",
    },
    {
      id: "daitokuji",
      text: "大徳寺では秀吉が信長の葬儀を行い、高台寺ではねねが秀吉をとむらいました。豊臣家と寺のつながりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "屋根のある階段の廊下「臥龍廊」を見つけよう。何に見えることから名づけられた？",
      choices: ["龍", "虎", "川", "橋"],
      answer: 0,
      reveal: "龍。階段と屋根瓦が龍のうろこのように見えます。",
    },
    {
      id: "m2",
      kind: "count",
      task: "境内のいちばん上まで上ろう。茶室はいくつある？",
      choices: ["1つ", "2つ", "3つ", "4つ"],
      answer: 1,
      reveal: "2つ。傘亭と時雨亭で、どちらも伏見城から移したものです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。霊屋にまつられている2人はだれ？",
      choices: [
        "織田信長とお市",
        "豊臣秀吉と北政所",
        "徳川家康と北政所",
        "豊臣秀頼と淀殿",
      ],
      answer: 1,
      reveal: "豊臣秀吉と北政所。北政所の像の下が墓所です。",
    },
  ],
  quiz: [
    {
      q: "高台寺を開いた、秀吉の妻はだれですか。",
      a: "北政所（ねね）",
      why: "出家して高台院と名のった。1606年に開いた。",
    },
    {
      q: "臥龍廊の名前は、何に見えることからつけられましたか。",
      a: "龍のうろこ",
      why: "階段と屋根瓦が、龍のうろこのように見える。",
    },
    {
      q: "霊屋にまつられている2人はだれですか。",
      a: "豊臣秀吉と北政所",
      why: "北政所の像の下が墓所になっている。",
    },
  ],
  sources: [
    {
      label: "高台寺 公式サイト「歴史」",
      url: "https://www.kodaiji.com/rekishi.html",
    },
    {
      label: "るるぶ&more.「高台寺で庭園美と建築美を堪能」",
      url: "https://rurubu.jp/andmore/article/21966",
    },
    {
      label: "京阪電車「豊臣ゆかりの地」東山エリア",
      url: "https://www.keihan.co.jp/toyotomi/higashiyama/",
    },
  ],
  checkedAt: "2026-12-03",
};
