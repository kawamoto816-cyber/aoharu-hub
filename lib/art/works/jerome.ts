import type { ArtWork } from "../types";

// 聖ヒエロニムスの最後の聖体拝領（ボッティチェリ）。基本データはメトロポリタン美術館の公式 API（objects/435728）、内容は作品ページで確認（2026-12-02）。
// 1490年代前半・テンペラと金・板・34.3×25.4cm・1913年ベンジャミン・アルトマン遺贈（14.40.642）・
// 作品ページ：聖書をラテン語に訳した4世紀の大学者が、ベツレヘム近くの僧房で仲間に支えられて最後の聖体拝領を受ける・
// フィレンツェの羊毛商人で、急進的な説教者サヴォナローラの支持者フランチェスコ・デル・プリエーゼのために描かれた・メディチ家に反対した人で、深い信仰の内容にひかれたのかもしれない・
// 当時の額はジュリアーノ・ダ・マイアーノの工房が彫り、上の半円形の絵はボッティチェリと時に協働したバルトロメオ・ディ・ジョヴァンニ・1915年にホーンがプリエーゼの1502年の財産目録の絵と同定。
// 同館ロバート・レーマン・コレクションに、この絵の主な人物だけを写した同時代の素描（ボッティチェリ工房、1975.1.280）がある。
// 画像は Wikimedia Commons（PD-Art、額を除いたもの）。推定価格は docs/art-price.md の規則（基準は venus.ts と同じ）。

export const JEROME: ArtWork = {
  id: "jerome",
  group: "seiyo",
  title: "聖ヒエロニムスの最後の聖体拝領",
  artist: "サンドロ・ボッティチェリ",
  hitokoto:
    "ヴィーナスの画家が描いた、縦34cmほどの祈りの絵。注文主は、ある説教者の熱心な支持者だった。",
  data: [
    ["制作", "1490年代前半"],
    ["材料", "テンペラと金・板"],
    ["大きさ", "縦34.3×横25.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/jerome.jpg",
    width: 824,
    height: 1082,
    alt: "小さな部屋で、白い衣の老人がひざまずき、赤い衣の聖職者から聖体を受ける。まわりに修道士たちと少年、奥に祭壇とヤシの葉",
    credit: {
      via: "Wikimedia Commons（Web Gallery of Art）",
      author: "サンドロ・ボッティチェリ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_The_Last_Communion_of_St_Jerome_-_WGA2833.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Last Communion of Saint Jerome」",
    url: "https://www.metmuseum.org/en/art/collection/search/435728",
  },
  points: [
    {
      title: "支えられる老人",
      body: "白い衣でひざまずくのが、聖書をラテン語に訳した4世紀の大学者、聖ヒエロニムス。ベツレヘム近くの僧房で、仲間たちに支えられながら、最後の聖体拝領（パンを受ける儀式）を受けています。",
      kata: ["icon", "order"],
    },
    {
      title: "小さな画面",
      body: "大きさは縦34cmほど。ヴィーナスの誕生のような大作とはちがい、深い信仰を表す、小さな絵です。人物の手や表情に近づいて見てみましょう。",
      kata: ["place", "compare"],
    },
    {
      title: "額も作品の一部",
      body: "美術館の展示では、当時の額に入っています。額はジュリアーノ・ダ・マイアーノの工房が彫り、上の半円形の絵はボッティチェリと時に協働したバルトロメオ・ディ・ジョヴァンニが描きました。",
      kata: ["mat", "place"],
    },
  ],
  stories: [
    {
      title: "サヴォナローラの支持者",
      body: "注文主は、フィレンツェの羊毛商人フランチェスコ・デル・プリエーゼ。急進的な説教者サヴォナローラの支持者で、メディチ家に反対した人です。深い信仰を表す主題にひかれたのかもしれません。",
    },
    {
      title: "財産目録に残る絵",
      body: "1915年、研究者ホーンが、プリエーゼの1502年の財産目録に書かれた絵とこの作品を結びつけました。",
    },
    {
      title: "写された素描",
      body: "同じ美術館には、この絵の主な人物たちだけを写した、同じころの素描（ボッティチェリの工房）もあります。絵は1913年、アルトマンの遺贈で美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "聖人の最期の場面を、小さな室内に描く",
    },
    {
      key: "技術",
      score: 4,
      why: "テンペラと金で、小さな画面に人物を描きこむ",
    },
    {
      key: "希少性",
      score: 4,
      why: "メトロポリタン美術館の代表作に選ばれている1点",
    },
    { key: "物語", score: 4, why: "サヴォナローラの支持者だった注文主" },
    { key: "影響", score: 3, why: "同時代に写しの素描がつくられた" },
  ],
  price: {
    anchor: {
      title: "メダルを持つ若い男の肖像",
      artist: "サンドロ・ボッティチェリ",
      sale: "2021年1月、サザビーズ（ニューヨーク）",
      year: 2021,
      usd: 92_200_000,
      usdLabel: "約9,220万ドル",
      source: {
        label:
          "Euronews「Botticelli masterpiece sells for record-breaking $92.2 million at auction」",
        url: "https://www.euronews.com/2021/01/28/botticelli-masterpiece-sells-for-record-breaking-92-2-million-at-auction",
      },
      rule: "① 同じ作者の作品。ボッティチェリの絵画の落札最高額",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響2",
      views: 919,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "venus",
      text: "同じボッティチェリ。神話の女神を描いた大作と、祈りのための小さな絵を比べましょう。",
    },
    {
      id: "faith",
      text: "どちらも信仰と聖体（ミサ）を描いた絵。15世紀フィレンツェと17世紀オランダです。",
    },
  ],
  kata: ["icon", "order", "place", "mat", "compare"],
  quiz: [
    {
      q: "聖ヒエロニムスは、聖書を何語に訳しましたか。",
      a: "ラテン語",
      why: "4世紀の大学者。",
    },
    {
      q: "この絵の注文主が支持していた説教者はだれですか。",
      a: "サヴォナローラ",
      why: "注文主はフィレンツェの羊毛商人プリエーゼ。",
    },
    {
      q: "この絵の画材は何ですか。",
      a: "テンペラと金（板に描く）",
      why: "板にテンペラ（卵などで練った絵の具）と金で描く。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「The Last Communion of Saint Jerome」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435728",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435728）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435728",
    },
    {
      label:
        "メトロポリタン美術館「The Last Communion of Saint Jerome」（ボッティチェリ工房の素描、1975.1.280）",
      url: "https://www.metmuseum.org/en/art/collection/search/459478",
    },
  ],
  checkedAt: "2026-12-02",
};
