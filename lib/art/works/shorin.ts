import type { ArtWork } from "../types";

// 松林図屏風（長谷川等伯）。基本データは文化遺産オンラインとキヤノン綴プロジェクトの原本情報で確認（2026-12-01）。

export const SHORIN: ArtWork = {
  id: "shorin",
  group: "kokuho",
  title: "松林図屏風",
  reading: "しょうりんずびょうぶ",
  artist: "長谷川等伯",
  kokuho: true,
  hitokoto: "墨の濃い・うすいだけで、霧と空気そのものを描いた。",
  data: [
    ["時代", "安土桃山時代・16世紀"],
    ["形", "六曲一双の屏風"],
    ["材料", "紙本墨画"],
    ["大きさ", "各隻 縦156.8×横356.0cm"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/shorin.jpg",
    width: 1200,
    height: 562,
    alt: "白い紙の上に、墨の濃淡で描かれた松の木立が、霧の中にかすんで並ぶ",
    note: "右隻",
    credit: {
      via: "Wikimedia Commons",
      author: "長谷川等伯",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Hasegawa_Tohaku_-_Pine_Trees_(Sh%C5%8Drin-zu_by%C5%8Dbu)_-_right_hand_screen.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「松林図屏風」",
    url: "https://online.bunka.go.jp/heritages/detail/456847",
  },
  points: [
    {
      title: "近い松は濃く、遠い松はうすく",
      body: "手前の松は濃い墨、奥の松はうすい墨。色を使わず、墨の濃淡だけで奥行きを出しています（空気遠近法と同じ考え方）。",
      kata: ["light", "comp"],
    },
    {
      title: "描かれていないのは霧",
      body: "画面の多くは何も描かれていない紙のままです。その白さが、松のあいだに立ちこめる霧に見えます。",
      kata: ["comp", "order"],
    },
    {
      title: "見る距離で変わる",
      body: "松の葉は、筆を一気に払った線でできています。近づくと荒々しい筆あと、離れると静かな林。見る距離を変えて味わう作品です。",
      kata: ["mat", "order"],
    },
  ],
  stories: [
    {
      title: "下絵だったかもしれない",
      body: "紙の継ぎ目のずれなどから、本番の障壁画の下絵として描かれたのではないか、という説があります。一方で上質の墨が使われていることも指摘され、決着はついていません。",
    },
    {
      title: "能登から京へ",
      body: "等伯（1539〜1610年）は能登・七尾（石川県）に生まれ、30歳を過ぎてから京都に出ました。金を使った華やかな障壁画で成功し、当時の画壇の中心だった狩野派をおびやかすほどになったと紹介されています。",
    },
    {
      title: "中国の水墨に学んで、日本の松を",
      body: "中国の水墨画に学んだ表現で、日本の松林を描いた点が、この作品の大きな特徴とされています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "余白を霧として見せる、日本の水墨画の到達点",
    },
    { key: "技術", score: 5, why: "墨の濃淡と筆の速さだけで空気の厚みを描く" },
    { key: "希少性", score: 5, why: "等伯の水墨の代表作で国宝" },
    { key: "物語", score: 3, why: "下絵説など、成り立ちに謎が残る" },
    {
      key: "影響",
      score: 4,
      why: "日本の水墨画の代表として、くり返し紹介されてきた",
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
      rule: "③ 日本の前近代（近代より前）の美術の落札記録。等伯や桃山時代の屏風で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 14_533,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "soshun",
      text: "墨で奥行きを出す二つの名作。郭熙は山の重なり、等伯は霧の余白で見せます。",
    },
  ],
  kata: ["light", "comp", "mat", "order", "byobu"],
  quiz: [
    {
      q: "松林図屏風では、手前の松と奥の松を、墨のどんなちがいで描き分けていますか。",
      a: "手前は濃く、奥はうすい墨",
      why: "空気遠近法と同じ考え方で奥行きを出している。",
    },
    {
      q: "松林図屏風の画面で、何も描かれていない白い部分は、何に見えるように工夫されていますか。",
      a: "霧（立ちこめる空気）",
      why: "余白が、松のあいだの霧として働く。",
    },
    {
      q: "松林図屏風を所蔵している美術館・博物館はどこですか。",
      a: "東京国立博物館",
      why: "国宝に指定されている。",
    },
  ],
  related: [
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
    { label: "中学美術：遠近法", href: "/learn/lecture/j-art-enkinho" },
  ],
  sources: [
    {
      label: "文化遺産オンライン「松林図屏風」",
      url: "https://online.bunka.go.jp/heritages/detail/456847",
    },
    {
      label: "キヤノン 綴プロジェクト「松林図屏風」（原本の情報）",
      url: "https://global.canon/ja/tsuzuri/works/05.html",
    },
    {
      label:
        "国立新美術館 アートコモンズ「没後400年 特別展 長谷川等伯」（生没年・出身）",
      url: "https://www.nact.jp/artcommons/user/detail/27440",
    },
    {
      label: "サライ.jp「『松林図屏風』」（上洛・狩野派・下図説）",
      url: "https://serai.jp/?p=1096947",
    },
    {
      label: "Wikipedia「松林図屏風」（下絵説）",
      url: "https://ja.wikipedia.org/wiki/%E6%9D%BE%E6%9E%97%E5%9B%B3%E5%B1%8F%E9%A2%A8",
    },
  ],
  checkedAt: "2026-12-01",
};
