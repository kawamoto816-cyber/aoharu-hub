import type { KyotoSpot } from "../types";

// 大徳寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は nippon.com「京都・大徳寺本坊」と、インターネットミュージアム（アイエム）の東京国立博物館「大徳寺」展レポート（2026年）で確認（2026-12-03）。
// はじまりの年は資料で食いちがう（1315年／1326年）ので両方を書く。寺の公式サイトは確かめられなかったので、official は nippon.com の紹介にする。

export const DAITOKUJI: KyotoSpot = {
  id: "daitokuji",
  kind: "tera",
  name: "大徳寺",
  reading: "だいとくじ",
  hitokoto:
    "一休が立て直し、秀吉が信長の葬儀を行い、利休が三門を造った禅寺。22の塔頭が残る。",
  data: [
    ["宗派", "臨済宗大徳寺派の大本山"],
    ["開山", "大燈国師（宗峰妙超）"],
    ["はじまり", "1315年とも1326年とも書かれる"],
    ["国宝", "唐門・方丈など"],
    ["塔頭", "2つの別院と22の塔頭"],
    ["場所", "京都市北区紫野"],
  ],
  image: {
    src: "/media/kyoto/daitokuji.jpg",
    width: 1280,
    height: 1030,
    alt: "大徳寺の三門。朱塗りの2階建ての門と松",
    credit: {
      via: "Wikimedia Commons",
      author: "Hiro2006（Wikimedia Commons の投稿者）",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Daitoku-ji_2.JPG",
    },
  },
  official: {
    label: "大徳寺の紹介（nippon.com）",
    url: "https://www.nippon.com/ja/guide-to-japan/gu900056/",
  },
  tour: [
    {
      src: "/media/kyoto/daitokuji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "正面から見た勅使門。白いへいがつづく",
      caption: "勅使門を正面から",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:160206_Daitoku-ji_Kyoto_Japan02s3.jpg",
      },
    },
    {
      src: "/media/kyoto/daitokuji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "石だたみの道の左に、二重の屋根のお堂と松の木がならぶ",
      caption: "松と石だたみの境内",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:251230_Daitoku-ji_Kyoto_Japan01s3.jpg",
      },
    },
    {
      src: "/media/kyoto/daitokuji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "松の木のむこうに見える、二重の屋根の大きなお堂",
      caption: "松のむこうのお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:090228_Daitoku-ji_Kyoto_Japan03s5.jpg",
      },
    },
  ],
  points: [
    {
      title: "一直線の伽藍と、22の塔頭",
      body: "勅使門・三門・仏殿・法堂が一直線にならび、すべて重要文化財です。そのまわりに、戦国の武将たちが建てた塔頭が広がり、いまも2つの別院と22の塔頭が残ります。",
      kata: ["tatemono", "ricchi"],
      image: {
        src: "/media/kyoto/daitokuji-p0.jpg",
        width: 1280,
        height: 853,
        alt: "丸くもり上がった屋根の門。うしろに朱色の大きな門が見える",
        caption: "勅使門。うしろに朱色の三門が見える",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:160206_Daitoku-ji_Kyoto_Japan01s3.jpg",
        },
      },
    },
    {
      title: "利休の三門「金毛閣」",
      body: "三門は応仁の乱のあと再建が進められ、千利休が上の階を造ったことで知られます。利休の像をめぐっては、秀吉とのあいだの話が伝わっています。",
      kata: ["tatemono", "kurashi"],
    },
    {
      title: "探幽の龍と襖絵",
      body: "法堂の天井の「雲龍図」は狩野探幽が35歳のときに描いたとされ、手をたたくと鳴き声のような音がひびく「鳴龍」です。方丈（国宝）には探幽の水墨の襖絵が84面残ります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "一休が立て直した",
      body: "大徳寺は後醍醐天皇・花園天皇に信仰されて栄えましたが、火事や応仁の乱で荒れました。そのあと寺を立て直したのが一休宗純です。寺に伝わる一休の肖像画は、頓知話の少年とはちがう、きびしい表情の老僧です。",
    },
    {
      title: "信長の葬儀と大茶会",
      body: "1582年、本能寺の変で信長がたおれると、秀吉は大徳寺で信長の葬儀を行い、一周忌には総見院を建てました。1585年には大徳寺で大きな茶会を開き、そのときの茶釜が本坊に残っています。",
    },
    {
      title: "聚楽第から来たと伝わる唐門",
      body: "方丈の南の唐門（国宝）は、秀吉の聚楽第から移したと伝わります。唐破風の下には豊臣家の「五七桐」の金具があり、「日暮門」ともよばれます。",
      image: {
        src: "/media/kyoto/daitokuji-s2.jpg",
        width: 1280,
        height: 991,
        alt: "かざりの多い屋根をもつ門の白黒写真",
        caption: "唐門（古い写真）",
        credit: {
          via: "Wikimedia Commons",
          author:
            "Imperial Japanese Commission to the Panama-Pacific International Exposition",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Karamon_of_Daitokuji_(119).jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "鎌倉時代の終わりに開かれた" },
    {
      key: "文化財",
      score: 5,
      why: "唐門・方丈が国宝。寺宝に国宝14件・重要文化財69件",
    },
    {
      key: "歴史の舞台",
      score: 5,
      why: "一休の復興、信長の葬儀、秀吉の大茶会、利休の三門",
    },
    { key: "技", score: 4, why: "探幽の鳴龍と84面の襖絵" },
    { key: "影響", score: 5, why: "千利休をはじめ、多くの茶人が信仰した" },
  ],
  compare: [
    {
      id: "kenninji",
      text: "建仁寺の天井には2002年の双龍図、大徳寺の天井には江戸時代の探幽の雲龍図。禅寺の天井の龍を、時代のちがいで比べましょう。",
    },
    {
      id: "kitanotenmangu",
      text: "秀吉は1585年に大徳寺で、1587年に北野で大きな茶会を開きました。2つの茶会の場所を地図で確かめましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "勅使門から奥へ、一直線にならぶ重要文化財の建物を数えよう。いくつ？",
      choices: ["2つ", "3つ", "4つ", "5つ"],
      answer: 2,
      reveal: "4つ。勅使門・三門・仏殿・法堂がならびます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "朱色の三門を見つけよう。この門のもう1つの名前は？",
      choices: ["金毛閣", "矢の根門", "日暮門", "三光門"],
      answer: 0,
      reveal: "金毛閣。千利休が上の階を造ったことで知られます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。応仁の乱のあと、大徳寺を立て直した僧はだれ？",
      choices: ["栄西", "一休宗純", "夢窓疎石", "沢庵"],
      answer: 1,
      reveal:
        "一休宗純。寺には、きびしい表情の老僧としてえがかれた肖像画が伝わります。",
    },
  ],
  quiz: [
    {
      q: "応仁の乱のあと、大徳寺を立て直した僧はだれですか。",
      a: "一休宗純",
      why: "頓知話で知られるが、肖像画はきびしい表情の老僧。",
    },
    {
      q: "三門「金毛閣」の上の階を造ったとされる茶人はだれですか。",
      a: "千利休",
      why: "応仁の乱のあと、三門の再建が進められた。",
    },
    {
      q: "法堂の天井の龍は、手をたたくとどうなりますか。",
      a: "鳴き声のような音がひびく（鳴龍）",
      why: "狩野探幽が35歳のときに描いたとされる。",
    },
  ],
  sources: [
    {
      label:
        "nippon.com「京都・大徳寺本坊：国宝の唐門や狩野探幽の天井画を特別公開」",
      url: "https://www.nippon.com/ja/guide-to-japan/gu900056/",
    },
    {
      label:
        "インターネットミュージアム「大徳寺」展レポート（東京国立博物館、2026年）",
      url: "https://www.museum.or.jp/report/127283",
    },
  ],
  checkedAt: "2026-12-03",
};
