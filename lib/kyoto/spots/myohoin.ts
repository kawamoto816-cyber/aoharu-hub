import type { KyotoSpot } from "../types";

// 妙法院（京都市東山区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文（妙法院・大書院・庫裏）、京都観光Navi（五月会）で確認（2026-12-03）。
// 公式サイトは京都観光Navi に「なし」とあるので、official は観光庁の庫裏の解説。
// 大書院の由来は、観光庁の2つの解説で食いちがうので両方書く。ふだんの公開状況は資料にないので書かない。

export const MYOHOIN: KyotoSpot = {
  id: "myohoin",
  kind: "tera",
  name: "妙法院",
  reading: "みょうほういん",
  formal: "妙法院門跡",
  hitokoto:
    "三千院・青蓮院とならぶ天台三門跡のひとつ。豊臣秀吉の時代の大きな台所「庫裏」は国宝。",
  data: [
    ["寺格", "門跡寺院。天台三門跡のひとつ"],
    ["はじまり", "最澄が9世紀に開いたと伝わる"],
    ["記録に出てくる", "12世紀の末、後白河上皇のころから"],
    ["庫裏", "16世紀末の建物。国宝"],
    ["大書院", "重要文化財"],
    ["本尊", "普賢菩薩"],
    ["場所", "京都市東山区（東山七条）"],
  ],
  image: {
    src: "/media/kyoto/myohoin.jpg",
    width: 1280,
    height: 853,
    alt: "妙法院の境内に立つ、大きな屋根の建物",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:150124_Myohoin_Kyoto_Japan02n.jpg",
    },
  },
  official: {
    label: "妙法院 庫裏の解説（観光庁 多言語解説文）",
    url: "https://www.mlit.go.jp/tagengo-db/R1-01704.html",
  },
  points: [
    {
      title: "国宝の台所",
      body: "庫裏は正門のすぐ内側に立つ、寺でいちばん大きな建物です。寺の台所と事務所として使われ、天井がなく、太い梁と屋根裏のつくりがそのまま見えます。16世紀末の建物で、桃山時代を代表する建築として国宝に指定されています。",
      kata: ["tatemono", "kurashi"],
      image: {
        src: "/media/kyoto/myohoin-p0.jpg",
        width: 1280,
        height: 853,
        alt: "白いかべと、大きくそり返った屋根をもつ庫裏",
        caption: "庫裏",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source: "https://commons.wikimedia.org/wiki/File:Myohoin01s2040.jpg",
        },
      },
    },
    {
      title: "勅使だけが使う玄関",
      body: "庫裏の南側には、菊の紋をかざった檜づくりの車寄せがあります。皇室からの使者だけが使えたとされます。",
      kata: ["tatemono"],
    },
    {
      title: "宮殿から来た大書院",
      body: "大書院は重要文化財で、狩野派の絵師による襖絵があります。観光庁の大書院の解説では、徳川家康の孫娘・和子が後水尾天皇に嫁いだのを記念して1619年に建てられた宮殿を移したものとされます。一方、妙法院の解説では、秀吉が資金を出した16世紀末の建物のひとつに挙げられています。",
      kata: ["tatemono", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "千人の僧の食事",
      body: "1595年、豊臣秀吉はとなりの方広寺で大きな法会を開きました。このとき庫裏は数日間フルに使われ、たくさんの来客の食事を支えました。庫裏は、千人の僧を招いた供養のために建てられたとも伝わります。",
    },
    {
      title: "大仏殿のまわりの寺",
      body: "秀吉は妙法院を、方広寺の大仏殿を中心とする大きな寺の集まりの一部にしました。その集まりは長く続きませんでしたが、妙法院はいまも近くの三十三間堂や方広寺と制度の上で結びついているとされます。",
      image: {
        src: "/media/kyoto/myohoin-s1.jpg",
        width: 1280,
        height: 960,
        alt: "かざりのある大きな屋根をもつ、木づくりの門",
        caption: "境内の門",
        credit: {
          via: "Wikimedia Commons",
          author: "Cun Cun",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Gate_of_Myoho-in.jpg",
        },
      },
    },
  ],
  values: [
    {
      key: "古さ",
      score: 5,
      why: "最澄が開いたと伝わり、12世紀末から記録に出る",
    },
    {
      key: "文化財",
      score: 5,
      why: "庫裏が国宝、大書院が重要文化財",
    },
    { key: "歴史の舞台", score: 4, why: "秀吉の方広寺の大法会" },
    { key: "技", score: 4, why: "梁がむき出しの桃山時代の庫裏" },
    { key: "影響", score: 4, why: "天台三門跡のひとつ" },
  ],
  compare: [
    {
      id: "sanjusangendo",
      text: "妙法院は、近くの三十三間堂と制度の上で結びついているとされます。2つの寺の位置を地図で確かめましょう。",
    },
    {
      id: "shorenin",
      text: "青蓮院も妙法院も、天台三門跡のひとつ。青蓮院は仮御所、妙法院は秀吉の大法会。それぞれの歴史の舞台を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "庫裏の中で上を見上げよう。天井はどうなっている？",
      choices: [
        "天井がなく、太い梁が見える",
        "金色の天井がある",
        "龍の絵がある",
        "格子の天井がある",
      ],
      answer: 0,
      reveal:
        "天井がなく、太い梁と屋根裏のつくりがそのまま見えます。寺でいちばん大きな建物です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "庫裏の南側の車寄せを見よう。かざられている紋は？",
      choices: ["菊", "桐", "葵", "梅"],
      answer: 0,
      reveal: "菊の紋。皇室からの使者だけが使えたとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。1595年、となりの方広寺で大きな法会を開いたのはだれ？",
      choices: ["織田信長", "豊臣秀吉", "徳川家康", "足利義満"],
      answer: 1,
      reveal: "豊臣秀吉。このとき庫裏は、たくさんの来客の食事を支えました。",
    },
  ],
  quiz: [
    {
      q: "妙法院で国宝に指定されている、寺の台所と事務所だった建物は何ですか。",
      a: "庫裏",
      why: "16世紀末の、桃山時代を代表する建築。",
    },
    {
      q: "1595年、豊臣秀吉が大きな法会を開いた、となりの寺はどこですか。",
      a: "方広寺",
      why: "庫裏は数日間、来客の食事を支えた。",
    },
    {
      q: "妙法院とならぶ天台三門跡の、ほかの2つの寺はどこですか。",
      a: "三千院と青蓮院",
      why: "門跡は、皇族出身の人が住職をつとめた寺。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「妙法院 庫裏」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01704.html",
    },
    {
      label: "観光庁 多言語解説文「妙法院」（PDF）",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554731.pdf",
    },
    {
      label: "観光庁 多言語解説文「妙法院 大書院」（PDF）",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554732.pdf",
    },
    {
      label: "京都観光Navi（京都市観光協会）「五月会【妙法院門跡】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4732",
    },
  ],
  checkedAt: "2026-12-03",
};
