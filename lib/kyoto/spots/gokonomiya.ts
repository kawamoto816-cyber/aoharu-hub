import type { KyotoSpot } from "../types";

// 御香宮神社（京都市伏見区御香宮門前町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は国土交通省（観光庁）の多言語解説文データベース「御香宮神社 縁起」（日本語・英語・中国語）、ニッポン旅マガジン、るるぶ&more.、京都市の「京都遺産」伏見のパンフレットで確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は観光庁の多言語解説文。
// 名前の由来の年は、観光庁が863年9月9日、るるぶが862年（貞観4年）。観光庁にあわせ863年と書く。
// 名水百選に選んだのは、観光庁の日本語が「環境庁」、旅マガジンが「環境省」。1985年当時の名前の「環境庁」と書く。
// 鳥羽伏見の戦いで薩摩藩が陣をおいたことは書くが、「官軍」「反乱軍」とはよばない（資料で書き方が分かれる）。
// 本殿・表門・拝殿の年と寄進した人、石庭の再現は、旅マガジンだけに書かれている。そのことがわかる書き方にする。
// 主祭神（神功皇后）は、観光庁の中国語の文だけにあるので書かない。御香水が飲めるかどうかも書かない。拝観料・時間は書かない。

export const GOKONOMIYA: KyotoSpot = {
  id: "gokonomiya",
  kind: "jinja",
  name: "御香宮神社",
  reading: "ごこうのみやじんじゃ",
  hitokoto:
    "境内から香りのよい水がわいたことから名がついた、伏見の神社。いまも「御香水」がわき、日本名水百選にえらばれている。",
  data: [
    [
      "名前の由来",
      "863年、境内から香りのよい水がわき、清和天皇が「御香宮」の名をおくったと伝わる。もとの名は御諸神社",
    ],
    ["御香水", "1985年、環境庁の「日本名水百選」にえらばれた"],
    ["表門", "伏見城の大手門を移したもの。国の重要文化財"],
    ["本殿", "1605年、徳川家康の命で建てられた。国の重要文化財"],
    ["場所", "京都市伏見区御香宮門前町。近鉄「桃山御陵前」駅が近い"],
  ],
  image: {
    src: "/media/kyoto/gokonomiya.jpg",
    width: 1280,
    height: 852,
    alt: "石段の上に立つ、黒っぽい木の大きな門。横に社名をきざんだ石の柱",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Gokogu-jinja06nt3200.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「御香宮神社 縁起」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-01287.html",
  },
  tour: [
    {
      src: "/media/kyoto/gokonomiya-t1.jpg",
      width: 1280,
      height: 852,
      alt: "木立にかこまれた参道に立つ、大きな石の鳥居",
      caption: "参道の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gokogu-jinja07n4592.jpg",
      },
    },
    {
      src: "/media/kyoto/gokonomiya-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石だたみの参道の先にある、横に長い拝殿",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "nnh",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Gokonomiya_haiden.jpeg",
      },
    },
  ],
  points: [
    {
      title: "名水「御香水」",
      body: "境内には、名前の由来になった湧き水「御香水」があります。明治時代にいちどかれてしまいましたが、1980年代に地元の人たちの協力でよみがえり、1985年に「日本名水百選」にえらばれました。旅マガジンは、伏見にある7つの名水「伏見七名水」の筆頭と紹介しています。",
      kata: ["ricchi", "kurashi"],
    },
    {
      title: "伏見城から来た表門",
      body: "通りに面した表門は、伏見城の大手門（正門）を移したものと伝えられ、国の重要文化財です。旅マガジンによると、1622年（元和8年）に、徳川頼房がおさめました。",
      kata: ["tatemono"],
    },
    {
      title: "家康が建てた本殿",
      body: "本殿は、1605年（慶長10年）に徳川家康の命で建てられたもので、国の重要文化財です。桃山時代のはなやかな色やかざりがのこり、1990年代に修理されました。旅マガジンは、1625年に紀州徳川家の頼宣がおさめた拝殿も紹介しています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/gokonomiya-p2.jpg",
        width: 1280,
        height: 960,
        alt: "そりのある大きな屋根の本殿。軒下に赤や金のかざりが見える",
        caption: "本殿（重要文化財）",
        credit: {
          via: "Wikimedia Commons",
          author: "nnh",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Gokonomiya_honden.jpeg",
        },
      },
    },
    {
      title: "小堀遠州ゆかりの石庭",
      body: "社務所のうらには、小堀遠州ゆかりの石庭があります。旅マガジンによると、遠州が伏見奉行だったころ奉行所の中につくった庭を、1957年（昭和32年）に造園家の中根金作が再現したものです。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "秀吉が動かし、家康がもどした",
      body: "豊臣秀吉が伏見城をきずいたとき、御香宮は城の北東の角へうつされました。北東は、悪いものが入ってくる方角「鬼門」とされ、城を守る役目をになったのです。1605年、徳川家康は神社をもとの場所にもどしました。",
    },
    {
      title: "鳥羽伏見の戦い",
      body: "1868年、江戸幕府の軍と新政府の軍がぶつかった鳥羽伏見の戦いで、御香宮には薩摩藩が陣をおきました。旅マガジンによると、すぐ近くの伏見奉行所には会津藩や新選組がいて、薩摩藩の大砲で撃たれました。",
    },
    {
      title: "文明九年の手水鉢",
      body: "旅マガジンは、境内の手水鉢に「文明九年（1477年）」の字がきざまれていると紹介しています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "863年に名がおくられたと伝わる" },
    { key: "文化財", score: 4, why: "本殿と表門は国の重要文化財" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "伏見城の鬼門の守り。鳥羽伏見の戦いで薩摩藩の陣",
    },
    { key: "技", score: 4, why: "桃山時代の色とかざりがのこる本殿" },
    { key: "影響", score: 4, why: "日本名水百選の「御香水」" },
  ],
  compare: [
    {
      id: "toyokuni",
      text: "豊国神社の唐門も、御香宮神社の表門も、伏見城から来たと伝わります。2つの門の形やかざりを比べましょう。",
    },
    {
      id: "fushimiinari",
      text: "伏見稲荷大社も御香宮神社も、伏見の神社。それぞれ何で知られているか（鳥居と名水）を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "御香水のわく場所を見つけよう。この水は何にえらばれている？",
      choices: ["日本名水百選", "世界遺産", "国宝", "日本三景"],
      answer: 0,
      reveal: "1985年に「日本名水百選」にえらばれました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "通りに面した表門は、もとはどこの門だった？",
      choices: ["伏見城の大手門", "二条城の東大手門", "御所の門", "大坂城の門"],
      answer: 0,
      reveal: "伏見城の大手門を移したものと伝えられます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "本殿を見よう。屋根の下や柱は、どんな色？",
      choices: ["赤や金などのはなやかな色", "白一色", "木の色だけ", "黒一色"],
      answer: 0,
      reveal: "桃山時代のはなやかな色やかざりがのこっています。",
    },
  ],
  quiz: [
    {
      q: "御香宮神社の名前は、何がわいたことから来ていますか。",
      a: "香りのよい水",
      why: "863年に境内からわき、清和天皇が「御香宮」の名をおくったと伝わる。",
    },
    {
      q: "御香宮神社の本殿を建てさせたのはだれですか。",
      a: "徳川家康",
      why: "1605年。国の重要文化財。",
    },
    {
      q: "1868年、御香宮神社に陣をおいたのは何藩ですか。",
      a: "薩摩藩",
      why: "鳥羽伏見の戦いのとき。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「御香宮神社 縁起」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01287.html",
    },
    {
      label: "ニッポン旅マガジン「御香宮神社」",
      url: "https://tabi-mag.jp/ky0092/",
    },
    {
      label: "るるぶ&more.「御香宮神社」",
      url: "https://rurubu.jp/andmore/spot/80027335",
    },
    {
      label: "京都市「京都遺産」伏見のパンフレット",
      url: "https://kyoto-bunkaisan.city.kyoto.lg.jp/kyotoisan/pdf/fushimi.pdf",
    },
  ],
  checkedAt: "2026-12-04",
};
