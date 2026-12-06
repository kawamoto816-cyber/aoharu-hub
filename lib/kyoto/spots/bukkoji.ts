import type { KyotoSpot } from "../types";

// 佛光寺（本山佛光寺。京都市下京区高倉通仏光寺下ル新開町397）。真宗佛光寺派の本山。
// 事実は、京都観光Navi「佛光寺」・京都観光Navi 駒札「本山佛光寺」、まっぷる「佛光寺」、
// じゃらんnet「佛光寺」（紹介文・基本情報だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 聖徳太子像のある場所は「阿弥陀堂」と「本堂」で書き方がちがうので、場所は書かない。
// 現在地へ移った理由は「方広寺の代わりの土地」（京都観光Navi）と「秀吉の頼み」（駒札）でちがうので、出典名をつけて書く。料金・時間は書かない。

export const BUKKOJI: KyotoSpot = {
  id: "bukkoji",
  kind: "tera",
  name: "佛光寺",
  reading: "ぶっこうじ",
  hitokoto:
    "下京区の街なかにある真宗佛光寺派の本山。親鸞が山科に結んだ草庵が始まりとされ、後醍醐天皇からもらった寺号が「佛光寺」の名の始まり。",
  data: [
    ["始まり", "1212年（建暦2年）、山科に創建（京都観光Navi・駒札・まっぷる）"],
    ["宗派", "真宗佛光寺派の本山"],
    ["本尊", "阿弥陀如来"],
    ["場所", "京都市下京区高倉通仏光寺下ル新開町397"],
  ],
  image: {
    src: "/media/kyoto/bukkoji.jpg",
    width: 1280,
    height: 853,
    alt: "大きな屋根のお堂と、その前に咲くしだれ桜",
    credit: {
      via: "Wikimedia Commons",
      author: "Braveheart",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Bukk%C5%8D-ji,_Kyoto_03.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「本山佛光寺」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=309",
  },
  tour: [
    {
      src: "/media/kyoto/bukkoji-t1.jpg",
      width: 1280,
      height: 961,
      alt: "反りのある屋根の、黒っぽい木の門",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Bukk%C5%8D-ji_(Shimogyo_Kyoto)_hdsr_Mon_S56_27.jpg",
      },
    },
    {
      src: "/media/kyoto/bukkoji-t2.jpg",
      width: 1280,
      height: 961,
      alt: "下から見上げた、反りのある屋根の鐘楼",
      caption: "鐘楼",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Bukk%C5%8D-ji_(Shimogyo_Kyoto)_hdsr_Sh%C5%8Dr%C5%8D_S5_130.jpg",
      },
    },
  ],
  points: [
    {
      title: "名前は後醍醐天皇から",
      body: "京都観光Naviによると、本尊の阿弥陀如来像がぬすまれたとき、後醍醐天皇の夢にあらわれた光をたどって取りもどし、そのことから「阿弥陀佛光寺」という寺の名をもらったと伝わります。まっぷるでは、1327年（嘉暦2年）に額をもらったとされています。",
      kata: ["butsuzo"],
    },
    {
      title: "重要文化財の聖徳太子像",
      body: "聖徳太子の像は重要文化財です（京都観光Navi・まっぷる）。像の中の文書から、1320年（元応2年）に了源の願いでつくられたことがわかっています（京都観光Navi）。ふだんは一般公開されていません。",
      kata: ["butsuzo"],
    },
    {
      title: "朝のおつとめ",
      body: "京都観光Naviによると、朝には阿弥陀堂と大師堂でおつとめ（晨朝法要）が行われ、そのあと茶所で法話があります。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "山科から東山へ",
      body: "1212年、越後から京都に帰った親鸞が、山科に草庵を結んだのが始まりとされます（駒札）。1320年（元応2年）に、7世の了源が、寺を今比叡汁谷（今の京都国立博物館のあたり）に移しました（駒札）。",
    },
    {
      title: "秀吉の時代に今の場所へ",
      body: "1586年（天正14年）に、今の場所に移りました。京都観光Naviでは、豊臣秀吉が方広寺を建てるときの代わりの土地として寄進されたとされ、駒札では、秀吉の頼みによって移したとされています。",
    },
    {
      title: "街なかの本山",
      body: "駒札によると、京都の中心部に移ってから400年あまりになります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1212年の始まり" },
    { key: "文化財", score: 3, why: "重要文化財の聖徳太子像" },
    { key: "歴史の舞台", score: 3, why: "後醍醐天皇から寺号をもらった" },
    { key: "技", score: 3, why: "大きな屋根のお堂" },
    { key: "影響", score: 4, why: "真宗佛光寺派の本山" },
  ],
  compare: [
    {
      id: "nishihonganji",
      text: "西本願寺も、親鸞の教えを受けつぐ浄土真宗の本山です。佛光寺は、真宗佛光寺派の本山です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "門の近くの石の標や額で、この寺の名前を確かめよう。何と書いてある？",
      choices: ["佛光寺", "仏光院", "光明寺", "本願寺"],
      answer: 0,
      reveal: "「佛光寺」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "「佛光寺」という寺の名をあたえたとされる天皇は？",
      choices: ["後醍醐天皇", "後白河天皇", "桓武天皇", "後鳥羽天皇"],
      answer: 0,
      reveal: "後醍醐天皇です（京都観光Navi・まっぷる）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "佛光寺が今の場所に移ったのは、だれの時代？",
      choices: ["豊臣秀吉", "織田信長", "徳川家康", "足利尊氏"],
      answer: 0,
      reveal: "豊臣秀吉の時代、1586年です（京都観光Navi・駒札）。",
    },
  ],
  quiz: [
    {
      q: "佛光寺の宗派は何ですか。",
      a: "真宗佛光寺派（その本山）",
      why: "京都観光Navi、まっぷる、じゃらんnetによる。",
    },
    {
      q: "佛光寺の本尊は何ですか。",
      a: "阿弥陀如来",
      why: "京都観光Navi、まっぷるによる。",
    },
    {
      q: "佛光寺が今の場所に移ったのは何年ですか。",
      a: "1586年（天正14年）",
      why: "京都観光Navi、駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「佛光寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=451",
    },
    {
      label: "京都観光Navi 駒札「本山佛光寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=309",
    },
    {
      label: "まっぷる「佛光寺」",
      url: "https://www.mapple.net/spot/26010130/",
    },
    {
      label: "じゃらんnet「佛光寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000183662/",
    },
  ],
  checkedAt: "2026-12-06",
};
