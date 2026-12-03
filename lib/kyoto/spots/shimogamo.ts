import type { KyotoSpot } from "../types";

// 下鴨神社（賀茂御祖神社）。事実は下鴨神社の公式サイト（御祭神・歴史、式年遷宮、葵祭）で確認（2026-12-02）。メモ：_jugyo-tools/kyoto-facts/shisaku.md
// 創祀は公式サイトでも「正確な創祀は不明」。もっとも古い年は、公式サイトにある「崇神天皇7年（BC90）に瑞垣を造替した記録」（神社の伝える年）。
// 画像は Wikimedia Commons（Zairon、CC BY-SA 4.0）。

export const SHIMOGAMO: KyotoSpot = {
  id: "shimogamo",
  kind: "jinja",
  name: "下鴨神社",
  reading: "しもがもじんじゃ",
  formal: "賀茂御祖神社（かもみおやじんじゃ）",
  hitokoto:
    "2つの川が合流する場所の森に建つ神社。本殿は東と西に2棟ならび、どちらも国宝。",
  data: [
    ["正式な名前", "賀茂御祖神社"],
    ["祭神", "賀茂建角身命（西殿）、玉依媛命（東殿）"],
    ["創祀", "正確な年は不明（神社の公式サイトによる）"],
    ["文化財", "東西の本殿2棟（国宝）、社殿53棟（重要文化財）"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市左京区・賀茂川と高野川の合流点"],
  ],
  image: {
    src: "/media/kyoto/shimogamo.jpg",
    width: 1400,
    height: 740,
    alt: "白い砂の広場の奥に、朱色の2階建ての門と、左右にのびる回廊。両わきに大きな木",
    credit: {
      via: "Wikimedia Commons",
      author: "Zairon",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kyoto_Shimogamo-jinja_Romon_1.jpg",
    },
  },
  official: {
    label: "下鴨神社 公式サイト（参拝の案内はこちら）",
    url: "https://www.shimogamo-jinja.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/shimogamo-t1.jpg",
      width: 1280,
      height: 811,
      alt: "朱色の2階建ての楼門と、左右にのびる回廊",
      caption: "楼門",
      credit: {
        via: "Wikimedia Commons",
        author: "Kakidai",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:R%C5%8Dmon,_Shimogamo-jinja.jpg",
      },
    },
    {
      src: "/media/kyoto/shimogamo-t2.jpg",
      width: 1280,
      height: 804,
      alt: "白い砂の庭に立つ舞殿と、その左の建物",
      caption: "舞殿（右）と神服殿（左）",
      credit: {
        via: "Wikimedia Commons",
        author: "Kakidai",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shimogamo-jinja_2022.jpg",
      },
    },
    {
      src: "/media/kyoto/shimogamo-t3.jpg",
      width: 1280,
      height: 960,
      alt: "朱色の柵の向こうに立つ小さな社と、まわりの木々",
      caption: "御手洗社のあたり",
      credit: {
        via: "Wikimedia Commons",
        author: "Tomomarusan",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shimogamo_Jinja_Mitarasi_sha3.JPG",
      },
    },
  ],
  points: [
    {
      title: "2つの川のあいだ",
      body: "神社は、賀茂川と高野川が合流する場所にあります。「下鴨」というよび名は、鴨川の下流にまつられていることから来ています。",
      kata: ["ricchi"],
    },
    {
      title: "本殿が2つある",
      body: "本殿は東と西に2棟ならんでいます。西には賀茂建角身命、東にはその子の玉依媛命がまつられています。親子の神様を、ならべてまつっています。",
      kata: ["tatemono", "butsuzo"],
    },
    {
      title: "糺の森",
      body: "参道をつつむ森は「糺の森（ただすのもり）」です。神社は、太古からの植生をのこす森と説明しています。庭ではなく、森そのものが境内です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/shimogamo-p2.jpg",
        width: 1280,
        height: 960,
        alt: "高い木々にかこまれた、広い土の参道",
        caption: "糺の森の参道",
        credit: {
          via: "Wikimedia Commons",
          author: "ja:User:NEON / User:NEON_ja",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tadasu_no_mori_200906b.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "21年ごとの式年遷宮",
      body: "下鴨神社は21年ごとに式年遷宮を行います。制度が定まったのは1036年。本殿が国宝なので全部を新しくはできず、屋根のふきかえや漆のぬり直しなどの修理を基本にしています。次は2036年です。",
    },
    {
      title: "葵祭のはじまり",
      body: "葵祭（賀茂祭）は毎年5月15日。神社によると、欽明天皇5年（544年）に凶作がつづき、馬を走らせて祭りを行ったのが起源とされています。",
    },
    {
      title: "森を走る馬",
      body: "葵祭の前の5月3日には、糺の森の馬場で流鏑馬（やぶさめ）が行われます。祭りの起源と同じく、馬が主役の行事です。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "創祀の年がわからないほど古い" },
    { key: "文化財", score: 5, why: "本殿2棟が国宝、社殿53棟が重要文化財" },
    { key: "歴史の舞台", score: 4, why: "平安京ができてからは山城国の一の宮" },
    { key: "技", score: 4, why: "修理をくり返して社殿を伝える式年遷宮" },
    { key: "影響", score: 4, why: "葵祭は京都三大祭の一つ" },
  ],
  compare: [
    {
      id: "kiyomizudera",
      text: "同じ世界遺産の寺。火事のたびに建て直してきた寺と、21年ごとに修理をつづける神社で、建物の守り方を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "参道をつつむ森の名前を、案内でさがそう。",
      choices: ["糺の森", "鎮守の森", "下鴨の森", "賀茂の森"],
      answer: 0,
      reveal: "糺の森（ただすのもり）です。",
    },
    {
      id: "m2",
      kind: "count",
      task: "案内で確かめよう。本殿はいくつ並んでいる？",
      choices: ["1つ", "2つ", "3つ", "5つ"],
      answer: 1,
      reveal: "東と西に2つ。西に賀茂建角身命、東に玉依媛命がまつられています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "境内の案内をさがそう。次の式年遷宮は西暦何年？",
      choices: ["2030年", "2033年", "2036年", "2040年"],
      answer: 2,
      reveal: "2036年。下鴨神社は21年ごとに式年遷宮を行います。",
    },
  ],
  quiz: [
    {
      q: "参道を歩きながら、まわりの木を見てみましょう。この森の名前は何ですか。",
      a: "糺の森（ただすのもり）",
      why: "神社は、太古からの植生をのこす森と説明している。",
    },
    {
      q: "本殿はいくつありますか。どちらにだれがまつられていますか。",
      a: "2つ。西に賀茂建角身命、東に玉依媛命",
      why: "どちらも国宝。",
    },
    {
      q: "次の式年遷宮は西暦何年ですか。境内の案内をさがしてみましょう。",
      a: "2036年（令和18年）",
      why: "21年ごとに行う。第35回。",
    },
  ],
  sources: [
    {
      label: "下鴨神社 公式サイト「御祭神・歴史・神話」",
      url: "https://www.shimogamo-jinja.or.jp/about",
    },
    {
      label: "下鴨神社 公式サイト「第35回 式年遷宮について」",
      url: "https://www.shimogamo-jinja.or.jp/saiji/35thshikinen",
    },
    {
      label: "下鴨神社 公式サイト「賀茂祭（葵祭）のご案内」",
      url: "https://www.shimogamo-jinja.or.jp/saiji/aoimatsuri-2026",
    },
    {
      label: "文化庁「古都京都の文化財」世界遺産 推薦書（資産の所在地）",
      url: "https://online.bunka.go.jp/suisensyo/kyoto/MAINTEXT/1-j.html",
    },
  ],
  checkedAt: "2026-12-02",
};
