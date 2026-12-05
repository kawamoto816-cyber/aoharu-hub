import type { KyotoSpot } from "../types";

// 下御霊神社（京都市中京区寺町新丸太町下ル信富町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「下御霊神社」「御霊水」で確かめた（2026-12-05）。観光庁の解説文 R2-01420 と京都市交通局の冊子は上御霊神社のものだったので使わない。
// 資料が1つ（旅マガジン）だけなので、すべて「旅マガジンによると」の書き方にそろえる。社殿の年は旅マガジンで「天明8年（1788年）の寛政3年（1791年）」と2つ書かれているので、年は書かない。
// 祭りの日付・文化財は資料にないので書かない。「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする。拝観料・時間は書かない。

export const SHIMOGORYO: KyotoSpot = {
  id: "shimogoryo",
  kind: "jinja",
  name: "下御霊神社",
  reading: "しもごりょうじんじゃ",
  hitokoto:
    "非業の死をとげた人の霊をなぐさめ、疫病や災いから都を守る「御霊」をまつる神社。御所の南東、寺町通にあり、境内の湧き水「御霊水」をくみに来る人も多い。",
  data: [
    ["まつる神", "八所御霊（伊予親王・崇道天皇など）"],
    ["始まり", "863年（貞観5年）に創建と伝わる"],
    ["いまの場所へ", "1590年（天正18年）、豊臣秀吉の都市計画で移された"],
    ["御霊水", "梨木神社の染井と同じ水脈といわれる湧き水"],
    ["場所", "京都市中京区信富町（寺町通、御所の南東）"],
  ],
  image: {
    src: "/media/kyoto/shimogoryo.jpg",
    width: 1280,
    height: 961,
    alt: "朱色の鳥居のおくに、瓦屋根の門と参道",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shimogory%C5%8D-jinja_(Nakagyo-ku_Kyoto)_Shrine_hdsr_S5_02.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「下御霊神社」",
    url: "https://tabi-mag.jp/ky0478/",
  },
  points: [
    {
      title: "御所から来た社殿",
      body: "旅マガジンによると、いまの社殿は、江戸時代の大火のあとにつくられた仮の御所（仮皇居）の内侍所の仮殿を移したものです。表門も、仮の御所の建礼門を移したと伝えられています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/shimogoryo-p0.jpg",
        width: 1280,
        height: 961,
        alt: "そり返った屋根の木造の社殿",
        caption: "境内の社殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shimogory%C5%8D-jinja_(Nakagyo-ku_Kyoto)_Shrine_hdsr_S5_10.jpg",
        },
      },
    },
    {
      title: "御霊水",
      body: "境内には「御霊水」とよばれる湧き水があり、手水舎にそそぐ水をくみに来る人も多くいます。京の三名水の1つ、梨木神社の染井と同じ水脈といわれます。長くかれていた井戸を手でほり下げたところ、ふたたび水がわいたそうです。",
      kata: ["kurashi", "ricchi"],
    },
    {
      title: "八所の御霊",
      body: "まつられているのは、伊予親王、崇道天皇（早良親王）、橘逸勢など、無念の死をとげたと伝わる人びとの霊（御霊）です。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "御霊信仰",
      body: "平安時代、天災や疫病は、非業の死をとげた人や恨みをもって亡くなった人の怨霊のしわざと恐れられました。その霊をまつってしずめる信仰を「御霊信仰」といいます。旅マガジンによると、863年5月20日に宮中で行われた御霊会が、記録に残る最初の鎮魂の儀式とされます。",
    },
    {
      title: "上と下",
      body: "もとは上御霊神社の南にあったことから、「下御霊神社」とよばれるようになりました。1590年、豊臣秀吉の都市計画で、いまの寺町通に移されました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "863年に創建と伝わる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "平安時代の御霊信仰と、秀吉の都市計画",
    },
    { key: "技", score: 3, why: "仮の御所から移した社殿" },
    { key: "影響", score: 3, why: "まちなかの名水「御霊水」" },
  ],
  compare: [
    {
      id: "kamigoryo",
      text: "上御霊神社と下御霊神社は、どちらも御霊をまつる神社です。上・下の名前の由来と、まつる神を比べましょう。",
    },
    {
      id: "nashinoki",
      text: "梨木神社の染井の水と、下御霊神社の御霊水は同じ水脈といわれます。歩いて2つの水をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内の湧き水をさがそう。何とよばれる？",
      choices: ["御霊水", "染井", "醒ヶ井", "延命水"],
      answer: 0,
      reveal: "御霊水。梨木神社の染井と同じ水脈といわれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "この神社が、いまの寺町通に移されたのは、だれの都市計画？",
      choices: ["豊臣秀吉", "織田信長", "徳川家康", "足利義満"],
      answer: 0,
      reveal: "豊臣秀吉。1590年のことです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「下御霊」の「下」は、何の南にあったから？",
      choices: ["上御霊神社", "下鴨神社", "二条城", "東寺"],
      answer: 0,
      reveal: "上御霊神社。その南にあったので下御霊神社とよばれました。",
    },
  ],
  quiz: [
    {
      q: "非業の死をとげた人の霊をまつってしずめる信仰を何といいますか。",
      a: "御霊信仰",
      why: "平安時代、天災や疫病は怨霊のしわざと恐れられた。",
    },
    {
      q: "下御霊神社の境内の湧き水を何といいますか。",
      a: "御霊水",
      why: "梨木神社の染井と同じ水脈といわれる。",
    },
    {
      q: "下御霊神社の社殿は、もとは何の建物でしたか。",
      a: "仮の御所（仮皇居）の内侍所の仮殿",
      why: "江戸時代の大火のあとにつくられた仮の御所の建物を移した。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「下御霊神社」",
      url: "https://tabi-mag.jp/ky0478/",
    },
    {
      label: "ニッポン旅マガジン「御霊水（下御霊神社）」",
      url: "https://tabi-mag.jp/ky0479/",
    },
  ],
  checkedAt: "2026-12-05",
};
