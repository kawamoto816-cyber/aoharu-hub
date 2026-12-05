import type { KyotoSpot } from "../types";

// 本法寺（叡昌山。京都市上京区本法寺前町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、本法寺 公式サイト（「本法寺について」「宝物館」「境内案内」）、観光庁 多言語解説文「本法寺」（R2-01444）、京都観光Navi の涅槃図公開一覧、京都市「京都歴史散策マップ」で確かめた（2026-12-05）。
// 開創は公式の「諸説あり、1436年の弘通所が始まりとされる」の言い方で書く。涅槃図の描かれた年は資料にないので書かない（61歳のときと観光庁）。
// 涅槃図の公開は公式の「3月14日〜4月15日（ふだんは原寸大の複製）」。今年の日程は書かず、寺の案内で確かめるように書く。
// 「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする（桜散る）。拝観料・時間は書かない。

export const HONPOJI: KyotoSpot = {
  id: "honpoji",
  kind: "tera",
  name: "本法寺",
  reading: "ほんぽうじ",
  formal: "叡昌山 本法寺",
  hitokoto:
    "長谷川等伯がくらし、高さ約10mの「仏涅槃図」を残した日蓮宗の寺。本阿弥光悦がつくったと伝わる「巴の庭」は国の名勝。",
  data: [
    ["宗派", "日蓮宗"],
    ["始まり", "1436年（永享8年）、日親上人の弘通所が始まりとされる"],
    [
      "いまの場所へ",
      "1587年（天正15年）、聚楽第づくりにともなう町の整備で移った",
    ],
    ["仏涅槃図", "長谷川等伯の筆。縦約10m・横約6m。重要文化財"],
    ["巴の庭", "本阿弥光悦の作と伝わる。1986年、国の名勝"],
    ["場所", "京都市上京区本法寺前町（小川通寺之内上ル）"],
  ],
  image: {
    src: "/media/kyoto/honpoji.jpg",
    width: 1280,
    height: 853,
    alt: "曲線の屋根の門のおくに、朱色の多宝塔が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Honp%C5%8D-ji_Kyoto_Hdsr_2020_02_25_9999_291.jpg",
    },
  },
  official: {
    label: "本法寺 公式サイト（拝観の案内はこちら）",
    url: "https://eishouzan.honpouji.nichiren-shu.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/honpoji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "松の木の前に、大きな瓦屋根のお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Honp%C5%8D-ji_Kyoto_Hdsr_2020_02_25_9999_282.jpg",
      },
    },
    {
      src: "/media/kyoto/honpoji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "白い砂と苔の庭のおくに、門と建物がならぶ",
      caption: "境内の庭と門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source: "https://commons.wikimedia.org/wiki/File:Honpoji03s3216.jpg",
      },
    },
  ],
  points: [
    {
      title: "見上げる涅槃図",
      body: "長谷川等伯が描いた「仏涅槃図」は、表具をふくめて縦約10m・横約6mの大きな絵で、重要文化財です。本物は毎年3月14日〜4月15日に公開され、ふだんは原寸大の複製が宝物館にかかっています。くわしい日程は寺の案内で確かめましょう。",
      kata: ["sakuhin"],
    },
    {
      title: "3つの築山で「巴」",
      body: "「巴の庭」は、書院の東から南へかぎの形にまがる、およそ200坪の庭です。3つの築山で巴の紋をあらわすので「三巴の庭」ともよばれますが、長い年月で、巴の形はわかりにくくなっています。東南のすみには、たてじまの青い石で水が落ちるようすをあらわした、石組みの枯滝があります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/honpoji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "苔の上に大小の石を組み、おくの石が滝の形をつくる庭",
        caption: "書院の庭の石組み",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source: "https://commons.wikimedia.org/wiki/File:Honpoji07s3216.jpg",
        },
      },
    },
    {
      title: "「日」と「蓮」の石",
      body: "書院の縁側の前には、半円を2つ組み合わせた丸い石と、十角形の蓮池があります。この2つで「日」と「蓮」、つまり日蓮をあらわすとされています。",
      kata: ["niwa", "kurashi"],
    },
  ],
  stories: [
    {
      title: "等伯のすまい",
      body: "観光庁の解説文によると、長谷川等伯が京都でおもにくらしたのは本法寺でした。公式サイトは、寺の塔頭・教行院に住んだと書いています。本堂の天井画や客殿の障壁画も描きましたが、1788年の大火で焼けてしまいました。",
    },
    {
      title: "本阿弥家の寺",
      body: "刀の鑑定や研ぎを家業とした本阿弥家は、本法寺の檀家でした。いまの場所に移ったとき、本阿弥光二・光悦の親子が支えて、お堂を整えました。",
    },
    {
      title: "何度もこわされた寺",
      body: "開いた日親上人は、幕府をいさめたことで寺を2度こわされ、そのたびに場所を移して建て直しました。1536年の法難では堺へのがれ、のちに京都にもどりました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1436年に始まったとされる" },
    { key: "文化財", score: 5, why: "等伯の仏涅槃図（重文）と、名勝の巴の庭" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "日親上人の法難と、聚楽第づくりの町の整備",
    },
    { key: "技", score: 5, why: "高さ約10mの涅槃図と、光悦作と伝わる庭" },
    { key: "影響", score: 4, why: "等伯と本阿弥家をささえた寺" },
  ],
  compare: [
    {
      id: "koetsuji",
      text: "光悦寺は、本阿弥光悦がのちにくらした鷹峯の寺です。光悦作と伝わる本法寺の庭と、光悦寺の垣根を比べましょう。",
    },
    {
      id: "chishakuin",
      text: "智積院には、長谷川等伯とその一門の障壁画が伝わります。等伯の絵の大きさと題材を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "宝物館の涅槃図を見上げよう（ふだんは原寸大の複製）。たての長さはおよそ何m？",
      choices: ["約10m", "約3m", "約5m", "約20m"],
      answer: 0,
      reveal: "約10m（表具をふくむ）。横は約6mです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "書院の縁側の前の、丸い石と十角形の池を見よう。2つで何をあらわす？",
      choices: ["日と蓮（日蓮）", "月と星", "山と川", "松と竹"],
      answer: 0,
      reveal: "「日」と「蓮」。日蓮をあらわすとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。巴の庭をつくったと伝わる人は？",
      choices: ["本阿弥光悦", "長谷川等伯", "小堀遠州", "夢窓疎石"],
      answer: 0,
      reveal: "本阿弥光悦。1986年に国の名勝になりました。",
    },
  ],
  quiz: [
    {
      q: "本法寺の「仏涅槃図」を描いたのはだれですか。",
      a: "長谷川等伯",
      why: "等伯は京都で本法寺におもにくらした。",
    },
    {
      q: "本法寺の「巴の庭」をつくったと伝わるのはだれですか。",
      a: "本阿弥光悦",
      why: "本阿弥家は本法寺の檀家だった。",
    },
    {
      q: "巴の庭で、巴の紋をあらわしているのは何ですか。",
      a: "3つの築山",
      why: "「三巴の庭」ともよばれる。",
    },
  ],
  sources: [
    {
      label: "本法寺 公式サイト「本法寺について」",
      url: "https://eishouzan.honpouji.nichiren-shu.jp/about/",
    },
    {
      label: "本法寺 公式サイト「境内案内」",
      url: "https://eishouzan.honpouji.nichiren-shu.jp/gallery/",
    },
    {
      label: "観光庁 多言語解説文データベース「本法寺」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01444.html",
    },
    {
      label: "京都市「京都歴史散策マップ（千本・紫野・西陣）」",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000148/148088/19-03.pdf",
    },
  ],
  checkedAt: "2026-12-05",
};
