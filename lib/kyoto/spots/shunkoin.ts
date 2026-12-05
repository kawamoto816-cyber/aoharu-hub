import type { KyotoSpot } from "../types";

// 春光院（妙心寺の塔頭。京都市右京区花園妙心寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「春光院」（寺院の案内）と、京都観光Navi の駒札2つで確かめた（2026-12-05）。
// 京都観光Naviによると通常は非公開なので、そのことを先に書く。ミッションは「読む」だけにする。
// 狩野永岳の襖絵は、寺院の案内が「伝」、駒札は断定なので、出典名をつけて書く。料金・時間は書かない。

export const SHUNKOIN: KyotoSpot = {
  id: "shunkoin",
  kind: "tera",
  name: "春光院",
  reading: "しゅんこういん",
  hitokoto:
    "妙心寺の塔頭（境内の小さな寺）。1590年、堀尾吉晴が長男をとむらうために建てた。1577年の年とイエズス会のしるしがきざまれた「南蛮寺の鐘」が伝わる。ふだんは非公開。",
  data: [
    ["始まり", "1590年、堀尾吉晴が建てる"],
    ["重要文化財", "南蛮寺の鐘（1577年の銘がある銅の鐘）"],
    ["拝観", "京都観光Naviによると、通常は非公開（予約制の禅の体験あり）"],
    ["場所", "京都市右京区花園妙心寺町"],
  ],
  image: {
    src: "/media/kyoto/shunkoin.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根が重なる建物と、手前の松",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Myoshinj_shunkoin02s2000.jpg",
    },
  },
  official: {
    label: "京都観光Navi「春光院」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=320",
  },
  points: [
    {
      title: "南蛮寺の鐘",
      body: "京都観光Naviによると、高さ60cmほどの小さな銅の鐘で、イエスを表す文字（駒札では、イエズス会のしるし「IHS」）と十字架、そして1577年の年がきざまれています。駒札によると、四条にあったキリスト教の教会「南蛮寺」の鐘と考えられ、1854年に春光院に移されました。国の重要文化財です。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/shunkoin-p0.jpg",
        width: 480,
        height: 640,
        alt: "文字がうかぶ、青緑色の小さな銅の鐘",
        caption: "南蛮寺の鐘",
        credit: {
          via: "Wikimedia Commons",
          author: "Revtak",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Bell_of_Nanban-ji.JPG",
        },
      },
    },
    {
      title: "金色の襖絵",
      body: "京都観光Naviの駒札によると、本堂の襖には、江戸時代の後期の絵師・狩野永岳が、琴棋書画図や月と雁、花鳥などをえがいています。寺院の案内では「伝狩野永岳」（永岳の作と伝わる）と書かれています。",
      kata: ["sakuhin"],
    },
    {
      title: "常盤の庭とさざれ石の庭",
      body: "京都観光Naviの駒札によると、方丈の西の「常盤の庭」は堀尾吉晴がつくったといわれます。「さざれ石の庭」とよばれる庭は1867年につくられた枯山水で、伊勢神宮を表しています。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "堀尾家から石川家へ",
      body: "京都観光Naviによると、春光院は豊臣秀吉の三中老のひとり、堀尾吉晴が長男・金助をとむらうために建て、はじめは「俊巌院」という名前でした。堀尾家がたえたあと、親せきの石川家がささえ、1636年に「春光院」と名前を改めました。",
    },
    {
      title: "日本語と英語の禅の体験",
      body: "京都観光Naviによると、ふだんは非公開ですが、予約制の禅の体験や、年に数回の「禅のリトリート」があり、どれも日本語と英語で行われています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1590年に始まる" },
    { key: "文化財", score: 5, why: "重要文化財の南蛮寺の鐘" },
    { key: "歴史の舞台", score: 5, why: "キリスト教の教会の鐘が禅寺に伝わる" },
    { key: "技", score: 3, why: "金色の襖絵と2つの庭" },
    { key: "影響", score: 3, why: "英語の禅の体験でも知られる" },
  ],
  compare: [
    {
      id: "myoshinji",
      text: "春光院は妙心寺の塔頭です。本山と比べましょう。",
    },
    {
      id: "keishunin",
      text: "桂春院も妙心寺の塔頭です。塔頭どうしを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "南蛮寺の鐘にきざまれている年は？",
      choices: ["1577年", "1590年", "1636年", "1854年"],
      answer: 0,
      reveal:
        "1577年。1590年は寺の始まり、1854年は鐘が春光院に移された年です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "鐘にきざまれた「IHS」は、何のしるし？",
      choices: ["イエズス会", "妙心寺", "堀尾家", "豊臣家"],
      answer: 0,
      reveal: "イエズス会のしるしです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "春光院を建てた武将は？",
      choices: ["堀尾吉晴", "石田三成", "前田利家", "細川忠興"],
      answer: 0,
      reveal: "堀尾吉晴。豊臣秀吉の三中老のひとりです。",
    },
  ],
  quiz: [
    {
      q: "春光院の、はじめの名前は何ですか。",
      a: "俊巌院",
      why: "1636年に春光院と改めた（京都観光Navi）。",
    },
    {
      q: "南蛮寺の鐘は、もとはどこにあったと考えられていますか。",
      a: "四条にあったキリスト教の教会「南蛮寺」",
      why: "京都観光Naviの駒札による。",
    },
    {
      q: "伊勢神宮を表したといわれる庭の名前は何ですか。",
      a: "さざれ石の庭",
      why: "1867年につくられた枯山水（駒札）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「春光院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=320",
    },
    {
      label: "京都観光Navi「春光院」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=343",
    },
    {
      label: "京都観光Navi「春光院」（駒札・別の版）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2184",
    },
  ],
  checkedAt: "2026-12-05",
};
