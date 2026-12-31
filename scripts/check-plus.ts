// アオハル プラスルームの「使えるか」の決まり（lib/plus/rules.ts）の点検。
//   npx tsx scripts/check-plus.ts
import { PLUS, PLUS_AI } from "../lib/plus/config";
import { accessOf, extendPass, subAlive, trialEndsFor, untilLabel, viaLabel, type PlusContext, type PlusRecord, type PlusSub } from "../lib/plus/rules";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const DAY = 86_400_000;
const NOW = Date.parse("2027-01-10T12:00:00+09:00");
const iso = (t: number) => new Date(t).toISOString();
const none: PlusContext = { planActive: false, seat: false, courseEnds: null };
const rec = (p: Partial<PlusRecord> = {}): PlusRecord => ({ userId: "u1", createdAt: iso(NOW - DAY), trialEnds: null, passEnds: null, passKind: null, sub: null, ...p });
const sub = (p: Partial<PlusSub> = {}): PlusSub => ({ status: "active", subId: "sub_1", customerId: "cus_1", plan: "monthly", periodEnd: iso(NOW + 20 * DAY), cancelAtPeriodEnd: false, ...p });

// --- 値段と決まり（決定と食いちがっていないか）
ok(PLUS.price.monthly === 500 && PLUS.price.family === 800 && PLUS.price.year === 5000, "値段が、決定（月500円・家族800円・1年5,000円）とちがう");
ok(PLUS.price.year === PLUS.price.monthly * 10, "1年パスは、月払いの10か月ぶん（2か月ぶん安い）");
ok(PLUS.familyKids === 4 && PLUS.trialDays === 30 && PLUS.keepDays === 90, "家族4人まで・お試し30日・記録をとっておく90日");
ok(PLUS_AI.guest.daily === 5 && PLUS_AI.plus.daily === 10 && PLUS_AI.plus.oshieruDaily === 3 && PLUS_AI.plus.monthlyCap === 120 && PLUS_AI.plus.rejudgeMonthly === 5, "AIの回数が、決定とちがう");
ok(Date.parse(`${PLUS.wipeFrom}T00:00:00+09:00`) - Date.parse(`${PLUS.launchDay}T00:00:00+09:00`) >= PLUS.noticeDays * DAY, "無料の記録を止める日は、公開の日から予告の日数（2週間）より先でなければならない");

// --- 記録がない人
let a = accessOf(null, none, NOW);
ok(!a.ok && a.via === null && a.canStartTrial && a.keepUntil === null, "記録がない人：使えない・お試しを始められる・とっておく記録なし");

// --- お試し
a = accessOf(rec({ trialEnds: iso(NOW + 5 * DAY) }), none, NOW);
ok(a.ok && a.via === "trial" && !a.canStartTrial && a.endsAt === iso(NOW + 5 * DAY), "お試し中");
a = accessOf(rec({ trialEnds: iso(NOW - 3 * DAY) }), none, NOW);
ok(!a.ok && !a.canStartTrial && a.keepUntil === iso(NOW - 3 * DAY + 90 * DAY), "お試しが終わった人：使えない・もう一度は始められない・90日とっておく");
a = accessOf(rec({ trialEnds: iso(NOW) }), none, NOW);
ok(!a.ok, "お試しの終わりの時刻ちょうどは、もう使えない");

// --- お試しの終わりの決め方
const launch = Date.parse(`${PLUS.launchDay}T00:00:00+09:00`);
ok(trialEndsFor(launch - DAY, launch + DAY) === iso(Date.parse(PLUS.existingTrialEnds)), "公開の前から登録していた人は、2027-03-31 まで");
ok(trialEndsFor(launch + DAY, launch + 2 * DAY) === iso(launch + 2 * DAY + 30 * DAY), "公開のあとに登録した人は、始めた時刻から30日");
const late = Date.parse("2027-03-20T00:00:00+09:00");
ok(trialEndsFor(launch - DAY, late) === iso(late + 30 * DAY), "前から登録していた人が3月20日に始めたら、30日のほうが長い");
ok(trialEndsFor(NaN, NOW) === iso(NOW + 30 * DAY), "登録の時刻がわからないときは、ふつうの30日");

// --- 月払い
ok(subAlive(sub()) && subAlive(sub({ status: "trialing" })) && subAlive(sub({ status: "past_due" })), "月払い：active・trialing・past_due は使える");
ok(!subAlive(sub({ status: "canceled" })) && !subAlive(sub({ status: "unpaid" })) && !subAlive(sub({ status: "incomplete" })) && !subAlive(null), "月払い：canceled・unpaid・incomplete は使えない");
a = accessOf(rec({ sub: sub({ plan: "family" }), trialEnds: iso(NOW + DAY) }), none, NOW);
ok(a.ok && a.via === "family" && a.endsAt === iso(NOW + 20 * DAY), "月払い（家族）が、お試しより先に見える");
a = accessOf(rec({ sub: sub({ status: "canceled", periodEnd: iso(NOW - DAY) }), trialEnds: iso(NOW - 40 * DAY) }), none, NOW);
ok(!a.ok && a.keepUntil === iso(NOW - DAY + 90 * DAY), "解約して期間が終わった人：さいごの期限から90日とっておく");

// --- 1年パス・コード
a = accessOf(rec({ passEnds: iso(NOW + 100 * DAY), passKind: "year" }), none, NOW);
ok(a.ok && a.via === "year", "1年パス");
a = accessOf(rec({ passEnds: iso(NOW + 100 * DAY), passKind: "shogaku" }), none, NOW);
ok(a.ok && a.via === "code", "奨学コード");
let r = extendPass(rec(), "year", 365, NOW);
ok(r.passEnds === iso(NOW + 365 * DAY) && r.passKind === "year", "1年パス：きょうから365日");
r = extendPass(rec({ passEnds: iso(NOW + 10 * DAY), passKind: "otameshi" }), "year", 365, NOW);
ok(r.passEnds === iso(NOW + 375 * DAY), "期限が残っている人が1年パスを買うと、残りの終わりから365日");
r = extendPass(rec({ passEnds: iso(NOW - 10 * DAY), passKind: "otameshi" }), "shogaku", 365, NOW);
ok(r.passEnds === iso(NOW + 365 * DAY), "期限が切れている人は、きょうから365日");

// --- ほかの契約
ok(accessOf(null, { ...none, seat: true }, NOW).via === "team", "教室のコードの席");
ok(accessOf(null, { ...none, planActive: true }, NOW).via === "plan", "Pro・受験シーズンパス");
a = accessOf(null, { ...none, courseEnds: iso(NOW + 30 * DAY) }, NOW);
ok(a.ok && a.via === "course" && a.endsAt === iso(NOW + 30 * DAY), "直前コースを買った人は、その期限まで");
a = accessOf(rec({ trialEnds: iso(NOW - 50 * DAY) }), { ...none, courseEnds: iso(NOW - DAY) }, NOW);
ok(!a.ok && a.keepUntil === iso(NOW - DAY + 90 * DAY), "直前コースの期限が切れた人：いちばん新しい期限から90日");
ok(accessOf(rec({ trialEnds: iso(NOW + DAY) }), { ...none, seat: true }, NOW).via === "team", "教室の席のほうが、お試しより先に見える");

// --- 画面の言葉
ok(untilLabel("2027-01-30T14:59:59.000Z") === "2027年1月30日まで", `untilLabel（日本時間の23:59）：${untilLabel("2027-01-30T14:59:59.000Z")}`);
ok(untilLabel("2027-01-30T15:00:00.000Z") === "2027年1月31日まで", "untilLabel（日本時間の0:00は、次の日）");
ok(untilLabel(null) === "" && viaLabel("trial") === "お試し" && viaLabel(null) === "", "untilLabel・viaLabel の空のとき");

// --- 期限のある道が重なっているとき：いちばん長く使えるものを出す（2026-12-31。本番で、お試し中に1日ぶんのコードを入れたら「いつまで」が短く見えた）
a = accessOf(rec({ trialEnds: iso(NOW + 80 * DAY), passEnds: iso(NOW + DAY), passKind: "otameshi" }), none, NOW);
ok(a.ok && a.via === "trial" && a.endsAt === iso(NOW + 80 * DAY), "お試しのほうが長いときは、お試しとして出す");
a = accessOf(rec({ trialEnds: iso(NOW + 5 * DAY), passEnds: iso(NOW + 60 * DAY), passKind: "otameshi" }), none, NOW);
ok(a.ok && a.via === "code" && a.endsAt === iso(NOW + 60 * DAY), "コードのほうが長いときは、コードとして出す");
a = accessOf(rec({ trialEnds: iso(NOW + 5 * DAY) }), { ...none, courseEnds: iso(NOW + 10 * DAY) }, NOW);
ok(a.ok && a.via === "course" && a.endsAt === iso(NOW + 10 * DAY), "直前コースのほうが長いとき");
a = accessOf(rec({ passEnds: iso(NOW + 300 * DAY), passKind: "year" }), { ...none, seat: true }, NOW);
ok(a.ok && a.via === "team" && a.endsAt === null, "教室の席があるあいだは、教室のコードとして出す");
a = accessOf(rec({ trialEnds: iso(NOW - DAY), passEnds: iso(NOW + DAY), passKind: "shogaku" }), none, NOW);
ok(a.ok && a.via === "code", "お試しが終わっていても、コードの期限まで使える");

if (errors.length) {
  console.error(`✗ ${errors.length}件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 問題ありません（月${PLUS.price.monthly}円・家族${PLUS.price.family}円・1年${PLUS.price.year}円／お試し${PLUS.trialDays}日／公開の日 ${PLUS.launchDay}／無料の記録を止める日 ${PLUS.wipeFrom}）`);
