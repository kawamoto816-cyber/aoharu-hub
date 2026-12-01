import type { ArtWork } from "../types";

// 東大寺 不空羂索観音立像（法華堂本尊）。天平時代・脱活乾漆造・像高3.62m・国宝指定名「乾漆不空羂索観音立像」・法華堂の建立と同じころの造像と考えられる・
// 三目八臂、左手に羂索（「不空」は捕り逃さないの意）・銀の宝冠は高さ約88cm、重さ約11kg、中央に約24cmの阿弥陀の化仏、1万個以上の翡翠・水晶・トルコ石など・
// 合掌の手で水晶の宝珠を包む・脱活乾漆の工程・『正倉院文書』に仏像用の漆の価格が堂の建築費に匹敵したとあるとされる・軽く、戦乱のとき運び出しやすかったと推測・
// 法華堂は前身の金鐘寺の一堂、もと羂索堂、746年から毎年3月に法華会、東大寺最古の建物とされる・礼堂は鎌倉時代に重源が増築は、
// nippon.com「仏像にまみえる」（六田知弘）で確認（2026-12-02）。
// 画像は Wikimedia Commons（1910年刊『Japanese Temples and Their Treasures』の写真、PD-old-100。両脇は当時法華堂にあった日光・月光菩薩）。推定価格は docs/art-price.md の規則。

export const FUKUKEN: ArtWork = {
  id: "fukuken",
  group: "kokuho",
  title: "東大寺 不空羂索観音立像",
  reading: "とうだいじ ふくうけんじゃくかんのんりゅうぞう",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "3つの目と8本の腕。1万個をこえる宝石の冠をいただく、東大寺でいちばん古い建物の本尊。",
  data: [
    ["時代", "奈良時代（天平時代）"],
    ["形", "立像 1軀"],
    ["材料", "脱活乾漆造、漆箔"],
    ["大きさ", "像高3.62m"],
    ["所蔵", "東大寺（法華堂の本尊）"],
  ],
  image: {
    src: "/media/art/fukuken.jpg",
    width: 928,
    height: 1200,
    alt: "放射状の光背を背に、たくさんの腕をもつ観音が胸の前で合掌して立つ。両脇に合掌する2体の像。白黒写真",
    note: "1910年の本に載った写真。両脇は当時法華堂にあった日光・月光菩薩とよばれる像",
    credit: {
      via: "Wikimedia Commons",
      author:
        "作者不明（『Japanese Temples and Their Treasures』審美書院、1910年）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:%E3%80%8EJapanese_Temples_and_Their_Treasures%E3%80%8F%E3%80%8A%E4%B8%8D%E7%A9%BA%E7%BE%82%E7%B4%A2%E8%A6%B3%E9%9F%B3%E7%AB%8B%E5%83%8F%E3%80%8B8%E4%B8%96%E7%B4%80%E4%B8%AD%E9%A0%83%E3%80%81%E5%A5%88%E8%89%AF%E6%99%82%E4%BB%A3%E3%80%81%E6%9D%B1%E5%A4%A7%E5%AF%BA%EF%BC%88%E6%B3%95%E8%8F%AF%E5%A0%82%E6%89%80%E5%9C%A8%EF%BC%89%E3%80%81%E5%A5%88%E8%89%AF.jpg",
    },
  },
  official: {
    label: "nippon.com「仏像にまみえる 東大寺 不空羂索観音立像」",
    url: "https://www.nippon.com/ja/japan-topics/b10922/",
  },
  points: [
    {
      title: "3つの目、8本の腕",
      body: "「三目八臂」の姿。左手には獲物をとらえる綱（羂索）を持ちます。「不空」は、一人ももらさず捕らえるという意味です。",
      kata: ["icon", "sym"],
    },
    {
      title: "宝石の冠",
      body: "銀の宝冠は高さ約88cm、重さ約11kg。中央に小さな阿弥陀如来、まわりに翡翠や水晶、トルコ石など1万個をこえる玉がちりばめられています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "合掌の中の宝珠",
      body: "胸の前で合わせた両手の中に、水晶の宝珠を包んでいます。手の形にも注目しましょう。",
      kata: ["icon", "order"],
    },
  ],
  stories: [
    {
      title: "建物と同じくらい高い漆",
      body: "粘土の原型に漆をしみこませた布を重ね、乾いたら粘土を取り出す「脱活乾漆造」。『正倉院文書』には、仏像に使う漆の値段が、お堂の建築費に匹敵したと書かれているとされます。",
    },
    {
      title: "軽いから守られた？",
      body: "乾漆の像は木の像より軽く、戦乱のときに運び出しやすかったと考えられています。",
    },
    {
      title: "東大寺最古のお堂",
      body: "法華堂は、東大寺の前身の金鐘寺のお堂の一つで、もとは羂索堂とよばれました。746年から毎年3月に法華会が開かれ、法華堂の名が定着しました。東大寺でいちばん古い建物とされます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "三目八臂の大きな観音を、乾漆で軽くつくった",
    },
    { key: "技術", score: 5, why: "脱活乾漆と、1万個の玉の宝冠" },
    { key: "希少性", score: 5, why: "天平の乾漆像の大作で、国宝" },
    { key: "物語", score: 4, why: "お堂と同じくらい高い漆と、最古のお堂" },
    {
      key: "影響",
      score: 4,
      why: "天平彫刻の代表として紹介される",
    },
  ],
  price: {
    anchor: {
      title: "大日如来坐像",
      artist: "運慶（とされる）",
      sale: "2008年3月、クリスティーズ（ニューヨーク）",
      year: 2008,
      usd: 14_377_000,
      usdLabel: "約1,438万ドル（手数料こみ）",
      source: {
        label:
          "The Art Wolf「Dainichi Nyorai sold」（2008年3月20日。日本美術の落札記録と報じた）",
        url: "https://theartwolf.com/news/dainichi-nyorai-sold/",
      },
      rule: "② 同じ分野（日本の仏像）の落札記録。奈良時代の仏像で、出典のある落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "ashura",
      text: "どちらも天平の脱活乾漆の国宝。興福寺の阿修羅と、東大寺の不空羂索観音です。",
    },
    {
      id: "daibutsu",
      text: "同じ東大寺の国宝。金銅の大仏と、乾漆の観音を比べましょう。",
    },
  ],
  kata: ["icon", "sym", "mat", "kogei", "compare"],
  quiz: [
    {
      q: "「三目八臂」とは、どんな姿のことですか。",
      a: "目が3つ、腕が8本",
      why: "東大寺の不空羂索観音の姿。",
    },
    {
      q: "粘土の原型に漆をしみこませた布を重ね、あとで粘土を抜くつくり方を何といいますか。",
      a: "脱活乾漆造",
      why: "木の像より軽い。",
    },
    {
      q: "不空羂索観音がまつられている、東大寺でいちばん古いとされるお堂は何ですか。",
      a: "法華堂（三月堂）",
      why: "毎年3月に法華会が開かれた。",
    },
  ],
  sources: [
    {
      label: "nippon.com「仏像にまみえる 東大寺 不空羂索観音立像」（六田知弘）",
      url: "https://www.nippon.com/ja/japan-topics/b10922/",
    },
  ],
  checkedAt: "2026-12-02",
};
