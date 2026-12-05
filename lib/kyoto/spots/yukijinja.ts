import type { KyotoSpot } from "../types";

// 由岐神社（京都市左京区鞍馬本町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、由岐神社 公式サイト（トップ・由岐神社とは）、GOOD LUCK TRIP（監修：由岐神社）、ニッポン旅マガジン、京都観光Navi（鞍馬の火祭 2026年）で確かめた（2026-12-05）。
// 遷した理由の地震の時期は、公式「天慶に入ってから」、旅マガジン「938年」でちがうので、公式の言い方で年を書かない。
// 位置は、GOOD LUCK TRIP「鞍馬寺への参道のとちゅう」、旅マガジン「鞍馬寺の境内」。本文は「鞍馬寺の参道のとちゅう」とし、旅マガジンの「鎮守社」を出典つきで書く。
// 火祭の掛け声は資料で表記がちがうので書かない。料金・時間は書かない。
// 「京都人の密かな愉しみ Rouge」のロケ地一覧（根拠は書かれていない、と注記ずみ）からリンクする。

export const YUKIJINJA: KyotoSpot = {
  id: "yukijinja",
  kind: "jinja",
  name: "由岐神社",
  reading: "ゆきじんじゃ",
  hitokoto:
    "鞍馬山にただ1つの神社。940年に御所から鞍馬へうつされ、10月22日の「鞍馬の火祭」で知られる。豊臣秀頼が建て直した割拝殿と、樹齢約800年の大杉がある。",
  data: [
    ["まつる神", "大己貴命（大国主命）・少彦名命"],
    ["始まり", "940年（天慶3年）、朱雀天皇の命で御所から鞍馬へ"],
    ["鞍馬の火祭", "毎年10月22日。京都三大奇祭の1つ"],
    ["文化財", "拝殿と、子どもをだいた狛犬が国の重要文化財"],
    ["場所", "京都市左京区鞍馬本町（鞍馬寺の参道のとちゅう）"],
  ],
  image: {
    src: "/media/kyoto/yukijinja.jpg",
    width: 1280,
    height: 961,
    alt: "雪の積もった屋根の、横に長い拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kurama-Dera_(Kyoto_Sakyo-ku)_Yuki-jinja_hdsr_S5_01.jpg",
    },
  },
  official: {
    label: "由岐神社 公式サイト",
    url: "https://www.yukijinjya.jp/",
  },
  points: [
    {
      title: "まん中を通りぬける割拝殿",
      body: "拝殿は、左右2つに分かれ、まん中を通路が通りぬける「割拝殿（荷拝殿）」です。1607年に豊臣秀頼が本殿とともに建て直したもので、桃山時代の代表的な建物として国の重要文化財です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/yukijinja-p0.jpg",
        width: 1280,
        height: 960,
        alt: "拝殿のまん中の、通りぬけられる通路と天井",
        caption: "割拝殿のまん中の通路",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Yuki-jinja_(Kurama-dera)_-_DSC06748.JPG",
        },
      },
    },
    {
      title: "樹齢約800年の大杉",
      body: "ご神木の大杉は、樹齢約800年、高さ約53mで、京都市の天然記念物です。公式サイトによると、むかしから、一心に願えば願いがかなうとされています。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/yukijinja-p1.jpg",
        width: 1280,
        height: 961,
        alt: "しめなわをまいた大きな杉の木と、小さな社",
        caption: "ご神木の大杉",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kurama-Dera_(Kyoto_Sakyo-ku)_Yuki-jinja_hdsr_S5_05.jpg",
        },
      },
    },
    {
      title: "鞍馬の火祭",
      body: "毎年10月22日の夜、鞍馬の家々のかがり火に火がつき、たくさんの松明をかついだ人たちが練り歩きます。京都三大奇祭の1つで、公式サイトは日本三大火祭の1つとも紹介しています。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/yukijinja-p2.jpg",
        width: 1280,
        height: 960,
        alt: "鞍馬の町なみの家の前に置かれた、大きな松明",
        caption: "火祭の松明（鞍馬の町なみ）",
        credit: {
          via: "Wikimedia Commons",
          author: "Indiana jo",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%9E%8D%E9%A6%AC%E3%81%AE%E7%81%AB%E7%A5%AD3.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "御所から鞍馬へ",
      body: "公式サイトによると、天慶の年に入って大きな地震や平将門の乱がつづき、世の中が不安になりました。940年、朱雀天皇は、御所にまつっていた由岐大明神を、都の北にあたる鞍馬にうつし、天下が平和であるようにいのりました。",
    },
    {
      title: "火祭のはじまり",
      body: "神さまをうつすとき、鞍馬の人たちが松明をかかげて出むかえたといいます。公式サイトによると、行列の長さは約1kmにもなり、松明は鴨川のアシでつくりました。この出むかえが、鞍馬の火祭のもとと伝わります。",
    },
    {
      title: "子どもをだいた狛犬",
      body: "由岐神社の狛犬は、子どもをだいた姿をしています。公式サイトは日本でただ1つと紹介しています。国の重要文化財です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "940年に鞍馬へうつされた" },
    {
      key: "文化財",
      score: 4,
      why: "割拝殿と狛犬が重要文化財、大杉が天然記念物",
    },
    { key: "歴史の舞台", score: 4, why: "平将門の乱のころ、都の北を守るため" },
    { key: "技", score: 4, why: "まん中を通りぬける桃山時代の割拝殿" },
    { key: "影響", score: 5, why: "京都三大奇祭の1つ、鞍馬の火祭" },
  ],
  compare: [
    {
      id: "kuramadera",
      text: "由岐神社は、鞍馬寺の参道のとちゅうにあります。旅マガジンは、鞍馬寺の鎮守社と紹介しています。お寺と神社を比べましょう。",
    },
    {
      id: "imamiya",
      text: "今宮神社のやすらい祭も、京の三奇祭の1つです。2つの祭りのちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "拝殿を見よう。どんな形をしている？",
      choices: [
        "左右に分かれ、まん中を通りぬけられる",
        "まるい形をしている",
        "池の上に立っている",
        "屋根がない",
      ],
      answer: 0,
      reveal:
        "まん中を通りぬけられる「割拝殿」。1607年に豊臣秀頼が建て直しました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "しめなわをまいた大きな杉を見つけよう。樹齢はおよそ何年？",
      choices: ["約800年", "約80年", "約200年", "約2000年"],
      answer: 0,
      reveal: "約800年。高さ約53mのご神木です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "鞍馬の火祭は、毎年いつ？",
      choices: ["10月22日", "5月15日", "7月17日", "8月16日"],
      answer: 0,
      reveal: "10月22日。京都三大奇祭の1つです。",
    },
  ],
  quiz: [
    {
      q: "由岐神社が鞍馬にうつされたのは、何年ですか。",
      a: "940年（天慶3年）",
      why: "朱雀天皇の命で、御所から都の北の鞍馬へ。",
    },
    {
      q: "由岐神社の拝殿を建て直したのはだれですか。",
      a: "豊臣秀頼",
      why: "1607年。桃山時代の代表的な建物。",
    },
    {
      q: "由岐神社の、京都三大奇祭の1つに数えられる祭りは何ですか。",
      a: "鞍馬の火祭",
      why: "毎年10月22日の夜に行われる。",
    },
  ],
  sources: [
    {
      label: "由岐神社 公式サイト",
      url: "https://www.yukijinjya.jp/",
    },
    {
      label: "由岐神社 公式サイト「由岐神社とは」",
      url: "https://www.yukijinjya.jp/about/index.html",
    },
    {
      label: "GOOD LUCK TRIP「由岐神社」",
      url: "https://www.gltjp.com/ja/directory/item/15104/",
    },
    {
      label: "ニッポン旅マガジン「由岐神社」",
      url: "https://tabi-mag.jp/ky0598/",
    },
    {
      label: "京都観光Navi「鞍馬の火祭【由岐神社】」（2026年）",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4978",
    },
  ],
  checkedAt: "2026-12-05",
};
