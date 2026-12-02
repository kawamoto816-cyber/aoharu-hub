import type { KyotoKata } from "./types";

// 京都観光の技法「⑥ くらしの型」：老舗のページ（試作）。12/3 じゅんさんの指定で、1軒目は俵屋吉富。
// 守ること：事実は店の公式サイト・京都市の資料で確かめ、出典を sources に残す。価格・営業時間・商品の写真は載せず、公式へリンクする。
// 広告ではない（店からの依頼・対価はない）。味や品質の優劣は書かない。

export interface KyotoShinise {
  id: string;
  name: string;
  reading: string;
  /** 何の店か */
  trade: string;
  hitokoto: string;
  data: [string, string][];
  official: { label: string; url: string };
  points: { title: string; body: string; kata: KyotoKata[] }[];
  stories: { title: string; body: string }[];
  /** 年表（公式の沿革にある年だけ） */
  timeline: { year: string; text: string }[];
  /** 寺社とのつながり */
  ties: { name: string; text: string }[];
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
    },
    {
      title: "巻いてある菓子",
      body: "雲龍は、村雨餡（むらさめあん）とよばれるそぼろで、小倉餡を巻きこんだ菓子です。ひとつひとつ手で巻き上げます。切ったときの切り口も見てみましょう。",
      kata: ["kurashi"],
    },
    {
      title: "龍の姿",
      body: "この形は、龍のたくましさや雄々しさを菓子で表そうとしたものです。どこが龍に見えるか、考えてみましょう。",
      kata: ["kurashi", "sakuhin"],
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

export const KYOTO_SHINISE: KyotoShinise[] = [TAWARAYA];

export const kyotoShiniseHref = (id: string) => `/learn/kyoto/shinise/${id}`;

export function getKyotoShinise(id: string): KyotoShinise | undefined {
  return KYOTO_SHINISE.find((s) => s.id === id);
}
