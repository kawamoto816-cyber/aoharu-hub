import type { KyotoSpot } from "../types";

// 本隆寺（京都市上京区智恵光院通五辻上ル紋屋町330）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Naviの駒札「本隆寺」で確かめた（2026-12-05）。読めた資料はこの1つだけなので、出典名をつけて書く。
// 文化財の指定や、ふだんの拝観のしかたは資料にないので書かない。料金・時間は書かない。

export const HONRYUJI: KyotoSpot = {
  id: "honryuji",
  kind: "tera",
  name: "本隆寺",
  reading: "ほんりゅうじ",
  hitokoto:
    "西陣にある法華宗真門流の総本山。江戸時代の2度の大火で西陣一帯が焼けたときも焼けなかったことから、「不焼寺」として知られる。",
  data: [
    ["始まり", "1488年（長享2）、日真が四条大宮に開く"],
    ["宗派", "法華宗真門流（総本山）"],
    ["正式な名前", "慧光無量山本妙興隆寺"],
    ["場所", "京都市上京区智恵光院通五辻上ル紋屋町330"],
  ],
  image: {
    src: "/media/kyoto/honryuji.jpg",
    width: 1280,
    height: 854,
    alt: "瓦屋根の山門と、寺の名をきざんだ石柱、松の木",
    credit: {
      via: "Wikimedia Commons",
      author: "Bittercup",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E6%9C%AC%E9%9A%86%E5%AF%BA_%E5%B1%B1%E9%96%80.JPG",
    },
  },
  official: {
    label: "京都観光Navi「本隆寺」（駒札）",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=93",
  },
  points: [
    {
      title: "不焼寺",
      body: "京都観光Naviの駒札によると、1730年（享保15）と1788年（天明8）の京都の大火で西陣一帯が焼け野原になりましたが、本隆寺は焼けずにのこりました。まつっている鬼子母神のおかげと伝わり、「不焼寺」として知られています。",
      kata: ["tatemono"],
    },
    {
      title: "本堂",
      body: "京都観光Naviの駒札によると、京都御所の火事が燃えうつって焼けたあと、1657年（明暦3）に名匠・坂上作左衛門が寺を建てなおしました。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/honryuji-p1.jpg",
        width: 1280,
        height: 854,
        alt: "横に長い大きな瓦屋根の本堂と、松の木",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Bittercup",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E6%9C%AC%E9%9A%86%E5%AF%BA_%E6%9C%AC%E5%A0%82.JPG",
        },
      },
    },
    {
      title: "千代乃井と夜泣止松",
      body: "京都観光Naviの駒札によると、境内には西陣五井のひとつ「千代乃井」と、「夜泣止松」があります。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "四条大宮から西陣へ",
      body: "京都観光Naviの駒札によると、1488年に四条大宮で始まりましたが、天文法乱で建物が焼け、1542年にいまの場所に建てなおされました。",
    },
    {
      title: "日蓮の大曼陀羅",
      body: "京都観光Naviの駒札によると、日蓮上人が自分で書いた大曼陀羅や、十六羅漢の絵、法華経の版木などの寺宝があります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1488年に始まる" },
    { key: "文化財", score: 3, why: "日蓮上人の大曼陀羅などの寺宝" },
    { key: "歴史の舞台", score: 4, why: "大火で焼けなかった不焼寺" },
    { key: "技", score: 3, why: "江戸時代の本堂" },
    { key: "影響", score: 3, why: "法華宗真門流の総本山" },
  ],
  compare: [
    {
      id: "myorenji",
      text: "妙蓮寺も、日像上人ゆかりの西陣の本山の寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "本隆寺は、何とよばれて知られている？",
      choices: ["不焼寺", "不動寺", "不老寺", "不知寺"],
      answer: 0,
      reveal: "不焼寺。大火でも焼けなかったからです。",
    },
    {
      id: "m2",
      kind: "read",
      task: "境内にある、西陣五井のひとつの井戸の名前は？",
      choices: ["千代乃井", "染井", "醒ヶ井", "桜井"],
      answer: 0,
      reveal: "千代乃井です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本隆寺がはじめにあった場所は？",
      choices: ["四条大宮", "五条大橋", "三条河原町", "北野"],
      answer: 0,
      reveal: "四条大宮。1542年にいまの場所にうつりました。",
    },
  ],
  quiz: [
    {
      q: "本隆寺を開いた僧はだれですか。",
      a: "日真",
      why: "京都観光Naviの駒札による。",
    },
    {
      q: "本隆寺が焼けなかった大火は、何年と何年ですか。",
      a: "1730年（享保15）と1788年（天明8）",
      why: "京都観光Naviの駒札による。",
    },
    {
      q: "本隆寺が焼けなかったのは、何のおかげと伝わりますか。",
      a: "まつっている鬼子母神",
      why: "京都観光Naviの駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「本隆寺」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=93",
    },
  ],
  checkedAt: "2026-12-05",
};
