import type { KyotoSpot } from "../types";

// 鞍馬寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は京阪電車「鞍馬・貴船・大原」の鞍馬のページ、京都観光Navi（京都市観光協会）の紅葉情報、GOOD LUCK TRIP「鞍馬寺」で確認（2026-12-03）。
// 牛若丸と天狗の話は「伝説」「言われる」として書く。霊宝殿の国宝の名前は資料で分かれる（毘沙門天三尊像／毘沙門天像）ので「毘沙門天の像」とする。

export const KURAMADERA: KyotoSpot = {
  id: "kuramadera",
  kind: "tera",
  name: "鞍馬寺",
  reading: "くらまでら",
  hitokoto:
    "770年に毘沙門天をまつったのが始まり。少年の牛若丸（源義経）が天狗と修行したと伝わる山の寺。",
  data: [
    ["宗派", "鞍馬弘教の総本山"],
    ["はじまり", "770年（宝亀元年）、鑑真の高弟・鑑禎が毘沙門天をまつった"],
    [
      "本殿金堂",
      "毘沙門天・千手観音・護法魔王尊をまつる。60年に1度開帳（次は2046年）",
    ],
    ["霊宝殿", "国宝の毘沙門天の像などを展示"],
    ["言い伝え", "牛若丸（源義経）が天狗と修行した"],
    ["場所", "京都市左京区鞍馬"],
  ],
  image: {
    src: "/media/kyoto/kuramadera.jpg",
    width: 1280,
    height: 960,
    alt: "鞍馬寺の朱塗りの門と石段",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kurama-dera_sanmon.jpg",
    },
  },
  official: {
    label: "鞍馬寺 公式サイト（参拝の案内はこちら）",
    url: "https://www.kuramadera.or.jp/",
  },
  points: [
    {
      title: "都の北を守る寺",
      body: "鞍馬寺は、平安時代に京都の北を守る寺として信仰を集めました。境内には、清少納言が『枕草子』に書いた「九十九折」の参道があります。",
      kata: ["ricchi"],
    },
    {
      title: "狛犬ではなく虎",
      body: "本殿金堂の前では、狛犬ではなく「阿吽の虎」が本尊を守っています。本尊は秘仏で、60年に1度、丙寅の年にだけ開帳されます。",
      kata: ["butsuzo"],
    },
    {
      title: "仁王門の仁王像",
      body: "入口の仁王門には、鎌倉時代の仏師・湛慶の作と伝えられる仁王像が立っています。",
      kata: ["butsuzo", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "牛若丸と天狗",
      body: "幼いころの源義経（牛若丸）が鞍馬寺に預けられ、天狗とともに修行したという伝説が残ります。本殿から奥の院への山道には、修行をしたという「木の根道」や、背比べをしたという石など、牛若丸にまつわる場所が点在します。",
    },
    {
      title: "鑑真の弟子が開いた",
      body: "770年、鑑真の高弟・鑑禎が、この山に毘沙門天をまつったのが鞍馬寺の始まりです。",
    },
    {
      title: "となりの由岐神社",
      body: "鞍馬には由岐神社もあり、樹齢約800年のご神木「大杉さん」が立ちます。豊臣秀頼が再建したと言われる拝殿は重要文化財です。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "770年に始まった" },
    { key: "文化財", score: 4, why: "霊宝殿に国宝の毘沙門天の像" },
    { key: "歴史の舞台", score: 4, why: "牛若丸の伝説、枕草子の九十九折" },
    { key: "技", score: 3, why: "湛慶作と伝わる仁王像" },
    { key: "影響", score: 4, why: "鞍馬弘教の総本山" },
  ],
  compare: [
    {
      id: "enryakuji",
      text: "延暦寺も鞍馬寺も、京都の北の山にある寺です。地図で、都からの方角と距離を確かめましょう。",
    },
    {
      id: "kitanotenmangu",
      text: "北野天満宮には牛の像、鞍馬寺には虎の像。神や仏を守る動物のちがいを比べましょう。",
    },
  ],
  quiz: [
    {
      q: "本殿金堂の前で本尊を守っている動物は何ですか。",
      a: "虎（阿吽の虎）",
      why: "狛犬ではなく虎が守っている。",
    },
    {
      q: "鞍馬山で天狗と修行したと伝わる少年はだれですか。",
      a: "牛若丸（のちの源義経）",
      why: "木の根道など、ゆかりの場所が山道に残る。",
    },
    {
      q: "本尊が開帳されるのは、何年に1度ですか。",
      a: "60年に1度",
      why: "丙寅の年。次は2046年。",
    },
  ],
  sources: [
    {
      label: "京阪電車「鞍馬・貴船・大原」鞍馬",
      url: "https://www.keihan.co.jp/recommend/kurama-kibune-ohara/kurama/",
    },
    {
      label: "京都観光Navi（京都市観光協会）紅葉情報「鞍馬寺」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1174",
    },
    {
      label: "GOOD LUCK TRIP「鞍馬寺」",
      url: "https://www.gltjp.com/ja/directory/item/12086/",
    },
  ],
  checkedAt: "2026-12-03",
};
