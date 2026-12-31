// プラスルームの「保護者の方のメールアドレスの登録」（lib/plus/parent-mail.ts・parent-mail-core.ts）の点検。にせの入れ物で、登録・確かめ・消す・お知らせを、そのまま動かす。
//   npx tsx scripts/check-plus-mail.ts
import { PLUS } from "../lib/plus/config";
import type { Mail } from "../lib/plus/mail";
import { MAILREG, MAIL_ITEMS, checkMailInput, confirmMail, confirmUrl, isToken, newsDue, newsWindow, registeredMail, reqAlive, trialEndedMail, trialEndingMail, type MailReq } from "../lib/plus/parent-mail";
import { confirmMailWith, dropMailWith, pendingWith, requestMailWith, runNewsWith, type MailIO } from "../lib/plus/parent-mail-core";
import type { PlusAccess, PlusRecord, PlusSub } from "../lib/plus/rules";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const DAY = 86_400_000;
const at = (d: string, hm: string) => Date.parse(`${d}T${hm}:00+09:00`);
const iso = (t: number) => new Date(t).toISOString();
const T0 = at("2027-01-10", "12:00");
type Acc = Pick<PlusAccess, "ok" | "via" | "endsAt" | "keepUntil">;
const sub = (p: Partial<PlusSub> = {}): PlusSub => ({ status: "active", subId: "sub_1", customerId: "cus_1", plan: "monthly", periodEnd: iso(T0 + 20 * DAY), cancelAtPeriodEnd: false, ...p });
const rec = (userId: string, p: Partial<PlusRecord> = {}): PlusRecord => ({ userId, createdAt: iso(T0 - 30 * DAY), trialEnds: null, passEnds: null, passKind: null, sub: null, ...p });
const trialAcc = (endsAt: number): Acc => ({ ok: true, via: "trial", endsAt: iso(endsAt), keepUntil: null });
const NONE: Acc = { ok: false, via: null, endsAt: null, keepUntil: null };

function world() {
  const plus = new Map<string, PlusRecord>();
  const keys = new Map<string, string>();
  const mails = new Set<string>();
  const access = new Map<string, Acc>();
  const reqs = new Map<string, MailReq>();
  const counts = new Map<string, number>();
  const once = new Set<string>();
  const flags = new Map<string, string>();
  const sent: { to: string; mail: Mail }[] = [];
  const fail = { send: false };
  const calls = { purge: 0, mailUsers: 0 };
  let n = 0;
  const io: MailIO = {
    plus: async (id) => (plus.has(id) ? structuredClone(plus.get(id)!) : null),
    register: async (r) => {
      plus.set(r.userId, structuredClone(r));
      if (r.key) keys.set(r.key, r.userId);
      if (r.mail) mails.add(r.userId);
    },
    save: async (r) => void plus.set(r.userId, structuredClone(r)),
    dropKey: async (k) => void keys.delete(k),
    access: async (id) => access.get(id) ?? NONE,
    getReq: async (t) => (reqs.has(t) ? structuredClone(reqs.get(t)!) : null),
    putReq: async (t, r) => void reqs.set(t, structuredClone(r)),
    delReq: async (t) => void reqs.delete(t),
    bump: async (name) => {
      const v = (counts.get(name) ?? 0) + 1;
      counts.set(name, v);
      return v;
    },
    send: async (to, mail) => {
      if (fail.send) return false;
      sent.push({ to, mail });
      return true;
    },
    claim: async (name) => (once.has(name) ? false : (once.add(name), true)),
    release: async (name) => void once.delete(name),
    newToken: () => `tok${String(++n).padStart(3, "0")}${"t".repeat(26)}`,
    newKey: () => `key${String(++n).padStart(3, "0")}${"k".repeat(26)}`,
    mailUsers: async () => (calls.mailUsers++, [...mails]),
    getFlag: async (name) => flags.get(name) ?? null,
    setFlag: async (name, value) => void flags.set(name, value),
    purgeReqs: async (before) => {
      calls.purge++;
      for (const [t, r] of reqs) if (Date.parse(r.at) < before) reqs.delete(t);
    },
  };
  return { io, plus, keys, mails, access, reqs, counts, once, flags, sent, fail, calls };
}
const tokenIn = (m: Mail) => m.text.match(/\/plus\/hogosha\/m\/([A-Za-z0-9_-]+)/)?.[1] ?? "";

async function main() {
  // ---- 入力の検証
  ok(checkMailInput("  a@example.com ").ok === true && checkMailInput("").ok === false && checkMailInput("a@b").ok === false && checkMailInput("a b@example.com").ok === false && checkMailInput(123).ok === false, "アドレスの形");
  ok(isToken("t".repeat(32)) && !isToken("short") && !isToken("a/b" + "t".repeat(30)) && !isToken(null), "あいことばの形");
  ok(confirmUrl("abc") === `${PLUS.site}/plus/hogosha/m/abc`, "確認のリンク");

  // ---- 確認のメールを送る → まだ登録しない
  {
    const w = world();
    w.plus.set("kid", rec("kid", { trialEnds: iso(T0 + 20 * DAY) }));
    w.access.set("kid", trialAcc(T0 + 20 * DAY));
    let r = await requestMailWith(w.io, "kid", "parent@example.com", false, T0);
    ok(!r.ok && w.sent.length === 0, "チェックが無ければ、送らない");
    r = await requestMailWith(w.io, "kid", "parent@", true, T0);
    ok(!r.ok && w.sent.length === 0, "アドレスの形がちがえば、送らない");
    r = await requestMailWith(w.io, "kid", " parent@example.com ", true, T0);
    const tok = tokenIn(w.sent[0]?.mail ?? { subject: "", text: "" });
    ok(r.ok && !r.already && w.sent.length === 1 && w.sent[0].to === "parent@example.com" && w.sent[0].mail.subject.includes("まだ、登録は終わっていません") && isToken(tok), "確認のメールが、入れたアドレスに届く");
    ok(!w.plus.get("kid")!.mail && !w.plus.get("kid")!.key && w.mails.size === 0 && w.reqs.get(tok)?.mail === "parent@example.com", "確認のメールを送っただけでは、登録しない");
    ok(!w.sent[0].mail.text.includes("/plus/hogosha/k/") && w.sent[0].mail.text.includes("登録はされず") && MAIL_ITEMS.every((x) => w.sent[0].mail.text.includes(x)), "確認のメールの文（設定ページのリンクは無い・届くものが書いてある）");

    // リンクを開いただけ（確かめ待ちを読む）では、登録しない
    const p1 = await pendingWith(w.io, tok, T0 + 60_000);
    ok(p1?.mail === "parent@example.com" && !w.plus.get("kid")!.mail, "リンクを開いただけでは、登録しない");
    ok((await pendingWith(w.io, "x".repeat(32), T0)) === null && (await pendingWith(w.io, tok, T0 + 8 * DAY)) === null && (await pendingWith(w.io, undefined, T0)) === null, "知らないあいことば・7日をすぎたものは、使えない");

    // 「登録する」
    const c = await confirmMailWith(w.io, tok, T0 + 120_000);
    const saved = w.plus.get("kid")!;
    ok(c.ok && saved.mail === "parent@example.com" && !!saved.key && saved.mailBy === "form" && saved.mailAt === iso(T0 + 120_000) && saved.trialEnds === iso(T0 + 20 * DAY), "登録が終わる（送り先・鍵・受け取り方・時刻。ほかの記録は、そのまま）");
    ok(w.keys.get(saved.key!) === "kid" && w.mails.has("kid") && !w.reqs.has(tok), "鍵と一覧に入り、確かめ待ちは消える");
    ok(w.sent.length === 2 && w.sent[1].to === "parent@example.com" && w.sent[1].mail.subject.includes("登録しました") && w.sent[1].mail.text.includes(`/plus/hogosha/k/${saved.key}`), "「登録しました」のメールに、設定ページのリンクが入る");
    const again = await confirmMailWith(w.io, tok, T0 + 180_000);
    ok(!again.ok && w.sent.length === 2, "同じリンクは、2回は使えない");

    // もう同じアドレスで登録してある → 設定ページのリンクを送り直す（1時間に1回）
    r = await requestMailWith(w.io, "kid", "PARENT@example.com", true, T0 + 200_000);
    ok(r.ok && r.already && w.sent.length === 3 && w.sent[2].mail.subject.includes("設定ページのリンク") && w.reqs.size === 0, "登録ずみのアドレスには、設定ページのリンクを送り直す");
    r = await requestMailWith(w.io, "kid", "parent@example.com", true, T0 + 300_000);
    ok(r.ok && r.already && w.sent.length === 3, "送り直しは、1時間に1回まで");

    // ほかのアドレスに変える → 前のアドレスにも1通
    r = await requestMailWith(w.io, "kid", "new@example.com", true, T0 + 400_000);
    const tok2 = tokenIn(w.sent[3].mail);
    const c2 = await confirmMailWith(w.io, tok2, T0 + 500_000);
    ok(c2.ok && w.plus.get("kid")!.mail === "new@example.com" && w.plus.get("kid")!.key === saved.key, "ほかのアドレスに変えられる（鍵は、そのまま）");
    ok(w.sent.some((s) => s.to === "parent@example.com" && s.mail.subject.includes("送り先のメールアドレスが変わりました")), "前のアドレスに、変わったことを知らせる");
  }
  // ---- 使えていないアカウント・上限
  {
    const w = world();
    let r = await requestMailWith(w.io, "gone", "p@example.com", true, T0);
    ok(!r.ok && r.status === 403 && w.sent.length === 0, "プラスルームを使えていないアカウントは、登録できない");
    w.access.set("u", trialAcc(T0 + 5 * DAY));
    for (let i = 0; i < MAILREG.perDay; i++) r = await requestMailWith(w.io, "u", `p${i}@example.com`, true, T0 + i * 1000);
    ok(r.ok && w.sent.length === MAILREG.perDay, "1日の数までは、送れる");
    r = await requestMailWith(w.io, "u", "p9@example.com", true, T0 + 9000);
    ok(!r.ok && r.status === 429 && w.sent.length === MAILREG.perDay, "1日の数をこえたら、送らない");
    r = await requestMailWith(w.io, "u", "p9@example.com", true, T0 + DAY);
    ok(r.ok, "次の日は、送れる");
    // 記録の無いアカウント（教室の席・ほかのプランで使えている人）でも、登録できる
    const w2 = world();
    w2.access.set("seat", { ok: true, via: "team", endsAt: null, keepUntil: null });
    await requestMailWith(w2.io, "seat", "p@example.com", true, T0);
    const c = await confirmMailWith(w2.io, tokenIn(w2.sent[0].mail), T0 + 1000);
    ok(c.ok && w2.plus.get("seat")?.mail === "p@example.com" && w2.plus.get("seat")?.trialEnds === null, "記録の無いアカウントでも、登録できる");
    // サイトぜんたいの上限
    const w3 = world();
    w3.counts.set(`mailreq_all:2027-01-10`, MAILREG.allPerDay);
    w3.access.set("u", trialAcc(T0 + 5 * DAY));
    r = await requestMailWith(w3.io, "u", "p@example.com", true, T0);
    ok(!r.ok && r.status === 429 && w3.sent.length === 0, "サイトぜんたいの1日の数をこえたら、送らない");
    // 送れなかったとき
    const w4 = world();
    w4.access.set("u", trialAcc(T0 + 5 * DAY));
    w4.fail.send = true;
    r = await requestMailWith(w4.io, "u", "p@example.com", true, T0);
    ok(!r.ok && w4.reqs.size === 0, "確認のメールを送れなかったときは、確かめ待ちを残さない");
  }
  // ---- 登録を消す
  {
    const w = world();
    const key = "k".repeat(32);
    w.plus.set("a", rec("a", { trialEnds: iso(T0 + DAY), key, mail: "p@example.com", mailBy: "form", mailAt: iso(T0), reportOff: true, newsOff: true }));
    w.keys.set(key, "a");
    let d = await dropMailWith(w.io, w.plus.get("a")!, T0);
    const a = w.plus.get("a")!;
    ok(d.ok && !a.mail && !a.key && !a.mailBy && !a.mailAt && !a.reportOff && !a.newsOff && a.trialEnds === iso(T0 + DAY) && !w.keys.has(key), "登録を消すと、送り先・鍵が消える（ほかの記録は、そのまま）");
    w.plus.set("b", rec("b", { sub: sub(), key, mail: "p@example.com" }));
    d = await dropMailWith(w.io, w.plus.get("b")!, T0);
    ok(!d.ok && w.plus.get("b")!.mail === "p@example.com", "月払いが続いているあいだは、消せない");
    w.plus.set("c", rec("c", { passKind: "year", passEnds: iso(T0 + DAY), key, mail: "p@example.com" }));
    d = await dropMailWith(w.io, w.plus.get("c")!, T0);
    ok(!d.ok, "1年パスの期間のあいだは、消せない");
    w.plus.set("e", rec("e", { sub: sub({ status: "canceled" }), passKind: "year", passEnds: iso(T0 - DAY), key, mail: "p@example.com" }));
    d = await dropMailWith(w.io, w.plus.get("e")!, T0);
    ok(d.ok, "お申し込みが終わっていれば、消せる");
  }
  // ---- どのお知らせを送るか
  {
    const key = "k".repeat(32);
    const r = rec("a", { trialEnds: iso(T0 + 6 * DAY), key, mail: "p@example.com" });
    ok(newsDue(r, trialAcc(T0 + 6 * DAY), T0)?.kind === "ending" && newsDue(r, trialAcc(T0 + 7 * DAY), T0)?.kind === "ending", "お試しの終わりまで7日以内：ご案内");
    ok(newsDue(r, trialAcc(T0 + 8 * DAY), T0) === null, "8日前は、まだ送らない");
    ok(newsDue(r, { ok: true, via: "monthly", endsAt: iso(T0 + 3 * DAY), keepUntil: null }, T0) === null && newsDue(r, { ok: true, via: "code", endsAt: iso(T0 + 3 * DAY), keepUntil: null }, T0) === null, "お試しのほかの道で使えている人には、送らない");
    ok(newsDue({ ...r, newsOff: true }, trialAcc(T0 + 3 * DAY), T0) === null && newsDue(rec("a", { trialEnds: iso(T0 + 3 * DAY) }), trialAcc(T0 + 3 * DAY), T0) === null && newsDue(null, trialAcc(T0 + 3 * DAY), T0) === null, "止めている人・送り先の無い人には、送らない");
    const ended = rec("a", { trialEnds: iso(T0 - DAY), key, mail: "p@example.com" });
    const keep = (endMs: number): Acc => ({ ok: false, via: null, endsAt: null, keepUntil: iso(endMs + PLUS.keepDays * DAY) });
    ok(newsDue(ended, keep(T0 - DAY), T0)?.kind === "ended", "お試しが終わって3日以内：終わったお知らせ");
    ok(newsDue(rec("a", { trialEnds: iso(T0 - 4 * DAY), key, mail: "p@example.com" }), keep(T0 - 4 * DAY), T0) === null, "4日たったら、送らない");
    ok(newsDue(rec("a", { trialEnds: iso(T0 - DAY), key, mail: "p@example.com", sub: sub({ status: "canceled", periodEnd: iso(T0 - 3600_000) }) }), keep(T0 - 3600_000), T0) === null, "さいごに使えていたのが月払いの人には、お試しのお知らせを送らない");
    ok(newsDue(r, trialAcc(T0 + 6 * DAY), T0)!.mark !== newsDue(ended, keep(T0 - DAY), T0)!.mark, "印は、お知らせごとにちがう");
  }
  // ---- お知らせを送る時間と、1回だけ
  ok(newsWindow(at("2027-01-10", "09:59")) === null && newsWindow(at("2027-01-10", "10:00")) === "2027-01-10" && newsWindow(at("2027-01-10", "17:59")) === "2027-01-10" && newsWindow(at("2027-01-10", "18:00")) === null && newsWindow(at("2027-01-10", "23:30")) === null && newsWindow(at("2027-01-11", "03:00")) === null, "お知らせは、朝10時〜夕方6時だけ");
  {
    const w = world();
    const key = "k".repeat(32);
    w.plus.set("a", rec("a", { trialEnds: iso(T0 + 5 * DAY), key, mail: "p@example.com", mailBy: "form" }));
    w.mails.add("a");
    w.access.set("a", trialAcc(T0 + 5 * DAY));
    w.plus.set("b", rec("b", { sub: sub(), key: "j".repeat(32), mail: "q@example.com" }));
    w.mails.add("b");
    w.access.set("b", { ok: true, via: "monthly", endsAt: iso(T0 + 20 * DAY), keepUntil: null });
    w.reqs.set("old" + "t".repeat(29), { userId: "x", mail: "old@example.com", at: iso(T0 - 9 * DAY) });
    w.reqs.set("new" + "t".repeat(29), { userId: "x", mail: "new@example.com", at: iso(T0 - DAY) });
    let r = await runNewsWith(w.io, at("2027-01-10", "08:00"));
    ok(r.day === null && w.sent.length === 0 && w.calls.mailUsers === 0, "朝8時には、送らない（一覧も読まない）");
    r = await runNewsWith(w.io, T0);
    ok(r.ending === 1 && r.ended === 0 && w.sent.length === 1 && w.sent[0].to === "p@example.com" && w.sent[0].mail.subject === `【${PLUS.full}】お試しは、2027年1月15日までです`, `お試しの終わりのご案内（${w.sent[0]?.mail.subject}）`);
    const text = w.sent[0].mail.text;
    ok(text.includes("自動でお支払いが始まることは、ありません") && text.includes("月500円・税込") && text.includes(`${PLUS.site}/plus/hogosha`) && text.includes(`/plus/hogosha/k/${key}`) && text.includes("/legal/tokushoho") && text.includes(`${PLUS.keepDays}日とっておきます`), `ご案内の文：\n${text}`);
    ok(w.calls.purge === 1 && w.reqs.size === 1 && [...w.reqs.values()][0].mail === "new@example.com", "古い確かめ待ち（8日より前）は、消す");
    ok(w.flags.get("plus_news_done") === "2027-01-10", "その日は、見終わった印を付ける");
    const before = w.calls.mailUsers;
    r = await runNewsWith(w.io, T0 + 3600_000);
    ok(w.sent.length === 1 && w.calls.mailUsers === before, "同じ日の2回目は、一覧を読まない");
    r = await runNewsWith(w.io, T0 + DAY);
    ok(w.sent.length === 1 && r.ending === 0, "次の日も、同じご案内は送らない（1回だけ）");
    // お試しが終わった
    w.access.set("a", { ok: false, via: null, endsAt: null, keepUntil: iso(T0 + 5 * DAY + PLUS.keepDays * DAY) });
    r = await runNewsWith(w.io, T0 + 6 * DAY);
    ok(r.ended === 1 && w.sent.length === 2 && w.sent[1].mail.subject.includes("お試しが終わりました") && w.sent[1].mail.text.includes("自動でお支払いが始まることは、ありません"), "お試しが終わったお知らせ");
    r = await runNewsWith(w.io, T0 + 7 * DAY);
    ok(w.sent.length === 2, "終わったお知らせも、1回だけ");
  }
  {
    // 送れなかったときは、印を外して、次の回に送り直す
    const w = world();
    w.plus.set("a", rec("a", { trialEnds: iso(T0 + 5 * DAY), key: "k".repeat(32), mail: "p@example.com" }));
    w.mails.add("a");
    w.access.set("a", trialAcc(T0 + 5 * DAY));
    w.fail.send = true;
    let r = await runNewsWith(w.io, T0);
    ok(r.ending === 0 && w.once.size === 0 && w.sent.length === 0, "送れなかったときは、印を外す");
    w.fail.send = false;
    w.flags.delete("plus_news_done");
    r = await runNewsWith(w.io, T0 + 300_000);
    ok(r.ending === 1 && w.sent.length === 1, "次の回に、送り直す");
  }
  // ---- 文に、書かない言葉が入っていない／送り主・止め方・問い合わせ先が入っている
  const key = "k".repeat(32);
  const all = [confirmMail("t".repeat(32)), registeredMail(key), trialEndingMail(iso(T0 + 5 * DAY), key), trialEndedMail(iso(T0 + 90 * DAY), key)];
  for (const m of all) {
    const s = `${m.subject}\n${m.text}`;
    ok(!/No\.?1|合格|成績|最短|最速|塾|個別指導|オンライン自習室|ラーニング|いますぐ|お得|限定/.test(s), `書かない言葉が入っていない：${m.subject}`);
    ok(s.includes("株式会社ブルースプリング") && s.includes(PLUS.replyTo) && s.includes("/legal/tokushoho"), `送り主・問い合わせ先・運営者の表示：${m.subject}`);
  }
  ok(all.slice(1).every((m) => m.text.includes(`/plus/hogosha/k/${key}`) && m.text.includes("メールを止める")), "登録のあとのメールには、止め方（設定ページ）が入っている");
  ok(reqAlive({ userId: "a", mail: "p@example.com", at: iso(T0) }, T0 + 6 * DAY) && !reqAlive({ userId: "a", mail: "p@example.com", at: iso(T0) }, T0 + 7 * DAY) && !reqAlive(null, T0), "確かめ待ちは、7日");

  if (errors.length) {
    console.error(`✗ ${errors.length}件`);
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`✓ 問題ありません（保護者の方のメールアドレスの登録：確認のメール → 「登録する」で登録／1日${MAILREG.perDay}通まで・リンクは${MAILREG.tokenDays}日／お試しの終わりのご案内は${MAILREG.endingDays}日前から・1回だけ）`);
}
void main();
