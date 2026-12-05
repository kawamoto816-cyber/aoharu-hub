import type { KyotoSpot } from "../types";

// 十輪寺（京都市西京区大原野小塩町481）。在原業平ゆかりの寺。
// 事実は、京都観光Navi「十輪寺」・京都観光Navi 駒札「十輪寺」、とっておきの京都プロジェクト（2本）、
// じゃらんnet「十輪寺」（編集部の紹介・イベント欄だけ）で確かめた（2026-12-05）。クチコミは使わない。
// 始まりの人物は「文徳天皇が地蔵を安置」（京都観光Navi）と「染殿皇后が恵亮和尚を開山に創建」（駒札）でちがうので、出典名をつけて書く。
// 墓・恋の話・戦乱は書かない。本堂の写真は人が写る部分を切りとった。料金・時間は書かない。

export const JURINJI: KyotoSpot = {
  id: "jurinji",
  kind: "tera",
  name: "十輪寺",
  reading: "じゅうりんじ",
  hitokoto:
    "大原野にある天台宗の寺。歌人・在原業平が晩年をすごしたと伝えられる。おみこしの形をした本堂の屋根と、しだれ桜「なりひら桜」で知られる。",
  data: [
    ["始まり", "850年（嘉祥3年）（京都観光Navi・駒札）"],
    ["宗派", "天台宗"],
    ["本尊", "延命地蔵（腹帯地蔵）"],
    ["場所", "京都市西京区大原野小塩町481"],
  ],
  image: {
    src: "/media/kyoto/jurinji.jpg",
    width: 870,
    height: 960,
    alt: "反りかえった大きな屋根の、古い木造の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Naokijp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:J%C5%ABrin-ji_Main_Sanctuary_001.jpg",
    },
  },
  official: {
    label: "京都観光Navi「十輪寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=318",
  },
  tour: [
    {
      src: "/media/kyoto/jurinji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上の、瓦屋根の山門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:J%C5%ABrin-ji_Main_Gate_001.jpg",
      },
    },
  ],
  points: [
    {
      title: "おみこしの形の屋根",
      body: "京都観光Naviと駒札によると、本堂の屋根は「鳳輦形」という、おみこしの形をしためずらしいつくりです。",
      kata: ["tatemono"],
    },
    {
      title: "なりひら桜と三方普感の庭",
      body: "京都観光Naviによると、中庭には樹齢約200年のしだれ桜「なりひら桜」があります。江戸時代につくられた「三方普感の庭」は、とっておきの京都によると、立って、座って、寝て見ると見え方が変わる庭です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/jurinji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "建物の前の池と、色づいたもみじの庭",
        caption: "秋の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Kumamushi",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source: "https://commons.wikimedia.org/wiki/File:Jurinji_temple.jpg",
        },
      },
    },
    {
      title: "塩竈の跡",
      body: "駒札によると、境内には在原業平が塩焼きをした「塩竈」の跡があります。京都観光Naviでは、業平はここで晩年を静かにすごし、塩焼きの風情を楽しんだと書かれています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "安産を願って始まった寺",
      body: "京都観光Naviによると、850年、文徳天皇が染殿皇后の安産を願って、延命地蔵をまつったのが始まりです。駒札では、染殿皇后が比叡山の恵亮和尚をむかえて開いたと書かれています。本尊の地蔵菩薩は「腹帯地蔵」ともよばれます（駒札）。",
    },
    {
      title: "百人一首の歌人",
      body: "在原業平は、百人一首の「ちはやぶる」の歌で知られる歌人です（とっておきの京都）。毎年5月28日の業平忌には、三弦をそえた法要が行われます（京都観光Navi・駒札）。",
    },
    {
      title: "11月の塩竈祭",
      body: "京都観光Naviによると、11月23日には、業平にちなむ塩竈祭が行われます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "850年の始まり" },
    { key: "文化財", score: 2, why: "江戸時代の庭とめずらしい本堂" },
    { key: "歴史の舞台", score: 4, why: "在原業平ゆかりの地" },
    { key: "技", score: 4, why: "おみこしの形の屋根" },
    { key: "影響", score: 3, why: "業平ゆかりの寺として知られる" },
  ],
  compare: [
    {
      id: "shojiji",
      text: "勝持寺も同じ大原野にある天台宗の寺で、山号も同じ「小塩山」です（駒札）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂の屋根は、何の形をしている？",
      choices: ["おみこし", "船", "鳥", "扇"],
      answer: 0,
      reveal: "おみこし（鳳輦）の形です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "中庭の、樹齢約200年のしだれ桜の通り名は？",
      choices: ["なりひら桜", "西行桜", "地主桜", "御室桜"],
      answer: 0,
      reveal: "なりひら桜です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "業平が塩焼きをしたという跡の名前は？",
      choices: ["塩竈", "井戸", "鏡石", "歌碑"],
      answer: 0,
      reveal: "塩竈です（駒札）。",
    },
  ],
  quiz: [
    {
      q: "十輪寺にゆかりの深い歌人はだれですか。",
      a: "在原業平",
      why: "京都観光Navi、駒札、とっておきの京都による。",
    },
    {
      q: "「立って、座って、寝て見ると見え方が変わる」庭の名前は何ですか。",
      a: "三方普感の庭",
      why: "京都観光Navi、とっておきの京都による。",
    },
    {
      q: "業平忌は毎年何月何日ですか。",
      a: "5月28日",
      why: "京都観光Navi、駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「十輪寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=318",
    },
    {
      label: "京都観光Navi 駒札「十輪寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=387",
    },
    {
      label:
        "とっておきの京都プロジェクト「歌人・在原業平の愛した桜に会いにゆく」",
      url: "https://totteoki.kyoto.travel/15265/",
    },
    {
      label: "とっておきの京都プロジェクト「十輪寺のなりひら桜」",
      url: "https://totteoki.kyoto.travel/12025/",
    },
    {
      label: "じゃらんnet「十輪寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000189866/",
    },
  ],
  checkedAt: "2026-12-05",
};
