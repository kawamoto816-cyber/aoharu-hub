import type { KyotoSpot } from "../types";

// 隨心院（京都市山科区小野）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は GOOD LUCK TRIP（監修：隨心院）、京都観光Navi（梅情報）、るるぶ&more.（2021年の記事）で確認（2026-12-03）。
// 小野小町ゆかりの話は「伝わる」で書く。襖絵「極彩色梅匂小町絵図」は2009年の作品なので名前だけ（写真は使わない）。

export const ZUISHININ: KyotoSpot = {
  id: "zuishinin",
  kind: "tera",
  name: "隨心院",
  reading: "ずいしんいん",
  hitokoto:
    "小野小町が余生を送ったと伝わる地に建つ門跡寺院。3月には約200本の梅がさく小野梅園と、はねず踊りがある。",
  data: [
    ["宗派", "真言宗善通寺派の大本山"],
    ["はじまり", "991年（正暦2年）。開基は仁海僧正（弘法大師から8代目の弟子）"],
    ["いまの建物", "慶長年間よりあとに建て直されたもの"],
    ["本尊", "如意輪観世音菩薩坐像（重要文化財）"],
    ["梅", "小野梅園に約200本"],
    ["場所", "京都市山科区小野"],
  ],
  image: {
    src: "/media/kyoto/zuishinin.jpg",
    width: 1280,
    height: 852,
    alt: "隨心院の庭と、縁側のある建物",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Zuishinin_Kyoto03s3s4592.jpg",
    },
  },
  official: {
    label: "隨心院 公式サイト（拝観の案内はこちら）",
    url: "https://www.zuishinin.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/zuishinin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石だたみのおくに立つ、むらさきの幕がかかった小さなお堂",
      caption: "大師堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Zuishin-in_Taishi-Hall.jpg",
      },
    },
    {
      src: "/media/kyoto/zuishinin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "山を背にして立つ、瓦屋根の門と白いすじの入ったへい",
      caption: "山を背にした門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Zuishinin_Kyoto09s3s4410.jpg",
      },
    },
    {
      src: "/media/kyoto/zuishinin-t3.jpg",
      width: 1280,
      height: 852,
      alt: "木立の中につづく、朱色のへいと小さな建物",
      caption: "木立の中の朱色のへい",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Zuishinin_Kyoto11s3s4592.jpg",
      },
    },
  ],
  points: [
    {
      title: "小野小町の伝説",
      body: "隨心院は、平安時代の歌人・小野小町が余生を送った場所と伝わります。小町が化粧に使ったという「化粧井戸」や、小町に寄せられた千通の恋文を埋めたという「文塚」があります。",
      kata: ["ricchi", "kurashi"],
    },
    {
      title: "本堂の仏たち",
      body: "寝殿造の本堂には、本尊の如意輪観世音菩薩坐像（重要文化財）のほか、快慶作の金剛薩埵像や、定朝作と伝わる阿弥陀如来坐像がまつられています。",
      kata: ["butsuzo", "sakuhin"],
    },
    {
      title: "遅咲きの梅",
      body: "3月には約200本の梅がさく「小野梅園」が公開されます。遅咲きの梅の名所として知られ、見ごろは例年3月中旬からです。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "はねず踊り",
      body: "3月の最後の日曜日には、はねず色の衣装の踊り手が、小町と深草少将の恋の物語を題材に踊る「はねず踊り」があります。",
    },
    {
      title: "新しい襖絵",
      body: "「能の間」には、小町の生涯を描いた襖絵「極彩色梅匂小町絵図」があります。2009年に京都の絵描きのグループが奉納した、新しい作品です。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "991年に開かれた" },
    { key: "文化財", score: 4, why: "本尊、快慶作の金剛薩埵像が重要文化財" },
    { key: "歴史の舞台", score: 3, why: "小野小町の伝説の地" },
    { key: "技", score: 3, why: "寝殿造の本堂と、快慶・定朝ゆかりの仏" },
    { key: "影響", score: 3, why: "真言宗善通寺派の大本山" },
  ],
  compare: [
    {
      id: "kajuji",
      text: "勧修寺と隨心院は、どちらも山科の門跡寺院。氷室池の庭と、梅の庭を比べましょう。",
    },
    {
      id: "bishamondo",
      text: "毘沙門堂も隨心院も、山科の門跡寺院。春の桜と梅の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内で「文塚」を見つけよう。何を埋めたと伝わる？",
      choices: ["千通の恋文", "お経", "刀", "鏡"],
      answer: 0,
      reveal:
        "小野小町に寄せられた千通の恋文。小町が余生を送った場所と伝わります。",
    },
    {
      id: "m2",
      kind: "find",
      task: "小町が化粧に使ったと伝わる井戸を見つけよう。名前は？",
      choices: ["化粧井戸", "鏡井戸", "姿見の井戸", "小町井戸"],
      answer: 0,
      reveal: "化粧井戸。小野小町の伝説が残る場所の1つです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。小野梅園の梅は、およそ何本？",
      choices: ["約20本", "約200本", "約2000本", "約1万本"],
      answer: 1,
      reveal: "約200本。遅咲きの梅の名所で、見ごろは例年3月中旬からです。",
    },
  ],
  quiz: [
    {
      q: "隨心院は、どの歌人ゆかりの地と伝わりますか。",
      a: "小野小町",
      why: "化粧井戸や文塚が伝わる。",
    },
    {
      q: "文塚には、何を埋めたと伝わりますか。",
      a: "小町に寄せられた千通の恋文",
      why: "本堂の裏の竹林にある。",
    },
    {
      q: "3月の最後の日曜日に行われる、小町の物語を題材にした踊りを何といいますか。",
      a: "はねず踊り",
      why: "小野梅園の梅の季節に行われる。",
    },
  ],
  sources: [
    {
      label: "GOOD LUCK TRIP「隨心院」（監修：隨心院）",
      url: "https://www.gltjp.com/ja/directory/item/16984/",
    },
    {
      label: "京都観光Navi（京都市観光協会）梅情報「隨心院」",
      url: "https://ja.kyoto.travel/flower/ume/single.php?flower_id=1304",
    },
    {
      label: "るるぶ&more.「隨心院」の記事（2021年）",
      url: "https://rurubu.jp/andmore/article/14581",
    },
  ],
  checkedAt: "2026-12-03",
};
