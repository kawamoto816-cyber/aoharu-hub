import type { KyotoSpot } from "../types";

// 今宮神社（京都市北区紫野）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は京都市の資料「ハレとケのまち京都」今宮神社、京都観光Navi（やすらい祭・今宮祭）、GOOD LUCK TRIP（監修：今宮神社）で確認（2026-12-03）。
// はじまりは資料で書き方が分かれる（994年の御霊会がはじまり／1001年の創祀）ので両方を書く。あぶり餅・阿呆賢さんは今回の資料で確かめられず書かない。

export const IMAMIYA: KyotoSpot = {
  id: "imamiya",
  kind: "jinja",
  name: "今宮神社",
  reading: "いまみやじんじゃ",
  hitokoto:
    "疫病をしずめる御霊会から始まった紫野の神社。春のやすらい祭は、京の三奇祭の1つ。",
  data: [
    ["まつる神", "大己貴命・事代主命・奇稲田姫命"],
    ["はじまり", "994年、疫病をしずめる紫野御霊会。1001年に社がまつられた"],
    ["再興", "1694年、徳川綱吉の母・桂昌院が社殿を造営"],
    ["やすらい祭", "4月。国の重要無形民俗文化財。京の三奇祭の1つ"],
    ["今宮祭", "5月。約800人の行列と3基の神輿"],
    ["場所", "京都市北区紫野（船岡山の北）"],
  ],
  image: {
    src: "/media/kyoto/imamiya.jpg",
    width: 1280,
    height: 960,
    alt: "今宮神社の朱塗りの門",
    credit: {
      via: "Wikimedia Commons",
      author: "Torsodog",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Imamiya_Shrine_gate.JPG",
    },
  },
  official: {
    label: "今宮神社 公式サイト（参拝の案内はこちら）",
    url: "http://www.imamiyajinja.org/",
  },
  points: [
    {
      title: "花の傘に疫神を集める",
      body: "やすらい祭（やすらい花）は「花鎮めの祭」ともよばれ、桜や椿でかざった花傘に疫神を集めて、疫社にしずめる祭です。赤い衣装の鬼たちが鉦や太鼓を打ち鳴らして踊りながら町を歩きます。花傘の中に入ると1年の厄をのがれられると伝わります。",
      kata: ["kurashi"],
    },
    {
      title: "疫病と御霊会",
      body: "994年、平安京で疫病がはやったとき、疫神をまつって御霊会を行ったのが今宮神社のはじまりとされます。1001年に再び疫病がはやり、このとき社がまつられました。",
      kata: ["butsuzo", "ricchi"],
    },
    {
      title: "西陣とともに",
      body: "江戸時代、西陣出身の桂昌院（徳川家光の側室で、綱吉の母）が、荒れていた社殿を1694年に造営し、今宮神社の再興に力をつくしました。今宮祭では、西陣の町内から鉾が出ます。",
      kata: ["kurashi", "tatemono"],
      image: {
        src: "/media/kyoto/imamiya-p2.jpg",
        width: 1280,
        height: 851,
        alt: "朱色の2階建ての楼門。前に狛犬と松の木",
        caption: "楼門",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Imamiya-jinja_(Kyoto),_roumon.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "青果店の娘から将軍の母へ",
      body: "桂昌院は青果店の娘から家光の側室となり、綱吉を産んだと伝えられます。そのため、良い縁を願う神社としても知られています。",
    },
    {
      title: "千年続く今宮祭",
      body: "5月の今宮祭は、紫野御霊会につながる千年以上続く祭礼です。3基の神輿を中心に、約800人の行列が御旅所までめぐります。",
    },
    {
      title: "焼けて建て直した本殿",
      body: "明治29年に本社と疫神社が焼け、明治35年に本殿、明治41年に疫神社が再建されました。",
      image: {
        src: "/media/kyoto/imamiya-s2.jpg",
        width: 1280,
        height: 851,
        alt: "白い砂の広場のむこうに、金色のかざりのついた屋根の社殿。両わきに灯ろう",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Imamiya-jinja_(Kyoto),_honden.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "994年の御霊会から" },
    { key: "文化財", score: 3, why: "やすらい祭が重要無形民俗文化財" },
    { key: "歴史の舞台", score: 4, why: "疫病の御霊会、桂昌院の再興" },
    { key: "技", score: 3, why: "花傘と鬼の踊りの祭" },
    { key: "影響", score: 4, why: "京の三奇祭の1つ。千年以上続く今宮祭" },
  ],
  compare: [
    {
      id: "yasaka",
      text: "八坂神社の祇園祭も、今宮神社のやすらい祭・今宮祭も、疫病をしずめる祈りから始まりました。2つの神社の祭を比べましょう。",
    },
    {
      id: "daitokuji",
      text: "今宮神社への参道は、大徳寺の境内を通って南北にのびています。大正時代に新しく作られた参道です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "案内を読もう。1694年に社殿を造営した、徳川綱吉の母はだれ？",
      choices: ["北政所", "桂昌院", "春日局", "淀殿"],
      answer: 1,
      reveal: "桂昌院。西陣の出身で、今宮神社の再興に力をつくしました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "今宮神社のはじまりは、何がはやったときの御霊会？",
      choices: ["疫病", "ききん", "大火", "地震"],
      answer: 0,
      reveal:
        "疫病。994年、疫神をまつって御霊会を行ったのがはじまりとされます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "やすらい祭の案内をさがそう。疫神を集めるために使うものは？",
      choices: ["花傘", "大きなうちわ", "たいまつ", "鈴"],
      answer: 0,
      reveal:
        "桜や椿でかざった花傘。中に入ると1年の厄をのがれられると伝わります。",
    },
  ],
  quiz: [
    {
      q: "やすらい祭で、疫神を集めるために使うものは何ですか。",
      a: "桜や椿でかざった花傘",
      why: "花傘の中に入ると1年の厄をのがれられると伝わる。",
    },
    {
      q: "1694年に社殿を造営した、徳川綱吉の母はだれですか。",
      a: "桂昌院",
      why: "西陣の出身で、今宮神社の再興に力をつくした。",
    },
    {
      q: "やすらい祭と並ぶ「京の三奇祭」の残り2つは何ですか。",
      a: "太秦の牛祭と鞍馬の火祭",
      why: "やすらい祭は国の重要無形民俗文化財。",
    },
  ],
  sources: [
    {
      label: "京都市「ハレとケのまち京都」今宮神社（PDF）",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000305/305675/h12imamiya.pdf",
    },
    {
      label: "京都観光Navi「やすらい祭【今宮神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4225",
    },
    {
      label: "京都観光Navi「今宮祭【今宮神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4731",
    },
    {
      label: "GOOD LUCK TRIP「今宮神社」（監修：今宮神社）",
      url: "https://www.gltjp.com/zh-hant/directory/item/17149/",
    },
  ],
  checkedAt: "2026-12-03",
};
