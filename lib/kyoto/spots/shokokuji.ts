import type { KyotoSpot } from "../types";

// 相国寺。世界遺産「古都京都の文化財」の17か所には入っていない（金閣寺・銀閣寺は入っている）。
// 事実は観光庁 多言語解説文「相国寺」（2020年）、るるぶ&more.、インターネットミュージアム「承天閣美術館」、相国寺 公式サイトで確認（2026-12-03）。
// 法堂の寄進者（豊臣秀頼）と天井画の作者（狩野光信）、重要文化財の指定はるるぶだけなので「〜とされる」で書く。「日本最古の法堂」とは書かない。

export const SHOKOKUJI: KyotoSpot = {
  id: "shokokuji",
  kind: "tera",
  name: "相国寺",
  reading: "しょうこくじ",
  formal: "萬年山 相國承天禅寺",
  hitokoto:
    "足利義満が将軍の屋敷の隣に建てた、京都五山第2位の禅寺。金閣寺・銀閣寺の美術品もあずかる、臨済宗相国寺派の大本山。",
  data: [
    ["宗派", "臨済宗相国寺派の大本山"],
    ["はじまり", "1392年（明徳3年）、足利義満が建て、夢窓疎石を開山とした"],
    ["格", "京都五山の第2位"],
    ["法堂", "1605年（慶長10年）。境内に残るいちばん古い建物"],
    ["承天閣美術館", "1984年開館。国宝5点・重要文化財143点などを収める"],
    ["場所", "京都市上京区"],
  ],
  image: {
    src: "/media/kyoto/shokokuji.jpg",
    width: 1280,
    height: 961,
    alt: "相国寺の境内。松の並ぶ参道の奥にお堂が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shōkoku-ji_(Kamigyo-ku_Kyoto)_Temple_hdsr_S5_16.jpg",
    },
  },
  official: {
    label: "相国寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.shokoku-ji.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/shokokuji-t1.jpg",
      width: 1280,
      height: 961,
      alt: "生け垣のあいだの道のおくに、石の鳥居と小さな社",
      caption: "境内の小さな社",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dkoku-ji_(Kamigyo-ku_Kyoto)_Temple_hdsr_S5_09.jpg",
      },
    },
    {
      src: "/media/kyoto/shokokuji-t2.jpg",
      width: 1280,
      height: 961,
      alt: "そり返った屋根をもつ、木づくりの建物",
      caption: "境内の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dkoku-ji_(Kamigyo-ku_Kyoto)_Temple_hdsr_S5_14.jpg",
      },
    },
    {
      src: "/media/kyoto/shokokuji-t3.jpg",
      width: 1280,
      height: 961,
      alt: "門の柱のあいだから見た、まっすぐな石だたみの道",
      caption: "門から見た境内の道",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dkoku-ji_(Kamigyo-ku_Kyoto)_Jotenkaku_Museum_hdsr_S5_03.jpg",
      },
    },
  ],
  points: [
    {
      title: "将軍の屋敷の隣の寺",
      body: "相国寺は、第3代将軍・足利義満の願いで、将軍の屋敷の隣に建てられました。建てたころの境内は、北の上御霊神社のあたりまで広がっていました。",
      kata: ["ricchi"],
    },
    {
      title: "どこからでも目が合う龍",
      body: "1605年に建てられた法堂は、境内に残るいちばん古い建物で、いまは本尊の釈迦如来をまつります。天井には龍が描かれ、堂内のどこにいても龍の目が追ってくると言われます。決まった場所で手を打つと音がひびくので「鳴き龍」ともよばれます。龍の絵は春と秋の特別拝観で見られます。",
      kata: ["tatemono", "sakuhin"],
    },
    {
      title: "金閣・銀閣の宝をあずかる美術館",
      body: "承天閣美術館は、創建600年の記念として1984年に建てられ、相国寺と金閣寺・銀閣寺などに伝わる美術品をおさめています。伊藤若冲の水墨の障壁画（重要文化財）の一部も展示されています。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/shokokuji-p2.jpg",
        width: 1280,
        height: 853,
        alt: "木々のあいだの石だたみのおくに、白いかべと瓦屋根の建物",
        caption: "承天閣美術館",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:150815_Jotenkaku_Museum_Kyoto_Japan01s3.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "焼けては建て直した",
      body: "相国寺は、応仁・文明の乱などの火事や戦いで、焼けては建て直すことをくり返しました。法堂は豊臣秀頼の寄進で建て直されたと紹介されています。",
    },
    {
      title: "龍の絵の作者",
      body: "法堂の天井の「蟠龍図」は、狩野光信が描いたと紹介されています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1392年に建てられた" },
    { key: "文化財", score: 5, why: "美術館に国宝5点・重要文化財143点" },
    { key: "歴史の舞台", score: 5, why: "足利義満と京都五山、応仁の乱" },
    { key: "技", score: 4, why: "法堂の天井の鳴き龍" },
    { key: "影響", score: 5, why: "京都五山第2位。臨済宗相国寺派の大本山" },
  ],
  compare: [
    {
      id: "kinkakuji",
      text: "金閣寺を建てたのも足利義満。義満が建てた2つの寺の、建物とねらいを比べましょう。",
    },
    {
      id: "myoshinji",
      text: "相国寺の法堂にも、妙心寺の法堂にも天井に龍がいます。2つの龍と、「八方睨み」「鳴き龍」のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "法堂の天井を見上げよう（公開のとき）。えがかれている動物は？",
      choices: ["龍", "虎", "鳳凰", "獅子"],
      answer: 0,
      reveal:
        "龍。決まった場所で手を打つと音がひびくので「鳴き龍」ともよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。相国寺を建てた室町幕府の将軍はだれ？",
      choices: ["足利尊氏", "足利義満", "足利義政", "足利義昭"],
      answer: 1,
      reveal: "足利義満。将軍の屋敷のとなりに建てられました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "相国寺は、京都五山の第何位？",
      choices: ["第1位", "第2位", "第3位", "第5位"],
      answer: 1,
      reveal: "第2位。法堂は1605年の建物で、境内に残るいちばん古い建物です。",
    },
  ],
  quiz: [
    {
      q: "相国寺を建てた室町幕府の将軍はだれですか。",
      a: "足利義満",
      why: "1392年に、将軍の屋敷の隣に建てた。",
    },
    {
      q: "相国寺は京都五山の第何位ですか。",
      a: "第2位",
      why: "臨済宗相国寺派の大本山。",
    },
    {
      q: "法堂の天井の龍が「鳴き龍」とよばれるのはなぜですか。",
      a: "決まった場所で手を打つと音がひびくから",
      why: "龍の目はどこからでも追ってくると言われる。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「相国寺」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01422.html",
    },
    {
      label: "るるぶ&more.「相国寺」",
      url: "https://rurubu.jp/andmore/spot/80026085",
    },
    {
      label: "インターネットミュージアム「承天閣美術館」",
      url: "https://www.museum.or.jp/museum/5247",
    },
    { label: "相国寺 公式サイト", url: "https://www.shokoku-ji.jp/" },
  ],
  checkedAt: "2026-12-03",
};
