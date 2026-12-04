import type { KyotoSpot } from "../types";

// 吉田神社（京都市左京区吉田神楽岡町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は京都市の資料（PDF）、ニッポン旅マガジン、るるぶ&more.、nippon.com（節分）で確認（2026-12-03）。
// 公式サイトの URL は確かめられなかったので、official は nippon.com の節分の記事。大元宮の建立年は資料で分かれるので書かない。
// 節分の行事の日付は年によって変わりうるので「2月3日を中心に3日間」とだけ書く。

export const YOSHIDA: KyotoSpot = {
  id: "yoshida",
  kind: "jinja",
  name: "吉田神社",
  reading: "よしだじんじゃ",
  hitokoto:
    "859年、藤原山蔭が奈良の春日の神を迎えた神社。節分祭では、方相氏が赤・青・黄の鬼を追いはらう。",
  data: [
    ["はじまり", "859年（貞観元年）、藤原山蔭が春日の四神を迎えた"],
    ["大元宮", "八角形の社。全国の神々をまつる。重要文化財"],
    ["吉田神道", "室町時代の末、吉田兼倶が始めた"],
    ["節分祭", "2月3日を中心に3日間。例年約50万人がおとずれる"],
    ["境内の社", "菓祖神社（菓子の神）、山蔭社"],
    ["場所", "京都市左京区吉田神楽岡町"],
  ],
  image: {
    src: "/media/kyoto/yoshida.jpg",
    width: 1280,
    height: 851,
    alt: "吉田神社の境内の朱色の鳥居",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Yoshida-jinja_(Kyoto),_keidaitorii.jpg",
    },
  },
  official: {
    label: "吉田神社の節分（nippon.com）",
    url: "https://www.nippon.com/ja/guide-to-japan/gu900080/",
  },
  points: [
    {
      title: "八角形の大元宮",
      body: "大元宮は八角形のめずらしい建物で、重要文化財です。全国の神々をまつり、ここにお参りすると全国の神々にお参りしたのと同じご利益があるとされます。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/yoshida-p0.jpg",
        width: 1280,
        height: 830,
        alt: "かやぶき屋根の、角の多いめずらしい形の社殿。朱色の柱と段がある",
        caption: "八角形の大元宮",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Yoshida-jinja_(Kyoto),_Daigengu,_shaden.jpg",
        },
      },
    },
    {
      title: "鬼を追う方相氏",
      body: "節分祭の追儺式では、古代中国の鬼神と伝わる方相氏が、矛と盾を持って赤・青・黄の3匹の鬼と戦います。最後に桃の弓で葦の矢を射て、鬼を追いはらいます。平安時代初期の宮中の行事を受けついだものです。",
      kata: ["kurashi"],
    },
    {
      title: "古いお札を燃やす火炉祭",
      body: "節分祭の夜には、大きな炉で、参拝者が持ってきた古いお札やお守りを燃やす火炉祭が行われます。節分祭のあいだ、約800の露店が並びます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "吉田神道",
      body: "室町時代の末、吉田兼倶が「吉田神道（唯一神道）」を始め、神道の世界で大きな力をもつようになりました。大元宮は、その教えを形にした社とされます。",
      image: {
        src: "/media/kyoto/yoshida-s0.jpg",
        width: 1280,
        height: 843,
        alt: "石段の上に立つ、朱色の門",
        caption: "大元宮の神門",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Yoshida-jinja_(Kyoto),_Daigengu,_shinmon.jpg",
        },
      },
    },
    {
      title: "お菓子と料理の神",
      body: "境内の菓祖神社は、菓子の神とされる田道間守命をまつります。山蔭社には、神社を開いた藤原山蔭がまつられ、山蔭は四条流庖丁道の創始者とされます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "859年に春日の神を迎えた" },
    {
      key: "文化財",
      score: 4,
      why: "大元宮が重要文化財",
    },
    { key: "歴史の舞台", score: 4, why: "吉田神道の中心" },
    { key: "技", score: 4, why: "八角形の大元宮" },
    {
      key: "影響",
      score: 5,
      why: "節分詣り発祥の社とされ、約50万人がおとずれる",
    },
  ],
  compare: [
    {
      id: "oharano",
      text: "大原野神社も吉田神社も、奈良の春日の神を迎えた神社。迎えた年と場所を比べましょう。",
    },
    {
      id: "mibudera",
      text: "壬生寺の節分会と、吉田神社の節分祭。寺と神社の節分の行事を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "大元宮を、まわりを歩いて見よう。どんな形の建物？",
      choices: ["八角形", "六角形", "四角形", "円形"],
      answer: 0,
      reveal: "八角形。全国の神々をまつる、重要文化財です。",
    },
    {
      id: "m2",
      kind: "count",
      task: "節分祭の追儺式の案内を読もう。方相氏が戦う鬼は何匹？",
      choices: ["1匹", "2匹", "3匹", "5匹"],
      answer: 2,
      reveal: "3匹。赤・青・黄の鬼です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "859年に吉田神社を開いた人はだれ？",
      choices: ["藤原山蔭", "藤原道長", "吉田兼倶", "菅原道真"],
      answer: 0,
      reveal: "藤原山蔭。奈良の春日の神を迎えました。",
    },
  ],
  quiz: [
    {
      q: "吉田神社の節分祭の追儺式で、鬼と戦うのはだれですか。",
      a: "方相氏",
      why: "古代中国の鬼神と伝わる。赤・青・黄の鬼を追いはらう。",
    },
    {
      q: "吉田神社の大元宮は、どんな形の建物ですか。",
      a: "八角形",
      why: "全国の神々をまつる重要文化財。",
    },
    {
      q: "吉田神社を859年に開いた人はだれですか。",
      a: "藤原山蔭",
      why: "奈良の春日の神を迎えた。",
    },
  ],
  sources: [
    {
      label: "京都市の資料（PDF）「吉田神社の節分祭」",
      url: "https://keikan-gis.city.kyoto.lg.jp/Filing_keikan/d31_rekiplan/212.pdf",
    },
    {
      label: "ニッポン旅マガジン「吉田神社」",
      url: "https://tabi-mag.jp/ky0541/",
    },
    {
      label: "るるぶ&more.「吉田神社」",
      url: "https://rurubu.jp/andmore/spot/80026284/",
    },
    {
      label: "nippon.com「勇壮で華やかな京都の節分」",
      url: "https://www.nippon.com/ja/guide-to-japan/gu900080/",
    },
  ],
  checkedAt: "2026-12-03",
};
