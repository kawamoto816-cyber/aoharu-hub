import type { KyotoSpot } from "../types";

// 久我神社（京都市北区紫竹下竹殿町47）。上賀茂神社（賀茂別雷神社）の境外摂社。
// 事実は、京都観光Navi「久我神社」・京都観光Navi「秋祭・神幸祭【久我神社】」で確かめた（2026-12-05）。クチコミは使わない。
// 資料が少ないので、1つずつ出典名をつけて書く。創建の年は資料にないので書かない。墓のことは書かない。
// 写真は撮影者 Saigen Jiro さんの CC0。料金・時間は書かない。

export const KUGA: KyotoSpot = {
  id: "kuga",
  kind: "jinja",
  name: "久我神社",
  reading: "くがじんじゃ",
  hitokoto:
    "紫竹にある、上賀茂神社の境外摂社。賀茂氏の祖先の神・賀茂建角身命をまつる。八咫烏の話にちなみ、航空・交通安全の神として信仰されている。",
  data: [
    ["まつる神", "賀茂建角身命（京都観光Navi）"],
    ["上賀茂神社との関係", "境外摂社（京都観光Navi）"],
    ["境内", "京都市指定史跡（京都観光Navi）"],
    ["場所", "京都市北区紫竹下竹殿町47"],
  ],
  image: {
    src: "/media/kyoto/kuga.jpg",
    width: 1280,
    height: 851,
    alt: "白い砂の境内にたつ、社殿と朱色の柵",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kuga-jinja_(Kyoto)_shaden.JPG",
    },
  },
  official: {
    label: "京都観光Navi「久我神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=544",
  },
  tour: [
    {
      src: "/media/kyoto/kuga-t1.jpg",
      width: 1280,
      height: 851,
      alt: "通りに面した朱色の鳥居と、「久我神社」ときざまれた石の柱",
      caption: "西の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kuga-jinja_(Kyoto)_nishi-torii.JPG",
      },
    },
    {
      src: "/media/kyoto/kuga-t2.jpg",
      width: 1280,
      height: 834,
      alt: "家のあいだの細い参道に立つ朱色の鳥居",
      caption: "東の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kuga-jinja_(Kyoto)_higashi-torii.JPG",
      },
    },
  ],
  points: [
    {
      title: "上賀茂神社の境外摂社",
      body: "京都観光Naviによると、久我神社は賀茂別雷神社（上賀茂神社）の境内の外にある摂社で、賀茂氏の祖先の神・賀茂建角身命をまつっています。",
      kata: ["ricchi"],
    },
    {
      title: "八咫烏と交通安全",
      body: "京都観光Naviによると、八咫烏の故事にちなんで、航空・交通安全の守り神として信仰されています。",
      kata: ["kurashi"],
    },
    {
      title: "「大宮通」の名前のもと",
      body: "京都観光Naviによると、この神社はかつて「大宮」とよばれていて、神社の前の通りを大宮通とよぶのは、そのためです。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "八咫烏になって道案内",
      body: "京都観光Naviの秋祭・神幸祭のページによると、まつられている賀茂建角身命は、八咫烏となって初代・神武天皇を道案内したと伝えられています。",
    },
    {
      title: "秋祭と神幸祭",
      body: "京都観光Naviによると、2026年は11月1日の秋祭で、上賀茂神社の神馬「神山号」をひく「牽馬の儀」が行われました。11月3日の神幸祭では、3基の神輿が紫竹・大宮の地域をめぐりました。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "賀茂氏の祖先の神をまつる" },
    { key: "文化財", score: 2, why: "境内が京都市指定史跡" },
    { key: "歴史の舞台", score: 3, why: "かつて「大宮」とよばれた" },
    { key: "技", score: 2, why: "木々にかこまれた社殿" },
    { key: "影響", score: 3, why: "大宮通の名前のもとになった" },
  ],
  compare: [
    {
      id: "kamigamo",
      text: "久我神社は、上賀茂神社（賀茂別雷神社）の境外摂社です（京都観光Navi）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "鳥居のよこの石の柱には、神社の名前のほかに、何と書いてある？",
      choices: ["史跡", "国宝", "名勝", "天然記念物"],
      answer: 0,
      reveal: "「史跡」です。境内は京都市指定史跡です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "久我神社がかつてよばれていた名前から、名づけられた通りは？",
      choices: ["大宮通", "北大路通", "堀川通", "千本通"],
      answer: 0,
      reveal: "大宮通です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "久我神社は、どんなことの守り神として信仰されている？",
      choices: ["航空・交通安全", "学問", "商売繁盛", "縁結び"],
      answer: 0,
      reveal: "航空・交通安全です。八咫烏の故事にちなみます。",
    },
  ],
  quiz: [
    {
      q: "久我神社にまつられている神は、だれですか。",
      a: "賀茂建角身命",
      why: "京都観光Naviによる。",
    },
    {
      q: "久我神社は、どの神社の境外摂社ですか。",
      a: "上賀茂神社（賀茂別雷神社）",
      why: "京都観光Naviによる。",
    },
    {
      q: "神幸祭で地域をめぐる神輿は何基ですか。",
      a: "3基",
      why: "京都観光Navi「秋祭・神幸祭【久我神社】」による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「久我神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=544",
    },
    {
      label: "京都観光Navi「秋祭・神幸祭【久我神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4998",
    },
  ],
  checkedAt: "2026-12-05",
};
