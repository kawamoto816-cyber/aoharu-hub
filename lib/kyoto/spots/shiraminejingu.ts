import type { KyotoSpot } from "../types";

// 白峯神宮（京都市上京区飛鳥井町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、白峯神宮 公式サイト（トップ・由緒・御祭神・境内のご案内・年中行事）で確かめた（2026-12-05）。
// 讃岐（坂出）から崇徳天皇の御霊をむかえようとしたのは孝明天皇の計画で、実現しなかった（公式）。明治天皇が社殿をつくって鎮座させた。
// 「撫で鞠」は今回読んだ公式ページにないので書かない。奉納ボールの写真（有名人のサイン入り）や、写真入りの案内板の写真は使わない。
// 公式は境内の写真・映像の無断使用を禁じているので、Commons の写真だけを使う。料金・時間は書かない。

export const SHIRAMINEJINGU: KyotoSpot = {
  id: "shiraminejingu",
  kind: "jinja",
  name: "白峯神宮",
  reading: "しらみねじんぐう",
  hitokoto:
    "崇徳天皇と淳仁天皇をまつる神社。蹴鞠の家・飛鳥井家の屋敷あとにあり、「まり」の神・精大明神がまつられているので、サッカーや野球などの球技、スポーツの神として知られる。",
  data: [
    ["まつる神", "崇徳天皇・淳仁天皇"],
    ["始まり", "1868年（慶応4年＝明治元年）9月6日、明治天皇が社殿をつくった"],
    ["場所のいわれ", "和歌と蹴鞠の公家・飛鳥井家の屋敷あと"],
    ["まりの神", "精大明神（境内の地主社）"],
    ["場所", "京都市上京区飛鳥井町"],
  ],
  image: {
    src: "/media/kyoto/shiraminejingu.jpg",
    width: 1280,
    height: 960,
    alt: "木々にかこまれた境内と、灯籠や社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shiramine-jing%C5%AB1.jpg",
    },
  },
  official: {
    label: "白峯神宮 公式サイト",
    url: "https://shiraminejingu.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/shiraminejingu-t1.jpg",
      width: 1280,
      height: 960,
      alt: "太い幹の大きな木と、名前の札",
      caption: "境内の小賀玉の木",
      credit: {
        via: "Wikimedia Commons",
        author: "Yoshiaki-123",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%B0%8F%E8%B3%80%E7%8E%89%E3%81%AE%E6%9C%A8%EF%BC%88%E3%81%8A%E3%81%8C%E3%81%9F%E3%81%BE%E3%81%AE%E3%81%8D%EF%BC%89.JPG",
      },
    },
  ],
  points: [
    {
      title: "まりの神さま・精大明神",
      body: "境内の地主社には、「まり」の守護神・精大明神がまつられています。もとは飛鳥井家が代々屋敷でまつってきた神さまです。いまは、日本サッカー協会など、いろいろなスポーツの公式球が奉納され、球技や新体操、習い事の上達をねがう人がたくさんお参りします。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/shiraminejingu-p0.jpg",
        width: 1280,
        height: 960,
        alt: "ちょうちんがならぶ小さな社",
        caption: "地主社（精大明神）",
        credit: {
          via: "Wikimedia Commons",
          author: "Yoshiaki-123",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%9C%B0%E4%B8%BB%E7%A4%BE.JPG",
        },
      },
    },
    {
      title: "蹴鞠の碑",
      body: "境内には「蹴鞠の碑」があります。公式サイトによると、蹴鞠保存会の100周年を記念して建てられました。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/shiraminejingu-p1.jpg",
        width: 1280,
        height: 960,
        alt: "まるい形の石に「蹴鞠の碑」ときざまれた碑",
        caption: "蹴鞠の碑",
        credit: {
          via: "Wikimedia Commons",
          author: "Yoshiaki-123",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E8%B9%B4%E9%9E%A0%E3%81%AE%E7%A2%91%EF%BC%88%E3%81%91%E3%81%BE%E3%82%8A%E3%81%AE%E3%81%B2%EF%BC%89.JPG",
        },
      },
    },
    {
      title: "名水「飛鳥井」",
      body: "手水舎の「飛鳥井」は、平安時代から知られた井戸で、清少納言の『枕草子』にも名水の1つとしてあげられているといいます。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "父の思いをついで",
      body: "幕末、孝明天皇は、四国の坂出にある崇徳天皇の白峰山陵から、御霊をなぐさめるため、京都にむかえてまつろうとしましたが、かなわないまま亡くなりました。明治天皇は父の思いをつぎ、1868年、飛鳥井家の屋敷あとに社殿をつくって、崇徳天皇をまつりました。",
    },
    {
      title: "淳仁天皇もいっしょに",
      body: "1873年（明治6年）には、淡路島にある淳仁天皇の御陵から御霊をうつし、いっしょにまつるようになりました。",
    },
    {
      title: "「落ちない」まり",
      body: "けまりは、まりを地面に落とさないように蹴りあいます。公式サイトによると、このことから、試験に「落ちない」縁起のよいものともされています。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1868年に社殿がつくられた" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "崇徳天皇と淳仁天皇、蹴鞠の飛鳥井家",
    },
    { key: "技", score: 3, why: "蹴鞠という平安時代からの遊びを伝える" },
    {
      key: "影響",
      score: 4,
      why: "スポーツの神として、多くの選手がお参りする",
    },
  ],
  compare: [
    {
      id: "shimogoryo",
      text: "下御霊神社は、霊をなぐさめる「御霊」をまつる神社です。白峯神宮も、崇徳天皇の御霊をなぐさめるためにつくられました。2つの神社を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内の、まりの形をした石の碑をさがそう。何の碑？",
      choices: ["蹴鞠の碑", "和歌の碑", "茶の碑", "花の碑"],
      answer: 0,
      reveal: "蹴鞠の碑。蹴鞠保存会の100周年を記念して建てられました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "地主社にまつられている「まり」の神さまの名前は？",
      choices: ["精大明神", "大国主命", "天満大自在天神", "八幡大神"],
      answer: 0,
      reveal: "精大明神。球技やスポーツの上達の神さまです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "白峯神宮が建てられた場所は、もとはだれの屋敷？",
      choices: ["飛鳥井家", "近衛家", "三条家", "徳川家"],
      answer: 0,
      reveal: "飛鳥井家。和歌と蹴鞠の公家です。",
    },
  ],
  quiz: [
    {
      q: "白峯神宮がまつる2人の天皇はだれですか。",
      a: "崇徳天皇と淳仁天皇",
      why: "1868年に崇徳天皇、1873年に淳仁天皇をまつった。",
    },
    {
      q: "白峯神宮の社殿をつくったのは、どの天皇ですか。",
      a: "明治天皇",
      why: "父の孝明天皇の思いをついだ。",
    },
    {
      q: "スポーツの神として知られる、まりの守護神は何ですか。",
      a: "精大明神",
      why: "もとは飛鳥井家が屋敷でまつっていた。",
    },
  ],
  sources: [
    {
      label: "白峯神宮 公式サイト",
      url: "https://shiraminejingu.or.jp/",
    },
    {
      label: "白峯神宮 公式サイト「由緒」",
      url: "https://shiraminejingu.or.jp/about/history/",
    },
    {
      label: "白峯神宮 公式サイト「境内のご案内」",
      url: "https://shiraminejingu.or.jp/guide-shrine/",
    },
    {
      label: "白峯神宮 公式サイト「年中行事・祭事」",
      url: "https://shiraminejingu.or.jp/annual-event/",
    },
  ],
  checkedAt: "2026-12-05",
};
