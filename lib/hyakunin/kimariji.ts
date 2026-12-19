import { POEMS, type Poem } from "./data";

// 百人一首の「決まり字」（2026-12-20 第5便 K2）。
// 決まり字＝読まれたときに、ほかの99首と区別がつく、いちばん短い出だし。100首の上の句のかなから計算で出す（表を書き写していない）。
// かるたは「読み」で取るので、出だしは今の読み方（現代仮名遣いの形）にそろえてから比べる。
//   ・歴史的仮名遣いのままだと、26番「をぐらやま」が「を」1字で決まることになってしまう（読みは「おぐらやま」で、「お」で始まる札は7首ある）。
//   ・44番「逢ふことの」は「おうことの」と読むので、「お」で始まる札に入れる（決まり字は「おおこ」と書く習わし）。
//   ・助詞の「は」「を」は、決まり字の表の習わしどおり、そのまま「は」「を」と書く（いまは・ひとは・よを・かぜを・きみがためを）。
// 下の HEAD は、初句（最初の5〜6音）の読みが歴史的仮名遣いとちがう首だけ。それ以外は data.ts のかなをそのまま使う。
// 確かめ：長さごとの数が 1字7・2字42・3字37・4字6・5字2・6字6（合わせて100）になること、頭の音ごとの数（む・す・め・ふ・さ・ほ・せ＝1、う・つ・し・も・ゆ＝2、
//   い・ち・ひ・き＝3、は・や・よ・か＝4、み＝5、た・こ＝6、お・わ＝7、な＝8、あ＝16）になることを、scripts で確かめた。
const HEAD: Record<number, string> = {
  8: "わがいおは",
  19: "なにわがた",
  25: "なにしおわば",
  26: "おぐらやま",
  32: "やまがわに",
  39: "あさじうの",
  41: "こいすちょう",
  43: "あいみての",
  44: "おおことの",
  45: "あわれとも",
  47: "やえむぐら",
  57: "めぐりあいて",
  59: "やすらわで",
  60: "おおえやま",
  61: "いにしえの",
  71: "ゆうされば",
  78: "あわじしま",
  82: "おもいわび",
  84: "ながらえば",
  88: "なにわえの",
  89: "たまのおよ",
  95: "おおけなく",
  96: "はなさそう",
  99: "ひともおし",
};

/** 比べるための出だし（初句の読み＋第2句。空白なし） */
function opening(p: Poem): string {
  const ku = p.kamiKana.split(" ");
  return (HEAD[p.n] ?? ku[0]) + (ku[1] ?? "");
}

export interface Kimariji {
  n: number;
  /** 決まり字（例：む、うか、あさぼらけあ） */
  ji: string;
  /** 何字決まりか */
  len: number;
  /** 頭の1音（「あ」「お」など。札を分けるときの見出し） */
  head: string;
  /** 同じ出だしで始まる、まぎらわしい首（決まり字より1字短いところまでが同じ首）の番号 */
  tomo: number[];
}

function build(): Kimariji[] {
  const all = POEMS.map((p) => ({ p, s: opening(p) }));
  return all.map(({ p, s }) => {
    let len = 1;
    while (len < s.length && all.some((o) => o.p.n !== p.n && o.s.startsWith(s.slice(0, len)))) len++;
    const ji = s.slice(0, len);
    const tomo = len > 1 ? all.filter((o) => o.p.n !== p.n && o.s.startsWith(s.slice(0, len - 1))).map((o) => o.p.n) : [];
    return { n: p.n, ji, len, head: s[0], tomo };
  });
}

export const KIMARIJI: Kimariji[] = build();
const BY_N = new Map(KIMARIJI.map((k) => [k.n, k]));
export const kimarijiOf = (n: number) => BY_N.get(n)!;
/** 何字決まりごとの数（[1字, 2字, …, 6字]） */
export const KIMARIJI_COUNTS = [1, 2, 3, 4, 5, 6].map((l) => KIMARIJI.filter((k) => k.len === l).length);
