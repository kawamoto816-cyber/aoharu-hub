import type { KyotoSpot } from "../types";

// 天寧寺（京都市北区寺町通鞍馬口下る天寧寺門前町301）。山門ごしに比叡山が見える「額縁門」で知られる寺。
// 事実は、京都観光Navi「天寧寺」・京都観光Navi 駒札「天寧寺」で確かめた（2026-12-06）。クチコミは使わない。
// じゃらんnetの「天寧寺」は福知山市の別の寺なので使わない。
// 京都観光Naviに「非公開」とあり、どこまで入れるかがはっきりしないので、ミッションは「読む」だけにする。
// 境内の墓地にねむる人の名前は書かない。料金・時間は書かない。

export const TENNEIJI: KyotoSpot = {
  id: "tenneiji",
  kind: "tera",
  name: "天寧寺",
  reading: "てんねいじ",
  hitokoto:
    "寺町通の北のはしにある曹洞宗の寺。山門ごしに見る比叡山が、額縁に入れた絵のように見えることから、山門は「額縁門」とよばれる。",
  data: [
    [
      "始まり",
      "天正年間（1573〜1592年）、会津（福島県）の城下から移ったと伝わる",
    ],
    ["宗派", "曹洞宗"],
    ["本尊", "釈迦如来"],
    ["場所", "京都市北区寺町通鞍馬口下る天寧寺門前町301"],
  ],
  image: {
    src: "/media/kyoto/tenneiji.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根の門の向こうに、遠くの山が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Brakeet",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Tennei-ji_Kyoto_002.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「天寧寺」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=34",
  },
  tour: [
    {
      src: "/media/kyoto/tenneiji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "「天寧寺」と彫られた石柱と、瓦屋根の山門",
      caption: "山門（額縁門）",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Tennei-ji_Kyoto_001.jpg",
      },
    },
    {
      src: "/media/kyoto/tenneiji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "松の木の向こうに見える、白い壁と瓦屋根のお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Tennei-ji_Kyoto_006.jpg",
      },
    },
  ],
  points: [
    {
      title: "比叡山を切りとる「額縁門」",
      body: "駒札によると、山門を通して見る比叡山の美しい峰が、額縁に入れたように見えることから、山門は「額縁門」とよばれて親しまれています。",
      kata: ["ricchi"],
    },
    {
      title: "京都市の文化財になった建物",
      body: "京都観光Naviによると、本堂・書院・表門（山門）は、2002年（平成14年）に京都市の有形文化財に指定されました。本堂は文化9年（1812年）、書院は天保14年に建てなおされたものです（駒札）。",
      kata: ["tatemono"],
    },
    {
      title: "本堂前のカヤの大木",
      body: "京都観光Naviによると、本堂の前のカヤの大木は、1987年（昭和62年）に京都市の天然記念物に登録されました。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "会津から京都へ",
      body: "もとは会津（福島県）の城下にあった寺で、天正年間（1573〜1592年）に、天台宗の松陰坊の跡といわれるこの地に移ってきました（駒札）。",
    },
    {
      title: "天皇と女院の念持仏",
      body: "観音堂には、後水尾天皇が大切にしていたと伝わる聖観音像と、東福門院が大切にしていたと伝わる薬師如来像がまつられています（京都観光Navi・駒札）。",
    },
    {
      title: "天明の大火のあとで",
      body: "駒札によると、天明の大火で建物を失い、そのあと本堂や書院が建てなおされました。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "天正年間に今の地へ" },
    { key: "文化財", score: 3, why: "京都市指定の本堂・書院・山門" },
    { key: "歴史の舞台", score: 2, why: "会津から移ってきた寺" },
    { key: "技", score: 3, why: "比叡山を切りとる額縁門" },
    { key: "影響", score: 2, why: "寺町通の北のはしの寺" },
  ],
  compare: [
    {
      id: "kamigoryo",
      text: "同じ京都の北の方の古い寺社として、上御霊神社のページもあわせて見てみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "天寧寺の山門が「額縁門」とよばれるのは、門ごしに何が見えるから？",
      choices: ["比叡山", "鴨川", "京都タワー", "大文字山"],
      answer: 0,
      reveal: "比叡山です。額縁に入れた絵のように見えます（駒札）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "天寧寺は、もとはどこにあった寺？",
      choices: ["会津（福島県）", "奈良", "鎌倉", "大坂"],
      answer: 0,
      reveal: "会津の城下です（京都観光Navi・駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本堂の前にあって、京都市の天然記念物になっている木は？",
      choices: ["カヤ", "クスノキ", "イチョウ", "ケヤキ"],
      answer: 0,
      reveal: "カヤの大木です（京都観光Navi）。",
    },
  ],
  quiz: [
    {
      q: "天寧寺の宗派は何ですか。",
      a: "曹洞宗",
      why: "京都観光Navi、駒札による。",
    },
    {
      q: "天寧寺の山門は、何とよばれていますか。",
      a: "額縁門",
      why: "京都観光Navi、駒札による。",
    },
    {
      q: "天寧寺の本尊は何ですか。",
      a: "釈迦如来",
      why: "京都観光Navi、駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「天寧寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=647",
    },
    {
      label: "京都観光Navi 駒札「天寧寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=34",
    },
  ],
  checkedAt: "2026-12-06",
};
