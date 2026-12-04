import type { KyotoImage, KyotoKata } from "./types";

// 京都観光の技法「⑥ くらしの型」：老舗のページ（試作）。12/3 じゅんさんの指定で、1軒目は俵屋吉富。
// 守ること：事実は店の公式サイト・京都市の資料で確かめ、出典を sources に残す。価格・営業時間は載せず、公式へリンクする。
// 写真（2026-12-04 じゅんさんの決定）：自由に使える（CC・パブリックドメイン）写真なら、商品の写真ものせてよい。店の公式サイトの写真は使わない。クレジット必須。
//   使える写真がないときは、公式の説明をもとにした図（fig。「図はイメージ」と明記）と、ゆかりの寺社の写真で見せる。
// 広告ではない（店からの依頼・対価はない）。味や品質の優劣は書かない。

export type ShiniseFigKey =
  "unryu-roll" | "unryu-dent" | "unryu-dragon" | "matsukaze-cut";

export interface KyotoShinise {
  id: string;
  name: string;
  reading: string;
  /** 何の店か */
  trade: string;
  hitokoto: string;
  data: [string, string][];
  official: { label: string; url: string };
  /** メインの写真（店構えなど。使える写真があるときだけ） */
  image?: KyotoImage;
  points: {
    title: string;
    body: string;
    kata: KyotoKata[];
    image?: KyotoImage;
    /** 図（components/kyoto/ShiniseFigs.tsx のキー） */
    fig?: ShiniseFigKey;
  }[];
  stories: { title: string; body: string }[];
  /** 年表（公式の沿革にある年だけ） */
  timeline: { year: string; text: string }[];
  /** 寺社とのつながり */
  ties: { name: string; text: string; href?: string; image?: KyotoImage }[];
  quiz: { q: string; a: string; why: string }[];
  sources: { label: string; url: string }[];
  checkedAt: string;
}

export const TAWARAYA: KyotoShinise = {
  id: "tawaraya-yoshitomi",
  name: "俵屋吉富",
  reading: "たわらやよしとみ",
  trade: "京菓子司",
  hitokoto:
    "寺に伝わる龍の絵に心を動かされた菓子職人が、その姿を1本の菓子にした。宝暦5年（1755年）創業の京菓子の店。",
  data: [
    ["創業", "宝暦5年（1755年）"],
    ["仕事", "京菓子の製造と販売"],
    ["本店", "京都市上京区 室町通上立売上る"],
    ["代表する菓子", "雲龍（うんりゅう）"],
    ["あわせて見たい", "京菓子資料館（1978年創設）"],
  ],
  official: {
    label: "俵屋吉富 公式サイト",
    url: "https://kyogashi.co.jp/",
  },
  points: [
    {
      title: "上の「くぼみ」",
      body: "雲龍の上には、くぼみがあります。巻簾（まきす）で手で巻くときにできるもので、手巻きの「証し」とされています。",
      kata: ["kurashi"],
      fig: "unryu-dent",
    },
    {
      title: "巻いてある菓子",
      body: "雲龍は、村雨餡（むらさめあん）とよばれるそぼろで、小倉餡を巻きこんだ菓子です。ひとつひとつ手で巻き上げます。切ったときの切り口も見てみましょう。",
      kata: ["kurashi"],
      fig: "unryu-roll",
    },
    {
      title: "龍の姿",
      body: "この形は、龍のたくましさや雄々しさを菓子で表そうとしたものです。どこが龍に見えるか、考えてみましょう。",
      kata: ["kurashi", "sakuhin"],
      fig: "unryu-dragon",
    },
  ],
  stories: [
    {
      title: "寺の龍の絵から",
      body: "雲龍を生み出したのは、七代目の菓子職人・石原留治郎です。相国寺が所蔵する「雲龍図」（狩野洞春の筆）に感銘を受け、龍の姿を菓子で表せないかと、長いあいだ構想を練りました。",
    },
    {
      title: "名づけたのは寺の管長",
      body: "「雲龍」という名前は、相国寺の四代目の管長・山崎大耕老師がつけました。",
    },
    {
      title: "生菓子から、1本の棹菓子へ",
      body: "店は、それまで生菓子でしか作れなかった菓子が、1本の棹菓子（さおがし）になったと説明しています。はじめて売り出された雲龍は、真菰（まこも）の葉を編んだすだれで巻かれていました。",
    },
    {
      title: "菓子の資料館",
      body: "1978年、烏丸店を開いたときに、京菓子の文化をまとめて伝える資料館を同じ建物につくりました。2001年に、となりの「龍宝館」へ移って広くなりました。",
    },
  ],
  timeline: [
    {
      year: "1755年（宝暦5年）",
      text: "俵屋惣兵衛が、室町上立売上るの菓子司に奉公し、あとをつぐ（創業）",
    },
    { year: "1924年（大正13年）", text: "石原留治郎が俵屋をつぐ" },
    { year: "1933年（昭和8年）", text: "室町上立売上るに本店を新しく建てる" },
    { year: "1949年（昭和24年）", text: "いまの場所で京菓子の仕事を再開" },
    {
      year: "1978年（昭和53年）",
      text: "烏丸店を開き、京菓子の資料館をつくる",
    },
    { year: "2001年（平成13年）", text: "資料館が「龍宝館」へ移り、広くなる" },
  ],
  ties: [
    {
      name: "相国寺",
      text: "代表する菓子「雲龍」は、相国寺の「雲龍図」から生まれ、名前も相国寺の管長がつけました。寺の美術が、町の仕事の新しい品を生んだ例です。",
      href: "/learn/kyoto/spots/shokokuji",
      image: {
        src: "/media/kyoto/shokokuji.jpg",
        width: 1280,
        height: 961,
        alt: "相国寺の境内。松の並ぶ参道の奥にお堂が見える",
        caption: "相国寺（店から歩いて行ける、ゆかりの寺）",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shōkoku-ji_(Kamigyo-ku_Kyoto)_Temple_hdsr_S5_16.jpg",
        },
      },
    },
  ],
  quiz: [
    {
      q: "雲龍の上にある「くぼみ」は、何のあとですか。",
      a: "巻簾で手で巻いたあと",
      why: "手巻きの「証し」とされている。",
    },
    {
      q: "雲龍は、どの寺の、何の絵から生まれましたか。",
      a: "相国寺の「雲龍図」",
      why: "狩野洞春の筆。七代目の石原留治郎が感銘を受けた。",
    },
    {
      q: "「雲龍」と名づけたのは、だれですか。",
      a: "相国寺の管長・山崎大耕老師",
      why: "寺と菓子の店のつながりを表している。",
    },
  ],
  sources: [
    {
      label: "俵屋吉富 公式サイト「企業沿革」",
      url: "https://kyogashi.co.jp/tawaraya/t_03.php",
    },
    {
      label: "俵屋吉富 公式サイト「会社概要」",
      url: "https://kyogashi.co.jp/tawaraya/t_04.php",
    },
    {
      label: "俵屋吉富 公式サイト「俵屋吉富のお菓子」（雲龍の由来）",
      url: "https://kyogashi.co.jp/tawaraya/t_06.php",
    },
    {
      label: "京菓子資料館「沿革」",
      url: "https://kyogashi.co.jp/shiryoukan/s_01_03.php",
    },
    {
      label: "京都市「京のまち企業訪問」株式会社俵屋吉富",
      url: "https://kigyo.city.kyoto.lg.jp/kyomachi/company/single/95.php",
    },
  ],
  checkedAt: "2026-12-03",
};

// 2軒目：亀屋陸奥（12/5）。事実は店の公式サイト「亀屋陸奥について」「松風」と、京都市「京のまち企業訪問」で確認。
// 創業・松風の由来・屋号の由来は、公式も「伝えられています」「伝わる」と書いているので、そのとおり伝承として書く。
// 石山合戦の長さは公式のページで「10年余り」「11年間」と書き方がちがうので、年数は書かない。顕如の歌は書き写さない。
// 写真は Commons の CC0 の2枚（撮影者 Kykk wiki）。店の公式サイトの写真は使っていない。
export const KAMEYAMUTSU: KyotoShinise = {
  id: "kameya-mutsu",
  name: "亀屋陸奥",
  reading: "かめやむつ",
  trade: "京菓子司（本願寺の御供物司）",
  hitokoto:
    "戦いのさなかに生まれたと伝わる菓子「松風」を、いまも焼きつづける。西本願寺の門前で、寺のお供えを調えてきた店。",
  data: [
    ["創業", "応永28年（1421年）と伝わる"],
    ["仕事", "和菓子の製造と販売。本願寺の御供物を調えて納める"],
    ["本店", "京都市下京区 西中筋通七条上る（西本願寺の前）"],
    ["代表する菓子", "松風（まつかぜ）"],
    ["建物", "2015年、京都市の「京都を彩る建物や庭園」に選ばれた"],
  ],
  official: {
    label: "亀屋陸奥 公式サイト",
    url: "https://www.kameyamutsu.jp/",
  },
  image: {
    src: "/media/kyoto/kameyamutsu.jpg",
    width: 1280,
    height: 960,
    alt: "皿にのった、うすい四角の焼き菓子が2切れ。おくに、同じ菓子がならんだ箱",
    caption: "松風。短冊の形に切り分けてある",
    credit: {
      via: "Wikimedia Commons",
      author: "Kykk wiki",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.ja",
      source: "https://commons.wikimedia.org/wiki/File:Matsukaze.jpg",
    },
  },
  points: [
    {
      title: "表のつぶつぶ",
      body: "松風の表には、小さなつぶがたくさんついています。これはケシの実です。生地を鍋に流しこんだあと、表にふりかけて焼き上げます。",
      kata: ["kurashi"],
    },
    {
      title: "大きな丸から、短冊へ",
      body: "松風は、直径およそ45.5cmの「一文字鍋」で、大きな丸い形に焼きます。それを短冊の形に切り分けたものが、店にならぶ松風です。切り口のまっすぐな線を見てみましょう。",
      kata: ["kurashi"],
      fig: "matsukaze-cut",
    },
    {
      title: "味噌の入った菓子",
      body: "生地は、小麦粉・砂糖・麦芽飴・白味噌を混ぜ合わせ、自然に発酵させて作ります。菓子に味噌が入るのは、なぜでしょう。下の「物語」も読んで考えてみましょう。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/kameyamutsu-p1.jpg",
        width: 652,
        height: 489,
        alt: "白い皿にのった、丸く焼いた菓子。表は茶色く、つぶがちらばっている",
        caption:
          "丸いまま焼いた「西六條寺内松風」。こちらは白味噌のかわりに浜納豆を使う",
        credit: {
          via: "Wikimedia Commons",
          author: "Kykk wiki",
          license: "CC0",
          licenseUrl:
            "https://creativecommons.org/publicdomain/zero/1.0/deed.ja",
          source:
            "https://commons.wikimedia.org/wiki/File:Matsukaze_at_Kameyamutsu.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "籠城の中で生まれた",
      body: "1570年（元亀元年）、織田信長と本願寺のあいだで石山合戦が始まりました。店の三代目・大塚治右衛門春近が、小麦粉に麦芽飴と白味噌を練り合わせて焼いた菓子を作り、本願寺11世の顕如上人や門徒たちがそれを口にして戦いぬいた、と伝わっています。兵糧（戦いのときの食べ物）として考えられたとも伝えられています。",
    },
    {
      title: "名前は上人の歌から",
      body: "「松風」という名前は、戦いのあとに顕如上人が詠んだ歌にちなむと伝えられています。店の年表では、本願寺が六条堀川へ移った1591年に名づけられたとされています。",
    },
    {
      title: "「亀屋」と「陸奥」",
      body: "江戸時代、豊臣秀吉が聚楽第の池に浮かべて楽しんだと伝わる、檜づくりの大きな亀をゆずり受けました。1715年には朝廷から「陸奥大掾（むつだいじょう）」という名のりを許されました。この2つから「亀屋陸奥」と名のるようになったといいます。",
    },
    {
      title: "寺のお供えを調える",
      body: "店は、本願寺の御供物司（ごくもつし）です。歴代の門主の命日の法要、春と秋の彼岸、お盆などの行事のたびに、お供えを調えて納めています。1月の御正忌報恩講に納める「御華束（おけそく）」は、筒の形に巻いた麦わらに、串にさした菓子を盛りつけたもので、直径はおよそ60cm、高さは1.5mあります。",
    },
  ],
  timeline: [
    { year: "1421年（応永28年）", text: "創業と伝わる" },
    {
      year: "1457年（長禄元年）",
      text: "蓮如上人が本願寺8世に。このころから、お供えの調達などを担うと伝わる",
    },
    {
      year: "1570年（元亀元年）",
      text: "石山合戦が始まる。籠城の中で、松風のもとになる菓子が生まれる",
    },
    {
      year: "1591年（天正19年）",
      text: "本願寺が六条堀川へ移る。菓子が「松風」と名づけられる",
    },
    {
      year: "1715年（正徳5年）",
      text: "「陸奥大掾」を許され、「亀屋陸奥」を名のる",
    },
    {
      year: "1900年（明治33年）",
      text: "パリ万国博覧会に菓子の標本を出し、銀賞を受ける",
    },
    { year: "1964年（昭和39年）", text: "株式会社亀屋陸奥になる" },
    {
      year: "2015年（平成27年）",
      text: "店の建物が「京都を彩る建物や庭園」に選ばれる",
    },
  ],
  ties: [
    {
      name: "西本願寺",
      text: "本願寺が六条堀川の地に落ち着いたあと、店も境内の近くに土地を与えられました。いまも寺の前で、行事のたびにお供えを納めています。寺の行事が、町の仕事を何百年も支えてきた例です。",
      href: "/learn/kyoto/spots/nishihonganji",
      image: {
        src: "/media/kyoto/nishihonganji.jpg",
        width: 1280,
        height: 960,
        alt: "広い境内に、大きな屋根のお堂が2つならんでいる",
        caption: "西本願寺（店のすぐ前にある、ゆかりの寺）",
        credit: {
          via: "Wikimedia Commons",
          author: "京都新観光提言懇談会メンバー",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Desolation_of_Nishi-Honganji_temple_by_Covid19_(1).jpg",
        },
      },
    },
  ],
  quiz: [
    {
      q: "松風の表についている小さなつぶは、何ですか。",
      a: "ケシの実",
      why: "生地を鍋に流しこんだあと、表にふりかけて焼く。",
    },
    {
      q: "松風のもとになる菓子は、何という戦いの中で生まれたと伝わりますか。",
      a: "石山合戦",
      why: "1570年に始まった、織田信長と本願寺の戦い。",
    },
    {
      q: "「松風」の名前は、だれの歌にちなむと伝えられていますか。",
      a: "顕如上人",
      why: "本願寺11世。戦いのあとに詠んだ歌にちなむと伝わる。",
    },
  ],
  sources: [
    {
      label:
        "亀屋陸奥 公式サイト「亀屋陸奥について」（沿革・屋号の由来・御供物）",
      url: "https://www.kameyamutsu.jp/about/",
    },
    {
      label: "亀屋陸奥 公式サイト「松風」（由来・材料・焼き方）",
      url: "https://www.kameyamutsu.jp/products/matsukaze/",
    },
    {
      label: "京都市「京のまち企業訪問」株式会社亀屋陸奥",
      url: "https://kigyo.city.kyoto.lg.jp/kyomachi/company/single/1991.php",
    },
  ],
  checkedAt: "2026-12-05",
};

export const KYOTO_SHINISE: KyotoShinise[] = [TAWARAYA, KAMEYAMUTSU];

export const kyotoShiniseHref = (id: string) => `/learn/kyoto/shinise/${id}`;

export function getKyotoShinise(id: string): KyotoShinise | undefined {
  return KYOTO_SHINISE.find((s) => s.id === id);
}
