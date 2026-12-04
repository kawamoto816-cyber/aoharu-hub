import type { KyotoSpot } from "../types";

// 智積院。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文（智積院 収蔵庫 国宝障壁画「桜図」「その他」）、るるぶ&more.、智積院 公式サイトで確認（2026-12-03）。
// 障壁画の写真は使わない（作品ページ kaede / sakura にリンク）。「利休好みの庭」は「として知られる」で書く。

export const CHISHAKUIN: KyotoSpot = {
  id: "chishakuin",
  kind: "tera",
  name: "智積院",
  reading: "ちしゃくいん",
  hitokoto:
    "秀吉が子のために建てた寺の跡に開かれた、真言宗智山派の総本山。長谷川等伯一門の金の障壁画が残る。",
  data: [
    ["宗派", "真言宗智山派の総本山"],
    ["はじまり", "紀州の根来寺が焼き討ちにあったあと、京の東で再興をめざした"],
    ["土地", "徳川家康から、秀吉が子の鶴松のために建てた祥雲寺をもらった"],
    ["国宝", "長谷川等伯一門の障壁画（楓図・桜図など）"],
    ["庭", "名勝。中国の廬山をかたどった池の庭"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/chishakuin.jpg",
    width: 1280,
    height: 853,
    alt: "高い所から見た智積院のあたり。木々の中にお堂の屋根が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Marek Ślusarczyk (Tupungato)",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:018_Chishakuin_Temple_智積院,_Kyoto,_Japan.JPG",
    },
  },
  official: {
    label: "智積院 公式サイト（拝観の案内はこちら）",
    url: "https://chisan.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/chishakuin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木々のあいだをまっすぐのびる石だたみの道。おくにお堂の屋根が見える",
      caption: "金堂への道",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Chishakuin_kondo1.jpg",
      },
    },
    {
      src: "/media/kyoto/chishakuin-t2.jpg",
      width: 1280,
      height: 828,
      alt: "五色の幕と白い幕がかかった大きなお堂",
      caption: "金堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Ｈｉｒｏ２００６",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E6%99%BA%E7%A9%8D%E9%99%A2_%E9%87%91_%E5%A0%82.JPG",
      },
    },
    {
      src: "/media/kyoto/chishakuin-t3.jpg",
      width: 1280,
      height: 868,
      alt: "池にかかる石の橋と、かりこんだ木々",
      caption: "庭の池と石橋",
      credit: {
        via: "Wikimedia Commons",
        author: "Sherwin John Carlquist",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:(Photograph_of_garden_bridge_in_Chishaku-in_Temple,_Japan)_-_DPLA_-_cb9a5cca2fd8fcf64a62334f6dac5b6f.jpg",
      },
    },
  ],
  points: [
    {
      title: "等伯一門の金の障壁画",
      body: "収蔵庫には、長谷川等伯一門が描いた桃山時代の障壁画が残ります。いちばん有名なのが「楓図」と、等伯の息子・久蔵が25歳ごろに描いたとされる「桜図」で、ほかに「松に秋草図」「雪松の図」なども国宝です。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/chishakuin-p0.jpg",
        width: 1280,
        height: 406,
        alt: "金色の地に、太い楓の幹と、赤や緑の葉、秋の草花がえがかれた絵",
        caption: "長谷川等伯「楓図」（部分）",
        credit: {
          via: "Wikimedia Commons",
          author: "Hasegawa Tōhaku",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:%C3%89rable_entour%C3%A9_d%27herbes_d%27automne_(d%C3%A9tail)_par_Hasegawa_T%C5%8Dhaku.jpg",
        },
      },
    },
    {
      title: "秀吉の子をとむらう寺の跡",
      body: "智積院の場所には、豊臣秀吉が3歳で亡くした子・鶴松の菩提をとむらうために建てた祥雲寺がありました。それを徳川家康からもらい受けて、智積院がここに移りました。",
      kata: ["ricchi"],
    },
    {
      title: "廬山をかたどった庭",
      body: "名勝の庭は、中国の名山・廬山をかたどった池のまわりをめぐる庭で、「利休好みの庭」として知られています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/chishakuin-p2.jpg",
        width: 1280,
        height: 870,
        alt: "石と丸くかりこんだ木が、山の斜面のように組まれた庭と池",
        caption: "名勝の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Sherwin John Carlquist",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:(Photograph_of_a_Japanese_garden_in_Chishaku-in_Temple,_Japan)_-_DPLA_-_30bcf6d240aaf962138e0734f41b4bad.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "久蔵の桜図",
      body: "観光庁の解説では、等伯の息子・久蔵が25歳のころに「桜図」を描き、その翌年に亡くなったとされます（作者を推測とする資料もあります）。父の「楓図」と、息子の「桜図」を並べて見られる寺です。",
    },
    {
      title: "根来から京へ",
      body: "智積院は、紀州（和歌山県）の根来寺が焼き討ちにあったあと、京の東で再興をめざした寺です。その後も、何度も火事にあいました。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "桃山時代から江戸時代のはじめ" },
    { key: "文化財", score: 5, why: "等伯一門の障壁画が国宝" },
    { key: "歴史の舞台", score: 4, why: "秀吉の子の寺と、家康の寄進" },
    { key: "技", score: 5, why: "金地に大きな木を描く桃山の障壁画" },
    { key: "影響", score: 4, why: "真言宗智山派の総本山" },
  ],
  compare: [
    {
      id: "kodaiji",
      text: "高台寺は秀吉の妻・ねねが秀吉をとむらった寺、智積院は秀吉が子の鶴松をとむらった寺の跡。豊臣家の家族の寺を比べましょう。",
    },
    {
      id: "sanjusangendo",
      text: "智積院と三十三間堂は、どちらも東山区にあります。桃山の金の絵と、鎌倉の1000体の観音を続けて見くらべましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "収蔵庫で「楓図」を見よう。描いたのはだれ？",
      choices: ["狩野永徳", "長谷川等伯", "俵屋宗達", "尾形光琳"],
      answer: 1,
      reveal: "長谷川等伯。となりの「桜図」は、息子の久蔵が描いたとされます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "名勝の庭をながめよう。かたどっている中国の山は？",
      choices: ["泰山", "黄山", "廬山", "峨眉山"],
      answer: 2,
      reveal: "廬山。「利休好みの庭」として知られています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。この場所にもとあった、秀吉が子のために建てた寺は？",
      choices: ["祥雲寺", "方広寺", "高台寺", "豊国寺"],
      answer: 0,
      reveal: "祥雲寺。3歳で亡くなった鶴松の菩提をとむらう寺でした。",
    },
  ],
  quiz: [
    {
      q: "「桜図」を描いたのは、長谷川等伯のだれですか。",
      a: "息子の久蔵とされる",
      why: "25歳のころに描き、翌年に亡くなったとされる。",
    },
    {
      q: "智積院の場所にもとあった、秀吉が子のために建てた寺の名前は何ですか。",
      a: "祥雲寺",
      why: "3歳で亡くなった鶴松の菩提をとむらうために建てた。",
    },
    {
      q: "名勝の庭がかたどっている中国の山は何ですか。",
      a: "廬山",
      why: "「利休好みの庭」として知られる。",
    },
  ],
  related: [
    { label: "作品ページ：楓図（長谷川等伯）", href: "/learn/art/works/kaede" },
    {
      label: "作品ページ：桜図（長谷川久蔵とされる）",
      href: "/learn/art/works/sakura",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「智積院 収蔵庫 国宝障壁画 桜図」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01742.html",
    },
    {
      label:
        "観光庁 多言語解説文データベース「智積院 収蔵庫 国宝障壁画 その他」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01744.html",
    },
    {
      label: "るるぶ&more.「智積院」",
      url: "https://rurubu.jp/andmore/spot/80026789",
    },
    { label: "智積院 公式サイト", url: "https://chisan.or.jp/" },
  ],
  checkedAt: "2026-12-03",
};
