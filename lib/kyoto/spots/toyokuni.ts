import type { KyotoSpot } from "../types";

// 豊国神社（京都市東山区大和大路正面茶屋町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は国土交通省（観光庁）の多言語解説文データベース（豊国神社／唐門）、京都観光Navi（京都市観光協会）、ニッポン旅マガジンで確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は京都観光Navi。
// 1599年は「豊国」の名が朝廷からおくられた年として書く（社殿ができた年とは書かれていない）。
// 家康については「はじめは支えたが、戦いが始まると支えをやめ、神の称号は取り消され、神社は荒れるままになった」という観光庁の書き方にそう。
// 唐門が金地院へ移った年は、旅マガジンに1626年と1627年の2つの書き方があるので、年は書かず「1620年代」とする（観光庁は「伏見城が1620年代はじめに解体」）。
// 方広寺の大仏・鐘の銘・耳塚、ひょうたんの絵馬、宝物館ができた年、門の彫刻の題材（鯉など）は、読めた資料にないので書かない。拝観料・時間は書かない。

export const TOYOKUNI: KyotoSpot = {
  id: "toyokuni",
  kind: "jinja",
  name: "豊国神社",
  reading: "とよくにじんじゃ",
  hitokoto:
    "天下を統一した豊臣秀吉をまつる神社。伏見城からつたわったという、桃山時代のごうかな国宝の唐門が立つ。「ほうこくさん」とよばれる。",
  data: [
    ["まつる神", "豊臣秀吉（豊国大明神）"],
    ["よび名", "正式には「とよくにじんじゃ」。ふだんは「ほうこくさん」"],
    ["いまの社殿", "1880年（明治13年）に建てられた"],
    ["唐門", "国宝。伏見城にあったものと伝わる"],
    ["例祭", "9月18日。次の日に献茶式"],
    [
      "場所",
      "京都市東山区大和大路正面茶屋町。バス停「博物館三十三間堂前」が近い",
    ],
  ],
  image: {
    src: "/media/kyoto/toyokuni.jpg",
    width: 1280,
    height: 853,
    alt: "金色のかざり金具がついた、黒っぽい大きな門。そりのある屋根がのっている",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Toyokuni_jinja01s1024.jpg",
    },
  },
  official: {
    label: "京都観光Navi「豊国神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=433",
  },
  tour: [
    {
      src: "/media/kyoto/toyokuni-t1.jpg",
      width: 1280,
      height: 960,
      alt: "青空の下に立つ大きな石の鳥居。おくに唐門が小さく見える",
      caption: "鳥居。おくに唐門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Toyokuni-jinja_(Kyoto,_Kyoto)1.jpg",
      },
    },
    {
      src: "/media/kyoto/toyokuni-t2.jpg",
      width: 1280,
      height: 853,
      alt: "下から見上げた唐門の屋根のうら。金色の金具と、こまかい彫刻がならぶ",
      caption: "唐門の屋根と彫刻",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Karamon_detail,_Toyokuni_Shrine_-_Kyoto,_Japan_-_DSC07259.jpg",
      },
    },
    {
      src: "/media/kyoto/toyokuni-t3.jpg",
      width: 1280,
      height: 853,
      alt: "石のさくのむこうに立つ、大きな石の五輪塔。まわりに葉を落とした木",
      caption: "阿弥陀ヶ峰の豊国廟",
      credit: {
        via: "Wikimedia Commons",
        author: "Corpse Reviver",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Hokokubyou_14.jpg",
      },
    },
  ],
  points: [
    {
      title: "国宝の唐門",
      body: "本殿の正面に立つ唐門は、国宝です。4本の柱でささえる門で、屋根はヒノキの皮でふかれています。伏見城にあったものと伝えられ、門には、もとは金や色でかざられていた、もり上がった彫刻がほどこされています。西本願寺・大徳寺の唐門とならんで「国宝の桃山三唐門」とよばれます。",
      kata: ["tatemono"],
    },
    {
      title: "門の上の額",
      body: "唐門にかかる額の字は、後陽成天皇（1571〜1617年）が書いたものと伝えられます。「豊国」という名は、秀吉が亡くなって数か月後の1599年に、朝廷からおくられました。",
      kata: ["tatemono", "sakuhin"],
    },
    {
      title: "宝物館の屏風",
      body: "宝物館には、重要文化財の「豊国祭礼図屏風」があります。桃山時代に狩野内膳がえがいた、六曲一双（6枚折りが2つで1組）の屏風です。重要文化財の鉄の灯ろうも見られます。",
      kata: ["sakuhin"],
    },
    {
      title: "おねをまつる社",
      body: "境内には、秀吉の妻・北政所おねをまつる貞照神社もあります。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "神になり、神でなくなった秀吉",
      body: "1598年に亡くなった秀吉は、東山の阿弥陀ヶ峰にほうむられ、「豊国大明神」という神としてまつられました。徳川家康は、はじめはこの神社を支えていました。けれども、秀吉のあとつぎとの戦いが始まると、支えをやめます。秀吉の神としての称号は取り消され、神社は荒れるままになりました。",
    },
    {
      title: "明治になってよみがえる",
      body: "それから長い時間がたち、徳川の世が終わると、新しい明治の政府の命令で、神社がふたたびおこされることになりました。1880年（明治13年）、方広寺の土地の一部があたえられ、いまの場所に社殿が建てられました。",
    },
    {
      title: "旅をした門",
      body: "唐門は、何度も引っこしをしています。伏見城が1620年代に解体されると、門は二条城へ、そして南禅寺の金地院へとうつされました。1868年よりあとに売りに出され、豊国神社へやってきたといいます。",
    },
    {
      title: "山の上のお墓",
      body: "神社からはなれた阿弥陀ヶ峰には、秀吉の墓所「豊国廟」があります。豊国神社の飛び地の境内です。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "いまの社殿は1880年。唐門は桃山時代のもの" },
    { key: "文化財", score: 5, why: "唐門は国宝。宝物館に重要文化財の屏風" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "豊臣から徳川へ、そして明治へ。時代の移りかわりをうつす神社",
    },
    { key: "技", score: 5, why: "桃山時代の彫刻でかざられた唐門" },
    { key: "影響", score: 4, why: "各地にある豊国神社の総本社" },
  ],
  compare: [
    {
      id: "nishihonganji",
      text: "西本願寺の唐門も、豊国神社の唐門も、国宝の「桃山三唐門」の1つ。彫刻の数や色を比べましょう。",
    },
    {
      id: "nijojo",
      text: "豊国神社の唐門は、いちど二条城にありました。二条城の門や御殿のかざりと、唐門のかざりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "唐門を正面から見よう。門をささえる柱は何本？",
      choices: ["4本", "2本", "6本", "8本"],
      answer: 0,
      reveal: "4本の柱でささえる「四脚」の唐門です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "唐門の屋根は、何でふかれている？",
      choices: ["ヒノキの皮", "かわら", "銅の板", "わら"],
      answer: 0,
      reveal: "ヒノキの皮をかさねた檜皮葺きです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "京都の人は、この神社をふだん何とよぶ？",
      choices: ["ほうこくさん", "たいこうさん", "とよさん", "ひでよしさん"],
      answer: 0,
      reveal: "「豊国」を音読みして「ほうこくさん」とよびます。",
    },
  ],
  quiz: [
    {
      q: "豊国神社にまつられているのはだれですか。",
      a: "豊臣秀吉",
      why: "豊国大明神としてまつられている。",
    },
    {
      q: "豊国神社の唐門は、どこの城にあったものと伝わりますか。",
      a: "伏見城",
      why: "二条城、南禅寺の金地院をへて、豊国神社にうつされた。",
    },
    {
      q: "いまの豊国神社の社殿が建てられたのは何年ですか。",
      a: "1880年（明治13年）",
      why: "明治の政府の命令でふたたびおこされた。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「豊国神社」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R1-01727.html",
    },
    {
      label: "観光庁 多言語解説文データベース「豊国神社 唐門」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01728.html",
    },
    {
      label: "京都観光Navi「豊国神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=433",
    },
    {
      label: "ニッポン旅マガジン「豊国神社 唐門」",
      url: "https://tabi-mag.jp/ky0602/",
    },
  ],
  checkedAt: "2026-12-04",
};
