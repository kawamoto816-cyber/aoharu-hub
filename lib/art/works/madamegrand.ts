import type { ArtWork } from "../types";

// グラン夫人（ヴィジェ＝ルブラン）。基本データはメトロポリタン美術館の公式 API（objects/437898）、内容は作品ページで確認（2026-12-02）。
// 1783年・油彩・カンヴァス・楕円形92.1×72.4cm・1940年エドワード・S・ハークネス遺贈（50.135.2）・
// 作品ページ：グラン夫人はインドのポンディシェリ近くのフランス植民者の家に生まれた・美しさと、のちの外交官タレーランとの結婚で有名に・まわりは出身をエキゾチックに見て「インドの女」とよんだ・
// 目を上げ、歌うように唇を開いた姿・1783年のサロンにヴィジェ＝ルブランが出した肖像10点と歴史画3点の1つ・同じ年、画家は王立アカデミーにわずか4人の女性会員の1人として迎えられた・
// 画家は画家の娘でほぼ独学、1776年に画商ルブランと結婚、1778年にマリー・アントワネットにヴェルサイユへ呼ばれた。
// 音声ガイドなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：サザビーズ（ニューヨーク）2019年1月30日「ムハンマド・ダルヴィーシュ・ハーンの肖像」720万ドル（artnet が画家のそれまでの最高150万ドルを大きく超えたと報道。売り立ての日付は Enfilade が掲載したサザビーズの発表で確認）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const MADAMEGRAND: ArtWork = {
  id: "madamegrand",
  group: "seiyo",
  title: "グラン夫人",
  artist: "エリザベート＝ルイーズ・ヴィジェ＝ルブラン",
  hitokoto:
    "目を上げ、歌うように唇を開いた女性。王立アカデミーに迎えられた年に、女性画家が描いた肖像。",
  data: [
    ["制作", "1783年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "楕円形 縦92.1×横72.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/madamegrand.jpg",
    width: 952,
    height: 1200,
    alt: "楕円形の画面に、青いリボンを髪に結んだ女性が上を見上げる。銀色のドレスで緑のソファにもたれ、手に紙を持つ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "エリザベート＝ルイーズ・ヴィジェ＝ルブラン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Madame_Grand_(Noël_Catherine_Vorlée,_1761–1835)_MET_DP320094.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Madame Grand (Noël Catherine Vorlée, 1761–1835)」",
    url: "https://www.metmuseum.org/en/art/collection/search/437898",
  },
  points: [
    {
      title: "見上げるまなざし",
      body: "グラン夫人は目を上げ、歌うように唇を少し開いています。肖像なのに、何かの一瞬をとらえたような表情です。視線の先を想像してみましょう。",
      kata: ["words", "order"],
    },
    {
      title: "銀と青",
      body: "光る銀色のドレスに、髪と胸元の青いリボン。緑のソファとの組み合わせも見てみましょう。",
      kata: ["color", "mat"],
    },
    {
      title: "楕円の画面",
      body: "画面は楕円形。人物が楕円の中にゆったりと収まるように配置されています。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "「インドの女」とよばれた人",
      body: "グラン夫人はインドのポンディシェリ近くのフランス植民者の家に生まれました。美しさと、のちの外交官タレーランとの結婚で有名になり、まわりからは「インドの女」とよばれました。",
    },
    {
      title: "アカデミーに入った年",
      body: "この肖像は1783年のサロンに出された13点の1つです。同じ年、ヴィジェ＝ルブランは王立アカデミーに、わずか4人の女性会員の1人として迎えられました。",
    },
    {
      title: "王妃に呼ばれた画家",
      body: "ヴィジェ＝ルブランは画家の娘で、ほぼ独学でした。1778年には王妃マリー・アントワネットにヴェルサイユへ呼ばれています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "肖像に、歌うような一瞬の表情を与えた",
    },
    { key: "技術", score: 4, why: "銀色のドレスの光沢と肌の表現" },
    { key: "希少性", score: 3, why: "1783年のサロンに出した肖像の1点" },
    {
      key: "物語",
      score: 5,
      why: "「インドの女」とよばれた夫人と、女性画家のアカデミー入り",
    },
    { key: "影響", score: 3, why: "女性画家がアカデミーに入った年の肖像" },
  ],
  price: {
    anchor: {
      title: "ムハンマド・ダルヴィーシュ・ハーンの肖像",
      artist: "エリザベート＝ルイーズ・ヴィジェ＝ルブラン",
      sale: "2019年1月、サザビーズ（ニューヨーク）",
      year: 2019,
      usd: 7_200_000,
      usdLabel: "約720万ドル",
      source: {
        label:
          "artnet News（2019年のサザビーズ「The Female Triumphant」の記事。画家のそれまでの最高額150万ドルを大きく超えたと報道）",
        url: "https://news.artnet.com/market/the-female-triumphant-sothebys-1456210",
      },
      rule: "① 同じ作者の作品。ヴィジェ＝ルブランの落札最高額（2019年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 29_324,
      viewsNote:
        "基準の作品の記事の中身を確かめていないため、作者「エリザベート＝ルイーズ・ヴィジェ＝ルブラン」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "loveletter",
      text: "同じころのフランスの、手に紙を持つ女性。フラゴナールの風俗画と、ヴィジェ＝ルブランの肖像です。",
    },
    {
      id: "madamex",
      text: "パリのサロンに出された女性の肖像。100年後のサージェントの「マダムX」と比べましょう。",
    },
  ],
  kata: ["words", "order", "color", "comp", "style"],
  quiz: [
    {
      q: "グラン夫人が生まれたのは、どこの近くですか。",
      a: "インドのポンディシェリ",
      why: "フランス植民者の家に生まれ、「インドの女」とよばれた。",
    },
    {
      q: "グラン夫人がのちに結婚した外交官はだれですか。",
      a: "タレーラン",
      why: "美しさとこの結婚で有名になった。",
    },
    {
      q: "1783年、ヴィジェ＝ルブランは何に迎えられましたか。",
      a: "王立アカデミー（わずか4人の女性会員の1人）",
      why: "同じ年のサロンにこの肖像を出した。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Madame Grand (Noël Catherine Vorlée, 1761–1835)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437898",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437898）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437898",
    },
    {
      label:
        "Enfilade（2019年2月3日。サザビーズ2019年1月30日の売り立ての発表を掲載）",
      url: "https://enfilade18thc.com/2019/02/03/at-sothebys-the-female-triumphant/",
    },
  ],
  checkedAt: "2026-12-02",
};
