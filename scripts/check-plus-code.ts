// プラスルームのコード（lib/plus/codes.ts・code-core.ts）の点検。にせの保存先で、コードを入れる処理をそのまま動かす。
//   npx tsx scripts/check-plus-code.ts
import { ensureFamilyCodeWith, redeemWith, resetFamilyWith, type CodeIO } from "../lib/plus/code-core";
import { ADMIN_KINDS, CODE_MESSAGE, FAMILY_EXTRA, checkCode, isPlusCode, newPlusCode, normalizePlusCode, shogakuStock, type PlusCode } from "../lib/plus/codes";
import { PLUS } from "../lib/plus/config";
import { accessOf, familyCovers, type PlusContext, type PlusRecord, type PlusSub } from "../lib/plus/rules";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const DAY = 86_400_000;
const T0 = Date.parse("2027-01-10T10:00:00+09:00");
const iso = (t: number) => new Date(t).toISOString();

function world() {
  const codes = new Map<string, PlusCode>();
  const recs = new Map<string, PlusRecord>();
  const once = new Set<string>();
  let now = T0;
  let n = 0;
  const io: CodeIO = {
    now: () => now,
    getCode: async (c) => (codes.has(c) ? structuredClone(codes.get(c)!) : null),
    saveCode: async (c) => void codes.set(c.code, structuredClone(c)),
    freshCode: async () => `PLUS-FAM${"ABCDEFGH"[n++ % 8]}-TEST`,
    getPlus: async (id) => (recs.has(id) ? structuredClone(recs.get(id)!) : null),
    savePlus: async (r) => void recs.set(r.userId, structuredClone(r)),
    claimOnce: async (name) => (once.has(name) ? false : (once.add(name), true)),
  };
  return { io, codes, recs, tick: (ms: number) => void (now += ms), now: () => now };
}
const sub = (plan: "monthly" | "family", p: Partial<PlusSub> = {}): PlusSub => ({ status: "active", subId: `sub_${plan}`, customerId: "cus_1", plan, periodEnd: iso(T0 + 20 * DAY), cancelAtPeriodEnd: false, ...p });
const rec = (userId: string, p: Partial<PlusRecord> = {}): PlusRecord => ({ userId, createdAt: iso(T0 - DAY), trialEnds: null, passEnds: null, passKind: null, sub: null, ...p });
const code = (p: Partial<PlusCode> & { code: string }): PlusCode => ({ kind: "shogaku", days: 365, max: 2, users: [], note: "", createdAt: iso(T0 - DAY), expiresAt: null, ...p });
const none: PlusContext = { planActive: false, seat: false, courseEnds: null };
/** lib/plus/access.ts と同じ決め方で、その人が使えるかを見る */
async function access(w: ReturnType<typeof world>, userId: string) {
  const r = await w.io.getPlus(userId);
  const ctx: PlusContext = { ...none };
  if (r?.family) {
    const owner = await w.io.getPlus(r.family);
    ctx.family = owner?.sub ? { alive: familyCovers(owner, userId), endsAt: owner.sub.periodEnd } : null;
  }
  return accessOf(r, ctx, w.now());
}

async function main() {
  // ---- 形
  ok(normalizePlusCode("plus-abcd-efgh") === "PLUS-ABCD-EFGH" && normalizePlusCode("  abcd efgh ") === "PLUS-ABCD-EFGH" && normalizePlusCode("ＰＬＵＳ－ＡＢＣＤ－ＥＦＧＨ") === "PLUS-ABCD-EFGH", "小文字・空白・全角のゆれを直す");
  ok(normalizePlusCode("PLUSABCD") === "PLUS-PLUS-ABCD" && normalizePlusCode("PLUS-PLUS-ABCD") === "PLUS-PLUS-ABCD", "うしろの8文字が PLUS で始まるコード");
  ok(normalizePlusCode("PLUS-ABC0-EFGH") === null && normalizePlusCode("PLUS-ABCI-EFGH") === null && normalizePlusCode("ABC") === null && normalizePlusCode(null) === null && normalizePlusCode("A".repeat(80)) === null && normalizePlusCode("JUKU-ABCD-EFGH") === null, "形が合わないものは受けない（0・O・1・I は無い。教室のコードは別もの）");
  let k = 0;
  const made = newPlusCode((n) => k++ % n);
  ok(isPlusCode(made) && made.length === 14, `新しいコードの形：${made}`);
  ok(FAMILY_EXTRA === PLUS.familyKids - 1 && ADMIN_KINDS.shogaku.days === 365 && ADMIN_KINDS.year.days === 365 && ADMIN_KINDS.otameshi.days === 60, "日数と、きょうだいの人数（申し込んだアカウントのほかに3人）");

  // ---- 奨学コード（2人まで・365日）
  {
    const w = world();
    await w.io.saveCode(code({ code: "PLUS-AAAA-AAAA" }));
    let r = await redeemWith(w.io, "a", "plus-aaaa-aaaa");
    ok(r.ok && !r.again && r.kind === "shogaku" && r.endsAt === iso(T0 + 365 * DAY), "奨学コード：入れた日から365日");
    const a = await access(w, "a");
    ok(a.ok && a.via === "code" && a.endsAt === iso(T0 + 365 * DAY), "奨学コードで使える（コード）");
    w.tick(3 * DAY);
    r = await redeemWith(w.io, "a", "PLUS-AAAA-AAAA");
    ok(r.ok && r.again && r.endsAt === iso(T0 + 365 * DAY) && (await w.io.getPlus("a"))!.passEnds === iso(T0 + 365 * DAY), "同じ人が2回入れても、期限は1回しかのびない");
    r = await redeemWith(w.io, "b", "PLUS-AAAA-AAAA");
    ok(r.ok && !r.again && r.endsAt === iso(T0 + 368 * DAY), "2人目：入れた日から365日");
    r = await redeemWith(w.io, "c", "PLUS-AAAA-AAAA");
    ok(!r.ok && r.reason === "full" && (await w.io.getPlus("c")) === null, "3人目：人数まで使われている（記録も作らない）");
    ok((await w.io.getCode("PLUS-AAAA-AAAA"))!.users.join() === "a,b", "入れた人の一覧");
    r = await redeemWith(w.io, "c", "PLUS-ZZZZ-ZZZZ");
    ok(!r.ok && r.reason === "not_found", "無いコード");
    r = await redeemWith(w.io, "c", "あいうえお");
    ok(!r.ok && r.reason === "not_found", "形のちがう入力");
  }
  // ---- 止めたコード・期限のすぎたコード・のばし方
  {
    const w = world();
    await w.io.saveCode(code({ code: "PLUS-BBBB-BBBB", kind: "otameshi", days: 60, max: 10, users: ["a"], off: true }));
    await w.io.saveCode(code({ code: "PLUS-CCCC-CCCC", kind: "otameshi", days: 60, max: 10, expiresAt: iso(T0 - 1) }));
    await w.io.saveCode(code({ code: "PLUS-DDDD-DDDD", kind: "otameshi", days: 60, max: 10, expiresAt: iso(T0 + DAY) }));
    await w.io.saveCode(code({ code: "PLUS-EEEE-EEEE", kind: "year", days: 365, max: 1 }));
    let r = await redeemWith(w.io, "b", "PLUS-BBBB-BBBB");
    ok(!r.ok && r.reason === "off", "止めたコードは、新しく入れられない");
    r = await redeemWith(w.io, "a", "PLUS-BBBB-BBBB");
    ok(r.ok && r.again, "止めたコードでも、もう入れた人は「入れてあります」");
    r = await redeemWith(w.io, "b", "PLUS-CCCC-CCCC");
    ok(!r.ok && r.reason === "expired", "入れられる期限をすぎたコード");
    r = await redeemWith(w.io, "b", "PLUS-DDDD-DDDD");
    ok(r.ok && r.endsAt === iso(T0 + 60 * DAY), "期限の前なら入れられる（お試しコード60日）");
    r = await redeemWith(w.io, "b", "PLUS-EEEE-EEEE");
    ok(r.ok && r.endsAt === iso(T0 + 425 * DAY) && (await w.io.getPlus("b"))!.passKind === "year", "期限が残っているときは、その終わりから足す（60日＋365日）");
    ok((await access(w, "b")).via === "year", "1年パスのコードは「1年パス」として出す");
    // お試し中の人が入れても、お試しの期限はそのまま
    await w.io.savePlus(rec("t", { trialEnds: iso(T0 + 5 * DAY) }));
    await w.io.saveCode(code({ code: "PLUS-FFFF-FFFF", kind: "shogaku", days: 365, max: 1 }));
    r = await redeemWith(w.io, "t", "PLUS-FFFF-FFFF");
    const t = (await w.io.getPlus("t"))!;
    ok(r.ok && t.trialEnds === iso(T0 + 5 * DAY) && t.passEnds === iso(T0 + 365 * DAY) && (await access(w, "t")).via === "code", "お試し中に入れる：コードの期限が付き、お試しの記録は残る");
  }
  // ---- きょうだい用のコード
  {
    const w = world();
    await w.io.savePlus(rec("owner", { sub: sub("family"), key: "k".repeat(32), mail: "p@example.com" }));
    await w.io.savePlus(rec("solo", { sub: sub("monthly", { subId: "sub_solo" }) }));
    let threw = false;
    await ensureFamilyCodeWith(w.io, "solo").catch(() => (threw = true));
    ok(threw, "月払い（家族プランでない）のアカウントは、きょうだい用のコードを出せない");
    const v1 = await ensureFamilyCodeWith(w.io, "owner");
    const v2 = await ensureFamilyCodeWith(w.io, "owner");
    ok(!!v1.code && v1.code === v2.code && v1.kids === 0 && v1.max === 3 && isPlusCode(v1.code), "きょうだい用のコード：1つの契約に1つ（何度出しても同じ）");
    const c1 = v1.code ?? "";
    const owner0 = (await w.io.getPlus("owner"))!;
    ok(owner0.key === "k".repeat(32) && owner0.mail === "p@example.com" && owner0.familyCode === v1.code, "コードを出しても、鍵と送り先は残る");
    let r = await redeemWith(w.io, "owner", c1);
    ok(!r.ok && r.reason === "own", "申し込んだアカウントが入れたとき");
    r = await redeemWith(w.io, "solo", c1);
    ok(!r.ok && r.reason === "paid", "自分で月払いをしているアカウントは、つながない");
    await w.io.savePlus(rec("k1", { trialEnds: iso(T0 + 3 * DAY) }));
    r = await redeemWith(w.io, "k1", c1);
    ok(r.ok && !r.again && r.kind === "family" && r.endsAt === iso(T0 + 20 * DAY), "きょうだい1人目");
    let a = await access(w, "k1");
    ok(a.ok && a.via === "family" && a.endsAt === iso(T0 + 20 * DAY), "きょうだいは、家族プランとして使える（お試しより先に見る）");
    r = await redeemWith(w.io, "k1", c1);
    ok(r.ok && r.again && (await w.io.getPlus("owner"))!.kids!.length === 1, "同じきょうだいが2回入れても、1人ぶん");
    for (const id of ["k2", "k3"]) ok((await redeemWith(w.io, id, c1)).ok, `きょうだい ${id}`);
    r = await redeemWith(w.io, "k4", c1);
    ok(!r.ok && r.reason === "full" && (await w.io.getPlus("k4")) === null, "4人目のきょうだい（合わせて5人目）は入れない");
    ok((await ensureFamilyCodeWith(w.io, "owner")).kids === 3, "つないである人数");
    // コードの側の「入れた人」の数えもれがあっても、契約の側の人数で止まる
    const c0 = (await w.io.getCode(c1))!;
    await w.io.saveCode({ ...c0, users: [] });
    r = await redeemWith(w.io, "k5", c1);
    ok(!r.ok && r.reason === "full" && (await w.io.getPlus("owner"))!.kids!.length === 3, "契約の側の人数（3人）で止まる");
    await w.io.saveCode(c0);
    ok((await access(w, "owner")).via === "family", "申し込んだアカウントは、家族プラン");
    // つないでいない人は、きょうだいの印だけでは使えない
    await w.io.savePlus(rec("fake", { family: "owner" }));
    ok(!(await access(w, "fake")).ok, "契約の側の一覧に入っていない人は、使えない");
    // 契約が終わると、きょうだいも使えなくなる。記録は90日とっておく
    const o = (await w.io.getPlus("owner"))!;
    await w.io.savePlus({ ...o, sub: { ...o.sub!, status: "canceled", periodEnd: iso(T0 + 20 * DAY) } });
    w.tick(21 * DAY);
    a = await access(w, "k2");
    ok(!a.ok && a.keepUntil === iso(T0 + 20 * DAY + PLUS.keepDays * DAY), "契約が終わったあと：きょうだいも使えない。記録は90日とっておく");
    r = await redeemWith(w.io, "k9", c1);
    ok(!r.ok && r.reason === "full", "人数まで使われているコードは、契約が終わっていても「人数まで」");
    // もう一度、家族プランになったら、そのまま使える
    await w.io.savePlus({ ...o, sub: { ...o.sub!, subId: "sub_new", status: "active", periodEnd: iso(T0 + 60 * DAY) } });
    ok((await access(w, "k2")).via === "family", "もう一度契約したら、つないであるきょうだいは、そのまま使える");
    // 外して、作り直す
    const v3 = await resetFamilyWith(w.io, "owner");
    ok(!!v3.code && v3.code !== v1.code && v3.kids === 0, "外して作り直す：新しいコード・0人");
    ok((await w.io.getPlus("k2"))!.family === undefined && !(await access(w, "k2")).ok, "外したきょうだいは、使えなくなる");
    r = await redeemWith(w.io, "k2", c1);
    ok(!r.ok && r.reason === "family_ended", "前のコードは、もう使えない（前に入れた人）");
    r = await redeemWith(w.io, "k8", c1);
    ok(!r.ok && r.reason === "off", "前のコードは、もう使えない（はじめての人）");
    r = await redeemWith(w.io, "k2", v3.code ?? "");
    ok(r.ok && (await access(w, "k2")).via === "family", "新しいコードで、つなぎ直せる");
    const o2 = (await w.io.getPlus("owner"))!;
    ok(o2.key === "k".repeat(32) && o2.mail === "p@example.com" && o2.sub?.subId === "sub_new", "作り直しても、鍵・送り先・契約は残る");
    // 月払いに変わった（家族プランでなくなった）ら、きょうだいは使えない
    await w.io.savePlus({ ...o2, kids: ["k2"], sub: { ...o2.sub!, plan: "monthly" } });
    ok(!(await access(w, "k2")).ok, "家族プランでなくなったら、きょうだいは使えない");
  }
  // ---- 契約が終わった家族のコード（まだ人数に空きがある）
  {
    const w = world();
    await w.io.savePlus(rec("owner", { sub: sub("family") }));
    const v = await ensureFamilyCodeWith(w.io, "owner");
    ok((await redeemWith(w.io, "k1", v.code ?? "")).ok, "きょうだい1人目");
    const o = (await w.io.getPlus("owner"))!;
    await w.io.savePlus({ ...o, sub: { ...o.sub!, status: "canceled" } });
    const r = await redeemWith(w.io, "k2", v.code ?? "");
    ok(!r.ok && r.reason === "family_ended" && (await w.io.getPlus("k2")) === null, "契約が終わったコードは入れられない（記録も作らない）");
    const again = await redeemWith(w.io, "k1", v.code ?? "");
    ok(!again.ok && again.reason === "family_ended", "もう入れた人も、契約が終わっていれば「いまは使えません」");
    // 支払いの取り直し中（past_due）は、まだ使える
    await w.io.savePlus({ ...o, sub: { ...o.sub!, status: "past_due" } });
    ok((await access(w, "k1")).via === "family", "お支払いの取り直し中は、きょうだいも使える");
  }
  // ---- 入れられるかの判定だけ
  ok(checkCode(null, "a", T0).ok === false, "コードが無い");
  ok(JSON.stringify(checkCode(code({ code: "PLUS-AAAA-AAAA", max: 1, users: ["a"] }), "a", T0)) === JSON.stringify({ ok: true, again: true }), "満員でも、もう入れた人は again");

  // ---- 奨学コードの在庫
  const stock = shogakuStock(5, [code({ code: "PLUS-AAAA-AAAA", max: 2 }), code({ code: "PLUS-BBBB-BBBB", max: 10, users: ["x"], off: true }), code({ code: "PLUS-CCCC-CCCC", kind: "otameshi", max: 50 })]);
  ok(stock.sold === 5 && stock.issued === 3 && stock.left === 2, `奨学コードの在庫：売れた1年パス − 出した席（止めたコードは使われた分だけ）：${JSON.stringify(stock)}`);

  // ---- 生徒の画面に出す言葉：値段・申し込み・書かない言葉が入っていない
  for (const [k2, m] of Object.entries(CODE_MESSAGE)) ok(!/円|料金|申し込|支払|購入|No\.?1|合格|成績|最短|最速/.test(m) && m.length > 8, `生徒の画面の言葉に、値段や申し込みのことが入っていないか：${k2}`);

  if (errors.length) {
    console.error(`✗ ${errors.length}件`);
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`✓ 問題ありません（コードの形 ${made}／奨学365日・お試し60日・1年パス365日／きょうだいは申し込んだアカウントのほかに${FAMILY_EXTRA}人）`);
}
void main();
