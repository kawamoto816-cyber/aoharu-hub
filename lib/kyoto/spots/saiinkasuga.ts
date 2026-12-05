import type { KyotoSpot } from "../types";

// 西院春日神社（京都市右京区西院春日町61）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「西院春日神社」・「春日祭【西院春日神社】」、るるぶ&more.「西院春日神社」、
// じゃらん「西院 春日祭」（イベントの説明だけ）で確かめた（2026-12-05）。
// 創建の年は京都観光Naviだけなので、元号で書いて出典名をつける。まつる神の個別の名前は資料にないので書かない。
// 病気のことはくわしく書かない。料金・時間は書かない。

export const SAIINKASUGA: KyotoSpot = {
  id: "saiinkasuga",
  kind: "jinja",
  name: "西院春日神社",
  reading: "さいいんかすがじんじゃ",
  hitokoto:
    "平安時代に、淳和天皇の思いで奈良の春日大社から神さまをむかえた神社。旅の安全を祈る「梛石」や「疱瘡石」の伝えがあり、秋の春日祭では神輿が西大路四条で「巴廻り」をする。",
  data: [
    [
      "始まり",
      "平安時代、天長11年に春日大社から神さまをむかえる（京都観光Navi）",
    ],
    ["まつる神", "春日の神（藤原氏の祖先にあたる神さま）"],
    ["おもな行事", "春日祭（10月）、藤花祭（4月）"],
    ["場所", "京都市右京区西院春日町61"],
  ],
  image: {
    src: "/media/kyoto/saiinkasuga.jpg",
    width: 1280,
    height: 960,
    alt: "朱色の柱と灯ろうがならぶ社殿と、植えこみ",
    credit: {
      via: "Wikimedia Commons",
      author: "Ritsuka",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Saiin_Kasuga-jinja_20050413.jpg",
    },
  },
  official: {
    label: "京都観光Navi「西院春日神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=297",
  },
  tour: [
    {
      src: "/media/kyoto/saiinkasuga-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石の鳥居が2つならぶ参道",
      caption: "参道の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "At by At",
        license: "パブリックドメイン",
        source:
          "https://commons.wikimedia.org/wiki/File:Saiin_Kasuga_Jinja_Torii1.JPG",
      },
    },
    {
      src: "/media/kyoto/saiinkasuga-t2.jpg",
      width: 1280,
      height: 853,
      alt: "広い境内の、四方が開いた建物と社殿",
      caption: "境内",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Saiin_Kasuga-jinja,_shaden.jpg",
      },
    },
  ],
  points: [
    {
      title: "疱瘡石",
      body: "京都観光Naviによると、淳和天皇の皇女・崇子内親王が病気になったとき、神前の石に病がうつって回復したと伝わります。それから「疱瘡石」とよばれ、毎月1日・11日・15日に特別に公開されます。",
      kata: ["kurashi"],
    },
    {
      title: "梛石（撫石さん）",
      body: "京都観光Naviによると、本殿の西がわにある摂社・還来神社の前には「梛石」があり、旅の安全を祈る石とされています。「撫石さん」ともよばれます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/saiinkasuga-p1.jpg",
        width: 1280,
        height: 960,
        alt: "瓦屋根の小さなお社と、赤いちょうちん",
        caption: "還来神社",
        credit: {
          via: "Wikimedia Commons",
          author: "Ritsuka",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Modoroki-jinja_in_Saiin_Kasuga-jinja.jpg",
        },
      },
    },
    {
      title: "春日祭の巴廻り",
      body: "京都観光Naviとじゃらんによると、10月の春日祭では、江戸時代につくられた2基の神輿と5基の剣鉾などの行列が町を練り歩きます。西大路四条の交差点では神輿が「巴廻り」をし、神社では拝殿のまわりを回ります。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/saiinkasuga-p2.jpg",
        width: 1280,
        height: 960,
        alt: "金のかざりがついた神輿と、たくさんの酒だる",
        caption: "神輿",
        credit: {
          via: "Wikimedia Commons",
          author: "Ritsuka",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Mikoshi_in_Saiin_Kasuga-jinja.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "還来神社",
      body: "るるぶ&more.によると、境内の摂社・還来神社には「還来の大神」がまつられ、いまは旅行安全の神としてうやまわれています。",
    },
    {
      title: "藤花祭",
      body: "京都観光Naviによると、4月の藤花祭では、皇室や旧公家から藤の花が奉納されます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代のはじめに始まる" },
    { key: "文化財", score: 3, why: "江戸時代の神輿" },
    { key: "歴史の舞台", score: 4, why: "淳和天皇ゆかり" },
    { key: "技", score: 3, why: "神輿と剣鉾" },
    { key: "影響", score: 4, why: "西院の春日祭" },
  ],
  compare: [
    {
      id: "umenomiya",
      text: "梅宮大社も、右京区にある古い神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "旅の安全を祈る石の名前は？",
      choices: ["梛石", "疱瘡石", "影向岩", "臥牛石"],
      answer: 0,
      reveal: "梛石。「撫石さん」ともよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "春日祭で、神輿が「巴廻り」をする場所は？",
      choices: ["西大路四条の交差点", "四条大橋", "三条大橋", "京都駅前"],
      answer: 0,
      reveal: "西大路四条の交差点です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "西院春日神社の神さまは、どこからむかえられた？",
      choices: ["奈良の春日大社", "伊勢神宮", "出雲大社", "八坂神社"],
      answer: 0,
      reveal: "奈良の春日大社です。",
    },
  ],
  quiz: [
    {
      q: "西院春日神社に神さまをむかえたのは、どの天皇の思いからですか。",
      a: "淳和天皇",
      why: "京都観光Naviによる。",
    },
    {
      q: "疱瘡石が特別に公開されるのは、毎月何日ですか。",
      a: "1日・11日・15日",
      why: "京都観光Navi・るるぶ&more.による。",
    },
    {
      q: "春日祭の行列に出る神輿と剣鉾の数は？",
      a: "神輿2基、剣鉾5基",
      why: "京都観光Navi・じゃらんによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「西院春日神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=297",
    },
    {
      label: "京都観光Navi「春日祭【西院春日神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=12427",
    },
    {
      label: "るるぶ&more.「西院春日神社」",
      url: "https://rurubu.jp/andmore/spot/80027231",
    },
    {
      label: "じゃらん「西院 春日祭」（イベントの説明）",
      url: "https://www.jalan.net/event/evt_348359/",
    },
  ],
  checkedAt: "2026-12-05",
};
