import type { KokoPref, KokoSubjectKey } from "./types";
import type { Row } from "./parts";

// 問題・正答表が公式に公開されていない (または配点を確かめられていない) 20府県。
// 時間と満点は公式の要項。大問の並びと配点は、満点に合わせた一般的な公立入試の形＝「目安」。分野の並びが公表の資料で分かる県 (山梨・鳥取・大分・熊本) は、それに合わせた。
// 正答表や分析を確かめられた県は、data-seito.ts へ移す。

type Rows = Record<KokoSubjectKey, Row[]>;

/** 満点ごとの一般的な形 */
const FORM: Record<40 | 50 | 60 | 100, Rows> = {
  100: {
    kokugo: [["chishiki", 20, 10], ["bungaku", 26, 6], ["setsumei", 26, 6], ["koten", 16, 5], ["sakubun", 12, 1]],
    math: [["mkomon", 40, 10], ["shiki", 12, 3], ["data", 10, 3], ["kansu", 18, 4], ["zukei", 20, 4]],
    eigo: [["listen", 26, 9], ["goi", 16, 6], ["taiwa", 24, 6], ["chobun", 24, 7], ["eisaku", 10, 1]],
    rika: [["rkomon", 20, 8], ["butsuri", 20, 6], ["kagaku", 20, 6], ["seibutsu", 20, 6], ["chigaku", 20, 6]],
    shakai: [["sekai", 18, 6], ["nihon", 18, 6], ["kodai", 17, 6], ["kindai", 17, 6], ["komin", 30, 10]],
  },
  60: {
    kokugo: [["chishiki", 12, 8], ["bungaku", 15, 6], ["setsumei", 15, 6], ["koten", 10, 5], ["sakubun", 8, 1]],
    math: [["mkomon", 24, 10], ["shiki", 7, 3], ["data", 6, 3], ["kansu", 11, 4], ["zukei", 12, 4]],
    eigo: [["listen", 16, 9], ["goi", 10, 6], ["taiwa", 14, 6], ["chobun", 14, 7], ["eisaku", 6, 1]],
    rika: [["rkomon", 12, 7], ["butsuri", 12, 6], ["kagaku", 12, 6], ["seibutsu", 12, 6], ["chigaku", 12, 6]],
    shakai: [["sekai", 11, 6], ["nihon", 11, 6], ["kodai", 10, 6], ["kindai", 10, 6], ["komin", 18, 10]],
  },
  50: {
    kokugo: [["chishiki", 10, 8], ["bungaku", 13, 6], ["setsumei", 13, 6], ["koten", 8, 5], ["sakubun", 6, 1]],
    math: [["mkomon", 20, 10], ["shiki", 6, 3], ["data", 5, 3], ["kansu", 9, 4], ["zukei", 10, 4]],
    eigo: [["listen", 13, 9], ["goi", 8, 6], ["taiwa", 12, 6], ["chobun", 12, 6], ["eisaku", 5, 1]],
    rika: [["rkomon", 10, 7], ["butsuri", 10, 6], ["kagaku", 10, 6], ["seibutsu", 10, 6], ["chigaku", 10, 6]],
    shakai: [["sekai", 9, 6], ["nihon", 9, 6], ["kodai", 9, 6], ["kindai", 8, 6], ["komin", 15, 10]],
  },
  40: {
    kokugo: [["chishiki", 8, 7], ["bungaku", 11, 6], ["setsumei", 10, 5], ["koten", 6, 4], ["sakubun", 5, 1]],
    math: [["mkomon", 16, 9], ["shiki", 5, 3], ["data", 4, 3], ["kansu", 7, 4], ["zukei", 8, 4]],
    eigo: [["listen", 10, 8], ["goi", 6, 5], ["taiwa", 10, 6], ["chobun", 10, 6], ["eisaku", 4, 1]],
    rika: [["rkomon", 8, 7], ["butsuri", 8, 5], ["kagaku", 8, 5], ["seibutsu", 8, 5], ["chigaku", 8, 5]],
    shakai: [["sekai", 7, 5], ["nihon", 7, 5], ["kodai", 7, 5], ["kindai", 7, 5], ["komin", 12, 8]],
  },
};

const MEYASU = "目安です。この県の教育委員会は、問題や大問ごとの配点をウェブで公開していないか、まだ確かめられていないため、満点に合わせて一般的な公立入試の形にしました。";
const FIELD = (what: string) => `大問の並びは${what}を参考にしました。配点は目安です。`;

interface M {
  slug: string;
  pref: string;
  total: 40 | 50 | 60 | 100;
  source: string;
  /** 教科ごとの時間。省略＝すべて50分 */
  min?: number | Partial<Record<KokoSubjectKey, number>>;
  rows?: Partial<Rows>;
  koseiNote?: string;
  note?: string;
}
const make = (m: M): KokoPref => {
  const r = { ...FORM[m.total], ...m.rows };
  const t = (k: KokoSubjectKey) => (typeof m.min === "number" ? m.min : (m.min?.[k] ?? 50));
  const subjects = Object.fromEntries((Object.keys(r) as KokoSubjectKey[]).map((k) => [k, [t(k), r[k]]])) as KokoPref["subjects"];
  return { slug: m.slug, pref: m.pref, total: m.total, source: m.source, kosei: "meyasu", koseiNote: m.koseiNote ?? MEYASU, note: m.note, subjects };
};

export const KOKO_MEYASU: KokoPref[] = [
  make({ slug: "iwate", pref: "岩手県", total: 100, source: "岩手県教育委員会の令和9年度の実施要項（時間割の時刻から各教科50分・各100点）" }),
  make({ slug: "yamagata", pref: "山形県", total: 100, source: "山形県教育委員会の令和9年度の要項（各教科50分・100点）" }),
  make({ slug: "tochigi", pref: "栃木県", total: 100, source: "栃木県教育委員会の令和9年度の実施細則（各教科50分・100点）" }),
  make({ slug: "toyama", pref: "富山県", total: 40, source: "富山県教育委員会の令和9年度の要領（各教科40点・50分。英語は聞き取り約10分と筆記40分）" }),
  make({ slug: "ishikawa", pref: "石川県", total: 100, source: "石川県教育委員会の令和9年度の入学者募集要綱（各教科50分・100点）" }),
  make({ slug: "fukui", pref: "福井県", total: 100, min: 60, source: "福井県教育委員会の令和9年度の入学者選抜案内（各教科60分・100点）", note: "英語と数学には、高校・学科がどちらかを選ぶ選択問題（A・B）があります。" }),
  make({
    slug: "yamanashi", pref: "山梨県", total: 100, min: { kokugo: 55 }, source: "山梨県教育委員会の令和9年度の要項（国語55分、社会・数学・理科・英語50分、各100点）",
    koseiNote: FIELD("山梨県教育委員会の令和8年度「学力検査結果活用ガイド」の分野の並び"),
    rows: {
      kokugo: [["chishiki", 18, 8], ["hanashi", 14, 5], ["setsumei", 24, 6], ["koten", 14, 5], ["bungaku", 20, 6], ["sakubun", 10, 1]],
      math: [["keisan", 18, 6], ["mkomon", 18, 6], ["data", 18, 5], ["ichiji", 14, 4], ["msogo", 16, 4], ["kukan", 16, 4]],
      eigo: [["listen", 30, 9], ["taiwa", 30, 6], ["chobun", 30, 7], ["eisaku", 10, 1]],
      rika: [["seibutsu", 12, 5], ["chigaku", 13, 5], ["kagaku", 12, 5], ["butsuri", 13, 5], ["seibutsu", 12, 5], ["chigaku", 13, 5], ["kagaku", 12, 5], ["butsuri", 13, 5]],
      shakai: [["chiri", 24, 8], ["rekishi", 24, 8], ["komin", 24, 8], ["ssogo", 28, 8]],
    },
  }),
  make({ slug: "kyoto", pref: "京都府", total: 40, min: 40, source: "京都府教育委員会の令和9年度の要項（各教科40点。国語・数学・理科・社会40分、英語は筆記30分とリスニング10分）", koseiNote: "目安です。大問ごとの配点は、まだ公式の資料で確かめられていません。" }),
  make({ slug: "hyogo", pref: "兵庫県", total: 100, source: "公表されている令和8年度の入試情報（各教科50分・100点）。公式の要綱では、まだ確かめていません" }),
  make({
    slug: "tottori", pref: "鳥取県", total: 50, min: { eigo: 60 }, source: "鳥取県教育委員会の令和9年度の要項（国語・数学・社会・理科50分、英語60分、各50点）",
    koseiNote: FIELD("鳥取県教育委員会の令和8年度の学力検査結果の資料に出てくる分野"),
    rows: {
      kokugo: [["chishiki", 12, 9], ["bungaku", 11, 5], ["setsumei", 11, 5], ["koten", 7, 4], ["hanashi", 4, 2], ["sakubun", 5, 1]],
      math: [["mkomon", 26, 12], ["tokei", 6, 4], ["kansu", 6, 5], ["msogo", 6, 4], ["kukan", 6, 4]],
      eigo: [["listen", 13, 9], ["goi", 8, 5], ["taiwa", 10, 5], ["chobun", 13, 6], ["eisaku", 6, 1]],
      rika: [["seibutsu", 6, 5], ["kagaku", 7, 6], ["chigaku", 6, 5], ["butsuri", 6, 5], ["seibutsu", 7, 6], ["kagaku", 6, 4], ["chigaku", 6, 4], ["butsuri", 6, 4]],
      shakai: [["chiri", 17, 11], ["rekishi", 17, 11], ["komin", 16, 11]],
    },
  }),
  make({ slug: "shimane", pref: "島根県", total: 50, source: "島根県教育委員会の令和9年度の実施要綱（各教科50分・50点）" }),
  make({ slug: "yamaguchi", pref: "山口県", total: 50, source: "山口県教育委員会の令和9年度の実施要領（各教科50分・50点）" }),
  make({ slug: "tokushima", pref: "徳島県", total: 100, min: { kokugo: 55 }, source: "徳島県教育委員会の令和8年度の選抜要項（国語は作文をふくめて55分、ほかの4教科は50分、各100点が基本）" }),
  make({ slug: "kagawa", pref: "香川県", total: 50, source: "香川県教育委員会の令和9年度の要項（各教科50分・50点）" }),
  make({ slug: "ehime", pref: "愛媛県", total: 50, min: { kokugo: 70, eigo: 60 }, source: "愛媛県教育委員会の令和9年度の時間割（国語45分と国語の作文25分、理科・社会・数学50分、英語60分、各50点）" }),
  make({ slug: "saga", pref: "佐賀県", total: 50, source: "佐賀県教育委員会の令和9年度の実施要項（一般選抜・各教科50分・50点）" }),
  make({ slug: "nagasaki", pref: "長崎県", total: 100, source: "長崎県教育委員会の令和9年度の実施要領（各教科50分・100点）", note: "数学と英語は、高校が指定した問題（むずかしさのちがう問題）を解くしくみがあります。" }),
  make({
    slug: "kumamoto", pref: "熊本県", total: 50, source: "熊本県教育委員会の令和9年度の要項（各教科50分・50点）",
    koseiNote: "目安です。数学・英語・理科・社会は、公表されている令和7年度の出題の分析を参考にしました。国語は、満点に合わせた一般的な形です。",
    rows: {
      math: [["keisan", 10, 6], ["mkomon", 16, 10], ["tokei", 6, 3], ["kukan", 6, 4], ["kansu", 6, 4], ["heimen", 6, 3]],
      eigo: [["listen", 12, 9], ["goi", 13, 7], ["taiwa", 10, 6], ["chobun", 10, 6], ["eisaku", 5, 1]],
      rika: [["seibutsu", 12, 8], ["chigaku", 13, 8], ["kagaku", 12, 8], ["butsuri", 13, 8]],
      shakai: [["sekai", 9, 6], ["nihon", 8, 6], ["kodai", 9, 6], ["kindai", 8, 6], ["seiji", 8, 6], ["kokusai", 8, 6]],
    },
  }),
  make({
    slug: "oita", pref: "大分県", total: 60, source: "大分県教育委員会の令和9年度の実施要項（各教科50分・60点）",
    koseiNote: FIELD("大分県教育委員会の令和8年度「教科分析」に出てくる分野"),
    rows: {
      kokugo: [["chishiki", 14, 8], ["bungaku", 14, 6], ["setsumei", 14, 6], ["koten", 9, 4], ["sakubun", 9, 1]],
      math: [["mkomon", 20, 9], ["kansu", 9, 3], ["data", 8, 3], ["msogo", 7, 3], ["kukan", 8, 3], ["heimen", 8, 3]],
      eigo: [["listen", 14, 9], ["taiwa", 14, 6], ["eisaku", 8, 1], ["chobun", 12, 5], ["chobun", 12, 5]],
      rika: [["seibutsu", 7, 5], ["chigaku", 8, 5], ["kagaku", 7, 5], ["butsuri", 8, 5], ["seibutsu", 7, 5], ["chigaku", 8, 5], ["kagaku", 7, 5], ["butsuri", 8, 5]],
      shakai: [["chiri", 16, 9], ["rekishi", 16, 9], ["komin", 14, 8], ["ssogo", 14, 8]],
    },
  }),
  make({ slug: "miyazaki", pref: "宮崎県", total: 100, source: "宮崎県教育委員会の令和9年度の要綱（各教科50分・100点が基本）" }),
  make({ slug: "okinawa", pref: "沖縄県", total: 60, source: "沖縄県教育委員会の令和9年度の要項（各教科50分・60点）" }),
];
