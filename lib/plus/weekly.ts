import { PLUS } from "./config";
import { manageUrl, type Mail } from "./mail";

// アオハル プラスルームの、保護者の方への「週のまとめ」のメール（2026-12-31。純粋な関数だけ。送るのは lib/plus/weekly-run.ts）。
//   いつ：月曜の朝7時（日本時間）。前の週（月曜〜日曜）のぶん。
//   だれに：保護者の方の送り先があって、いまプラスルームを使えているアカウント（お申し込みのときのアドレスか、保護者の方のページで登録したアドレス。lib/plus/parent-mail.ts）。
//           設定ページで、いつでも止められる。
//   なにを：数だけ ― 学習した日・読んだ授業（数と、名前を5つまで）・受けた模試やテストの回数・集中タイマーの分。
//           点数、まちがえた問題、お子さんが書いた文、めあては入れない。評価や注意の言葉も入れない。
//   記録が無かった週：はじめの1回だけ「記録がありませんでした」と知らせ、そのあとは、記録があった週までお休みする（毎週の催促にしない）。
//   見守りの設定（lib/plus/watch.ts）で予定があった週：「予定◯回のうち、◯回に入室」の1行を足す（この週は、学習の記録が無くても送る）。
// お子さんの部屋の「今週のまとめ」に、何が届くかを書いてある（components/plus/PlusRoomMore.tsx）。

export const WEEKLY = { dow: 1, hour: 7, untilHour: 22, namesMax: 5 } as const;

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const JST = 9 * HOUR;
const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (ms: number) => {
  const d = new Date(ms + JST);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
};
const DOW = ["日", "月", "火", "水", "木", "金", "土"];
/** 例「1月4日（月）」 */
export function dayLabel(key: string): string {
  const t = Date.parse(`${key}T12:00:00+09:00`);
  const d = new Date(t + JST);
  return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日（${DOW[d.getUTCDay()]}）`;
}

export interface WeekSpan {
  /** 報告する週の月曜（YYYY-MM-DD。日本時間） */
  monday: string;
  /** その週の日曜 */
  sunday: string;
  /** その週の終わり（日曜の 23:59:59.999。日本時間）。この時刻を「いま」として、週のまとめを作る */
  endMs: number;
}

/** 月曜の朝7時〜夜10時（日本時間）なら、報告する週（前の週）を返す。それ以外は null */
export function weeklyDue(nowMs: number): WeekSpan | null {
  const d = new Date(nowMs + JST);
  if (d.getUTCDay() !== WEEKLY.dow) return null;
  const h = d.getUTCHours();
  if (h < WEEKLY.hour || h >= WEEKLY.untilHour) return null;
  const todayStart = Date.parse(`${ymd(nowMs)}T00:00:00+09:00`);
  return { monday: ymd(todayStart - 7 * DAY), sunday: ymd(todayStart - DAY), endMs: todayStart - 1 };
}

export interface WeekFacts {
  /** 学習した日（0〜7） */
  days: number;
  /** 読んだ授業の数と、名前（はじめの数こ） */
  readN: number;
  read: string[];
  /** 受けた単元模試・模試・過去問チャレンジの回数 */
  tests: number;
  /** 集中タイマーの分 */
  minutes: number;
}

/** 部屋の「今週のまとめ」（lib/plus/room.ts の report）から */
export const factsOf = (r: { days: number; readN: number; read: string[]; tests: number; minutes: number }): WeekFacts => ({
  days: r.days,
  readN: r.readN,
  read: r.read.slice(0, WEEKLY.namesMax),
  tests: r.tests,
  minutes: r.minutes,
});

export const hasActivity = (f: WeekFacts) => f.days > 0 || f.readN > 0 || f.tests > 0 || f.minutes > 0;

export interface WeekKid {
  /** ニックネーム（自習室の登録。無ければ空） */
  nick: string;
  facts: WeekFacts;
  /** 見守りの設定（lib/plus/watch.ts）で、その週に予定していた回数と、入室した回数。予定が無かった週・設定していない人は、無し */
  watch?: { planned: number; entered: number } | null;
}

/** その週に、見守りの予定があったか */
const watched = (k: WeekKid) => !!k.watch && k.watch.planned > 0;

/** 送るか：send＝ふつうに送る／quiet＝記録が無かった（はじめの1回だけ知らせる）／skip＝お休み（前の週も記録が無かった）。見守りの予定があった週は、記録が無くても送る */
export function weeklyPlan(kids: WeekKid[], lastWasQuiet: boolean): "send" | "quiet" | "skip" {
  if (kids.some((k) => hasActivity(k.facts) || watched(k))) return "send";
  return lastWasQuiet ? "skip" : "quiet";
}

const nameOf = (k: WeekKid, i: number, n: number) => (k.nick ? `${k.nick} さん` : n > 1 ? `お子さん（${i + 1}人目）` : "お子さん");
const minutesLabel = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}時間${m % 60 ? `${m % 60}分` : ""}` : `${m}分`);

function kidLines(k: WeekKid, i: number, n: number): string[] {
  const f = k.facts;
  // 見守りの予定があった週は、はじめに「予定◯回のうち、◯回に入室」
  const watch = watched(k) ? [`・見守りの予定：${k.watch!.planned}回のうち、${k.watch!.entered}回に入室`] : [];
  if (!hasActivity(f)) return [`■ ${nameOf(k, i, n)}`, ...watch, watch.length ? "・この週の、学習の記録は、ありませんでした。" : "・この週の記録は、ありませんでした。"];
  const more = f.readN - f.read.length;
  return [
    `■ ${nameOf(k, i, n)}`,
    ...watch,
    `・学習した日：${f.days}日（7日のうち）`,
    `・読んだ授業：${f.readN}こ${f.read.length ? `（${f.read.join("、")}${more > 0 ? ` ほか${more}こ` : ""}）` : ""}`,
    `・受けた模試・テスト：${f.tests}回`,
    ...(f.minutes > 0 ? [`・集中タイマー：${minutesLabel(f.minutes)}`] : []),
  ];
}

function foot(key: string): string {
  return [
    "",
    "――――――――",
    "このメールは、数だけをお知らせしています。点数や、お子さんが書いた文は、入れていません。",
    `設定ページ（このメールを止める・解約・カードの変更）：${manageUrl(key)}`,
    "このリンクは、ほかの人に見せないでください。",
    `特定商取引法に基づく表記：${PLUS.site}/legal/tokushoho`,
    `お問い合わせ：${PLUS.replyTo}`,
    "株式会社ブルースプリング",
  ].join("\n");
}

/** 週のまとめのメール。quiet＝記録が無かった週の、はじめの1回 */
export function weeklyMail(kids: WeekKid[], span: Pick<WeekSpan, "monday" | "sunday">, key: string, quiet = false): Mail {
  const range = `${dayLabel(span.monday)}〜${dayLabel(span.sunday)}`;
  if (quiet)
    return {
      subject: `【${PLUS.full}】先週のまとめ（${range}）`,
      text: [`先週（${range}）は、学習の記録がありませんでした。`, "記録が無い週は、このあと、お知らせをお休みします。記録があった週に、またお送りします。", foot(key)].join("\n"),
    };
  const body = kids.flatMap((k, i) => [...kidLines(k, i, kids.length), ""]);
  return {
    subject: `【${PLUS.full}】先週のまとめ（${range}）`,
    text: [`先週（${range}）の、学習の記録です。`, "", ...body.slice(0, -1), foot(key)].join("\n"),
  };
}

/** 見本のニックネーム（サイトのキャラクター「ハル」とは別の、架空の名前。見守りコースの見本 lib/station/mimamori.ts と同じ） */
export const SAMPLE_NICK = "ソラ";

/** 保護者の方のページに出す見本（数字は架空） */
export const WEEKLY_SAMPLE: { kids: WeekKid[]; span: Pick<WeekSpan, "monday" | "sunday"> } = {
  kids: [{ nick: SAMPLE_NICK, facts: { days: 5, readN: 6, read: ["連立方程式", "一次関数", "不定詞", "化学変化と原子・分子", "奈良時代"], tests: 3, minutes: 172 } }],
  span: { monday: "2027-01-11", sunday: "2027-01-17" },
};
/** 見本の本文（設定ページのリンクなどの、下の部分を外したもの）。withWatch＝見守りの設定の1行（予定3回のうち、3回に入室）を足した見本 */
export function sampleText(withWatch = false): string {
  const kids = withWatch ? WEEKLY_SAMPLE.kids.map((k) => ({ ...k, watch: { planned: 3, entered: 3 } })) : WEEKLY_SAMPLE.kids;
  return weeklyMail(kids, WEEKLY_SAMPLE.span, "x".repeat(32)).text.split("\n――――――――")[0].trim();
}
/** 見本の件名 */
export const sampleSubject = (): string => weeklyMail(WEEKLY_SAMPLE.kids, WEEKLY_SAMPLE.span, "x".repeat(32)).subject;
