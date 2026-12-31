// プラスルームの「週のまとめ」（lib/plus/weekly.ts・weekly-facts.ts）の点検。本物の単元の一覧と、作りものの記録で動かす。
//   npx tsx scripts/check-plus-weekly.ts
import { gakkoData } from "../lib/gakko";
import type { DashData } from "../lib/gakko/dashboard";
import { hasUnitMoshi } from "../lib/moshi/unit";
import { OSHIERU_UNITS } from "../lib/oshieru";
import { manageUrl } from "../lib/plus/mail";
import { SAVE_KEYS } from "../lib/plus/save";
import { WEEKLY, WEEKLY_SAMPLE, dayLabel, hasActivity, sampleText, weeklyDue, weeklyMail, weeklyPlan, type WeekFacts, type WeekKid } from "../lib/plus/weekly";
import { WEEKLY_KEYS, weekFacts, type WeeklySaved } from "../lib/plus/weekly-facts";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const jst = (s: string) => Date.parse(`${s}+09:00`);
const iso = (t: number) => new Date(t).toISOString();
const HOUR = 3_600_000;

// ---- いつ送るか（月曜の朝7時〜夜10時）
const due = weeklyDue(jst("2027-01-11T07:00:00"));
ok(!!due && due.monday === "2027-01-04" && due.sunday === "2027-01-10" && due.endMs === jst("2027-01-11T00:00:00") - 1, `月曜の朝7時：前の週（1/4〜1/10）を報告する：${JSON.stringify(due)}`);
ok(weeklyDue(jst("2027-01-11T06:59:59")) === null && weeklyDue(jst("2027-01-11T22:00:00")) === null && !!weeklyDue(jst("2027-01-11T21:59:59")), "朝7時より前・夜10時からは送らない");
ok(weeklyDue(jst("2027-01-10T12:00:00")) === null && weeklyDue(jst("2027-01-12T07:00:00")) === null, "日曜・火曜は送らない");
const ny = weeklyDue(jst("2027-01-04T07:05:00"));
ok(!!ny && ny.monday === "2026-12-28" && ny.sunday === "2027-01-03", "年をまたぐ週");
ok(WEEKLY.hour === 7 && WEEKLY.untilHour === 22 && WEEKLY.dow === 1, "通知してよい時間（朝7時〜夜10時）の中だけ");
ok(dayLabel("2027-01-04") === "1月4日（月）" && dayLabel("2027-01-10") === "1月10日（日）", "日付の書き方");

// ---- 数え方：本物の単元と、作りものの記録
const base = gakkoData();
const data: DashData = { ...base, moshi: Object.keys(base.units).filter(hasUnitMoshi) };
const g2 = data.byGrade["中2"];
const math = g2.filter((id) => data.units[id].s === "数学");
const eng = g2.filter((id) => data.units[id].s === "英語");
const span = due!;
const EMPTY: WeeklySaved = { attendance: null, read: null, moshi: null, exam: null, tsukkomi: null, zukan: null, mistakes: null, oshieru: null, goal: null, focus: null };
const ctx = { data, oshieru: OSHIERU_UNITS, grade: "中2" };
const facts = (s: Partial<WeeklySaved>) => weekFacts({ ...EMPTY, ...s }, ctx, span);

const none = facts({});
ok(!hasActivity(none) && none.days === 0 && none.readN === 0 && none.tests === 0 && none.minutes === 0, "記録なし：ぜんぶ0");

const inWeek = jst("2027-01-06T19:00:00"); // 水曜
const lastMoment = jst("2027-01-10T23:30:00"); // 日曜の夜
const nextMonday = jst("2027-01-11T00:10:00"); // 月曜になってから
const before = jst("2027-01-03T20:00:00"); // 前の週の日曜
const f = facts({
  read: JSON.stringify({ read: { [math[0]]: inWeek, [math[1]]: lastMoment, [math[2]]: nextMonday, [eng[0]]: before, [eng[1]]: inWeek + HOUR, [eng[2]]: inWeek + 2 * HOUR, [eng[3]]: inWeek + 3 * HOUR, [eng[4]]: inWeek + 4 * HOUR, [eng[5]]: inWeek + 4.5 * HOUR } }),
  moshi: JSON.stringify({
    [math[0]]: { count: 1, bestPct: 90, bestScore: 9, bestTotal: 10, lastPct: 90, lastRate: 90, lastAt: iso(inWeek), bestAt: iso(inWeek) },
    [math[2]]: { count: 1, bestPct: 60, bestScore: 6, bestTotal: 10, lastPct: 60, lastRate: 60, lastAt: iso(nextMonday), bestAt: iso(nextMonday) },
    [eng[0]]: { count: 1, bestPct: 70, bestScore: 7, bestTotal: 10, lastPct: 70, lastRate: 70, lastAt: iso(before), bestAt: iso(before) },
  }),
  exam: JSON.stringify([{ spec: "koko-moshi-1", mode: "koritsu", title: "公立高校入試模試 第1回", seed: 2, at: iso(lastMoment), score: 30, total: 50, minutes: 50, usedSec: 2500, timeout: false, parts: [], units: {} }]),
  focus: JSON.stringify({ days: { "2027-01-03": 40, "2027-01-05": 25, "2027-01-10": 50, "2027-01-11": 30 } }),
});
ok(f.readN === 7 && f.read.length === 5 && f.read.every((n) => n.length > 0) && new Set(f.read).size === 5, `読んだ授業：週の中の7つ（名前は5つまで。月曜になってからの分・前の週の分は入れない）：${f.readN}・${f.read.join("、")}`);
ok(f.tests === 2, `受けた模試・テスト：週の中の2回（単元模試1・模試1）：${f.tests}`);
ok(f.minutes === 75, `集中タイマー：週の中の75分：${f.minutes}`);
ok(f.days === 3, `学習した日：水・火（タイマー）・日の3日：${f.days}`);
ok(hasActivity(f), "記録あり");
// 月曜の朝に数えても、週の終わりを「いま」にするので、月曜の分は入らない
ok(JSON.stringify(weekFacts({ ...EMPTY, focus: JSON.stringify({ days: { "2027-01-11": 30 } }) }, ctx, span)) === JSON.stringify(none), "月曜になってからの記録だけなら、0");
// 使う記録は、「セーブ」の一覧にあるものだけ（サーバーに無いキーを当てにしていない）
ok(Object.values(WEEKLY_KEYS).every((k) => (SAVE_KEYS as readonly string[]).includes(k)), "週のまとめに使う記録は、サーバーに写している一覧の中");
// こわれた記録でも落ちない
ok(!hasActivity(facts({ read: "{", moshi: "[]", exam: "x", focus: "null", attendance: "7" })), "こわれた記録は、記録なしとして数える");

// ---- 送るかどうか
const kid = (facts2: WeekFacts, nick = "はる"): WeekKid => ({ nick, facts: facts2 });
ok(weeklyPlan([kid(f)], false) === "send" && weeklyPlan([kid(f)], true) === "send", "記録があれば送る");
ok(weeklyPlan([kid(none)], false) === "quiet" && weeklyPlan([kid(none)], true) === "skip", "記録が無い週：はじめの1回だけ知らせ、そのあとはお休み");
ok(weeklyPlan([kid(none), kid(f, "なつ")], true) === "send", "きょうだいのだれかに記録があれば送る");
ok(weeklyPlan([], false) === "quiet", "だれもいないとき");

// ---- メールの文
const key = "k".repeat(32);
const m1 = weeklyMail([kid(f)], span, key);
ok(m1.subject === "【アオハル プラスルーム】先週のまとめ（1月4日（月）〜1月10日（日））", `件名：${m1.subject}`);
ok(m1.text.includes("■ はる さん") && m1.text.includes("・学習した日：3日（7日のうち）") && m1.text.includes("・読んだ授業：7こ（") && m1.text.includes(" ほか2こ）") && m1.text.includes("・受けた模試・テスト：2回") && m1.text.includes("・集中タイマー：1時間15分"), `本文の数：\n${m1.text}`);
const m2 = weeklyMail([kid(f, ""), kid(none, "")], span, key);
ok(m2.text.includes("■ お子さん（1人目）") && m2.text.includes("■ お子さん（2人目）") && m2.text.includes("・この週の記録は、ありませんでした。"), "ニックネームが無いきょうだい・記録の無い子");
ok(weeklyMail([kid(f, "")], span, key).text.includes("■ お子さん\n"), "ニックネームが無い1人");
ok(!weeklyMail([kid({ ...f, minutes: 0 })], span, key).text.includes("集中タイマー"), "集中タイマーを使っていなければ、行を出さない");
const q = weeklyMail([kid(none)], span, key, true);
ok(q.text.includes("学習の記録がありませんでした") && q.text.includes("お知らせをお休みします") && !q.text.includes("■"), "記録が無かった週の、はじめの1回");
for (const m of [m1, m2, q]) {
  ok(m.text.includes(manageUrl(key)) && m.text.includes("このメールを止める") && m.text.includes("/legal/tokushoho") && m.text.includes("株式会社ブルースプリング"), `止め方・設定ページ・特商法・会社名：${m.subject}`);
  ok(!/\d+\s*点|％|%|正答|偏差値|順位|がんば|えらい|すご|足りな|少な|もっと|No\.?1|合格|成績|最短|最速|undefined|NaN|null/.test(m.text), `点数・評価・注意の言葉が入っていない：\n${m.text}`);
}
ok(m1.text.includes("点数や、お子さんが書いた文は、入れていません"), "何を入れていないかを書く");
const s = sampleText();
ok(s.includes("■ はる さん") && s.includes("・学習した日：5日") && !s.includes("設定ページ") && !s.includes("http") && WEEKLY_SAMPLE.kids[0].facts.read.length === 5, `保護者のページの見本：\n${s}`);

if (errors.length) {
  console.error(`✗ ${errors.length}件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 問題ありません（月曜の朝${WEEKLY.hour}時〜。前の週の 学習した日・読んだ授業・模試とテストの回数・集中タイマー。点数と評価は入れない）`);
