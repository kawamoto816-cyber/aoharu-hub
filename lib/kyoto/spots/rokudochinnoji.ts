import type { KyotoSpot } from "../types";

// 六道珍皇寺（京都市東山区小松町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実はニッポン旅マガジン、るるぶ&more.（寺のページと「六道まいり」のページ）、京阪電車の特集（2009年）、京都市交通局の広報（2013年）、Walkerplus（2026年4月時点）で確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は るるぶ&more. のページ。
// はじまり（承和年間・山代淡海）と、室町時代に聞渓良聡が再興したこと、黄泉がえりの井戸が見つかった年は、旅マガジンだけに書かれている。
// 六道の辻とよばれるようになった時期は、資料で書き方がちがう（平安時代に鳥辺野の入口／中世ごろから六道の辻）ので、両方がわかるように書く。
// 精霊の読みは資料でちがう（しょうらい／しょらい／しょうりょう）ので、「お精霊さん」とだけ書く。
// 幽霊子育飴、山号、小野篁が「昼は朝廷に仕えた」という言い方は、読めた資料にないので書かない。拝観料・時間は書かない。

export const ROKUDOCHINNOJI: KyotoSpot = {
  id: "rokudochinnoji",
  kind: "tera",
  name: "六道珍皇寺",
  reading: "ろくどうちんのうじ",
  hitokoto:
    "「この世とあの世の境」といわれた六道の辻に立つ寺。お盆の前に先祖の霊をむかえる「六道まいり」と、小野篁の井戸の言い伝えで知られる。",
  data: [
    ["宗派", "臨済宗建仁寺派。建仁寺の塔頭"],
    ["本尊", "薬師如来坐像（重要文化財）"],
    [
      "はじまり",
      "平安時代に建てられた。承和年間（834〜848年）に山代淡海が開いたと伝わる",
    ],
    ["六道まいり", "8月7日〜10日。先祖の霊をむかえる行事"],
    ["よび名", "「六道さん」"],
    ["場所", "京都市東山区小松町。バス停「清水道」が近い"],
  ],
  image: {
    src: "/media/kyoto/rokudochinnoji.jpg",
    width: 1280,
    height: 853,
    alt: "朱色の門と、その手前に立つ「六道の辻」ときざまれた大きな石碑。そばに松の木",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:150124_Rokudo-Chinnoji_Kyoto_Japan01n.jpg",
    },
  },
  official: {
    label: "るるぶ&more.「六道珍皇寺」",
    url: "https://rurubu.jp/andmore/spot/80026712",
  },
  tour: [
    {
      src: "/media/kyoto/rokudochinnoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "朱色の門の横に立つ、木の説明板。門のむこうに石だたみの道がつづく",
      caption: "門と説明板",
      credit: {
        via: "Wikimedia Commons",
        author: "先従隗始",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Rokud%C5%8D_Chinn%C5%8D-ji_Temple_20200909_01.jpg",
      },
    },
    {
      src: "/media/kyoto/rokudochinnoji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "松の木が何本も立つ、石だたみの広い境内。正面のおくにお堂が見える",
      caption: "境内。正面が本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "先従隗始",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Rokud%C5%8D_Chinn%C5%8D-ji_Temple_20200909_02.jpg",
      },
    },
    {
      src: "/media/kyoto/rokudochinnoji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "青空の下、松の木のむこうに大きなかわら屋根のお堂",
      caption: "本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:150124_Rokudo-Chinnoji_Kyoto_Japan02n.jpg",
      },
    },
  ],
  points: [
    {
      title: "門の前の「六道の辻」の石碑",
      body: "門の前には「六道の辻」ときざまれた石碑が立っています。このあたりは、平安時代、亡くなった人をほうむる場所だった鳥辺野の入口にあたり、「この世とあの世の境」と考えられてきました。六道とは、仏教でいう地獄・餓鬼・畜生・修羅・人間・天上の6つの世界のことです。",
      kata: ["ricchi"],
    },
    {
      title: "見えない鐘「迎え鐘」",
      body: "境内の鐘は「迎え鐘」とよばれます。鐘は壁でかこまれたお堂の中にあって、外からは見えません。綱を、手前に引いてつきます。この鐘の音は、あの世までとどくといわれ、先祖の霊をよびもどす鐘とされています。",
      kata: ["kurashi", "tatemono"],
    },
    {
      title: "閻魔大王と小野篁の像",
      body: "閻魔堂（篁堂）には、閻魔大王の像と、小野篁の像がならんでまつられています。Walkerplus によると、閻魔大王の像は小野篁がつくったと伝わり、小野篁の像は江戸時代の仏師・院達の作です。",
      kata: ["butsuzo"],
    },
    {
      title: "冥土通いの井戸",
      body: "本堂のうらには、小野篁があの世へ通うのに使ったと伝わる「冥土通いの井戸」があります。旅マガジンによると、帰り道に使ったという「黄泉がえりの井戸」も、2011年（平成23年）に、となりの土地（もとの境内）から見つかりました。井戸が見られるのは、特別な公開のときなどにかぎられます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "夜は閻魔大王のもとへ",
      body: "小野篁は、平安時代のはじめごろ、嵯峨天皇に仕えた役人で、学者・歌人としても知られます。その篁が、夜ごと井戸を通って地獄へおりて、閻魔大王の裁判の手つだいをしていた、というふしぎな言い伝えがあります。",
    },
    {
      title: "六道まいり",
      body: "京都では、お盆の前の8月7日から10日に、先祖の霊「お精霊さん」をむかえるために、六道珍皇寺へお参りするならわしがあります。参道で高野槙の枝を買い、迎え鐘をつき、先祖の戒名を書いた水塔婆に水をかける「水回向」をします。高野槙は、先祖の霊がやどるものとされています。",
    },
    {
      title: "東寺の寺から、建仁寺の寺へ",
      body: "旅マガジンによると、六道珍皇寺は鎌倉時代までは東寺に属していました。室町時代に、聞渓良聡という僧が入って寺を立て直し、臨済宗建仁寺派に改めたといいます。",
    },
    {
      title: "「六道の辻」という名前",
      body: "このあたりが「六道の辻」とよばれるようになったのは、中世のころからと紹介されています。鳥辺野へ向かう道の入口で、亡くなった人を見おくる場所だったことから、あの世への分かれ道と考えられるようになりました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代に建てられた" },
    { key: "文化財", score: 3, why: "本尊の薬師如来坐像は重要文化財" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "鳥辺野の入口「六道の辻」。小野篁の言い伝え",
    },
    { key: "技", score: 3, why: "外から見えない鐘を、綱を引いてつく迎え鐘" },
    { key: "影響", score: 5, why: "京都のお盆のはじまり「六道まいり」の寺" },
  ],
  compare: [
    {
      id: "kenninji",
      text: "建仁寺と六道珍皇寺は、同じ臨済宗建仁寺派。大きな禅寺と、町の人がお盆にお参りする寺、ふんいきを比べましょう。",
    },
    {
      id: "rokuharamitsuji",
      text: "六波羅蜜寺も六道珍皇寺も、同じあたりにある寺。どちらもお盆のころに行事があります。行事の内容を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "門の前の石碑を読もう。何と書いてある？",
      choices: ["六道の辻", "一条戻橋", "鳥辺野", "極楽浄土"],
      answer: 0,
      reveal: "「六道の辻」。この世とあの世の境といわれた場所です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "迎え鐘を見つけよう。鐘はどうやってつく？",
      choices: [
        "綱を手前に引く",
        "丸太でおしてつく",
        "ハンマーでたたく",
        "足でふむ",
      ],
      answer: 0,
      reveal: "鐘は壁の中にあって見えません。綱を手前に引いてつきます。",
    },
    {
      id: "m3",
      kind: "count",
      task: "六道の「六つの世界」。地獄・餓鬼・畜生・修羅・人間と、あと1つは？",
      choices: ["天上", "極楽", "浄土", "黄泉"],
      answer: 0,
      reveal: "地獄・餓鬼・畜生・修羅・人間・天上の6つです。",
    },
  ],
  quiz: [
    {
      q: "六道珍皇寺の井戸からあの世へ通ったと伝わる、平安時代の人はだれですか。",
      a: "小野篁",
      why: "夜ごと閻魔大王の裁判を手つだったという言い伝えがある。",
    },
    {
      q: "お盆の前に先祖の霊をむかえる、六道珍皇寺の行事を何といいますか。",
      a: "六道まいり",
      why: "8月7日〜10日。高野槙を買い、迎え鐘をつく。",
    },
    {
      q: "六道珍皇寺の本尊は何の像ですか。",
      a: "薬師如来",
      why: "薬師如来坐像。重要文化財。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「六道珍皇寺」",
      url: "https://tabi-mag.jp/ky0504/",
    },
    {
      label: "るるぶ&more.「六道珍皇寺」",
      url: "https://rurubu.jp/andmore/spot/80026712",
    },
    {
      label: "るるぶ&more.「六道まいり」",
      url: "https://rurubu.jp/andmore/spot/20002905",
    },
    {
      label: "京阪電車「京都ツウのススメ」（2009年）",
      url: "https://www.keihan.co.jp/navi/kyoto_tsu/tsu200908.html",
    },
    {
      label: "京都市交通局の広報（2013年7月）",
      url: "https://www.city.kyoto.lg.jp/kotsu/cmsfiles/contents/0000078/78335/2013.7-1.pdf",
    },
    {
      label: "Walkerplus「六道珍皇寺」（2026年4月時点）",
      url: "https://www.walkerplus.com/spot/ar0726s577759/",
    },
  ],
  checkedAt: "2026-12-04",
};
