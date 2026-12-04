import type { KyotoSpot } from "../types";

// 法金剛院（京都市右京区花園扇野町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都市観光協会の「Kyoto Travel」（中国語版の記事）、京都市埋蔵文化財研究所のリーフレット（1997年）、ニッポン旅マガジン、るるぶ&more. で確かめた（2026-12-04）。
// 清原夏野の山荘の年は、埋文リーフレットの830年（天長7年）にあわせる（Kyoto Travel は794年ごろとも書く）。
// 本尊の阿弥陀如来坐像は、るるぶと旅マガジンが「国宝」、Kyoto Travel は書いていない。ランクは書かない。
// 蓮の見ごろは資料で分かれる（7月／8月中旬）ので「夏」と書く。拝観料・時間は書かない。
// 町名は旅マガジン・るるぶ・埋文リーフレットの「扇野町」にあわせる。
// 滝をつくった僧の名（林賢／林軒）は資料で字がちがうので書かない。

export const HOKONGOIN: KyotoSpot = {
  id: "hokongoin",
  kind: "tera",
  name: "法金剛院",
  reading: "ほうこんごういん",
  hitokoto:
    "平安時代の終わりに、鳥羽天皇のきさき待賢門院が建てなおした寺。日本最古ともいわれる人工の滝「青女の滝」と、夏の蓮で知られる。",
  data: [
    ["宗派", "律宗（唐招提寺の末寺）"],
    [
      "始まり",
      "830年、右大臣の清原夏野の山荘。のちに寺となり、858年に天安寺とよばれた",
    ],
    ["法金剛院に", "1130年、待賢門院（藤原璋子）が建てなおした"],
    ["庭園", "平安時代の終わりの浄土式庭園。国の特別名勝"],
    ["場所", "京都市右京区花園扇野町。JR「花園」駅のすぐ近く"],
  ],
  image: {
    src: "/media/kyoto/hokongoin.jpg",
    width: 1280,
    height: 851,
    alt: "そりのある大きな屋根の本堂。手前の庭に蓮の葉やあじさい",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:130706_Hokongoin_Kyoto_Japan14s3.jpg",
    },
  },
  official: {
    label: "法金剛院（公式サイト）",
    url: "http://houkongouin.com/",
  },
  tour: [
    {
      src: "/media/kyoto/hokongoin-t1.jpg",
      width: 1280,
      height: 851,
      alt: "木立の中の門。手前に「観蓮会」と書かれた立て札",
      caption: "入り口の門（夏の観蓮会のころ）",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:130706_Hokongoin_Kyoto_Japan03n.jpg",
      },
    },
    {
      src: "/media/kyoto/hokongoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "庭に立つ、ピンク色の花をたくさんつけたしだれ桜",
      caption: "春のしだれ桜",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:H%C3%B4kong%C3%B4-in_Buddhist_Temple_-_Weeping_cherry_tree.jpg",
      },
    },
  ],
  points: [
    {
      title: "青女の滝",
      body: "庭のおくに、石を積んでつくった、高さ4メートルほどの滝「青女の滝」があります。日本最古の人工の滝といわれます。1968年からの発掘で、うもれていた滝の石組みが見つかり、1970年ごろに整えられました。",
      kata: ["niwa"],
    },
    {
      title: "極楽をうつした庭",
      body: "池を中心に、まわりを歩いてめぐる浄土式庭園です。京都市埋蔵文化財研究所は、京都市にのこるただ1つの、平安時代の終わり（院政期）の庭とよんでいます。滝と、うしろの五位山をふくめて、国の特別名勝です。",
      kata: ["niwa", "ricchi"],
    },
    {
      title: "蓮の寺",
      body: "法金剛院は「蓮の寺」として知られ、夏には池のまわりで、たくさんの種類の蓮が花をひらきます。Kyoto Travel は、関西花の寺の13番に数えています。",
      kata: ["niwa", "kurashi"],
      image: {
        src: "/media/kyoto/hokongoin-p2.jpg",
        width: 1280,
        height: 851,
        alt: "大きな緑の葉の上に、ピンク色の蓮の花がひとつひらいている",
        caption: "夏の蓮",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:130706_Hokongoin_Kyoto_Japan04bs.jpg",
        },
      },
    },
    {
      title: "平安時代の阿弥陀さま",
      body: "本尊は、平安時代の阿弥陀如来坐像です。境内には、ほかにも十一面観音や、僧のすがたの文殊菩薩、地蔵菩薩など、古い仏像がつたわります。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "待賢門院の寺",
      body: "1130年、鳥羽天皇のきさきで、のちの後白河天皇の母である待賢門院が、天安寺のあとに法金剛院を建てました。旅マガジンによると、鳥羽上皇もいっしょにお祝いの法要に来ました。待賢門院は、晩年をここですごしました。",
    },
    {
      title: "西行があこがれた人",
      body: "旅マガジンによると、歌人の西行は、待賢門院とその娘の上西門院を深くしたっていました。青女の滝をよんだ西行の歌もあるといいます。",
    },
    {
      title: "火事と戦乱のあとで",
      body: "法金剛院は、1181年の火事や、室町時代の応仁の乱であれてしまいました。1617年に建てなおされ、旅マガジンによると、いまの本堂はそのときのものです。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "830年の山荘から。1130年に法金剛院に" },
    { key: "文化財", score: 4, why: "庭園は国の特別名勝。古い仏像も" },
    { key: "歴史の舞台", score: 3, why: "鳥羽天皇のきさき待賢門院の寺" },
    { key: "技", score: 5, why: "日本最古ともいわれる人工の滝" },
    { key: "影響", score: 3, why: "京都にのこる、ただ1つの院政期の庭" },
  ],
  compare: [
    {
      id: "byodoin",
      text: "平等院も法金剛院も、平安時代に極楽をあらわそうとした池の庭をもつ寺です。池と建物のならび方を比べましょう。",
    },
    {
      id: "ninnaji",
      text: "法金剛院は、近くの仁和寺と同じ花園・御室のあたりにあります。2つの寺の庭や花を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "庭のおくの「青女の滝」を見つけよう。この滝は何でできている？",
      choices: ["積んだ石", "コンクリート", "木の板", "金属"],
      answer: 0,
      reveal: "石を積んでつくった、日本最古ともいわれる人工の滝です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "池を見よう。夏、この寺の池のまわりで有名な花は？",
      choices: ["蓮", "ひまわり", "チューリップ", "コスモス"],
      answer: 0,
      reveal: "法金剛院は「蓮の寺」として知られています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "説明の札を読もう。法金剛院を建てなおした女性はだれ？",
      choices: ["待賢門院", "北政所（ねね）", "建礼門院", "紫式部"],
      answer: 0,
      reveal: "1130年、鳥羽天皇のきさきの待賢門院が建てなおしました。",
    },
  ],
  quiz: [
    {
      q: "法金剛院の庭にある、日本最古ともいわれる人工の滝の名前は何ですか。",
      a: "青女の滝",
      why: "石を積んでつくられ、1968年からの発掘で石組みが見つかった。",
    },
    {
      q: "法金剛院は、何の花の寺として知られていますか。",
      a: "蓮",
      why: "夏に池のまわりで、たくさんの種類の蓮がさく。",
    },
    {
      q: "1130年に法金剛院を建てなおしたのは、どの天皇のきさきですか。",
      a: "鳥羽天皇（のきさき、待賢門院）",
      why: "待賢門院は、のちの後白河天皇の母。",
    },
  ],
  sources: [
    {
      label: "Kyoto Travel（京都市観光協会）「法金剛院」",
      url: "https://kyoto.travel/tw/travel-inspiration/hokongoin-temple-garden-kyoto/",
    },
    {
      label: "京都市埋蔵文化財研究所 リーフレット京都 No.106（法金剛院）",
      url: "https://www.kyoto-arc.or.jp/news/leaflet/106.pdf",
    },
    {
      label: "ニッポン旅マガジン「法金剛院」",
      url: "https://tabi-mag.jp/ky0282/",
    },
    {
      label: "るるぶ&more.「法金剛院」",
      url: "https://rurubu.jp/andmore/spot/80027201",
    },
  ],
  checkedAt: "2026-12-04",
};
