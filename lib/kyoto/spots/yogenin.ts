import type { KyotoSpot } from "../types";

// 養源院（京都市東山区三十三間堂廻り町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「養源院」（寺院の案内と駒札）、るるぶ&more.「養源院」、きょうと修学旅行ナビ「養源院」、
// まっぷる「養源院」で確かめた（2026-12-05）。
// 俵屋宗達の杉戸絵と襖絵を中心に書く。血天井は、たたかいのことをくわしく書かず「伏見城の板を天井に使ったと伝わる」とだけ書く。
// 狩野山楽の襖絵は、どの襖かが資料でわからないので、名前だけにする。料金・時間は書かない。

export const YOGENIN: KyotoSpot = {
  id: "yogenin",
  kind: "tera",
  name: "養源院",
  reading: "ようげんいん",
  hitokoto:
    "三十三間堂のそばにある寺。1594年、豊臣秀吉の側室・淀殿が、父・浅井長政をとむらうために建てた。俵屋宗達がえがいた白い象や唐獅子の杉戸絵（重要文化財）で知られる。",
  data: [
    ["始まり", "1594年（文禄3年）、淀殿が父・浅井長政のために建てる"],
    ["再建", "1621年（元和7年）、淀殿の妹・崇源院が伏見城の建物を移す"],
    ["重要文化財", "俵屋宗達の杉戸絵と襖絵"],
    ["場所", "京都市東山区三十三間堂廻り町"],
  ],
  image: {
    src: "/media/kyoto/yogenin.jpg",
    width: 1280,
    height: 960,
    alt: "紅葉の木々の間をまっすぐのびる石だたみの参道",
    credit: {
      via: "Wikimedia Commons",
      author: "PlusMinus",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Yogenin_sando.jpg",
    },
  },
  official: {
    label: "京都観光Navi「養源院」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=477",
  },
  tour: [
    {
      src: "/media/kyoto/yogenin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "瓦屋根の門と、奥へのびる参道",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Yogen%27in1.jpg",
      },
    },
    {
      src: "/media/kyoto/yogenin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木々の中に立つ鐘楼",
      caption: "鐘楼",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Yogen%27in_shoro.jpg",
      },
    },
  ],
  points: [
    {
      title: "俵屋宗達の杉戸絵",
      body: "京都観光Naviの駒札によると、本堂の杉戸には、俵屋宗達の筆と伝わる唐獅子・白い象・麒麟がえがかれ、国の重要文化財です。",
      kata: ["sakuhin"],
    },
    {
      title: "金色の松の襖絵",
      body: "京都観光Naviによると、本堂の「松の間」には、俵屋宗達の筆になる12面の襖絵があり、金地に松がえがかれています（重要文化財）。きょうと修学旅行ナビやるるぶ&more.では、狩野山楽の襖絵も見どころとして紹介されています。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/yogenin-p1.jpg",
        width: 1193,
        height: 390,
        alt: "金色の地に、枝を大きく広げた緑の松",
        caption: "俵屋宗達「松図襖」（12面のうち東側4面）",
        credit: {
          via: "Wikimedia Commons",
          author: "俵屋宗達",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:%E4%BF%B5%E5%B1%8B%E5%AE%97%E9%81%94%E3%80%8A%E6%9D%BE%E5%9B%B3%E8%A5%96%E3%80%8B17%E4%B8%96%E7%B4%80%E5%88%9D%E3%82%81%E3%80%81%E9%A4%8A%E6%BA%90%E9%99%A2.jpg",
        },
      },
    },
    {
      title: "伏見城から来た本堂",
      body: "京都観光Naviの駒札によると、いまの本堂は、1621年に伏見城の建物を移して建てなおしたものです。本堂の廊下の天井には、伏見城の板を使ったと伝わる「血天井」があります。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/yogenin-p2.jpg",
        width: 1280,
        height: 960,
        alt: "白いまくがかかった、瓦屋根の本堂",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source: "https://commons.wikimedia.org/wiki/File:Yogen%27in2.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "姉と妹の寺",
      body: "淀殿は父・浅井長政のために養源院を建てました。寺の名前は、長政の法号（仏門での名前）「養源院」からとられています（京都観光Naviの駒札）。焼けたあと、寺を建てなおしたのは、淀殿の妹で、徳川秀忠の妻となった崇源院でした（るるぶ&more.）。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1594年に始まる" },
    { key: "文化財", score: 5, why: "俵屋宗達の杉戸絵・襖絵が重要文化財" },
    { key: "歴史の舞台", score: 5, why: "淀殿と妹・崇源院ゆかりの寺" },
    { key: "技", score: 5, why: "杉戸にえがかれた唐獅子・白い象・麒麟" },
    { key: "影響", score: 4, why: "宗達の代表作が残る寺として知られる" },
  ],
  compare: [
    {
      id: "sanjusangendo",
      text: "養源院は三十三間堂のそばにあります。2つの寺をいっしょにめぐりましょう。",
    },
    {
      id: "hojuji",
      text: "法住寺も三十三間堂の近くにある寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "杉戸絵にえがかれていない動物は？",
      choices: ["虎", "唐獅子", "白い象", "麒麟"],
      answer: 0,
      reveal: "虎。杉戸には唐獅子・白い象・麒麟がえがかれています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "養源院を建てた淀殿の父はだれ？",
      choices: ["浅井長政", "織田信長", "豊臣秀吉", "徳川家康"],
      answer: 0,
      reveal: "浅井長政。寺の名前は長政の法号からとられています。",
    },
    {
      id: "m3",
      kind: "count",
      task: "「松の間」の宗達の襖絵は何面？",
      choices: ["12面", "4面", "8面", "32面"],
      answer: 0,
      reveal: "12面。金地に松がえがかれています。",
    },
  ],
  quiz: [
    {
      q: "養源院の杉戸絵をえがいたと伝わる絵師はだれですか。",
      a: "俵屋宗達",
      why: "国の重要文化財（京都観光Naviの駒札）。",
    },
    {
      q: "焼けた養源院を1621年に建てなおしたのはだれですか。",
      a: "崇源院（淀殿の妹、徳川秀忠の妻）",
      why: "伏見城の建物を移した。",
    },
    {
      q: "「養源院」という名前は、だれの法号からとられましたか。",
      a: "浅井長政",
      why: "京都観光Naviの駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「養源院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=477",
    },
    {
      label: "京都観光Navi「養源院」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=261",
    },
    {
      label: "るるぶ&more.「養源院」",
      url: "https://rurubu.jp/andmore/spot/80026723",
    },
    {
      label: "きょうと修学旅行ナビ「養源院」",
      url: "https://shugakuryoko.kyoto.travel/spot/445/",
    },
    {
      label: "まっぷる「養源院」",
      url: "https://www.mapple.net/spot/26002367/",
    },
  ],
  checkedAt: "2026-12-05",
};
