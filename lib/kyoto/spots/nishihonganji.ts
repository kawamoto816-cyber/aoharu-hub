import type { KyotoSpot } from "../types";

// 西本願寺（本願寺）。事実は本願寺の公式サイト（音声ガイド：御影堂・阿弥陀堂・飛雲閣）と、京都市の包括的保存管理計画で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const NISHIHONGANJI: KyotoSpot = {
  id: "nishihonganji",
  kind: "tera",
  name: "西本願寺",
  reading: "にしほんがんじ",
  formal: "本願寺（浄土真宗本願寺派の本山）",
  hitokoto:
    "1200人以上が一度にお参りできる大きな御影堂と阿弥陀堂がならぶ、浄土真宗の本山。",
  data: [
    ["正式な名前", "本願寺（浄土真宗本願寺派）"],
    ["御影堂", "寛永13年（1636年）再建。国宝（2014年）"],
    ["阿弥陀堂", "宝暦10年（1760年）再建。国宝（2014年）"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市下京区"],
  ],
  image: {
    src: "/media/kyoto/nishihonganji.jpg",
    width: 1280,
    height: 960,
    alt: "広い境内に、大きな屋根のお堂が2つならんでいる",
    credit: {
      via: "Wikimedia Commons",
      author: "京都新観光提言懇談会メンバー",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Desolation_of_Nishi-Honganji_temple_by_Covid19_(1).jpg",
    },
  },
  official: {
    label: "本願寺 公式サイト（参拝の案内はこちら）",
    url: "https://www.hongwanji.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/nishihonganji-t1.jpg",
      width: 1280,
      height: 798,
      alt: "通りに面して立つ大きな門",
      caption: "御影堂門",
      credit: {
        via: "Wikimedia Commons",
        author: "Kakidai",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Goeid%C5%8D-mon,_Nishi_Hongwanji.jpg",
      },
    },
    {
      src: "/media/kyoto/nishihonganji-t2.jpg",
      width: 1280,
      height: 828,
      alt: "金の飾り金具がついた、反った屋根の門",
      caption: "阿弥陀堂門",
      credit: {
        via: "Wikimedia Commons",
        author: "Kakidai",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Amidad%C5%8D-mon,_Nishi_Hongwanji_2018.jpg",
      },
    },
    {
      src: "/media/kyoto/nishihonganji-t3.jpg",
      width: 1280,
      height: 960,
      alt: "色あざやかな彫刻と金具でかざられた唐門",
      caption: "唐門",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Karamon_of_West_Honganji_Temple.JPG",
      },
    },
    {
      src: "/media/kyoto/nishihonganji-t4.jpg",
      width: 1280,
      height: 853,
      alt: "池ごしに見た3階建ての楼閣",
      caption: "飛雲閣（池ごし）",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Nishi-Honganji,_Hiunkaku-1.jpg",
      },
    },
  ],
  points: [
    {
      title: "世界でも大きな木造建築",
      body: "御影堂は高さ29メートル、227本の柱が約11万5000枚の瓦の屋根を支えます。外陣は441畳あり、1200人以上が一度にお参りできます。寺は、世界でも最大級の木造建築の1つと説明しています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/nishihonganji-p0.jpg",
        width: 1280,
        height: 623,
        alt: "横に長い大きな屋根の御影堂をななめから見たところ",
        caption: "御影堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Zairon",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Nishi_Hongan-ji_Gr%C3%BCnderhalle_Au%C3%9Fen.jpg",
        },
      },
    },
    {
      title: "2つのお堂、2つの主役",
      body: "御影堂の中心には親鸞聖人の木像、阿弥陀堂の中心には阿弥陀如来の木像がまつられています。開いた人をまつるお堂と、本尊をまつるお堂が、ならんで建っています。",
      kata: ["butsuzo", "tatemono"],
      image: {
        src: "/media/kyoto/nishihonganji-p1.jpg",
        width: 1280,
        height: 808,
        alt: "大きな瓦屋根の阿弥陀堂を正面から見たところ",
        caption: "阿弥陀堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Kakidai",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Amida_Hall,_Nishi_Hongwanji_01.jpg",
        },
      },
    },
    {
      title: "金閣・銀閣とならぶ楼閣",
      body: "境内の滴翠園にある飛雲閣は、金閣・銀閣とあわせて「京都三名閣」とよばれる3階建ての楼閣です。2階には36人の歌人がえがかれた「歌仙之間」があります。",
      kata: ["tatemono", "sakuhin"],
      image: {
        src: "/media/kyoto/nishihonganji-p2.jpg",
        width: 1280,
        height: 850,
        alt: "池のほとりに立つ3階建ての楼閣",
        caption: "飛雲閣",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Nishi-Honganji,_Hiunkaku-2.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "200年ぶりの大修復",
      body: "御影堂は1999年から大修復が行われ、2008年12月に完成しました。寺によると、約200年ぶりの大修復でした。",
    },
    {
      title: "飛雲閣は秀吉の聚楽第から？",
      body: "飛雲閣は、豊臣秀吉が建てた聚楽第の一部を寛永9年（1632年）に移したものと伝えられています。ただし、寺の英語の説明は、17世紀の半ばに滴翠園を作ったときに建てられた可能性が高いとしています。伝説と、建物から考えられる年代を分けて読みましょう。",
    },
    {
      title: "舟で入った楼閣",
      body: "飛雲閣の1階には、舟から直接上がれるようにした「舟入之間」があります。かつては池に浮かぶように建ち、舟で行き来したと考えられています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "御影堂は1636年の再建" },
    {
      key: "文化財",
      score: 5,
      why: "御影堂と阿弥陀堂が国宝。国宝の建物6棟（京都市の計画の表）",
    },
    { key: "歴史の舞台", score: 4, why: "浄土真宗本願寺派の本山" },
    { key: "技", score: 5, why: "世界でも最大級の木造のお堂" },
    { key: "影響", score: 5, why: "全国の本願寺派の寺の中心" },
  ],
  compare: [
    {
      id: "kinkakuji",
      text: "金閣・銀閣と、京都三名閣の1つ飛雲閣を比べましょう。どれも池のそばに建つ楼閣です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "御影堂の案内を読もう。お堂の中心にまつられているのは、だれの像？",
      choices: ["親鸞聖人", "法然上人", "空海", "阿弥陀如来"],
      answer: 0,
      reveal:
        "親鸞聖人の木像です。となりの阿弥陀堂には阿弥陀如来がまつられています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "御影堂の広さを案内でさがそう。外陣は何畳？",
      choices: ["100畳", "227畳", "441畳", "1200畳"],
      answer: 2,
      reveal: "441畳。1200人以上が入れる広さです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "境内の案内で「京都三名閣」をさがそう。金閣・銀閣とならぶ楼閣の名前は？",
      choices: ["飛雲閣", "瑠璃殿", "舎利殿", "潮音閣"],
      answer: 0,
      reveal: "飛雲閣です。3階建ての楼閣。",
    },
  ],
  quiz: [
    {
      q: "御影堂の中心にまつられているのはだれの像ですか。",
      a: "親鸞聖人",
      why: "阿弥陀堂の中心は阿弥陀如来。",
    },
    {
      q: "御影堂の外陣は何畳ありますか。",
      a: "441畳",
      why: "1200人以上が一度にお参りできる。",
    },
    {
      q: "金閣・銀閣とあわせて「京都三名閣」とよばれる楼閣は何ですか。",
      a: "飛雲閣",
      why: "境内の滴翠園にある3階建ての楼閣。",
    },
  ],
  sources: [
    {
      label: "本願寺 音声ガイド「御影堂」",
      url: "https://www.hongwanji.or.jp/850800houyou/news/002037.html",
    },
    {
      label: "本願寺 音声ガイド「阿弥陀堂」",
      url: "https://www.hongwanji.or.jp/850800houyou/news/002045.html",
    },
    {
      label: "本願寺 音声ガイド「飛雲閣」",
      url: "https://www.hongwanji.or.jp/850800houyou/news/002067.html",
    },
    {
      label:
        "京都市ほか「世界遺産『古都京都の文化財』包括的保存管理計画」（令和5年3月）表5",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000005/5538/CMP01.pdf",
    },
  ],
  checkedAt: "2026-12-03",
};
