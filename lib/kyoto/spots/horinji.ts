import type { KyotoSpot } from "../types";

// 法輪寺（京都市西京区嵐山）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「法輪寺の概要、歴史、境内」「法輪寺の十三参りと言い伝え」（2020年）、ニッポン旅マガジンで確認（2026-12-03）。
// 公式サイトの URL は確かめられなかったので、official は観光庁の解説。中国語版だけにある記述（秦氏、エジソンなど）は使わない。
// 十三まいりの時期・料金は書かない。針供養・文化財の指定は資料にないので書かない。

export const HORINJI: KyotoSpot = {
  id: "horinji",
  kind: "tera",
  name: "法輪寺",
  reading: "ほうりんじ",
  hitokoto:
    "嵐山の中腹にある、虚空蔵菩薩をまつる寺。13歳で知恵を授かりにお参りする「十三まいり」と、電気・電波の神の「電電宮」で知られる。",
  data: [
    ["宗派", "真言宗"],
    ["はじまり", "713年、行基が元明天皇の命で建てた「葛井寺」とされる"],
    ["本尊", "虚空蔵菩薩"],
    ["いまの名前", "868年に法輪寺と改めた"],
    ["建物", "1864年の禁門の変で焼け、明治以降に再建"],
    ["場所", "京都市西京区嵐山"],
  ],
  image: {
    src: "/media/kyoto/horinji.jpg",
    width: 1280,
    height: 961,
    alt: "法輪寺の手水舎と、その先の石段",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Horinji_(Nishikyo-ku,_Kyoto)_Chōzuya_hdsr_S5_02.jpg",
    },
  },
  official: {
    label: "法輪寺の紹介（観光庁 多言語解説文）",
    url: "https://www.mlit.go.jp/tagengo-db/R2-01458.html",
  },
  points: [
    {
      title: "十三まいり",
      body: "数え年で13歳になった子どもが、知恵を授かるように虚空蔵菩薩にお参りする行事です。干支がひとまわりする13歳で大人とみなされたことから、成人の儀式とされます。清和天皇が13歳のとき、ここで知恵を祈ったと伝えられます。",
      kata: ["kurashi"],
    },
    {
      title: "電気と電波の神",
      body: "境内の電電宮は、道昌が明けの明星をまつった「明星社」が始まりです。1864年に焼けたあと、1956年に電気・通信の仕事をする人びとの願いで再建されました。電気・電波を守る神として信仰されています。",
      kata: ["kurashi", "tatemono"],
    },
    {
      title: "舞台からの眺め",
      body: "嵐山の中腹にある舞台からは、渡月橋と嵯峨野を見わたせます。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "ふり返ってはいけない橋",
      body: "十三まいりの帰り、渡月橋を渡りきる前に寺の方をふり返ると、授かった知恵がもとに戻ってしまうという言い伝えがあります。",
      image: {
        src: "/media/kyoto/horinji-s0.jpg",
        width: 1280,
        height: 851,
        alt: "川にかかる長い橋と、うしろの山。山の中腹に小さく塔が見える",
        caption: "渡月橋。正面の山に法輪寺の多宝塔が見える",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyougushi",
          license: "CC BY-SA 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Togetsukyo_east_side_view_and_Arashiyama_by_Hyougushi.jpg",
        },
      },
    },
    {
      title: "明けの明星",
      body: "空海の弟子の道昌は、829年にここで100日間の修行をしました。満願の日、明けの明星が落ちてきて、虚空蔵菩薩の姿を衣に焼きつけたと伝わります。道昌はその姿を彫って本尊にしたとされます。",
      image: {
        src: "/media/kyoto/horinji-s1.jpg",
        width: 1280,
        height: 960,
        alt: "石段の上、新緑の木々のあいだに立つ多宝塔",
        caption: "多宝塔",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Horinji_(Nishikyo-ku,_Kyoto)_tahoto.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "713年に建てられたとされる" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 3, why: "道昌の修行と清和天皇の参拝の伝え" },
    { key: "技", score: 2, why: "明治以降に再建された伽藍" },
    { key: "影響", score: 4, why: "十三まいりの寺。電電宮は電気・電波の神" },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "天龍寺も法輪寺も嵐山の寺。地図で、2つの寺と渡月橋の位置を確かめましょう。",
    },
    {
      id: "matsunoo",
      text: "松尾大社はお酒の神、法輪寺の電電宮は電気・電波の神。仕事を守る神さまを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内の「電電宮」を見つけよう。何を守る神？",
      choices: ["電気・電波", "火と水", "山と川", "米と酒"],
      answer: 0,
      reveal:
        "電気・電波。1956年に、電気・通信の仕事をする人びとの願いで再建されました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "舞台から見わたそう。下に見える有名な橋は？",
      choices: ["渡月橋", "三条大橋", "宇治橋", "通天橋"],
      answer: 0,
      reveal: "渡月橋。嵐山の中腹から、嵯峨野まで見わたせます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。「十三まいり」は、数え年で何歳のお参り？",
      choices: ["3歳", "7歳", "13歳", "20歳"],
      answer: 2,
      reveal: "13歳。知恵を授かるように、虚空蔵菩薩にお参りします。",
    },
  ],
  quiz: [
    {
      q: "数え年13歳で知恵を授かりにお参りする行事を何といいますか。",
      a: "十三まいり",
      why: "本尊の虚空蔵菩薩に知恵を祈る。",
    },
    {
      q: "十三まいりの帰りに、渡月橋でしてはいけないとされることは何ですか。",
      a: "渡りきる前に寺の方をふり返ること",
      why: "授かった知恵がもとに戻ってしまうと言い伝えられる。",
    },
    {
      q: "法輪寺の電電宮は、何を守る神ですか。",
      a: "電気・電波",
      why: "1956年に電気・通信の仕事をする人びとの願いで再建された。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「法輪寺の概要、歴史、境内」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01458.html",
    },
    {
      label: "観光庁 多言語解説文データベース「法輪寺の十三参りと言い伝え」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01459.html",
    },
    {
      label: "ニッポン旅マガジン「法輪寺」",
      url: "https://tabi-mag.jp/ky0557",
    },
  ],
  checkedAt: "2026-12-03",
};
