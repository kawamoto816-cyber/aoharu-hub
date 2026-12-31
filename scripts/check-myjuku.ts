// 「自分のページ」の見本（/learn/myjuku）で使う数字と計算の点検。
//   npx tsx scripts/check-myjuku.ts
// 見るもの：合計・レベル・日数の数え方／復習の間隔が、もとにした研究の幅（テストまでの日数の5〜40%）に入っているか／
//   図鑑のマスの数が、習得・学習中の数と合っているか／画面に出す文が、見本のデータと食いちがっていないか。
import { BATTLES, HERO, MATH_TREND, POWERS, PREF_CLEARED, QUESTS, SUBJECTS, TEIKI, TITLES, TSUMAZUKI, TSUMAZUKI_COUNT, WEEK_REPORT, daysBetween, heat, levelOf, reviewGapDays, reviewPlan, suggestGoal, teikiFocus, teikiStage, totalDone, totalUnits, unitStates } from "../lib/myjuku/demo";
import { PREF_TILES } from "../lib/learn/japan-tiles";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

// 合計とレベル
ok(totalDone() === SUBJECTS.reduce((a, s) => a + s.done, 0), "totalDone が合わない");
ok(totalUnits() === 219, `単元の合計が219でない（${totalUnits()}）`);
for (const s of SUBJECTS) {
  ok(s.done + s.doing <= s.total, `${s.name}：習得＋学習中が、単元の数をこえている`);
  ok(s.now < s.goal && s.goal <= 100, `${s.name}：いまの点と目標の点がおかしい`);
  const st = unitStates(s);
  ok(st.length === s.total, `${s.name}：図鑑のマスの数`);
  ok(st.filter((x) => x === "done").length === s.done, `${s.name}：図鑑の「習得」の数`);
  ok(st.filter((x) => x === "doing").length === s.doing, `${s.name}：図鑑の「学習中」の数`);
}
ok(levelOf(0).lv === 1 && levelOf(4).lv === 1 && levelOf(5).lv === 2, "levelOf：5単元ごとに1上がる");
ok(levelOf(7).next === 3 && Math.abs(levelOf(7).ratio - 0.4) < 1e-9, "levelOf：次のレベルまでの数");

// 日数
const left = daysBetween(HERO.today, HERO.examDay);
ok(left === 68, `入試までの日数が68日でない（${left}）`);
ok(new Date(`${HERO.today}T12:00:00+09:00`).getUTCDay() === (HERO.todayDow + 1) % 7, "見本の「きょう」の曜日が todayDow と合わない");
ok(HERO.week.length === 7 && HERO.week.every((on, i) => !(on && i > HERO.todayDow)), "まだ来ていない曜日に、学習した印がある");

// 復習の間隔：テストまでの日数の5〜40%（Cepeda ほか 2008 の幅）に入り、日数が長いほど間隔も長い（短くはならない）
let prev = 0;
for (let d = 7; d <= 365; d++) {
  const g = reviewGapDays(d);
  ok(g >= 1 && g <= 30, `reviewGapDays(${d}) が1〜30日の外（${g}）`);
  if (g < 30) ok(g / d >= 0.05 - 0.5 / d && g / d <= 0.4 + 0.5 / d, `reviewGapDays(${d})＝${g}日が、5〜40%の幅の外`);
  ok(g >= prev, `reviewGapDays が、日数が増えたのに短くなった（${d}日）`);
  prev = g;
}
ok(reviewGapDays(68) === 12, `reviewGapDays(68) が12日でない（${reviewGapDays(68)}）`);
ok(reviewGapDays(7) === 2, `reviewGapDays(7) が2日でない（${reviewGapDays(7)}）`);
ok(reviewGapDays(1) === 1 && reviewGapDays(3) === 1, "入試の直前は、1日おき");
const plan = reviewPlan(left);
ok(plan.length === 14 && plan[0].day === 0 && plan[0].n > 0, "復習カレンダーは14日ぶんで、きょうの分がある");

// 画面の文と、見本のデータ
ok(heat().length === 84 && heat().every((m) => m >= 0 && m <= 240), "学習の足あとは84日ぶん");
ok(QUESTS[0].kind === "omoidasu" && !/\d+日前/.test(QUESTS[0].note), "思い出しクエストの「◯日前」は画面で出す（文に数字を書かない）");

// 定期テストのめあて
const teikiLeft = daysBetween(HERO.today, HERO.teikiDay);
ok(teikiLeft === 28 && teikiLeft < left, `定期テストまでの日数が28日でない、または入試よりあと（${teikiLeft}）`);
ok(reviewGapDays(teikiLeft) === 6, `定期テストまで28日のときの復習の間隔が6日でない（${reviewGapDays(teikiLeft)}）`);
ok(TEIKI.length === 5 && TEIKI.every((t) => SUBJECTS.some((s) => s.key === t.key) && t.done <= t.units && t.last >= 0 && t.last <= 100), "定期テストの教科・範囲の数");
for (let last = 0; last <= 100; last++) {
  const g = suggestGoal(last);
  ok(g <= 100 && g >= last && (last > 95 || (g - last >= 5 && g - last <= 10)), `目標点のおすすめが「前回より5〜10点上」でない（前回${last}点→${g}点）`);
}
ok(teikiStage(28).name.startsWith("すすめる") && teikiStage(14).name.startsWith("かためる") && teikiStage(4).name.startsWith("かためる") && teikiStage(3).name.startsWith("しあげ") && teikiStage(0).name.startsWith("しあげ") && teikiStage(-1).name === "テストのあと", "テストまでの日数と、おすすめの時期");
ok(teikiFocus({})[0].key === "shakai", `はじめのおすすめで多めにする教科が社会でない（${teikiFocus({})[0].key}）`);
ok(teikiFocus({ kokugo: 100 })[0].key === "kokugo", "目標を上げた教科が、多めにする教科になる");
ok(MATH_TREND.at(-1) === BATTLES[0].score && MATH_TREND.at(-1) === SUBJECTS.find((s) => s.key === "sugaku")!.now, "数学のいちばん新しい点が、戦歴・グラフ・到達ゲージで合わない");
ok(BATTLES[0].revenge === MATH_TREND.at(-1)! - MATH_TREND.at(-2)!, "ぬりかえの点差が、グラフと合わない");
ok(WEEK_REPORT.exams.includes(String(BATTLES[0].score)), "週の報告の点が、学習歴と合わない");
ok(TITLES.some((t) => t.got && t.name === HERO.title), "付けている称号が、持っている称号の中にない");
ok(POWERS.length === 5 && POWERS.every((p) => p.value >= 0 && p.value <= 100), "5つのちからは0〜100");
const prefNames = new Set(PREF_TILES.map((p) => p.name));
ok(PREF_TILES.length === 47, "都道府県のタイルが47でない");
ok(PREF_CLEARED.every((p) => prefNames.has(p)) && new Set(PREF_CLEARED).size === PREF_CLEARED.length, "全国制覇マップの県の名前");
ok(TSUMAZUKI_COUNT.cleared <= TSUMAZUKI_COUNT.met && TSUMAZUKI.every((t) => SUBJECTS.some((s) => s.key === t.subject)), "つまずき図鑑の数");

if (errors.length) {
  console.error(`✗ ${errors.length}件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 問題ありません（教科${SUBJECTS.length}・単元${totalUnits()}・入試まで${left}日・復習は約${reviewGapDays(left)}日おき）`);
