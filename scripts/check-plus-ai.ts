// プラスルームの「教科のAIの回数」の点検（lib/plus/ai-rules.ts）。
//   npx tsx scripts/check-plus-ai.ts
import { AI_DAILY, AI_TIER_LABEL, OSHIERU_RULE, budgetTier, hasMonthCap, limitCopy, liveTier, mergeLeft, monthLeft, monthUnits, rejudgeRule, type AiTier } from "../lib/plus/ai-rules";
import { PLUS_AI } from "../lib/plus/config";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const TIERS: AiTier[] = ["guest", "basic", "free", "trial", "plus", "pro", "max"];

// ---- 決まった数（2026-12-31）
ok(PLUS_AI.guest.daily === 5 && PLUS_AI.guest.oshieruDaily === 1 && PLUS_AI.guest.rejudgeDaily === 1, "登録なし：1日5回ずつ・オシエル1日1回・採点しなおし1日1回");
ok(PLUS_AI.plus.daily === 10 && PLUS_AI.plus.oshieruDaily === 3 && PLUS_AI.plus.rejudgeMonthly === 5 && PLUS_AI.plus.monthlyCap === 120 && PLUS_AI.plus.oshieruWeight === 3, "プラスルーム：1日10回ずつ・オシエル1日3回・採点しなおし月5回・月120回（オシエルは3回ぶん）");
ok(JSON.stringify(AI_DAILY) === JSON.stringify({ guest: 5, basic: 5, free: 10, trial: 10, plus: 10, pro: 30, max: 30 }), "なぜなぜ先生・ツッコミAI・声で説明の1日の回数");
ok(JSON.stringify(OSHIERU_RULE) === JSON.stringify({ guest: { n: 1, per: "day" }, basic: { n: 1, per: "day" }, free: { n: 10, per: "month" }, trial: { n: 3, per: "day" }, plus: { n: 3, per: "day" }, pro: { n: 10, per: "day" }, max: { n: 20, per: "day" } }), "オシエルの回数");
ok(TIERS.every((t) => AI_TIER_LABEL[t].length > 0), "段の名前");

// ---- 公開の前は、いままでどおり
ok(TIERS.every((t) => JSON.stringify(rejudgeRule(t, false)) === JSON.stringify({ n: 5, per: "day" })), "公開の前：採点しなおしは、だれでも1日5回");
ok(AI_DAILY.guest === 5 && AI_DAILY.free === 10 && AI_DAILY.pro === 30 && AI_DAILY.max === 30 && OSHIERU_RULE.free.n === 10 && OSHIERU_RULE.pro.n === 10 && OSHIERU_RULE.max.n === 20, "公開の前に使う段（guest・free・pro・max）の数は、変えていない");

// ---- 公開のあと
ok(JSON.stringify(rejudgeRule("guest", true)) === JSON.stringify({ n: 1, per: "day" }) && JSON.stringify(rejudgeRule("basic", true)) === JSON.stringify({ n: 1, per: "day" }), "公開のあと：登録なし・登録ずみの採点しなおしは1日1回");
ok(JSON.stringify(rejudgeRule("plus", true)) === JSON.stringify({ n: 5, per: "month" }) && JSON.stringify(rejudgeRule("trial", true)) === JSON.stringify({ n: 5, per: "month" }), "公開のあと：プラスルームの採点しなおしは月5回");
ok(JSON.stringify(rejudgeRule("pro", true)) === JSON.stringify({ n: 5, per: "day" }) && JSON.stringify(rejudgeRule("max", true)) === JSON.stringify({ n: 5, per: "day" }), "Pro・Max の採点しなおしは、いままでどおり");
ok(liveTier("free", { ok: false }) === "basic" && liveTier("free", { ok: true, via: "trial" }) === "trial" && liveTier("free", { ok: true, via: "monthly" }) === "plus" && liveTier("free", { ok: true, via: "team" }) === "plus" && liveTier("free", { ok: true, via: "course" }) === "plus", "無料登録の段を、プラスルームかどうかで分ける");
ok(liveTier("free", null) === "trial", "分からないときは、お試しと同じ回数で通す");
ok(liveTier("pro", { ok: false }) === "pro" && liveTier("max", { ok: true, via: "plan" }) === "max" && liveTier("pro", null) === "pro", "Pro・Max は、そのまま");
ok(hasMonthCap("trial") && hasMonthCap("plus") && !hasMonthCap("guest") && !hasMonthCap("basic") && !hasMonthCap("free") && !hasMonthCap("pro") && !hasMonthCap("max"), "月の天井は、プラスルームとお試しだけ");
ok(budgetTier("guest") === "guest" && budgetTier("basic") === "free" && budgetTier("free") === "free" && budgetTier("trial") === "free" && budgetTier("plus") === "pro" && budgetTier("pro") === "pro" && budgetTier("max") === "max", "運営の月のAI予算をこえたら、お金をいただいていない段から止める");

// ---- 月の天井
ok(monthUnits(10, 0) === 10 && monthUnits(0, 4) === 12 && monthUnits(30, 30) === 120, "月の合計（オシエルは1回を3回ぶん）");
ok(monthLeft(0) === 120 && monthLeft(119) === 1 && monthLeft(120) === 0 && monthLeft(500) === 0, "月の天井までの残り");
ok(JSON.stringify(mergeLeft(8, "day", Infinity)) === JSON.stringify({ remaining: 8, per: "day" }), "天井のない段：1日の残りのまま");
ok(JSON.stringify(mergeLeft(8, "day", 3)) === JSON.stringify({ remaining: 3, per: "month" }), "月の残りのほうが少なければ、月の残り");
ok(JSON.stringify(mergeLeft(8, "day", 8)) === JSON.stringify({ remaining: 8, per: "day" }) && JSON.stringify(mergeLeft(0, "day", 50)) === JSON.stringify({ remaining: 0, per: "day" }), "同じ・1日の残りが少ないときは、1日の残り");
ok(JSON.stringify(mergeLeft(2, "day", 0)) === JSON.stringify({ remaining: 0, per: "month" }) && JSON.stringify(mergeLeft(-3, "day", Infinity)) === JSON.stringify({ remaining: 0, per: "day" }), "0 より小さくならない");
ok(JSON.stringify(mergeLeft(3, "day", 8, 3)) === JSON.stringify({ remaining: 2, per: "month" }) && JSON.stringify(mergeLeft(3, "day", 9, 3)) === JSON.stringify({ remaining: 3, per: "day" }) && JSON.stringify(mergeLeft(3, "day", 2, 3)) === JSON.stringify({ remaining: 0, per: "month" }), "オシエル：月の残りを3で割って数える");
ok(JSON.stringify(mergeLeft(4, "month", Infinity)) === JSON.stringify({ remaining: 4, per: "month" }), "公開の前の無料登録（月10回）は、月のまま");
// 天井まで使ったときの費用の目安（lib/plus/config.ts の見積もり：なぜなぜ先生 約3円・オシエル 約6円）が、月500円の手取り（約430円）におさまる
ok(PLUS_AI.plus.monthlyCap * 3 <= 430 && (PLUS_AI.plus.monthlyCap / PLUS_AI.plus.oshieruWeight) * 6 <= 430, "天井まで使ったときの費用の目安が、手取りをこえる");

// ---- 回数をつかいきったときの文
const legacy = "LEGACY";
const what = "なぜなぜ先生は、会話を始めた回を数えています。";
const off = limitCopy({ live: false, legacy, what, limit: 10, per: "day" });
ok(off.title === "きょうの回数をつかいきりました" && off.note === legacy, "公開の前：いままでの文のまま");
ok(limitCopy({ live: false, low: true, legacy, what, limit: 5, per: "day" }).title === "きょうの かいすうを つかいきりました", "公開の前：小1・小2むけの題");
ok(limitCopy({ live: false, legacy, what, limit: 10, per: "month" }).title === "今月の回数をつかいきりました", "公開の前：月の回数（オシエルの無料登録）の題");
const day = limitCopy({ live: true, legacy, what, limit: 10, per: "day" });
const month = limitCopy({ live: true, legacy, what, limit: 10, per: "month" });
ok(day.note === "なぜなぜ先生は、会話を始めた回を数えています。きょうの分（10回）を使いました。あした、また使えます。", `公開のあと：1日の分（${day.note}）`);
ok(month.title === "今月の回数をつかいきりました" && month.note.includes("月120回") && month.note.includes("来月の1日"), "公開のあと：月の天井");
ok(limitCopy({ live: true, low: true, legacy, what, limit: 5, per: "month" }).title === "こんげつの かいすうを つかいきりました", "公開のあと：小1・小2むけの題（月）");
// 生徒の画面なので、値段・有料の段の名前・申し込みを書かない
for (const c of [day, month, limitCopy({ live: true, legacy, what, limit: 0, per: "day" })])
  ok(!/円|Pro|Max|プラン|申し込|有料|登録すると/.test(c.title + c.note) && !c.note.includes(legacy), `公開のあとの文に、値段や有料の案内が入っている：${c.note}`);

if (errors.length) {
  console.error(`✗ ${errors.length}件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 問題ありません（登録なし 1日${AI_DAILY.guest}回／プラスルーム 1日${AI_DAILY.plus}回・オシエル1日${OSHIERU_RULE.plus.n}回・月の天井${PLUS_AI.plus.monthlyCap}回／Pro 1日${AI_DAILY.pro}回）`);
