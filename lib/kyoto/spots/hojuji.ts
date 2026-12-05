import type { KyotoSpot } from "../types";

// 法住寺（京都市東山区三十三間堂廻り町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、観光庁「多言語解説文データベース」（法住寺の概要と歴史・身代り不動明王像・後白河法皇御木像奉安）、
// 京都観光Navi「法住寺」、ニッポン旅マガジン「法住寺」で確かめた（2026-12-05）。
// 創建の年は資料で988年・989年とちがうので、「平安時代の中ごろ、藤原氏の貴族がつくった」と書く。
// 赤穂浪士の話は、かたき討ちの場面になるので書かない。料金・時間は書かない。

export const HOJUJI: KyotoSpot = {
  id: "hojuji",
  kind: "tera",
  name: "法住寺",
  reading: "ほうじゅうじ",
  hitokoto:
    "三十三間堂の東にある寺。平安時代の終わり、後白河上皇がこのあたりに大きな御所「法住寺殿」をつくった。本尊は、人の苦しみを身代わりに受けるという「身代わり不動明王」。すぐ東に後白河天皇の陵がある。",
  data: [
    ["本尊", "不動明王（身代わり不動）"],
    ["後白河上皇", "このあたりに御所「法住寺殿」をつくった"],
    ["となり", "三十三間堂、後白河天皇陵"],
    ["場所", "京都市東山区三十三間堂廻り町"],
  ],
  image: {
    src: "/media/kyoto/hojuji.jpg",
    width: 1280,
    height: 960,
    alt: "のぼりが立つ、木造の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Hojyuji_(Kyoto,_Kyoto)1.jpg",
    },
  },
  official: {
    label: "観光庁「法住寺の概要と歴史」",
    url: "https://www.mlit.go.jp/tagengo-db/common/001554736.pdf",
  },
  tour: [
    {
      src: "/media/kyoto/hojuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "「法住寺」の額がかかった門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hojyuji_(Kyoto,_Kyoto)2.jpg",
      },
    },
    {
      src: "/media/kyoto/hojuji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "白い砂の前にたつ、門と塀",
      caption: "後白河天皇陵",
      credit: {
        via: "Wikimedia Commons",
        author: "しんぎんぐきゃっと",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%BE%8C%E7%99%BD%E6%B2%B3%E5%A4%A9%E7%9A%87%E9%99%B5.jpg",
      },
    },
  ],
  points: [
    {
      title: "身代わり不動明王",
      body: "本尊の不動明王は、お参りする人の苦しみを、自分の身にうつしてくれる力があると信じられ、「身代わりさん」とよばれます。毎月28日は不動明王の縁日で、護摩がたかれます。",
      kata: ["butsuzo"],
    },
    {
      title: "後白河法皇の像",
      body: "観光庁の解説によると、すぐ東の後白河天皇の陵には、運慶がつくったといわれる後白河法皇の像が、金色の厨子の中にまつられています。ふだんは公開されていません。",
      kata: ["butsuzo"],
    },
    {
      title: "三十三間堂の観音さまの向き",
      body: "観光庁の解説によると、寺の言い伝えでは、となりの三十三間堂の1001体の観音像は、法住寺の後白河法皇の像の方を向いているといわれます。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "巨大な御所「法住寺殿」",
      body: "1158年に位をゆずった後白河上皇は、法住寺の近くに、寺と御所をかねた大きな建物をつくりはじめました。観光庁の解説によると、その広さは14ヘクタール以上でした。旅マガジンによると、三十三間堂（蓮華王院）は、この法住寺殿の一角に、平清盛に命じてつくられたお堂です。",
    },
    {
      title: "藤原氏の寺から",
      body: "法住寺は、平安時代の中ごろ、藤原氏の貴族がつくった寺に始まります。後白河上皇がなくなったあと、その墓（陵）がつくられ、いまもすぐ東にあります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代の中ごろに始まる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 5, why: "後白河上皇の御所・法住寺殿" },
    { key: "技", score: 3, why: "運慶作といわれる後白河法皇の像" },
    { key: "影響", score: 3, why: "身代わり不動として信仰される" },
  ],
  compare: [
    {
      id: "sanjusangendo",
      text: "三十三間堂は、法住寺殿の一角にたてられたお堂です。法住寺とあわせて歩き、後白河上皇の御所の広さを考えてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "法住寺の本尊は、何とよばれる？",
      choices: ["身代わり不動", "見返り阿弥陀", "笑い仏", "泣き不動"],
      answer: 0,
      reveal: "身代わり不動。人の苦しみを身代わりに受けるとされます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "法住寺のとなりにある、1001体の観音像で有名なお堂は？",
      choices: ["三十三間堂", "清水寺", "東寺", "平等院"],
      answer: 0,
      reveal: "三十三間堂（蓮華王院）です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "このあたりに御所「法住寺殿」をつくったのはだれ？",
      choices: ["後白河上皇", "桓武天皇", "足利義満", "豊臣秀吉"],
      answer: 0,
      reveal: "後白河上皇です。",
    },
  ],
  quiz: [
    {
      q: "法住寺の不動明王が「身代わりさん」とよばれるのはなぜですか。",
      a: "お参りする人の苦しみを、自分の身にうつしてくれると信じられているから",
      why: "観光庁の解説による。",
    },
    {
      q: "後白河上皇が法住寺の近くにつくった御所の名前は何ですか。",
      a: "法住寺殿",
      why: "広さは14ヘクタール以上だった。",
    },
    {
      q: "後白河天皇の陵にまつられる像は、だれがつくったといわれますか。",
      a: "運慶",
      why: "ふだんは公開されていない。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「法住寺の概要と歴史」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554736.pdf",
    },
    {
      label: "観光庁 多言語解説文データベース「身代り不動明王像」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554741.pdf",
    },
    {
      label: "観光庁 多言語解説文データベース「後白河法皇御木像奉安」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554737.pdf",
    },
    {
      label: "京都観光Navi「法住寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=532",
    },
    {
      label: "ニッポン旅マガジン「法住寺」",
      url: "https://tabi-mag.jp/ky0512/",
    },
  ],
  checkedAt: "2026-12-05",
};
