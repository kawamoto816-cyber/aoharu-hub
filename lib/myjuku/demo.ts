// 「自分のページ」（呼び名：マイジュク）の見本で使う、架空のデータと計算（2026-12-31。じゅんさんの依頼：
//   学習の記録を、RPG の「ステータス」「戦歴」のように見える化したマイページをデザインする）。
// ここにある数字は、架空の中学3年生「ハル」のもの。本物の記録は読まない（見本のページ /learn/myjuku だけで使う）。
// 志望校の名前・入試の日・点数は、すべて作りもの。実在の学校ではない。
// 画面とテストの両方から読めるように、ここは純粋な値と関数だけ（DB にも localStorage にも触らない）。

export interface SubjectStat {
  key: "kokugo" | "sugaku" | "eigo" | "rika" | "shakai";
  name: string;
  /** 丸の中の1文字 */
  ch: string;
  color: string;
  /** うすい色（図鑑のマスの地） */
  pale: string;
  /** 習得した単元（単元模試で合格） */
  done: number;
  /** 学習中の単元 */
  doing: number;
  /** 単元の数（見本用の数。本番では lib/school から数える） */
  total: number;
  /** いまの点（直近の模試・100点満点） */
  now: number;
  /** 目標の点 */
  goal: number;
}

export const SUBJECTS: SubjectStat[] = [
  { key: "kokugo", name: "国語", ch: "国", color: "#E8412C", pale: "#FFE1DB", done: 18, doing: 4, total: 42, now: 66, goal: 76 },
  { key: "sugaku", name: "数学", ch: "数", color: "#1533B8", pale: "#DCE4FF", done: 31, doing: 5, total: 48, now: 72, goal: 80 },
  { key: "eigo", name: "英語", ch: "英", color: "#7B2FBE", pale: "#EBDDFB", done: 24, doing: 3, total: 40, now: 64, goal: 78 },
  { key: "rika", name: "理科", ch: "理", color: "#11643A", pale: "#D5F0E0", done: 22, doing: 6, total: 45, now: 58, goal: 74 },
  { key: "shakai", name: "社会", ch: "社", color: "#B26A00", pale: "#FFE9C2", done: 15, doing: 5, total: 44, now: 52, goal: 72 },
];

export const HERO = {
  nickname: "ハル",
  grade: "中学3年",
  /** 称号（いま付けているもの） */
  title: "リベンジャー",
  /** 志望校（架空） */
  wish: "あおぞら高校",
  /** 見本の「きょう」と「入試の日」（どちらも作りもの。日数は下の daysBetween で数える） */
  today: "2026-12-31",
  examDay: "2027-03-09",
  /** 今週、学習した日（月〜日）。見本の「きょう」は木曜なので、金〜日はまだ来ていない */
  week: [true, true, false, true, false, false, false] as boolean[],
  /** きょうの曜日（月＝0） */
  todayDow: 3,
  /** 習慣の地図：学習した日の合計（66日でひと区切り） */
  habitDays: 41,
};

export const totalDone = () => SUBJECTS.reduce((a, s) => a + s.done, 0);
export const totalUnits = () => SUBJECTS.reduce((a, s) => a + s.total, 0);

/** レベル：習得した単元5つごとに1つ上がる。next＝次のレベルまでの残り、ratio＝いまのレベルの進み具合 */
export function levelOf(done: number): { lv: number; next: number; ratio: number } {
  const lv = 1 + Math.floor(done / 5);
  const inLv = done % 5;
  return { lv, next: 5 - inLv, ratio: inLv / 5 };
}

export function daysBetween(from: string, to: string): number {
  const a = Date.parse(`${from}T00:00:00+09:00`);
  const b = Date.parse(`${to}T00:00:00+09:00`);
  return Math.round((b - a) / 86_400_000);
}

/**
 * 復習までの間隔（日）。テストまでの日数から決める。
 * もとにした研究：Cepeda ほか (2008) Psychological Science 19(11)。1,350人以上の実験で、いちばんよい間隔は
 *   テストが1週間後なら その20〜40%、1年後なら 5〜10% だった（https://pubmed.ncbi.nlm.nih.gov/19076480/）。
 * ここでは、2つの幅のまん中（1週間後＝30%、1年後＝7.5%）を、日数の対数でなめらかにつないだ「目安」を使う。
 * 研究が示したのは幅で、この式そのものではない。1日より短く・30日より長くはしない。
 */
export function reviewGapDays(daysToTest: number): number {
  const d = Math.min(365, Math.max(7, daysToTest));
  const t = (Math.log(d) - Math.log(7)) / (Math.log(365) - Math.log(7));
  const ratio = 0.3 - (0.3 - 0.075) * t;
  return Math.min(30, Math.max(1, Math.round(daysToTest * ratio)));
}

/** カードの「卒業」：日をあけて3回、正しく思い出せたら卒業（successive relearning の考え方） */
export const GRADUATE_AT = 3;

export interface Quest {
  id: string;
  kind: "omoidasu" | "atarashii" | "mazeru" | "oshieru";
  label: string;
  title: string;
  note: string;
  subject: SubjectStat["key"];
  minutes: number;
}

export const QUESTS: Quest[] = [
  { id: "q1", kind: "omoidasu", label: "思い出しクエスト", title: "一次関数のグラフ　3問", note: "12日前に学んだ単元。忘れかけたころに、もう一度。", subject: "sugaku", minutes: 6 },
  { id: "q2", kind: "atarashii", label: "あたらしい単元", title: "三平方の定理", note: "図解の授業 → たしかめの3問。", subject: "sugaku", minutes: 15 },
  { id: "q3", kind: "mazeru", label: "まぜまぜ復習", title: "方程式・関数・図形から5問", note: "ちがう種類をまぜると、どの解き方を使うかをえらぶ練習になる。", subject: "sugaku", minutes: 10 },
  { id: "q4", kind: "oshieru", label: "教えるクエスト（週に1度）", title: "「電流と電圧」を、だれかに説明する", note: "AI の生徒でも、おうちの人でも。説明できたら、わかっている。", subject: "rika", minutes: 8 },
];

export interface Battle {
  date: string;
  kind: "模試" | "過去問" | "単元模試";
  name: string;
  subject: SubjectStat["key"];
  score: number;
  /** 自己ベスト */
  best?: boolean;
  /** リベンジ：前より上がった点。0＝リベンジ待ち */
  revenge?: number;
}

export const BATTLES: Battle[] = [
  { date: "12/27", kind: "模試", name: "公立高校入試模試 第3回", subject: "sugaku", score: 72, best: true, revenge: 11 },
  { date: "12/22", kind: "過去問", name: "過去問チャレンジ 東京都 令和6年度", subject: "eigo", score: 64 },
  { date: "12/15", kind: "単元模試", name: "一次関数", subject: "sugaku", score: 85, best: true },
  { date: "12/08", kind: "模試", name: "公立高校入試模試 第2回", subject: "sugaku", score: 61 },
  { date: "11/30", kind: "過去問", name: "過去問チャレンジ 神奈川県 令和7年度", subject: "rika", score: 58, revenge: 0 },
  { date: "11/23", kind: "模試", name: "公立高校入試模試 第1回", subject: "sugaku", score: 55 },
  { date: "11/16", kind: "単元模試", name: "電流と電圧", subject: "rika", score: 70 },
];

/** 数学の模試の点のうつりかわり（グラフ用。古い順） */
export const MATH_TREND = [48, 55, 61, 72];

/** 過去問チャレンジを解いた都道府県（全国制覇マップ） */
export const PREF_CLEARED = ["東京都", "神奈川県", "北海道", "愛知県", "秋田県", "滋賀県", "和歌山県"];

export interface Title {
  name: string;
  how: string;
  got: boolean;
}

export const TITLES: Title[] = [
  { name: "はじめの一歩", how: "最初の単元を習得した", got: true },
  { name: "7日の旅人", how: "合わせて7日、学習した", got: true },
  { name: "リベンジャー", how: "前より高い点で、同じ模試をこえた", got: true },
  { name: "教える人", how: "だれかに10回、説明した", got: true },
  { name: "まぜまぜ名人", how: "まぜまぜ復習を20回", got: true },
  { name: "？？？", how: "ヒント：47都道府県", got: false },
  { name: "？？？", how: "ヒント：66日", got: false },
  { name: "？？？", how: "ヒント：5教科すべて", got: false },
];

/**
 * つまずき図鑑（見本）：まちがえ方に名前をつけて集める。日をあけて解き直し、GRADUATE_AT 回つづけて正解すると「のりこえた」になる。
 * いまの /learn/zukan（つまずき図鑑）を、自分のページから見えるようにする想定。
 */
export const TSUMAZUKI: { name: string; subject: SubjectStat["key"]; cleared: boolean; note: string }[] = [
  { name: "マイナスのかけ算で、符号をまちがえる", subject: "sugaku", cleared: true, note: "3回つづけて正解" },
  { name: "一次関数の「変化の割合」と「切片」をとりちがえる", subject: "sugaku", cleared: true, note: "3回つづけて正解" },
  { name: "現在完了と過去形を、同じように使ってしまう", subject: "eigo", cleared: true, note: "3回つづけて正解" },
  { name: "オームの法則で、単位をそろえない", subject: "rika", cleared: false, note: "次の解き直し：あと2日" },
  { name: "時差の計算で、東と西を逆にする", subject: "shakai", cleared: false, note: "次の解き直し：あと5日" },
  { name: "指示語が指す内容を、近くの語だけで決める", subject: "kokugo", cleared: false, note: "次の解き直し：きょう" },
];
/** 出会ったつまずきの数と、のりこえた数（見本） */
export const TSUMAZUKI_COUNT = { met: 31, cleared: 23 };

/** 5つの「ちから」（行動の記録から出す。点数ではない） */
export const POWERS: { name: string; value: number; how: string }[] = [
  { name: "おぼえる力", value: 82, how: "思い出しクエストの正解 82%" },
  { name: "とく力", value: 68, how: "模試の平均 68点" },
  { name: "つづける力", value: 71, how: "直近4週で 20日" },
  { name: "おしえる力", value: 60, how: "説明した回数 12回" },
  { name: "ふりかえる力", value: 50, how: "週のふりかえり 6回" },
];

/** 学習時間の草（84日ぶん・分）。見本なので、決まった式で作る（毎回同じ） */
export function heat(): number[] {
  const out: number[] = [];
  for (let i = 0; i < 84; i++) {
    const wave = (i * 37 + 11) % 17;
    const rest = i % 7 === 2 || (i % 7 === 6 && i % 3 !== 0);
    out.push(rest ? 0 : wave < 3 ? 0 : 10 + wave * 5 + Math.floor(i / 14) * 4);
  }
  return out;
}

/** 図鑑のマス：単元ごとの状態（見本）。小さい番号ほど進んでいるが、少しでこぼこにする */
export function unitStates(s: SubjectStat): ("done" | "doing" | "todo")[] {
  const order = Array.from({ length: s.total }, (_, i) => i).sort((a, b) => a + ((a * 17) % 7) * 1.5 - (b + ((b * 17) % 7) * 1.5));
  const out: ("done" | "doing" | "todo")[] = Array.from({ length: s.total }, () => "todo");
  order.slice(0, s.done).forEach((i) => (out[i] = "done"));
  order.slice(s.done, s.done + s.doing).forEach((i) => (out[i] = "doing"));
  return out;
}

/** これから14日の復習の予定（見本。何日目に何件あるか） */
export function reviewPlan(daysToTest: number): { day: number; n: number }[] {
  const gap = reviewGapDays(daysToTest);
  return Array.from({ length: 14 }, (_, day) => ({ day, n: day % gap === 0 ? 3 : day % Math.max(2, Math.round(gap / 2)) === 1 ? 1 : 0 }));
}

/** 保護者の方に届く週の報告（見本。事実と数字だけ） */
export const WEEK_REPORT = { days: 5, minutes: 200, quests: 14, exams: "公立高校入試模試 第3回 数学 72点", units: ["一次関数", "相似な図形", "電流と電圧"] };
