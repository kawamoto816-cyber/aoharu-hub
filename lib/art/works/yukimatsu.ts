import type { ArtWork } from "../types";

// 雪松図屏風（円山応挙・三井記念美術館）。事実はキヤノン綴プロジェクトの原本情報、artscape（2009年）、美術手帖（2026年10月）、サライ（2017年）で確認（2026-12-01）。
// 寸法は資料で数字が少しちがうので、キヤノンの原本情報の値を使う。三井家の注文は「〜と考えられる」と書く。

export const YUKIMATSU: ArtWork = {
  id: "yukimatsu",
  group: "kokuho",
  title: "雪松図屏風",
  reading: "ゆきまつずびょうぶ",
  artist: "円山応挙",
  kokuho: true,
  hitokoto:
    "雪は1滴も塗っていない。紙の白を残すだけで、冬の朝の光と雪の重さを描いた。",
  data: [
    ["時代", "江戸時代・18世紀（天明年間ごろ）"],
    ["形", "六曲一双の屏風"],
    ["材料", "紙本墨画、金泥・金砂子"],
    ["大きさ", "各隻 縦155.5×横362.0cm"],
    ["所蔵", "三井記念美術館（東京・日本橋）"],
  ],
  image: {
    src: "/media/art/yukimatsu.jpg",
    width: 1200,
    height: 507,
    alt: "金色の背景に、雪をかぶった太い老松が1本、墨の濃淡で描かれている",
    note: "右隻（老松）",
    credit: {
      via: "Wikimedia Commons",
      author: "円山応挙",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Okyo_Pines_right.jpg",
    },
  },
  official: {
    label: "キヤノン 綴プロジェクト「雪松図屏風」（原本の情報）",
    url: "https://global.canon/ja/tsuzuri/works/yukimatsuzu/",
  },
  points: [
    {
      title: "雪を描かずに、雪を描く",
      body: "松に積もった雪は、絵の具で白く塗ったのではなく、紙の白をそのまま残した「塗り残し」です。まわりの墨と金が、何もない白を雪に見せています。",
      kata: ["mat", "light"],
    },
    {
      title: "輪郭線のない松",
      body: "松の幹や枝は輪郭線で囲まず、墨の濃淡を片側からぼかして立体感を出しています。写生を大切にした応挙らしい描き方です。",
      kata: ["mat", "style"],
    },
    {
      title: "右に老松、左に若い松",
      body: "右隻には太い老松が1本、左隻には若い松が2本。背景には金泥、下のほうには金砂子がまかれ、冬の朝の澄んだ空気を表しています。",
      kata: ["comp", "sym"],
    },
  ],
  stories: [
    {
      title: "応挙の、ただ1つの国宝",
      body: "円山応挙の作品で国宝に指定されているのは、この雪松図屏風だけです。",
    },
    {
      title: "三井家のために",
      body: "京都・大阪・江戸で呉服や両替の店を営んだ三井家の依頼で描かれたと考えられています。応挙は若いころから三井家と交流がありました。",
    },
    {
      title: "年末年始の恒例",
      body: "三井記念美術館では、年末年始にこの屏風を公開するのが恒例になっています。松は長寿、雪は新しさの象徴として、新年にふさわしい絵です。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "塗り残しで雪を表し、写生にもとづく新しい画風を示した",
    },
    {
      key: "技術",
      score: 5,
      why: "輪郭線を使わず、墨のぼかしだけで松の量感を出す",
    },
    { key: "希少性", score: 5, why: "応挙のただ1つの国宝" },
    { key: "物語", score: 3, why: "三井家との関係と、年末年始の恒例公開" },
    {
      key: "影響",
      score: 4,
      why: "円山派の祖・応挙の代表作として紹介されつづけている",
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
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。同じ売り立てで応挙の掛軸「犬図」（469.9万香港ドル）も落札されたが、小さな掛軸で、国宝の屏風一双と格がちがうため①には使わない",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "shorin",
      text: "どちらも松を描いた国宝の屏風。等伯は霧の余白、応挙は雪の塗り残しで「描かない白」を使います。",
    },
    {
      id: "kohakubai",
      text: "同じ江戸時代、金の地に木を描いた屏風。光琳は模様のように、応挙は写生にもとづいて描きます。",
    },
  ],
  kata: ["mat", "light", "comp", "style", "compare"],
  quiz: [
    {
      q: "雪松図屏風の雪は、どのように表されていますか。",
      a: "紙の白を塗らずに残している（塗り残し）",
      why: "まわりの墨と金が、白を雪に見せている。",
    },
    {
      q: "雪松図屏風を所蔵している美術館はどこですか。",
      a: "三井記念美術館",
      why: "三井家の依頼で描かれたと考えられている。",
    },
    {
      q: "円山応挙の作品で、国宝に指定されているものはいくつありますか。",
      a: "1つ（雪松図屏風）",
      why: "応挙のただ1つの国宝。",
    },
  ],
  related: [
    { label: "中学美術：明暗と立体感", href: "/learn/lecture/j-art-meian" },
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
  ],
  sources: [
    {
      label: "キヤノン 綴プロジェクト「雪松図屏風」（原本の情報）",
      url: "https://global.canon/ja/tsuzuri/works/yukimatsuzu/",
    },
    {
      label: "artscape 影山幸一「アート・アーカイブ探求」（2009年）",
      url: "https://artscape.jp/study/art-achive/1210578_1985.html",
    },
    {
      label: "美術手帖「国宝 雪松図と四季」（2026年10月）",
      url: "https://bijutsutecho.com/magazine/news/exhibition/33062",
    },
    {
      label: "サライ.jp「雪を描かずに雪を描いた」（2017年）",
      url: "https://serai.jp/hobby/283315",
    },
    {
      label: "The Value（応挙「犬図」の落札額）",
      url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
    },
  ],
  checkedAt: "2026-12-01",
};
