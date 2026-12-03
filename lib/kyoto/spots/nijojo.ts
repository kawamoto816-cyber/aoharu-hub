import type { KyotoSpot } from "../types";

// 二条城（元離宮二条城）。事実は二条城の公式サイト（概要・年表。京都市元離宮二条城事務所）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const NIJOJO: KyotoSpot = {
  id: "nijojo",
  kind: "shiro",
  name: "二条城",
  reading: "にじょうじょう",
  formal: "元離宮二条城（もとりきゅうにじょうじょう）",
  hitokoto:
    "徳川家康が建て、徳川慶喜が大政奉還を発表した城。江戸幕府のはじまりと終わりに立ち会った。",
  data: [
    ["正式な名前", "元離宮二条城（京都市が管理）"],
    ["はじまり", "1603年（慶長8年）完成。徳川家康が建てた"],
    ["目的", "京都御所を守り、将軍が京都に来たときの宿所とする"],
    [
      "文化財",
      "二の丸御殿6棟が国宝、障壁画1016面が重要文化財、二の丸庭園が特別名勝、東大手門など22棟が重要文化財",
    ],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["広さ", "約27万5000平方メートル（東西約600m・南北約400m）"],
  ],
  image: {
    src: "/media/kyoto/nijojo.jpg",
    width: 1280,
    height: 808,
    alt: "松の木の向こうに、大きな屋根の二の丸御殿。手前に白い砂利の道",
    credit: {
      via: "Wikimedia Commons",
      author: "Martin Falbisoner",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ninomaru_Palace,_November_2016.jpg",
    },
  },
  official: {
    label: "元離宮二条城 公式サイト（入城の案内はこちら）",
    url: "https://nijo-jocastle.city.kyoto.lg.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/nijojo-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石垣の上に白い壁の櫓がのった大きな門",
      caption: "東大手門",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:East_gate_of_Nijo_Castle.jpg",
      },
    },
    {
      src: "/media/kyoto/nijojo-t2.jpg",
      width: 1280,
      height: 860,
      alt: "金の飾り金具と彫刻でかざられた唐門",
      caption: "唐門",
      credit: {
        via: "Wikimedia Commons",
        author: "Sailko",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto,_castello_nijo,_porta_karamon,_01.jpg",
      },
    },
    {
      src: "/media/kyoto/nijojo-t3.jpg",
      width: 1280,
      height: 960,
      alt: "広い砂利の庭の向こうに立つ二の丸御殿",
      caption: "二の丸御殿",
      credit: {
        via: "Wikimedia Commons",
        author: "CCP2017",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Nijo_Castle_2017.jpg",
      },
    },
    {
      src: "/media/kyoto/nijojo-t4.jpg",
      width: 1280,
      height: 960,
      alt: "池と石組みのある庭",
      caption: "二の丸庭園",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ (Soramimi)",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ninomaru_Garden_of_Nijo_Castle_5.JPG",
      },
    },
    {
      src: "/media/kyoto/nijojo-t5.jpg",
      width: 1280,
      height: 960,
      alt: "石垣にはさまれた内堀",
      caption: "本丸の内堀",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ (Soramimi)",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Inner_Moat_in_front_of_Hommaru-Yaguramon_Gate_of_Nijo_Castle.JPG",
      },
    },
  ],
  points: [
    {
      title: "御殿の中の絵",
      body: "二の丸御殿の部屋をかざる障壁画は1016面あり、重要文化財です。狩野探幽らの絵がふくまれます。だれが、どの部屋で、何を見せようとしたのかを考えながら見ます。",
      kata: ["sakuhin", "tatemono"],
    },
    {
      title: "天皇をむかえるための大改修",
      body: "1624年、2代将軍・秀忠が大改修をはじめ、1626年に本丸・二の丸・天守閣がそろって今の広さになりました。同じ年の9月、後水尾天皇が5日間、城に行幸しました。",
      kata: ["tatemono"],
    },
    {
      title: "御所を守る位置",
      body: "城は、京都御所を守り、将軍が京都に来たときにとまる場所として建てられました。御所との位置関係を地図で見ると、城の役目が見えてきます。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "はじまりと終わりの城",
      body: "1603年に家康が入り、1867年10月には15代将軍・慶喜が、二の丸御殿で大政奉還を発表しました。江戸幕府の始まりと終わりの両方に立ち会った城です。",
      image: {
        src: "/media/kyoto/nijojo-s0.jpg",
        width: 1280,
        height: 808,
        alt: "松の木の向こうに立つ、大きな屋根の二の丸御殿",
        caption: "二の丸御殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Martin Falbisoner",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ninomaru_Palace,_November_2016.jpg",
        },
      },
    },
    {
      title: "雷で焼けた天守",
      body: "1626年にできた五重の天守閣は、1750年8月、雷による火事で焼けてしまいました。いま城に天守はありません。",
      image: {
        src: "/media/kyoto/nijojo-s1.jpg",
        width: 1280,
        height: 853,
        alt: "高い石垣の上から見下ろした内堀と橋",
        caption: "天守台から見た内堀と本丸西橋。天守はいまはない",
        credit: {
          via: "Wikimedia Commons",
          author: "Corpse Reviver",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Nijo_Castle_J09_61.jpg",
        },
      },
    },
    {
      title: "城から離宮へ、そして市の城へ",
      body: "1884年に皇室の別邸「二条離宮」になり、1939年に京都市にゆずられ、翌1940年から一般に公開されました。正式な名前の「元離宮」は、この歴史から来ています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1603年完成" },
    {
      key: "文化財",
      score: 5,
      why: "二の丸御殿が国宝、障壁画1016面が重要文化財",
    },
    { key: "歴史の舞台", score: 5, why: "大政奉還を発表した場所" },
    { key: "技", score: 4, why: "御殿の建物と、狩野派の障壁画" },
    { key: "影響", score: 5, why: "江戸幕府の始まりと終わりに関わった" },
  ],
  compare: [
    {
      id: "ginkakuji",
      text: "銀閣寺の庭にあった「九山八海石」は、織田信長のころに二条城へ運ばれたと銀閣寺は伝えています。権力者と名石の動きを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "城の中で天守閣をさがそう。いま、天守閣はある？",
      choices: ["ある", "ない"],
      answer: 1,
      reveal: "ありません。1750年に雷による火事で焼けました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "二の丸御殿の案内を読もう。1867年、ここで発表されたのは？",
      choices: ["大政奉還", "王政復古", "廃藩置県", "五箇条の御誓文"],
      answer: 0,
      reveal: "大政奉還です。15代将軍・慶喜が発表しました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "入口の看板で、城の正式な名前を読もう。「二条城」の前につく言葉は？",
      choices: ["元離宮", "旧皇居", "元御所", "国宝"],
      answer: 0,
      reveal:
        "「元離宮二条城」。1884年に皇室の別邸になった歴史から来ています。",
    },
  ],
  quiz: [
    {
      q: "二の丸御殿で、1867年に行われた発表は何ですか。",
      a: "大政奉還",
      why: "15代将軍・徳川慶喜が発表した。",
    },
    {
      q: "城の中に天守閣はありますか。ないとしたら、なぜですか。",
      a: "ない。1750年に雷の火事で焼けた",
      why: "五重の天守閣は1626年にできたが、1750年8月に焼失した。",
    },
    {
      q: "二の丸御殿の障壁画は何面ありますか。",
      a: "1016面",
      why: "重要文化財。原画は展示収蔵館で順に公開している。",
    },
  ],
  sources: [
    {
      label: "元離宮二条城 公式サイト「概要」",
      url: "https://nijo-jocastle.city.kyoto.lg.jp/introduction/highlights/overview/",
    },
    {
      label: "元離宮二条城 公式サイト「年表」",
      url: "https://nijo-jocastle.city.kyoto.lg.jp/introduction/highlights/nenpyo/",
    },
  ],
  checkedAt: "2026-12-03",
};
