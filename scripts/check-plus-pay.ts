// プラスルームの「支払い」の点検（lib/plus/rules.ts・mail.ts の純粋な部分）。Stripe と DB には触らない。
//   npx tsx scripts/check-plus-pay.ts
import { PLUS } from "../lib/plus/config";
import { linkMail, manageUrl, maskMail, noticeMail, welcomeMail, yearMail } from "../lib/plus/mail";
import { PAY_PLANS, accessOf, extendPass, isPayPlan, planPrice, subAlive, subEnded, subFrom, type PlusRecord, type PlusSub } from "../lib/plus/rules";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const NOW = Date.parse("2027-01-10T10:00:00+09:00");
const DAY = 86_400_000;
const NONE = { planActive: false, seat: false, courseEnds: null };
const rec = (over: Partial<PlusRecord> = {}): PlusRecord => ({ userId: "u1", createdAt: new Date(NOW).toISOString(), trialEnds: null, passEnds: null, passKind: null, sub: null, ...over });

// ---- 値段
ok(PAY_PLANS.monthly.price === 500 && PAY_PLANS.family.price === 800 && PAY_PLANS.year.price === 5000 && PLUS.familyKids === 4 && PLUS.yearDays === 365, "値段：月500円・家族800円・1年5,000円（子ども4人まで・1年パスは365日）");
ok(planPrice("monthly") === "月500円（税込）" && planPrice("family") === "月800円（税込）" && planPrice("year") === "5,000円（税込・1年ぶん）", `値段の書き方：${planPrice("monthly")}／${planPrice("family")}／${planPrice("year")}`);
ok(isPayPlan("monthly") && isPayPlan("family") && isPayPlan("year") && !isPayPlan("max") && !isPayPlan(null), "申し込めるのは3つだけ");

// ---- Stripe の契約 → 写し
const end = Math.floor((NOW + 30 * DAY) / 1000);
const s1 = subFrom({ id: "sub_1", status: "active", customer: "cus_1", current_period_end: end, cancel_at_period_end: false }, "monthly");
ok(s1.subId === "sub_1" && s1.customerId === "cus_1" && s1.plan === "monthly" && s1.periodEnd === new Date(end * 1000).toISOString() && !s1.cancelAtPeriodEnd, "契約の写し");
const s2 = subFrom({ id: "sub_1", status: "past_due", customer: { id: "cus_1" }, cancel_at_period_end: true }, "family", s1);
ok(s2.periodEnd === s1.periodEnd && s2.customerId === "cus_1" && s2.plan === "family" && s2.cancelAtPeriodEnd && s2.status === "past_due", "期間の終わりが読めないときは、前の写しを残す。顧客がオブジェクトでも読める");
ok(subFrom({ id: "sub_2", status: "active", customer: null }, "monthly").customerId === "" && subFrom({ id: "sub_2", status: "active" }, "monthly", s1).customerId === "cus_1", "顧客が無いとき");
const st = (status: string): PlusSub => ({ ...s1, status });
ok(subAlive(st("active")) && subAlive(st("trialing")) && subAlive(st("past_due")) && !subAlive(st("canceled")) && !subAlive(st("unpaid")) && !subAlive(st("incomplete")) && !subAlive(null), "使える契約：active・trialing・past_due（取り直しのあいだ）");
ok(subEnded(null) && subEnded(st("canceled")) && subEnded(st("unpaid")) && subEnded(st("incomplete_expired")) && !subEnded(st("active")) && !subEnded(st("past_due")), "終わった契約");

// ---- 使えるか
ok(accessOf(rec({ sub: s1 }), NONE, NOW).via === "monthly" && accessOf(rec({ sub: { ...s1, plan: "family" } }), NONE, NOW).via === "family", "月払い・家族プランで使える");
const canceled = accessOf(rec({ sub: { ...st("canceled"), periodEnd: new Date(NOW - DAY).toISOString() } }), NONE, NOW);
ok(!canceled.ok && canceled.keepUntil === new Date(NOW - DAY + PLUS.keepDays * DAY).toISOString(), "契約が終わったら使えない。記録は90日とっておく");
const y1 = extendPass(rec(), "year", PLUS.yearDays, NOW);
ok(y1.passKind === "year" && y1.passEnds === new Date(NOW + 365 * DAY).toISOString() && accessOf(y1, NONE, NOW).via === "year", "1年パス：きょうから365日");
const y2 = extendPass(y1, "year", PLUS.yearDays, NOW + 10 * DAY);
ok(y2.passEnds === new Date(NOW + 730 * DAY).toISOString(), "1年パスを重ねて買うと、いまの終わりから足す");
ok(extendPass(rec({ passEnds: new Date(NOW - 5 * DAY).toISOString(), passKind: "year" }), "year", 365, NOW).passEnds === new Date(NOW + 365 * DAY).toISOString(), "切れたあとに買うと、きょうから");
ok(accessOf(rec({ sub: s1, passEnds: y1.passEnds, passKind: "year", trialEnds: new Date(NOW + DAY).toISOString() }), NONE, NOW).via === "monthly", "月払いがあるあいだは、月払いとして出す");
ok(accessOf(rec({ trialEnds: new Date(NOW + DAY).toISOString() }), NONE, NOW).via === "trial" && !accessOf(rec({ trialEnds: new Date(NOW - DAY).toISOString() }), NONE, NOW).ok, "お試し：期限まで");

// ---- メールの文
const key = "k".repeat(32);
const mails = [welcomeMail("monthly", s1, key), welcomeMail("family", { ...s1, plan: "family" }, key), yearMail(y1.passEnds!, key), noticeMail("past_due", s1, key), noticeMail("ended", st("canceled"), key), noticeMail("cancel", { ...s1, cancelAtPeriodEnd: true }, key), noticeMail("resume", s1, key), linkMail(key)];
ok(manageUrl(key) === `https://app.bluespring.co.jp/plus/hogosha/k/${key}`, "設定ページのリンク");
for (const m of mails) {
  const t = `${m.subject}\n${m.text}`;
  ok(m.subject.startsWith("【アオハル プラスルーム】"), `件名は【アオハル プラスルーム】から：${m.subject}`);
  ok(t.includes(manageUrl(key)) && t.includes("/legal/tokushoho") && t.includes("株式会社ブルースプリング") && t.includes(PLUS.replyTo), `設定ページ・特商法・会社名・問い合わせ先が入っている：${m.subject}`);
  ok(!/undefined|null|NaN|Invalid/.test(t), `こわれた言葉が入っていない：${m.subject}`);
  ok(!/No\.?1|ナンバーワン|合格率|成績が上が|最短|最速|塾|偏差値|必ず/.test(t), `書かない言葉が入っていない：${m.subject}`);
}
ok(mails[0].text.includes("月500円（税込）") && mails[0].text.includes("毎月、自動で更新") && mails[0].text.includes("解約：いつでも") && mails[0].text.includes("日割りの返金は、ありません") && mails[0].text.includes("2027年2月9日"), "月払いの控え：値段・自動の更新・解約・返金・次のお支払いの日");
ok(mails[1].text.includes("月800円（税込）") && mails[1].text.includes("きょうだい用のコード") && mails[1].text.includes("4人まで"), "家族プランの控え");
ok(mails[2].text.includes("5,000円（税込・1年ぶん）") && mails[2].text.includes("自動では更新しません") && mails[2].text.includes("2028年1月10日まで"), "1年パスの控え：値段・更新なし・使える期間");
ok(mails[5].text.includes("2027年2月9日まで") && mails[5].text.includes("そのあとのお支払いは、ありません") && mails[6].text.includes("次のお支払いは2027年2月9日"), "解約・取り消しのお知らせ");
ok(!welcomeMail("monthly", s1, undefined).text.includes("/k/") && welcomeMail("monthly", { ...s1, periodEnd: null }, key).text.includes("毎月、自動で更新します。"), "鍵や次の日が無くても、文がこわれない");
ok(maskMail("parent@example.com") === "p***@example.com" && maskMail(undefined) === "" && maskMail("x") === "", "メールアドレスを伏せる");

if (errors.length) {
  console.error(`✗ ${errors.length}件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 問題ありません（${planPrice("monthly")}／家族 ${planPrice("family")}／1年パス ${planPrice("year")}／メール ${mails.length}種類）`);
