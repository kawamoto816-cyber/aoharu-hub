import type { ArtWork } from "../types";

// 燕子花図屏風（尾形光琳）。基本データは文化遺産オンラインで確認（2026-12-01）。画像は右隻（Commons・パブリックドメイン）。

export const KAKITSUBATA: ArtWork = {
  id: "kakitsubata",
  group: "kokuho",
  title: "燕子花図屏風",
  reading: "かきつばたずびょうぶ",
  artist: "尾形光琳",
  kokuho: true,
  hitokoto: "物語の名場面を、人も橋も描かずに、花だけで思い出させる。",
  data: [
    ["時代", "江戸時代・18世紀"],
    ["形", "六曲一双の屏風"],
    ["材料", "紙本金地着色"],
    ["所蔵", "根津美術館（東京）"],
    ["国宝の指定", "1951年"],
  ],
  image: {
    src: "/media/art/kakitsubata.jpg",
    width: 1200,
    height: 502,
    alt: "金地の六曲屏風に、青い燕子花の群れが、間をあけてくり返し並んでいる",
    note: "右隻",
    credit: {
      via: "Wikimedia Commons",
      author: "尾形光琳",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:KORIN-Irises-R.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「紙本金地著色燕子花図」",
    url: "https://online.bunka.go.jp/heritages/detail/197060",
  },
  points: [
    {
      title: "花だけで物語を語る",
      body: "『伊勢物語』の東下り（第9段）、三河の八橋の場面がもとになっています。旅人も橋も描かず、燕子花の群れだけで、物語を知る人には場面が浮かぶしかけです。",
      kata: ["sym", "icon"],
    },
    {
      title: "同じ形のくり返し",
      body: "似た形の花の群れが、間をあけてくり返し並びます。目が音楽のリズムのように、群れから群れへと進みます。",
      kata: ["comp", "order"],
    },
    {
      title: "色を3つにしぼる",
      body: "花の群青、葉の緑青、地の金。色の数をしぼったことで、模様のような力強さが出ています。",
      kata: ["color", "mat"],
    },
  ],
  stories: [
    {
      title: "見られるのは春だけ",
      body: "根津美術館では、燕子花の咲くころに合わせて、毎年春の展覧会で公開されることが多い作品です。庭の燕子花と見くらべられることもあります。",
    },
    {
      title: "歌の場面を花で",
      body: "『伊勢物語』第9段では、旅の主人公たちが、咲きほこる燕子花を見て歌をよみます。屏風には人も歌も描かれていませんが、物語を知る人は、花を見て場面を思い出すことができました。",
    },
    {
      title: "呉服屋の目",
      body: "光琳は1658年、京都の大きな呉服商「雁金屋」の次男に生まれました。同じ花をくり返し並べる画面は、呉服商の家に育った光琳ならではの着想と紹介されています。宗達を深く慕い、その画風に学びました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "人物を描かず、花のくり返しだけで物語を表した",
    },
    {
      key: "技術",
      score: 4,
      why: "群青と緑青を厚く置き、金地の上でくっきり見せる",
    },
    { key: "希少性", score: 5, why: "光琳の代表作で国宝" },
    { key: "物語", score: 4, why: "『伊勢物語』と、春だけの公開" },
    {
      key: "影響",
      score: 4,
      why: "琳派の装飾的な画面の代表として、デザインに広く引用される",
    },
  ],
  price: {
    anchor: {
      title: "深川の雪",
      artist: "喜多川歌麿",
      sale: "2025年11月、サザビーズ（香港）。5,527.5万香港ドル",
      year: 2025,
      usd: 7_100_000,
      usdLabel: "約710万ドル（記事のドル換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。光琳の作品の落札は、小さな墨画（2019年、約9万ドル）などで、国宝と同じ格の代表作の記録がないため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    views: 14_523,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "fujin",
      text: "宗達の「間」と、光琳の「くり返し」。同じ金地でも、画面のつくり方がちがいます。",
    },
  ],
  kata: ["sym", "icon", "comp", "color", "byobu"],
  quiz: [
    {
      q: "燕子花図屏風のもとになった物語は何ですか。",
      a: "『伊勢物語』（東下り・八橋の段）",
      why: "人も橋も描かず、花だけで場面を思い出させる。",
    },
    {
      q: "燕子花の花の青に使われた、鉱物からつくる絵の具を何といいますか。",
      a: "群青",
      why: "葉の緑は緑青。地は金。",
    },
    {
      q: "燕子花図屏風を所蔵している美術館はどこですか。",
      a: "根津美術館",
      why: "東京・南青山にある。",
    },
  ],
  related: [
    { label: "中学美術：模様と文様", href: "/learn/lecture/j-art-moyo" },
    {
      label: "中学美術：配色と色の感じ方",
      href: "/learn/lecture/j-art-haishoku",
    },
  ],
  sources: [
    {
      label:
        "Apollo「The sophisticated Japanese paintings that have never gone out of style」（琳派の落札例・推定価格の基準選び）",
      url: "https://apollo-magazine.com/collectors-focus-japanese-rinpa-painting/",
    },
    {
      label: "文化遺産オンライン「紙本金地著色燕子花図」",
      url: "https://online.bunka.go.jp/heritages/detail/197060",
    },
    {
      label: "美術手帖「尾形光琳」（生まれ・宗達への私淑）",
      url: "https://bijutsutecho.com/artists/124",
    },
    {
      label:
        "nippon.com「尾形光琳：華やかで装飾的な画風で一世を風靡」（伊勢物語第9段）",
      url: "https://www.nippon.com/ja/japan-topics/b11605/",
    },
    {
      label: "Wikipedia「燕子花図」（伊勢物語・群青と緑青・公開時期）",
      url: "https://ja.wikipedia.org/wiki/%E7%87%95%E5%AD%90%E8%8A%B1%E5%9B%B3",
    },
  ],
  checkedAt: "2026-12-01",
};
