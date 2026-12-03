import type { KyotoSpot } from "../types";

// 清水寺。事実は清水寺の公式サイト（歴史・境内案内・読み物）で確認（2026-12-02）。メモ：_jugyo-tools/kyoto-facts/shisaku.md
// 柱の寸法と床板の枚数は、公式サイトのページ間で数字が食いちがうので書かない。徳川家光は公式の歴史ページに記述がないので書かない。
// 重要文化財の建物は、公式の境内案内に「重要文化財」と書かれた8棟（仁王門・西門・鐘楼・三重塔・経堂・阿弥陀堂・奥の院・子安塔）で数えた。全件は文化庁のデータベースで確認してから直す。
// 画像は Wikimedia Commons（Martin Falbisoner、CC BY-SA 4.0）。

export const KIYOMIZUDERA: KyotoSpot = {
  id: "kiyomizudera",
  kind: "tera",
  name: "清水寺",
  reading: "きよみずでら",
  formal: "音羽山 清水寺",
  hitokoto:
    "崖の上に張り出した「舞台」で知られる寺。釘を1本も使わずに組んだ18本の柱が、高さ約13メートルの舞台を支えている。",
  data: [
    ["開創", "778年（『清水寺縁起』による）"],
    ["宗旨", "北法相宗"],
    ["本尊", "十一面千手観世音菩薩（秘仏）"],
    ["文化財", "本堂（国宝）、三重塔・仁王門など（重要文化財）"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市東山区・音羽山"],
  ],
  image: {
    src: "/media/kyoto/kiyomizu.jpg",
    width: 1400,
    height: 861,
    alt: "紅葉の山の斜面に、大きな屋根の本堂と、木の柱で支えられた舞台が張り出している。遠くに京都の町",
    credit: {
      via: "Wikimedia Commons",
      author: "Martin Falbisoner",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-01.jpg",
    },
  },
  official: {
    label: "清水寺 公式サイト（拝観の時間・料金はこちら）",
    url: "https://www.kiyomizudera.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/kiyomizudera-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上に立つ朱色の仁王門",
      caption: "仁王門。ここから境内へ",
      credit: {
        via: "Wikimedia Commons",
        author: "Akonnchiroll",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kiyomizu_Temple_Niomon_Gate.jpg",
      },
    },
    {
      src: "/media/kyoto/kiyomizudera-t2.jpg",
      width: 1280,
      height: 960,
      alt: "朱色の三重塔と、そのとなりの経堂",
      caption: "三重塔と経堂",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ (Soramimi)",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyodo_Hall_and_Sanjunoto_Tower_of_Kiyomizudera_Temple.jpg",
      },
    },
    {
      src: "/media/kyoto/kiyomizudera-t3.jpg",
      width: 1280,
      height: 960,
      alt: "大きな屋根の本堂と、木々の上に張り出した舞台",
      caption: "本堂と舞台",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera_hondo.jpg",
      },
    },
    {
      src: "/media/kyoto/kiyomizudera-t4.jpg",
      width: 1280,
      height: 960,
      alt: "木々に囲まれた奥の院。本堂と同じように舞台がある",
      caption: "奥の院",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera_Okunoin.jpg",
      },
    },
    {
      src: "/media/kyoto/kiyomizudera-t5.jpg",
      width: 1280,
      height: 960,
      alt: "山の緑の中に、遠く本堂と舞台が見える",
      caption: "子安塔のあたりから見た本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ (Soramimi)",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:View_of_Main_Hall_of_Kiyomizudera_Temple.JPG",
      },
    },
  ],
  points: [
    {
      title: "舞台の下を見る",
      body: "舞台は「懸造り（かけづくり）」という建て方です。格子のように組んだ木材が支え合い、崖の上の舞台を支えています。床下の柱は18本。釘は1本も使っていません。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/kiyomizudera-p0.jpg",
        width: 1280,
        height: 853,
        alt: "清水寺の本堂と舞台を正面から見たところ。舞台の下に、格子のように組まれた木の柱が見える",
        caption: "舞台の下の柱。格子のように組まれている",
        credit: {
          via: "Wikimedia Commons",
          author: "Suicasmo",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Main_Hall,_Kiyomizu-dera_20211123-3.jpg",
        },
      },
    },
    {
      title: "なぜ崖に建てたのか",
      body: "寺のはじまりは、音羽山の滝です。寺の名前も、この滝の清らかな水から来ています。滝のある山の斜面に建てたので、舞台が必要になりました。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/kiyomizudera-p1.jpg",
        width: 1280,
        height: 960,
        alt: "上から見下ろした音羽の滝。石の屋根の下から3すじの水が落ちている",
        caption: "音羽の滝（左）。3すじの水が落ちる",
        credit: {
          via: "Wikimedia Commons",
          author: "Christophe95",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Otowa_waterfall,_Kiyomizu-dera.jpg",
        },
      },
    },
    {
      title: "見えない本尊",
      body: "本尊の十一面千手観音は秘仏で、ふだんは厨子の中です。両わきの腕を頭の上にのばし、小さな仏を両手でささげ持つ形は「清水型」とよばれます。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "33年に一度",
      body: "本尊をじかに見られるのは33年に一度です。清水寺によると、次の開帳は2033年の予定です。",
    },
    {
      title: "10回をこえる火事",
      body: "清水寺は、創建から10度をこえる大きな火災にあい、そのたびに再建されました。いまの建物のほとんどは、1633年に再建されたものです。",
    },
    {
      title: "400年後のための森",
      body: "舞台の柱は、いたんだ所だけを切り取って新しい木を継ぐ「根継ぎ」で直します。次の大きな改修のために、寺の森で欅と桧を育てています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "開創は778年。平安京ができる前" },
    { key: "文化財", score: 4, why: "本堂が国宝。三重塔など重要文化財が多い" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "坂上田村麻呂が建立にかかわったと伝わる",
    },
    { key: "技", score: 5, why: "釘を使わない懸造りの舞台" },
    { key: "影響", score: 4, why: "「清水型」とよばれる千手観音の形" },
  ],
  compare: [
    {
      id: "shimogamo",
      text: "同じ世界遺産の神社。山の斜面の寺と、川が合流する平地の森の神社で、立地を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "音羽の瀧へ行き、水が何すじに分かれて落ちているかを数えよう。",
      choices: ["2すじ", "3すじ", "4すじ", "5すじ"],
      answer: 1,
      reveal: "3すじ。寺の名前のもとになった滝です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "舞台の下へまわり、柱と横木のつなぎ目をさがそう。釘は見つかる？",
      choices: ["見つかる", "見つからない"],
      answer: 1,
      reveal: "釘は1本も使っていません。木を組み合わせる「懸造り」です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "舞台をささえる床下の柱を見上げよう。寺の説明では、柱は何本？",
      choices: ["8本", "12本", "18本", "33本"],
      answer: 2,
      reveal: "18本。高さ約13メートルの舞台をささえています。",
    },
  ],
  quiz: [
    {
      q: "舞台の下に回って、柱と横木のつなぎ目を見てみましょう。釘は見つかりますか。",
      a: "見つからない",
      why: "木と木を組み合わせる「継ぎ手」でつないでいる。",
    },
    {
      q: "音羽の瀧の水は、何本に分かれて落ちていますか。",
      a: "3本",
      why: "寺のはじまりで、名前の由来になった滝。",
    },
    {
      q: "三重塔の高さは、およそ何メートルでしょう。見上げて予想してから調べましょう。",
      a: "約30メートル",
      why: "いまの塔は1632年に再建されたもの。",
    },
  ],
  sources: [
    {
      label: "清水寺 公式サイト「歴史」",
      url: "https://www.kiyomizudera.or.jp/history.php",
    },
    {
      label: "清水寺 公式サイト「巡る」（境内案内）",
      url: "https://www.kiyomizudera.or.jp/map.php",
    },
    {
      label: "清水寺の読み物「清水寺の舞台裏」",
      url: "https://www.kiyomizudera.or.jp/read/%E6%B8%85%E6%B0%B4%E5%AF%BA%E3%81%AE%E8%88%9E%E5%8F%B0%E8%A3%8F",
    },
    {
      label: "清水寺の読み物「秘仏十一面千手観音立像」",
      url: "https://www.kiyomizudera.or.jp/read/%E7%A7%98%E4%BB%8F-%E5%8D%81%E4%B8%80%E9%9D%A2%E5%8D%83%E6%89%8B%E8%A6%B3%E9%9F%B3%E7%AB%8B%E5%83%8F",
    },
    {
      label: "文化庁「古都京都の文化財」世界遺産 推薦書（資産の所在地）",
      url: "https://online.bunka.go.jp/suisensyo/kyoto/MAINTEXT/1-j.html",
    },
  ],
  checkedAt: "2026-12-02",
};
