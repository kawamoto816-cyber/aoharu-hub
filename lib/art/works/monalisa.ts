import type { ArtWork } from "../types";

// モナ・リザ。基本データはルーヴル美術館の所蔵品データベースで確認（2026-12-01）。
// 試作では「約77×53cm」としていたが、ルーヴルの表記は 79.4×53.4cm。来場者数など確かめられない数字は書かない。

export const MONALISA: ArtWork = {
  id: "monalisa",
  group: "seiyo",
  title: "モナ・リザ",
  artist: "レオナルド・ダ・ヴィンチ",
  hitokoto:
    "輪郭をぼかして、表情を決めさせない。だから何度見ても見え方が変わる。",
  data: [
    ["制作", "1503〜1519年（長い年月をかけて手を入れた）"],
    ["材料", "油彩・板（ポプラ材）"],
    ["大きさ", "縦79.4×横53.4cm"],
    ["所蔵", "ルーヴル美術館（パリ）"],
  ],
  image: {
    src: "/media/art/monalisa.jpg",
    width: 805,
    height: 1200,
    alt: "腕を組んで座る女性の半身像。背景に、遠くかすんだ山と道が広がる",
    credit: {
      via: "Wikimedia Commons",
      author: "レオナルド・ダ・ヴィンチ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg",
    },
  },
  official: {
    label: "ルーヴル美術館 所蔵品データベース（INV 779）",
    url: "https://collections.louvre.fr/en/ark:/53355/cl010062370",
  },
  points: [
    {
      title: "スフマート（ぼかし）",
      body: "目のはしや口もとの輪郭を、煙のようにぼかしています。表情がはっきり決まらないので、見る人によって微笑みにも真顔にも見えます。",
      kata: ["mat", "light"],
    },
    {
      title: "三角形の安定",
      body: "頭を頂点に、組んだ手を底辺にした三角形（ピラミッド型）の構図です。落ちついた安定感が生まれます。",
      kata: ["comp"],
    },
    {
      title: "遠くはかすんで青い",
      body: "背景の山や道は、遠いほど青くかすんでいます。空気遠近法で、人物の後ろに深い空間をつくっています。",
      kata: ["light", "color"],
    },
  ],
  stories: [
    {
      title: "名前のなぞ",
      body: "「モナ」は、女性への敬称「マドンナ（わたしの奥さま）」を縮めたもの。モデルはフィレンツェの商人フランチェスコ・デル・ジョコンドの妻リザとされ、夫の姓にかけて「ラ・ジョコンダ」（フランス語でラ・ジョコンド）ともよばれます。",
    },
    {
      title: "なぜパリにあるのか",
      body: "レオナルドは晩年、フランス王フランソワ1世に招かれてフランスへわたり、この絵も持っていったと考えられています。レオナルドの死後、フランス王の持ち物になりました。",
    },
    {
      title: "ナポレオンの寝室に",
      body: "フランス革命のあと、しばらくナポレオンの寝室（テュイルリー宮殿）に飾られていた時期があります。",
    },
    {
      title: "盗まれて有名になった",
      body: "1911年8月、ルーヴルで働いたことのあるヴィンチェンツォ・ペルージャが持ち去り、のちにフィレンツェで見つかりました。捜査のあいだに詩人アポリネールが逮捕され、ピカソも事情を聞かれましたが、2人とも無関係でした。",
    },
    {
      title: "1億ドルの保険",
      body: "1962年にアメリカで展示されたとき、保険の評価額は1億ドルとされました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "輪郭をぼかす描き方と空気遠近法を、肖像画で完成させた",
    },
    {
      key: "技術",
      score: 5,
      why: "薄い絵の具を何層も重ね、筆あとがほとんど見えない",
    },
    { key: "希少性", score: 5, why: "レオナルドの絵画で現存するものは少ない" },
    { key: "物語", score: 5, why: "フランス王、ナポレオン、盗難事件" },
    {
      key: "影響",
      score: 5,
      why: "後の肖像画の型になり、現代美術でもくり返し引用される",
    },
  ],
  price: {
    anchor: {
      title: "サルバトール・ムンディ",
      artist: "レオナルド・ダ・ヴィンチ（とされる）",
      sale: "2017年11月、クリスティーズ（ニューヨーク）",
      year: 2017,
      usd: 450_300_000,
      usdLabel: "約4億5,030万ドル",
      source: {
        label:
          "NPR「Da Vinci Portrait Of Christ Sells For Record-Shattering $450 Million」",
        url: "https://www.npr.org/sections/thetwo-way/2017/11/16/564527819/da-vinci-portrait-of-christ-sells-for-record-shattering-450-million",
      },
      rule: "① 同じ作者の作品。レオナルドの絵画で、いちばん新しい落札記録",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術3（傷みと修復が多い）・希少性5・物語5・影響2",
      views: 320_976,
    },
    views: 1_830_380,
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "pearl",
      text: "どちらも人物がこちらを見る絵。レオナルドはぼかし、フェルメールは光の点で表情をつくります。",
    },
    {
      id: "venus",
      text: "同じルネサンスでも、ボッティチェリは線、レオナルドはぼかしで人物を描きます。",
    },
  ],
  kata: ["order", "comp", "light", "mat", "compare"],
  quiz: [
    {
      q: "モナ・リザの口もとや目のはしに使われた、輪郭を煙のようにぼかす描き方を何といいますか。",
      a: "スフマート",
      why: "表情が決まらず、見る人によって見え方が変わる。",
    },
    {
      q: "モナ・リザの背景で、遠くの山が青くかすんで見えるのは、何という遠近法ですか。",
      a: "空気遠近法",
      why: "遠いものほど青く、うすく、ぼんやり描く。",
    },
    {
      q: "モナ・リザを所蔵している美術館はどこですか。",
      a: "ルーヴル美術館（パリ）",
      why: "レオナルドがフランスへ持っていったと考えられている。",
    },
  ],
  related: [
    { label: "中学美術：ルネサンス", href: "/learn/lecture/j-art-renaissance" },
    { label: "中学美術：遠近法", href: "/learn/lecture/j-art-enkinho" },
  ],
  sources: [
    {
      label:
        "Musée du Louvre, Collections「Portrait de Lisa Gherardini…dit La Joconde」",
      url: "https://collections.louvre.fr/en/ark:/53355/cl010062370",
    },
    {
      label:
        "Wikipedia「Mona Lisa」（名前・フランソワ1世・ナポレオン・盗難・1962年の保険評価額）",
      url: "https://en.wikipedia.org/wiki/Mona_Lisa",
    },
  ],
  checkedAt: "2026-12-01",
};
