// プラスルームの部屋（ダッシュボード）の点検（lib/plus/room.ts・goal.ts）。本物の単元の一覧と、作りものの記録で動かす。
//   npx tsx scripts/check-plus-room.ts
import { gakkoData } from "../lib/gakko";
import type { DashData } from "../lib/gakko/dashboard";
import { hasUnitMoshi } from "../lib/moshi/unit";
import { reviewGapDays } from "../lib/myjuku/demo";
import { OSHIERU_UNITS } from "../lib/oshieru";
import { EMPTY_GOAL, TEST_NAMES, addFocus, parseFocus, parseGoal, seasonTestName, serializeGoal, suggestGoal, suggestRange, type GoalState } from "../lib/plus/goal";
import { PASS, buildRoom, paleOf, pickGrade, questDone, type RoomInput } from "../lib/plus/room";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

const base = gakkoData();
const data: DashData = { ...base, moshi: Object.keys(base.units).filter(hasUnitMoshi) };
const NOW = Date.parse("2027-01-10T10:00:00+09:00"); // 日曜
const DAY = 86_400_000;
const iso = (t: number) => new Date(t).toISOString();
const EMPTY_RAW: RoomInput["raw"] = { attendance: null, read: null, moshi: null, exam: null, tsukkomi: null, zukan: null, mistakes: null, oshieru: null };
const input = (over: Partial<RoomInput> = {}): RoomInput => ({ data, oshieru: OSHIERU_UNITS, now: NOW, grade: "中2", raw: EMPTY_RAW, goal: EMPTY_GOAL, focus: { days: {} }, ...over });

// ---- 何も記録が無いとき
const empty = buildRoom(input());
ok(empty.grade === "中2" && empty.subjects.map((s) => s.name).join() === "国語,数学,英語,理科,社会,美術", `中2の教科：${empty.subjects.map((s) => s.name).join()}`);
ok(empty.total === data.byGrade["中2"].length && empty.done === 0 && empty.level.lv === 1, "記録なし：習得0・レベル1");
ok(empty.learnedDays === 0 && empty.week.every((w) => !w) && empty.heat.length === 84 && empty.heat.every((h) => h === 0), "記録なし：足あとなし（きょうは日曜なので、まだ来ていない日もなし）");
ok(empty.powers[0].value === null && empty.powers[1].value === null && empty.powers[2].value === 0, "記録なし：ちからは「まだ」");
ok(empty.attempts.length === 0 && empty.trend === null && empty.title === null && empty.titles.every((t) => !t.got), "記録なし：学習歴・称号なし");
ok(empty.goal.shown === null && empty.goal.left === null && empty.goal.gap === reviewGapDays(30) && empty.goal.stage === null, "めあてなし：あと何日は出さない。復習の間隔は30日先のつもり");
ok(empty.quests.length === 1 && empty.quests[0].kind === "atarashii" && empty.quests[0].href.startsWith("/learn/lecture/"), "記録なし：クエストは「あたらしい単元」だけ");
ok(pickGrade(data, "", new Set()) === "中1" && pickGrade(data, "小5", new Set()) === "小5" && pickGrade(data, "", new Set(data.byGrade["小5"].slice(0, 3))) === "小5", "学年：えらんだ学年／記録から／記録が無ければ中1");
const sho1 = buildRoom(input({ grade: "小1" }));
ok(sho1.subjects.map((s) => s.name).join() === "国語,算数" && sho1.quests.length === 1, "小1は2教科でも組める");
ok(buildRoom(input({ grade: "高校" })).subjects.length === 7, "高校は7教科");
ok(paleOf("#1533B8") === "#d0d6f1" && paleOf("x") === "#F1EFE6", `うすい色（${paleOf("#1533B8")}）`);

// ---- 記録があるとき
const g2 = data.byGrade["中2"];
const of = (s: string) => g2.filter((id) => data.units[id].s === s);
const math = of("数学");
const eng = of("英語");
const [mA, mB, mC, mD] = math; // A：習得／B：学習中（55%）／C：ぬりかえ（85%）／D：読んだだけ
const raw: RoomInput["raw"] = {
  attendance: JSON.stringify({ "2027-01-08": [mA] }),
  read: JSON.stringify({ read: { [mA]: NOW - 25 * DAY, [mB]: NOW - 3 * DAY, [mC]: NOW - 2 * DAY, [mD]: NOW - 20 * DAY, [eng[0]]: NOW - DAY } }),
  moshi: JSON.stringify({
    [mA]: { count: 1, bestPct: 90, bestScore: 9, bestTotal: 10, lastPct: 90, lastRate: 90, lastAt: iso(NOW - 24 * DAY), bestAt: iso(NOW - 24 * DAY) },
    [mB]: { count: 1, bestPct: 55, bestScore: 11, bestTotal: 20, lastPct: 55, lastRate: 55, lastAt: iso(NOW - 3 * DAY), bestAt: iso(NOW - 3 * DAY) },
    [mC]: { count: 2, bestPct: 85, bestScore: 17, bestTotal: 20, lastPct: 85, lastRate: 85, lastAt: iso(NOW - 2 * DAY), bestAt: iso(NOW - 2 * DAY) },
  }),
  exam: JSON.stringify([
    { spec: "tokyo-r6-math", mode: "koritsu", title: "東京都 公立高校入試 過去問チャレンジ 令和6年度 数学", seed: 1, at: iso(NOW - 5 * DAY), score: 62, total: 100, minutes: 50, usedSec: 2000, timeout: false, parts: [], units: {} },
    { spec: "tokyo-r6-math", mode: "koritsu", title: "東京都 公立高校入試 過去問チャレンジ 令和6年度 数学", seed: 1, at: iso(NOW - 12 * DAY), score: 40, total: 100, minutes: 50, usedSec: 2500, timeout: false, parts: [], units: {} },
    { spec: "koko-moshi-1", mode: "koritsu", title: "公立高校入試模試 第1回", seed: 2, at: iso(NOW - 8 * DAY), score: 30, total: 50, minutes: 50, usedSec: 2500, timeout: false, parts: [], units: {} },
  ]),
  tsukkomi: null,
  zukan: JSON.stringify({
    cards: {
      a: { u: mA, d: "d1", q: "q1", seed: 0, name: "式の計算", subj: "数学", head: "かっこをはずす", stage: 3, due: 99999, lapses: 1, reviews: 4, first: NOW - 30 * DAY, last: NOW - 2 * DAY, lastDay: 0, grad: NOW - 2 * DAY },
      b: { u: mB, d: "d1", q: "q2", seed: 0, name: "連立方程式", subj: "数学", head: "代入法", stage: 0, due: 0, lapses: 3, reviews: 1, first: NOW - 6 * DAY, last: NOW - 3 * DAY, lastDay: 0 },
      c: { u: mB, d: "d2", q: "q3", seed: 0, name: "連立方程式", subj: "数学", head: "文章題", stage: 1, due: 99999, lapses: 1, reviews: 1, first: NOW - 6 * DAY, last: NOW - 3 * DAY, lastDay: 0 },
    },
    logs: [
      { iv: 1, el: 1, ok: true, at: NOW - 4 * DAY },
      { iv: 3, el: 3, ok: true, at: NOW - 3 * DAY },
      { iv: 7, el: 7, ok: false, at: NOW - 3 * DAY },
      { iv: 14, el: 14, ok: true, at: NOW - 2 * DAY },
    ],
  }),
  mistakes: JSON.stringify({ items: { x: { unitId: mB, q: "q", at: NOW - 3 * DAY }, y: { unitId: mB, q: "r", at: NOW - 40 * DAY } }, graduated: {} }),
  oshieru: null,
};
const goal: GoalState = {
  ...EMPTY_GOAL,
  teiki: { name: "学年末テスト", day: "2027-01-28", subjects: { 数学: { range: math.slice(0, 5), last: 62, goal: null }, 英語: { range: eng.slice(0, 4), last: 80, goal: 92 } } },
  examDay: "2027-03-09",
};
const m = buildRoom(input({ raw, goal, focus: { days: { "2027-01-10": 24, "2027-01-09": 48, "2026-12-01": 30 } } }));
const su = m.subjects.find((s) => s.name === "数学")!;
ok(su.done === 2 && su.doing === 2 && su.units[0].state === "done" && su.units[1].state === "doing" && su.units[2].state === "done" && su.units[3].state === "doing" && su.units[4].state === "todo", `数学：習得2（${PASS}%以上）・学習中2`);
ok(su.now === Math.round((90 + 55 + 85) / 3) && m.done === 2 && m.level.lv === 1 && m.level.next === 3, "いまの点（単元模試のいちばん新しい点の平均）とレベル");
ok(m.todayDow === 6 && m.week.join() === "false,true,true,true,true,true,true" && m.heat[83] > 0, `今週の足あと（月〜日）：${m.week.join()}`);
ok(m.powers[0].value === 75 && m.powers[1].value === Math.round((85 + 55 + 62 + 60 + 40 + 90) / 6) && (m.powers[2].value ?? 0) > 0, `3つのちから：${m.powers.map((p) => p.value).join()}`);
const kako = m.attempts.filter((a) => a.kind === "過去問");
ok(kako.length === 2 && kako[0].pct === 62 && kako[0].nurikae === 22 && kako[0].best && !kako[0].wait && kako[1].nurikae === null && !kako[1].best, "過去問：2回めで22点ぬりかえ・自己ベスト");
const mo = m.attempts.find((a) => a.kind === "模試")!;
ok(mo.pct === 60 && mo.wait && !mo.best && mo.nurikae === null, "模試：1回で6割 → もう一度まち");
const um = (id: string) => m.attempts.find((a) => a.kind === "単元模試" && a.href === `/learn/moshi/${id}`)!;
ok(um(mC).best && um(mC).nurikae === true && !um(mC).wait && um(mB).wait && !um(mA).wait && !um(mA).best, "単元模試：ぬりかえ・もう一度まち");
ok(m.attempts.every((a, i) => i === 0 || m.attempts[i - 1].at >= a.at), "学習歴は、新しい順");
ok(m.counts.tries === 1 + 1 + 2 + 3 && m.counts.best === 2 && m.counts.nurikae === 2, `挑戦${m.counts.tries}回・自己ベスト${m.counts.best}・ぬりかえ${m.counts.nurikae}`);
ok(m.trend?.values.join() === "40,62" && m.prefs.join() === "東京都", "点のうつりかわり・全国制覇マップ");
ok(m.tsumazuki.met === 3 && m.tsumazuki.cleared === 1 && m.tsumazuki.due === 1 && m.tsumazuki.cards.length === 3 && m.tsumazuki.cards[0].name === "連立方程式：代入法" && m.tsumazuki.cards[2].cleared, "つまずき図鑑");
ok(m.tsumazuki.plan.length === 14 && m.tsumazuki.plan[0] === 1 && m.tsumazuki.plan.slice(1).every((n) => n === 0), "復習カレンダー：きょう1枚（遠い先の1枚は、14日の外）");
ok(m.mistakes === 2, "まちがいノートの数");
const got = m.titles.filter((t) => t.got).map((t) => t.id);
ok(got.join() === "ippo,d3,d7,try5" && m.title?.id === "try5", `称号：${got.join()}`);
ok(buildRoom(input({ raw, goal: { ...goal, title: "d3" } })).title?.id === "d3" && buildRoom(input({ raw, goal: { ...goal, title: "d66" } })).title?.id === "try5", "付ける称号は、取ったものからえらべる");
ok(m.goal.teikiLeft === 18 && m.goal.examLeft === 58 && m.goal.shown === "teiki" && m.goal.left === 18 && m.goal.name === "学年末テスト" && m.goal.gap === reviewGapDays(18), "めあて：近いほう（定期テスト）を出す");
ok(buildRoom(input({ raw, goal: { ...goal, picked: "exam" } })).goal.shown === "exam", "めあて：えらんだほうを出す");
ok(buildRoom(input({ raw, goal: { ...goal, teiki: { ...goal.teiki!, day: "2027-01-05" } } })).goal.shown === "exam", "終わったテストは、カードに出さない");
const rm = m.goal.rows.find((r) => r.subject === "数学")!;
const re = m.goal.rows.find((r) => r.subject === "英語")!;
ok(rm.units === 5 && rm.done === 2 && rm.last === 62 && rm.goal === null && rm.hint === suggestGoal(62) && re.goal === 92 && re.hint === suggestGoal(80), "テストのめあて：範囲の習得・前回・目標のおすすめ");
ok(m.goal.focus === "英語" && !!m.goal.stage?.name.startsWith("すすめる"), `多めにする教科：${m.goal.focus}（目標と前回の差が大きい）・時期：${m.goal.stage?.name}`);
ok(m.quests[0].id === "q-zukan" && m.quests[0].title.includes("1枚"), "クエスト1：復習の日が来たつまずき");
const fresh = m.quests.find((q) => q.kind === "atarashii")!;
ok(!!fresh && data.units[fresh.id.replace("q-new-", "")].s === "英語" && goal.teiki!.subjects["英語"].range.includes(fresh.id.replace("q-new-", "")), "クエスト2：範囲の中の、多めにする教科の、まだの単元");
const nuri = m.quests.find((q) => q.kind === "mazeru")!;
ok(nuri?.id === `q-nurikae-${mD}` && nuri.label === "たしかめ", "クエスト3：授業を読んだだけの単元から（点の低い順。まだ受けていない単元が先）");
ok(new Set(m.quests.map((q) => q.id)).size === m.quests.length && m.quests.every((q) => q.href.startsWith("/learn/") && q.minutes > 0), "クエストの id は重ならない・行き先がある");
ok(!questDone(fresh, { raw, now: NOW }) && questDone(fresh, { raw: { ...raw, read: JSON.stringify({ read: { [fresh.id.replace("q-new-", "")]: NOW - 1000 } }) }, now: NOW }), "クエスト：きょう読んだら、済み");
ok(!questDone(m.quests[0], { raw, now: NOW }) && questDone(m.quests[0], { raw: { ...raw, zukan: JSON.stringify({ cards: {}, logs: [{ iv: 1, el: 1, ok: true, at: NOW - 1000 }] }) }, now: NOW }), "クエスト：きょう復習したら、済み");
// つまずきの復習が無い日は、忘れかけた単元の単元模試
const noZukan = buildRoom(input({ raw: { ...raw, zukan: null }, goal }));
// 復習の間隔（いまは約${reviewGapDays(18)}日）より前に学んだ単元のうち、いちばん間隔に近いもの（20日前に読んだ D。25日前の A より先）
ok(noZukan.quests[0].id === `q-omoidasu-${mD}` && noZukan.quests[0].note.startsWith("20日前") && !noZukan.quests.some((q) => q.id === `q-nurikae-${mD}`), `クエスト1（つまずきなし）：${noZukan.quests[0]?.title}`);
// テストの前の3日（しあげ）：定期テスト型の模試がいちばん上。あたらしい単元と「教える」は出さない
const shiage = buildRoom(input({ raw, goal: { ...goal, teiki: { ...goal.teiki!, day: "2027-01-12" } } }));
ok(shiage.goal.stage?.name.startsWith("しあげ") === true && shiage.quests[0].id === "q-teiki" && shiage.quests[0].href === "/learn/exam/teiki" && !shiage.quests.some((q) => q.kind === "atarashii" || q.kind === "oshieru"), `しあげの3日：${shiage.quests.map((q) => q.label).join("・")}`);
ok(!questDone(shiage.quests[0], { raw, now: NOW }) && questDone(shiage.quests[0], { raw: { ...raw, exam: JSON.stringify([{ spec: "teiki:x", mode: "teiki", title: "定期テスト型　数学", seed: 1, at: iso(NOW - 1000), score: 8, total: 10, minutes: 20, usedSec: 600, timeout: false, parts: [], units: {} }]) }, now: NOW }), "しあげ：きょう定期テスト型を解いたら、済み");
ok(m.focus.today === 24 && m.focus.week === 72 && m.focus.total === 102, "集中タイマー：きょう・今週・ぜんぶ");
ok(m.report.from === "2027-01-04" && m.report.to === "2027-01-10" && m.report.days === 6 && m.report.minutes === 72 && m.report.readN === 3 && m.report.tests === 3, `今週のまとめ：${JSON.stringify(m.report)}`);
ok(m.learnedDays === new Set(["2026-12-16", "2026-12-17", "2026-12-21", "2026-12-29", "2027-01-02", "2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08", "2027-01-09", "2027-01-10", "2026-12-01"]).size, `学習した日：${m.learnedDays}日`);

// ---- めあての保存の形
ok(parseGoal(null) === EMPTY_GOAL && parseGoal("x{") === EMPTY_GOAL && parseGoal("[1]") === EMPTY_GOAL, "こわれた文字列は、空のめあて");
ok(JSON.stringify(parseGoal(serializeGoal(goal))) === JSON.stringify(goal), "めあては、保存して読みなおしても同じ");
const dirty = parseGoal(JSON.stringify({ teiki: { name: "ひみつのテスト", day: "2027-01-28", subjects: {} }, examDay: "2027-13-40", picked: "x", title: "a".repeat(30), done: [{ name: "期末テスト", day: "2026-11-20", scores: { 数学: 71, 英語: 101, 国語: "70" } }, { name: "期末テスト", day: "きのう", scores: { 数学: 1 } }], memo: "自由に書いた文" }));
ok(dirty.teiki === null && dirty.examDay === null && dirty.picked === null && dirty.title === null && dirty.done.length === 1 && JSON.stringify(dirty.done[0].scores) === '{"数学":71}' && !("memo" in dirty), "知らない名前・こわれた日・範囲の外の点・知らない項目は捨てる");
ok(parseGoal(JSON.stringify({ teiki: { name: "中間テスト", day: "2027-05-20", subjects: { 数学: { range: Array.from({ length: 300 }, (_, i) => `u${i}`), last: 50.5, goal: -1 } } } })).teiki?.subjects["数学"].range.length === 120, "範囲は120単元まで");
ok(TEST_NAMES.includes("学年末テスト") && seasonTestName(1) === "学年末テスト" && seasonTestName(5) === "中間テスト" && seasonTestName(11) === "期末テスト" && seasonTestName(7) === "期末テスト", "時期からのテストの名前");
const nine = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
ok(suggestRange(nine, 5).join() === "a,b,c" && suggestRange(nine, 10).join() === "d,e,f" && suggestRange(nine, 2).join() === "g,h,i" && suggestRange(["a"], 10).join() === "a" && suggestRange([], 1).length === 0, "範囲のおすすめ（学期ごとの3分の1）");
ok(suggestGoal(50) === 60 && suggestGoal(70) === 78 && suggestGoal(85) === 90 && suggestGoal(98) === 100, "目標点のおすすめ");
const f = addFocus(addFocus(parseFocus(null), "2027-01-10", 24), "2027-01-10", 1000);
ok(f.days["2027-01-10"] === 600 && addFocus(f, "x", 5) === f && addFocus(f, "2027-01-11", 0) === f && Object.keys(parseFocus(JSON.stringify({ days: { "2027-01-10": 5, bad: 3, "2027-01-11": -2 } })).days).join() === "2027-01-10", "集中の記録：1日600分まで・こわれた日付は捨てる");

if (errors.length) {
  console.error(`✗ ${errors.length}件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 問題ありません（単元 ${Object.keys(data.units).length}こ・中2は${empty.total}単元／習得の線 ${PASS}%／クエスト ${m.quests.map((q) => q.label).join("・")}）`);
