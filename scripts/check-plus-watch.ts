// プラスルームの「見守りの設定」（lib/plus/watch.ts・watch-core.ts）の点検。にせの入れ物で、定時の処理・保存・お子さんの画面の中身を、そのまま動かす。
//   npx tsx scripts/check-plus-watch.ts
import type { Mail } from "../lib/plus/mail";
import type { PlusRecord, PlusSub } from "../lib/plus/rules";
import { EMPTY_WATCH, WATCH, watchChangedMail, watchRecent, nextWatchSession, checkWatch, hasPlan, watchKidIds, watchLabel, watchLinked, watchOn, watchSamples, type WatchConfig, type WatchRecord, WATCH_HOW_IN, WATCH_ROOM_URL, watchTellKid } from "../lib/plus/watch";
import { allowedWith, noteSeatWith, runWatchWith, saveWatchWith, watchKidsWith, watchSeatWith, watchTodayWith, watchWeekWith, type WatchIO } from "../lib/plus/watch-core";
import { weeklyMail, weeklyPlan, type WeekKid } from "../lib/plus/weekly";
import type { CycleFact, DayState, LogFact } from "../lib/station/mimamori";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const DAY = 86_400_000;
const at = (d: string, hm: string) => Date.parse(`${d}T${hm}:00+09:00`);
const iso = (t: number) => new Date(t).toISOString();
const WED = "2027-01-13"; // 水曜
const T0 = at(WED, "12:00");

const sub = (plan: "monthly" | "family", p: Partial<PlusSub> = {}): PlusSub => ({ status: "active", subId: `sub_${plan}`, customerId: "cus_1", plan, periodEnd: iso(T0 + 20 * DAY), cancelAtPeriodEnd: false, ...p });
const rec = (userId: string, p: Partial<PlusRecord> = {}): PlusRecord => ({ userId, createdAt: iso(T0 - 30 * DAY), trialEnds: null, passEnds: null, passKind: null, sub: null, ...p });
const KEY = "k".repeat(32);
const MWF: WatchConfig = { days: { 1: "19:00", 3: "19:00", 5: "19:00" }, length: 60, paused: false };

function world() {
  const watches = new Map<string, WatchRecord>();
  const days = new Map<string, Record<string, DayState>>();
  const plus = new Map<string, PlusRecord>();
  const nicks = new Map<string, string>();
  const present = new Map<string, number>();
  const cycles = new Map<string, CycleFact[]>();
  const logs = new Map<string, LogFact[]>();
  const once = new Set<string>();
  /** プラスルームを使えないアカウント（お試しが終わった・解約が済んだ） */
  const noAccess = new Set<string>();
  const sent: { to: string; mail: Mail }[] = [];
  const fail = { send: false, putDays: false };
  const calls = { present: 0, cycles: 0, log: 0, plus: 0, access: 0 };
  const io: WatchIO = {
    list: async () => [...watches.values()].map((w) => structuredClone(w)),
    get: async (id) => (watches.has(id) ? structuredClone(watches.get(id)!) : null),
    put: async (r) => void watches.set(r.userId, structuredClone(r)),
    days: async (id) => structuredClone(days.get(id) ?? {}),
    putDays: async (id, d) => {
      if (fail.putDays) throw new Error("書けませんでした");
      days.set(id, structuredClone(d));
    },
    plus: async (id) => (calls.plus++, plus.has(id) ? structuredClone(plus.get(id)!) : null),
    access: async (id) => (calls.access++, !noAccess.has(id)),
    nick: async (id) => nicks.get(id) ?? "",
    present: async () => (calls.present++, new Map(present)),
    cycles: async (id, from, to) => (calls.cycles++, (cycles.get(id) ?? []).filter((c) => c.atMs >= from && c.atMs <= to)),
    log: async (id, from, to) => (calls.log++, (logs.get(id) ?? []).filter((l) => l.atMs >= from && l.atMs <= to)),
    send: async (to, mail) => {
      if (fail.send) throw new Error("Resend 500");
      sent.push({ to, mail });
      return true;
    },
    claim: async (name) => (once.has(name) ? false : (once.add(name), true)),
    release: async (name) => void once.delete(name),
  };
  return { io, watches, days, plus, nicks, present, cycles, logs, once, noAccess, sent, fail, calls };
}

/** 月払いの家庭（お子さん1人）で、月・水・金の19時から60分 */
function home(config: WatchConfig = MWF) {
  const w = world();
  w.plus.set("kid", rec("kid", { sub: sub("monthly"), key: KEY, mail: "parent@example.com" }));
  w.nicks.set("kid", "ソラ");
  w.watches.set("kid", { userId: "kid", owner: "kid", config, updatedAt: iso(T0) });
  return w;
}

async function main() {
  // ---- 設定の検証
  const c1 = checkWatch({ days: { "1": "19:00", "3": "19:00" }, length: 60 });
  ok(c1.ok && Object.keys(c1.value.days).length === 2 && c1.value.paused === false && !("email" in c1.value), "設定の検証：曜日と時刻・長さ（送り先は持たない）");
  ok(checkWatch({ days: {}, length: 60 }).ok === true, "設定の検証：曜日が1つも無くてもよい（予定なし）");
  ok(checkWatch({ days: { "1": "05:00" }, length: 60 }).ok === false, "設定の検証：朝6時より前は、えらべない");
  ok(checkWatch({ days: { "1": "21:00" }, length: 60 }).ok === false && checkWatch({ days: { "1": "20:45" }, length: 60 }).ok === true, "設定の検証：21:45までに終わること");
  ok(checkWatch({ days: { "1": "19:00" }, length: 45 }).ok === false && checkWatch(null).ok === false, "設定の検証：長さは30・60・90分だけ");
  ok(!hasPlan(EMPTY_WATCH) && !watchOn(EMPTY_WATCH) && watchOn(MWF) && !watchOn({ ...MWF, paused: true }) && hasPlan({ ...MWF, paused: true }), "予定があるか・動いているか");
  ok(watchLabel(MWF) === "月・水・金 19:00〜20:00" && watchLabel(EMPTY_WATCH) === "まだ決めていません", `予定の書き方：${watchLabel(MWF)}`);

  // ---- だれに届けてよいか（送り先とのつながり＋そのアカウントがプラスルームを使えること）
  const monthly = rec("a", { sub: sub("monthly"), key: KEY, mail: "p@example.com" });
  ok(watchLinked(monthly, "a") && !watchLinked(monthly, "b"), "送り先とつながっているのは、そのアカウント本人");
  ok(!watchLinked(rec("a", { sub: sub("monthly"), key: KEY }), "a") && !watchLinked(rec("a", { sub: sub("monthly"), mail: "p@example.com" }), "a") && !watchLinked(null, "a"), "送り先か鍵が無ければ、つながっていない");
  const fam = rec("a", { sub: sub("family"), key: KEY, mail: "p@example.com", kids: ["b", "c"] });
  const famToMonthly: PlusRecord = { ...fam, sub: sub("monthly") };
  const famEnded: PlusRecord = { ...fam, sub: sub("family", { status: "canceled" }) };
  const famB = watchLinked(fam, "b");
  const famZ = watchLinked(fam, "z");
  ok(famB && !famZ && !watchLinked(famToMonthly, "b") && !watchLinked(famEnded, "b"), "家族プラン：つないであるきょうだいだけ（家族プランが続いているあいだ）");
  ok(JSON.stringify(watchKidIds(fam)) === '["a","b","c"]' && JSON.stringify(watchKidIds(monthly)) === '["a"]' && watchKidIds(rec("a", { trialEnds: iso(T0 + DAY) })).length === 0, "設定ページに出すお子さんの順番（送り先が無ければ、出さない）");
  {
    const w = world();
    // お試し中に、保護者の方のページで送り先を登録した人（申し込みは無い）
    const trial = rec("t", { trialEnds: iso(T0 + 10 * DAY), key: KEY, mail: "p@example.com", mailBy: "form" });
    ok((await allowedWith(w.io, trial, "t")) === true, "お試し中でも、送り先を登録してあれば、届けてよい");
    w.noAccess.add("t");
    ok((await allowedWith(w.io, trial, "t")) === false, "プラスルームを使えなくなったら（お試しが終わった）、届けない");
    w.noAccess.add("b");
    const before = w.calls.access;
    ok((await allowedWith(w.io, fam, "b")) === true && w.calls.access === before, "きょうだいは、家族プランが続いていればよい（もう一度は読まない）");
    ok((await allowedWith(w.io, fam, "z")) === false && (await allowedWith(w.io, null, "a")) === false, "つながっていない人には、届けない");
  }

  // ---- 定時の処理：予定の時刻より前は、何もしない
  {
    const w = home();
    let r = await runWatchWith(w.io, at(WED, "18:40"));
    ok(r.watched === 1 && r.checked === 0 && w.sent.length === 0 && w.calls.plus === 0 && w.calls.access === 0, "予定の15分前より前は、見にいかない");
    r = await runWatchWith(w.io, at("2027-01-14", "19:10")); // 木曜（予定の無い日）
    ok(r.checked === 0 && w.sent.length === 0, "予定の無い曜日は、何もしない");
  }
  // ---- 入室が無い日：未着のお知らせ（1回だけ）→ 当日の報告（入室の記録なし）
  {
    const w = home();
    let r = await runWatchWith(w.io, at(WED, "19:05"));
    ok(r.checked === 1 && w.sent.length === 0 && w.days.get("kid")?.[WED]?.plan === "19:00/60", "予定の5分後：まだ送らない。その日の予定を記録する");
    r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(r.late === 1 && w.sent.length === 1 && w.sent[0].to === "parent@example.com" && w.sent[0].mail.subject === "【アオハル プラスルーム】未着のお知らせ：ソラさん・19:00からの自習", `予定の10分後：未着のお知らせ（${w.sent[0]?.mail.subject}）`);
    ok(w.sent[0].mail.text.includes("まだ入室していません（19:10現在）") && w.sent[0].mail.text.includes(`/plus/hogosha/k/${KEY}`) && w.sent[0].mail.text.includes("人は同席していません"), "未着のお知らせの文");
    ok(w.sent[0].mail.text.includes("「自習室に入る」") && w.sent[0].mail.text.includes("「集中をはじめる」") && w.sent[0].mail.text.includes("https://app.bluespring.co.jp/station/room"), "未着のお知らせに、お子さんの入り方（ボタンの名前と、自習室の場所）が入る");
    r = await runWatchWith(w.io, at(WED, "19:15"));
    r = await runWatchWith(w.io, at(WED, "19:55"));
    ok(w.sent.length === 1, "未着のお知らせは、1回だけ");
    r = await runWatchWith(w.io, at(WED, "20:05"));
    ok(w.sent.length === 1, "予定の終わりの10分後より前は、当日の報告を送らない");
    r = await runWatchWith(w.io, at(WED, "20:10"));
    ok(r.daily === 1 && w.sent.length === 2 && w.sent[1].mail.subject.includes("当日の報告") && w.sent[1].mail.subject.includes("入室の記録なし") && w.sent[1].mail.text.includes("入室の記録がありませんでした"), "当日の報告（入室の記録なし）");
    ok(w.sent[1].mail.text.includes("「集中をはじめる」を押したとき") && w.sent[1].mail.text.includes("開いただけでは、入室になりません"), "入室の記録なしの報告には、何を入室と数えるかを添える");
    r = await runWatchWith(w.io, at(WED, "20:15"));
    r = await runWatchWith(w.io, at(WED, "22:55"));
    ok(w.sent.length === 2, "当日の報告は、1回だけ");
    const st = w.days.get("kid")![WED];
    ok(st.late === true && st.daily === true && st.enter === undefined, "その日の記録（未着・報告ずみ・入室なし）");
  }
  // ---- 時刻どおりに入室した日：未着のお知らせは出ない。当日の報告に、数だけが入る（正解の数は入らない）
  {
    const w = home();
    w.present.set("kid", at(WED, "18:58"));
    let r = await runWatchWith(w.io, at(WED, "19:00"));
    ok(w.days.get("kid")?.[WED]?.enter === at(WED, "18:58") && w.sent.length === 0, "席にいるのを見たら、入室と数える");
    w.present.delete("kid");
    w.cycles.set("kid", [
      { atMs: at(WED, "18:58"), focusSec: 25 * 60, completed: true },
      { atMs: at(WED, "19:28"), focusSec: 25 * 60, completed: true },
    ]);
    w.logs.set("kid", [
      { atMs: at(WED, "19:10"), unitName: "連立方程式", solved: 14, correct: 11, moshi: 0 },
      { atMs: at(WED, "19:40"), unitName: "一次関数", solved: 10, correct: 8, moshi: 1 },
    ]);
    r = await runWatchWith(w.io, at(WED, "19:10"));
    r = await runWatchWith(w.io, at(WED, "19:30"));
    ok(w.sent.length === 0, "入室した日は、未着のお知らせを出さない");
    r = await runWatchWith(w.io, at(WED, "20:10"));
    const m = w.sent[0]?.mail;
    ok(r.daily === 1 && w.sent.length === 1 && m.subject === "【アオハル プラスルーム】当日の報告：ソラさん・1月13日(水)", `当日の報告の件名：${m?.subject}`);
    ok(m.text.includes("入室：18:58（予定より2分まえ）") && m.text.includes("集中：50分（最後までやりきった集中 2回）") && m.text.includes("問題：24問を解きました。単元模試1回") && m.text.includes("単元：連立方程式、一次関数"), `当日の報告の文：\n${m.text}`);
    ok(!/正解|点数は[^、]|19問|％|%/.test(m.text.split("――――――――")[0]) && m.text.includes("点数や、お子さんが書いた文は、入れていません"), "当日の報告に、正解の数・点数が入っていない");
  }
  // ---- おくれて入室：未着のお知らせのあと、当日の報告に入室の時刻が入る
  {
    const w = home();
    await runWatchWith(w.io, at(WED, "19:10"));
    w.cycles.set("kid", [{ atMs: at(WED, "19:20"), focusSec: 25 * 60, completed: true }]);
    await runWatchWith(w.io, at(WED, "19:30"));
    await runWatchWith(w.io, at(WED, "20:10"));
    ok(w.sent.length === 2 && w.sent[1].mail.text.includes("入室：19:20（予定より20分あと）"), "おくれて入室した日の当日の報告");
  }
  // ---- 未着のお知らせのあとに入室したら、当日の報告を待たずに「入室のお知らせ」（1回だけ。2026-12-31）
  {
    const w = home();
    await runWatchWith(w.io, at(WED, "19:10"));
    await noteSeatWith(w.io, "kid", at(WED, "19:14"));
    await runWatchWith(w.io, at(WED, "19:15"));
    const came = w.sent[1]?.mail;
    ok(w.sent.length === 2 && !!came && came.subject === "【アオハル プラスルーム】入室のお知らせ：ソラさん・19:14に入室" && came.text.includes("19:14に、自習室に入室しました（予定は 19:00〜20:00）") && came.text.includes("20:10ごろ"), `入室のお知らせ：${came?.subject}\n${came?.text.split("――")[0]}`);
    await noteSeatWith(w.io, "kid", at(WED, "19:15"));
    await runWatchWith(w.io, at(WED, "19:20"));
    ok(w.sent.length === 2 && w.days.get("kid")?.[WED]?.came === true, "入室のお知らせは、1回だけ");
    await runWatchWith(w.io, at(WED, "20:10"));
    const d = w.sent[2]?.mail;
    ok(w.sent.length === 3 && !!d && d.text.includes("入室：19:14（予定より14分あと）") && d.text.includes("問題：アオハルで解いた問題の記録は、ありません") && !d.text.includes("単元："), `そのあとの当日の報告：\n${d?.text.split("――")[0]}`);
    // 未着のお知らせを送っていない日（時間どおりに入室）は、入室のお知らせを送らない
    const w2 = home();
    await noteSeatWith(w2.io, "kid", at(WED, "18:58"));
    await runWatchWith(w2.io, at(WED, "19:10"));
    await runWatchWith(w2.io, at(WED, "19:15"));
    ok(w2.sent.length === 0, "時間どおりに入室した日は、当日の報告まで、何も送らない");
    // お子さんの画面：すぎてから決めた予定の日は「きょうの分は数えない」
    const w3 = home({ days: { 3: "19:00" }, length: 60, paused: false });
    w3.watches.set("kid", { userId: "kid", owner: "kid", config: { days: { 3: "19:00" }, length: 60, paused: false }, updatedAt: iso(at(WED, "19:30")) });
    const t3 = await watchTodayWith(w3.io, "kid", at(WED, "19:31"), async () => null);
    ok(t3.member && t3.today === null && t3.skipToday === true, "すぎてから決めた日は、お子さんの画面に「きょうの分は数えない」と出せる");
  }
  // ---- 動かないとき：止めている・申し込みが終わった・家族プランから外れた・予定なし
  {
    const w = home({ ...MWF, paused: true });
    const r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(r.checked === 0 && w.sent.length === 0, "止めているあいだは、送らない");
  }
  {
    const w = home();
    w.plus.set("kid", rec("kid", { sub: sub("monthly", { status: "canceled" }), key: KEY, mail: "parent@example.com" }));
    w.noAccess.add("kid");
    const r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(r.checked === 0 && w.sent.length === 0, "プラスルームを使えなくなっていたら（解約が済んだ）、送らない");
  }
  {
    // お試し中に送り先を登録した人にも、届く
    const w = home();
    w.plus.set("kid", rec("kid", { trialEnds: iso(T0 + 10 * DAY), key: KEY, mail: "parent@example.com", mailBy: "form" }));
    const r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(r.checked === 1 && r.late === 1 && w.sent.length === 1, "お試し中でも、送り先を登録してあれば、未着のお知らせが届く");
  }
  {
    const w = home();
    w.plus.set("kid", rec("kid", { sub: sub("monthly") }));
    const r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(r.checked === 0 && w.sent.length === 0, "送り先が無くなっていたら（登録を消した）、送らない");
  }
  {
    const w = world();
    w.plus.set("dad", rec("dad", { sub: sub("family"), key: KEY, mail: "parent@example.com", kids: ["k2"] }));
    w.watches.set("k2", { userId: "k2", owner: "dad", config: MWF, updatedAt: iso(T0) });
    w.watches.set("k3", { userId: "k3", owner: "dad", config: MWF, updatedAt: iso(T0) });
    const r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(r.checked === 1 && r.late === 1 && w.sent.length === 1 && w.sent[0].mail.subject.includes("お子さん・19:00"), "家族プラン：つないであるきょうだいの分だけ、契約者の送り先に届く（ニックネームが無ければ「お子さん」）");
    ok(w.calls.plus === 1, "同じ申し込みの記録は、1回だけ読む");
  }
  // ---- 失敗しても、同じメールを二度送らない
  {
    const w = home();
    w.fail.putDays = true;
    let r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(w.sent.length === 1 && r.errors.length === 1, "記録の保存に失敗した回");
    r = await runWatchWith(w.io, at(WED, "19:15"));
    w.fail.putDays = false;
    r = await runWatchWith(w.io, at(WED, "19:20"));
    ok(w.sent.length === 1 && w.days.get("kid")?.[WED]?.late === true, "保存に失敗しても、未着のお知らせは1回だけ（印で止める）");
  }
  {
    const w = home();
    w.fail.send = true;
    let r = await runWatchWith(w.io, at(WED, "19:10"));
    ok(w.sent.length === 0 && r.errors.length === 1 && w.once.size === 0, "メールが送れなかった回は、印を外す");
    w.fail.send = false;
    r = await runWatchWith(w.io, at(WED, "19:15"));
    ok(w.sent.length === 1 && r.late === 1, "次の回に、送り直す");
  }
  // ---- 時間切れ
  {
    const w = world();
    for (const id of ["u1", "u2", "u3"]) {
      w.plus.set(id, rec(id, { sub: sub("monthly"), key: KEY, mail: `${id}@example.com` }));
      w.watches.set(id, { userId: id, owner: id, config: MWF, updatedAt: iso(T0) });
    }
    let t = 0;
    const r = await runWatchWith(w.io, at(WED, "19:10"), 10, () => (t += 6));
    ok(r.cut === true && w.sent.length >= 1 && w.sent.length < 3, "時間切れのときは、残りを次の回に回す");
    const r2 = await runWatchWith(w.io, at(WED, "19:15"));
    ok(r2.cut === false && w.sent.length === 3, "次の回で、残りに送る");
  }

  // ---- 設定ページ：出す・保存する
  {
    const w = world();
    const owner = rec("dad", { sub: sub("family"), key: KEY, mail: "parent@example.com", kids: ["k2"] });
    w.plus.set("dad", owner);
    w.nicks.set("k2", "ウミ");
    let kids = await watchKidsWith(w.io, owner);
    ok(kids.length === 2 && kids[0].nick === "" && kids[1].nick === "ウミ" && !hasPlan(kids[0].config), "設定ページに出すお子さん（はじめは、予定なし）");
    let s = await saveWatchWith(w.io, owner, 1, { days: { "2": "17:30" }, length: 90, paused: false }, T0);
    ok(s.ok && w.watches.get("k2")?.owner === "dad" && w.watches.get("k2")?.config.days[2] === "17:30" && w.sent.length === 1 && w.sent[0].mail.subject === "【アオハル プラスルーム】見守りの設定を変更しました", "保存すると、控えのメールが送り先に届く");
    ok(w.sent[0].mail.text.includes("ウミさんの、見守りの設定を変更しました。") && w.sent[0].mail.text.includes("自習の予定：火 17:30〜19:00") && w.sent[0].mail.text.includes("お届けします"), `控えの文：\n${w.sent[0]?.mail.text}`);
    ok(w.sent[0].mail.text.includes("「自習室に入る」") && w.sent[0].mail.text.includes("「集中をはじめる」") && w.sent[0].mail.text.includes("/station/room"), "予定が動いているときの控えには、お子さんの入り方が入る");
    s = await saveWatchWith(w.io, owner, 1, { days: { "2": "17:30" }, length: 90, paused: false }, T0);
    ok(s.ok && w.sent.length === 1, "同じ内容の保存では、控えを送らない");
    s = await saveWatchWith(w.io, owner, 1, { days: { "2": "17:30" }, length: 90, paused: true }, T0);
    ok(s.ok && w.sent.length === 2 && w.sent[1].mail.text.includes("止めています"), "止めたときの控え");
    s = await saveWatchWith(w.io, owner, 2, MWF, T0);
    ok(!s.ok, "出していない番号のお子さんには、保存できない");
    s = await saveWatchWith(w.io, owner, "1", MWF, T0);
    ok(!s.ok, "番号の形がちがうときは、保存できない");
    s = await saveWatchWith(w.io, owner, 0, { days: { "1": "23:00" }, length: 60 }, T0);
    ok(!s.ok && !w.watches.has("dad"), "時刻のはばの外は、保存できない");
    w.noAccess.add("x");
    s = await saveWatchWith(w.io, rec("x", { key: KEY, mail: "p@example.com", trialEnds: iso(T0 - DAY) }), 0, MWF, T0);
    ok(!s.ok && s.error.includes("使えているあいだ"), "プラスルームを使えていない人は、保存できない");
    s = await saveWatchWith(w.io, rec("y", { key: KEY, mail: "p@example.com", trialEnds: iso(T0 + DAY), mailBy: "form" }), 0, MWF, T0);
    ok(s.ok && w.watches.get("y")?.owner === "y", "お試し中でも、送り先を登録してあれば、保存できる");
    // ほかの申し込みで決めた設定は、見せない
    w.watches.set("dad", { userId: "dad", owner: "someone-else", config: MWF, updatedAt: iso(T0) });
    kids = await watchKidsWith(w.io, owner);
    ok(!hasPlan(kids[0].config) && kids[1].config.paused === true, "ほかの申し込みで決めた設定は、設定ページに出さない");
  }

  // ---- お子さんの画面
  {
    const w = home();
    const none = async () => null;
    let v = await watchTodayWith(w.io, "kid", at(WED, "18:00"), none);
    ok(v.member && v.plan === "月・水・金 19:00〜20:00" && v.today?.start === "19:00" && v.today.end === "20:00" && !v.today.entered && !v.today.over && !v.paused, "お子さんの画面：きょうの予定");
    v = await watchTodayWith(w.io, "kid", at(WED, "19:05"), async () => at(WED, "19:01"));
    ok(v.today?.entered === true, "いま席にいれば、入室と出す");
    v = await watchTodayWith(w.io, "kid", at(WED, "20:30"), none);
    ok(v.today?.over === true && v.today.entered === false, "予定が終わったあと");
    v = await watchTodayWith(w.io, "kid", at("2027-01-14", "19:00"), none);
    ok(v.member && v.today === null && v.plan !== "", "予定の無い日");
    w.watches.set("kid", { userId: "kid", owner: "kid", config: { ...MWF, paused: true }, updatedAt: iso(T0) });
    v = await watchTodayWith(w.io, "kid", at(WED, "18:00"), none);
    ok(v.member && v.paused && v.today === null, "止めているあいだも、予定があることは見せる");
    w.watches.set("kid", { userId: "kid", owner: "kid", config: EMPTY_WATCH, updatedAt: iso(T0) });
    v = await watchTodayWith(w.io, "kid", at(WED, "18:00"), none);
    ok(!v.member, "予定が無ければ、何も出さない");
    v = await watchTodayWith(w.io, "nobody", at(WED, "18:00"), none);
    ok(!v.member && v.plan === "", "設定の無い人には、何も出さない");
    w.watches.set("kid", { userId: "kid", owner: "kid", config: MWF, updatedAt: iso(T0) });
    w.noAccess.add("kid");
    v = await watchTodayWith(w.io, "kid", at(WED, "18:00"), none);
    ok(!v.member, "プラスルームを使えなくなったら、お子さんの画面にも出さない");
  }

  // ---- 自由席が、ニックネームなしでも入室と集中の記録を受け取るか（見守りの予定が動いている人だけ）
  {
    const w = home();
    ok((await watchSeatWith(w.io, "kid")) === true, "見守りの予定が動いていれば、ニックネームなしでも記録を受け取る");
    ok((await watchSeatWith(w.io, "nobody")) === false, "設定の無い人は、受け取らない（これまでどおり、ニックネームが要る）");
    w.watches.set("kid", { userId: "kid", owner: "kid", config: { ...MWF, paused: true }, updatedAt: iso(T0) });
    ok((await watchSeatWith(w.io, "kid")) === false, "止めているあいだは、受け取らない（保護者の方に何も届かないので、集めない）");
    w.watches.set("kid", { userId: "kid", owner: "kid", config: EMPTY_WATCH, updatedAt: iso(T0) });
    ok((await watchSeatWith(w.io, "kid")) === false, "予定が無ければ、受け取らない");
    w.watches.set("kid", { userId: "kid", owner: "kid", config: MWF, updatedAt: iso(T0) });
    w.noAccess.add("kid");
    ok((await watchSeatWith(w.io, "kid")) === false, "プラスルームを使えなくなったら、受け取らない");
    w.noAccess.delete("kid");
    w.plus.set("kid", rec("kid", { sub: sub("monthly"), key: KEY }));
    ok((await watchSeatWith(w.io, "kid")) === false, "送り先が無ければ、受け取らない");
    // 家族プランのきょうだい（申し込んだのは別のアカウント）
    const f = world();
    f.plus.set("a", rec("a", { sub: sub("family"), key: KEY, mail: "p@example.com", kids: ["b"] }));
    f.watches.set("b", { userId: "b", owner: "a", config: MWF, updatedAt: iso(T0) });
    f.watches.set("z", { userId: "z", owner: "a", config: MWF, updatedAt: iso(T0) });
    ok((await watchSeatWith(f.io, "b")) === true && (await watchSeatWith(f.io, "z")) === false, "家族プラン：つないであるきょうだいだけ、受け取る");
  }
  // ---- ニックネームを決めていないお子さん：席にいれば入室になり、メールは「お子さん」で届く
  {
    const w = home();
    w.nicks.delete("kid");
    w.present.set("kid", at(WED, "19:02"));
    let r = await runWatchWith(w.io, at(WED, "19:12"));
    ok(r.late === 0 && w.sent.length === 0 && w.days.get("kid")?.[WED]?.enter === at(WED, "19:02"), "ニックネームなし：席にいれば入室と数え、未着のお知らせは送らない");
    w.present.delete("kid");
    w.cycles.set("kid", [{ atMs: at(WED, "19:02"), focusSec: 25 * 60, completed: true }]);
    r = await runWatchWith(w.io, at(WED, "20:12"));
    const m = w.sent[0]?.mail;
    ok(r.daily === 1 && !!m && m.subject.includes("お子さん") && !m.subject.includes("入室の記録なし") && m.text.includes("入室：19:02") && m.text.includes("集中：25分"), `ニックネームなし：当日の報告は「お子さん」で、入室と集中が入る（${m?.subject ?? "なし"}）`);
  }

  // ---- 同じ日に、保護者の方が予定を変えたとき：新しい予定として、はじめから見る（前の予定の報告・入室を、引きつがない）
  {
    const w = home();
    // 19:00〜20:00 の予定：入室が無く、未着のお知らせと当日の報告（入室の記録なし）が出た
    await runWatchWith(w.io, at(WED, "19:10"));
    await runWatchWith(w.io, at(WED, "20:10"));
    ok(w.sent.length === 2 && w.days.get("kid")?.[WED]?.daily === true, "前の予定：未着のお知らせと当日の報告を送った");
    // そのあと、同じ日の 20:30〜21:00 に変えた
    w.watches.set("kid", { userId: "kid", owner: "kid", config: { days: { 3: "20:30" }, length: 30, paused: false }, updatedAt: iso(T0) });
    const v = await watchTodayWith(w.io, "kid", at(WED, "20:20"), async () => null);
    ok(v.today?.start === "20:30" && v.today.entered === false, "予定を変えた直後：お子さんの画面は、新しい予定で「まだ」");
    w.present.set("kid", at(WED, "20:32"));
    let r = await runWatchWith(w.io, at(WED, "20:35"));
    const st1 = w.days.get("kid")?.[WED];
    ok(r.checked === 1 && st1?.plan === "20:30/30" && st1.enter === at(WED, "20:32") && st1.late === undefined && st1.daily === undefined && w.sent.length === 2, "新しい予定：入室を記録し、前の予定の「送った」は引きつがない");
    w.present.delete("kid");
    w.cycles.set("kid", [{ atMs: at(WED, "20:32"), focusSec: 25 * 60, completed: true }]);
    r = await runWatchWith(w.io, at(WED, "21:10"));
    const m2 = w.sent[2]?.mail;
    ok(r.daily === 1 && w.sent.length === 3 && !!m2 && !m2.subject.includes("入室の記録なし") && m2.text.includes("20:30〜21:00") && m2.text.includes("入室：20:32"), `新しい予定の当日の報告が、もう1通とどく（${m2?.subject ?? "なし"}）`);
    r = await runWatchWith(w.io, at(WED, "21:15"));
    ok(w.sent.length === 3, "新しい予定の当日の報告も、1回だけ");
  }
  {
    // 前の予定で入室していた日に、予定を変えた：前の入室を、新しい予定の入室として出さない
    const w = home();
    w.present.set("kid", at(WED, "19:01"));
    await runWatchWith(w.io, at(WED, "19:05"));
    ok(w.days.get("kid")?.[WED]?.enter === at(WED, "19:01"), "前の予定：入室を記録した");
    w.present.delete("kid");
    w.watches.set("kid", { userId: "kid", owner: "kid", config: { days: { 3: "20:30" }, length: 30, paused: false }, updatedAt: iso(T0) });
    const v = await watchTodayWith(w.io, "kid", at(WED, "20:20"), async () => null);
    ok(v.today?.entered === false, "予定を変えたあと：前の予定の入室は、新しい予定の入室にしない");
    const r = await runWatchWith(w.io, at(WED, "20:40"));
    ok(r.late === 1 && w.sent[w.sent.length - 1].mail.subject.includes("未着のお知らせ") && w.sent[w.sent.length - 1].mail.subject.includes("20:30"), "新しい予定に入室が無ければ、未着のお知らせが出る");
  }

  // ---- 週のまとめ
  {
    const w = home();
    w.days.set("kid", { "2027-01-11": { plan: "19:00/60", enter: at("2027-01-11", "19:01"), daily: true }, "2027-01-13": { plan: "19:00/60", late: true, daily: true }, "2027-01-15": { plan: "19:00/60", enter: at("2027-01-15", "18:55"), daily: true }, "2027-01-18": { plan: "19:00/60" } });
    const c = await watchWeekWith(w.io, "kid", "kid", "2027-01-11");
    ok(c?.planned === 3 && c.entered === 2, `週の数え方：${JSON.stringify(c)}`);
    ok((await watchWeekWith(w.io, "kid", "kid", "2027-01-04")) === null && (await watchWeekWith(w.io, "other", "kid", "2027-01-11")) === null && (await watchWeekWith(w.io, "kid", "nobody", "2027-01-11")) === null, "予定の無かった週・ほかの申し込み・設定の無い人は、行を出さない");
    const facts = { days: 2, readN: 1, read: ["連立方程式"], tests: 0, minutes: 50 };
    const span = { monday: "2027-01-11", sunday: "2027-01-17" };
    const kid: WeekKid = { nick: "ソラ", facts, watch: c };
    const m = weeklyMail([kid], span, KEY);
    ok(m.text.includes("・見守りの予定：3回のうち、2回に入室") && m.text.indexOf("見守りの予定") < m.text.indexOf("学習した日"), `週のまとめに1行が入る：\n${m.text.split("――――――――")[0]}`);
    ok(!weeklyMail([{ nick: "ソラ", facts }], span, KEY).text.includes("見守り") && !weeklyMail([{ nick: "ソラ", facts, watch: null }], span, KEY).text.includes("見守り"), "見守りの予定が無い人の週のまとめは、いままでどおり");
    const empty = { days: 0, readN: 0, read: [], tests: 0, minutes: 0 };
    ok(weeklyPlan([{ nick: "", facts: empty, watch: { planned: 3, entered: 0 } }], true) === "send" && weeklyPlan([{ nick: "", facts: empty, watch: null }], true) === "skip" && weeklyPlan([{ nick: "", facts: empty }], false) === "quiet", "見守りの予定があった週は、学習の記録が無くても送る");
    const m0 = weeklyMail([{ nick: "", facts: empty, watch: { planned: 3, entered: 0 } }], span, KEY);
    ok(m0.text.includes("・見守りの予定：3回のうち、0回に入室") && m0.text.includes("・この週の、学習の記録は、ありませんでした。"), "予定だけがあった週の文");
  }

  // ---- 集中の知らせが届いたその場で、入室を残す（2026-12-31 じゅんさんの本番でのテスト：16:19〜16:44 に集中したのに「入室の記録なし」）
  {
    const THU = "2027-01-14";
    const plan: WatchConfig = { days: { 4: "16:15" }, length: 30, paused: false };
    // (1) 定時の処理が1回も見ていなくても、ふり返りを書いていなくても（集中の記録なし）、入室と集中の分が出る
    const w = home(plan);
    for (let m = 0; m <= 25; m++) await noteSeatWith(w.io, "kid", at(THU, "16:19") + m * 60_000);
    const d1 = w.days.get("kid")?.[THU];
    ok(d1?.enter === at(THU, "16:19") && d1.sit?.length === 1 && d1.sit[0][1] === at(THU, "16:44"), `知らせが届いたその場で、入室が残る：${JSON.stringify(d1)}`);
    await runWatchWith(w.io, at(THU, "16:55"));
    const m1 = w.sent.at(-1)?.mail;
    ok(w.sent.length === 1 && !!m1 && !m1.subject.includes("入室の記録なし") && m1.text.includes("入室：16:19（予定より4分あと）") && m1.text.includes("集中：約25分") && !m1.text.includes("やりきった"), `当日の報告に、入室と集中の分が出る：\n${m1?.subject}\n${m1?.text.split("――")[0]}`);
    // (2) 同じ日に、あとから長さを変えても（日ごとの記録が、新しい予定として始めから見直される）、座っていた事実は残る
    const w2 = home(plan);
    w2.watches.set("kid", { userId: "kid", owner: "kid", config: plan, updatedAt: iso(at(THU, "16:03")) });
    await runWatchWith(w2.io, at(THU, "16:05"));
    for (let m = 0; m <= 25; m++) await noteSeatWith(w2.io, "kid", at(THU, "16:19") + m * 60_000);
    w2.watches.set("kid", { userId: "kid", owner: "kid", config: { ...plan, length: 60 }, updatedAt: iso(at(THU, "16:50")) });
    await runWatchWith(w2.io, at(THU, "17:30"));
    const m2 = w2.sent.at(-1)?.mail;
    ok(!!m2 && m2.text.includes("入室：16:19") && !m2.subject.includes("入室の記録なし"), `あとから予定を変えても、入室が出る：${m2?.subject}`);
    const t2 = await watchTodayWith(w2.io, "kid", at(THU, "17:31"), async () => null);
    ok(t2.today?.entered === true, "お子さんの画面も「入室」");
    // 予定の時間の外の集中は、入室にしない（座っていた時間だけ残す）
    const w2b = home({ days: { 4: "19:00" }, length: 30, paused: false });
    await noteSeatWith(w2b.io, "kid", at(THU, "16:19"));
    ok(w2b.days.get("kid")?.[THU]?.enter === undefined && w2b.days.get("kid")?.[THU]?.sit?.length === 1, "予定の時間の外の集中は、入室にしない");
    // (3) 予定の時間に重ならない集中は、入室にならない／予定が無い人は、何も残さない
    const w3 = home(plan);
    for (let m = 0; m <= 10; m++) await noteSeatWith(w3.io, "kid", at(THU, "15:28") + m * 60_000);
    await runWatchWith(w3.io, at(THU, "16:55"));
    ok(w3.sent.at(-1)?.mail.subject.includes("入室の記録なし") === true, "予定の15分前より前に終わった集中は、入室にならない");
    const w4 = home(EMPTY_WATCH);
    await noteSeatWith(w4.io, "kid", at(THU, "16:19"));
    await noteSeatWith(w4.io, "nobody", at(THU, "16:19"));
    ok(!w4.days.has("kid") && !w4.days.has("nobody"), "予定が無い人・設定が無い人は、何も残さない");
    // (4) 知らせがとぎれたら別の時間として数える・定時の処理が書くときに、あいだに届いた知らせを消さない
    const w5 = home(plan);
    await noteSeatWith(w5.io, "kid", at(THU, "16:05"));
    await noteSeatWith(w5.io, "kid", at(THU, "16:06"));
    await noteSeatWith(w5.io, "kid", at(THU, "16:30"));
    ok(w5.days.get("kid")?.[THU]?.sit?.length === 2 && w5.days.get("kid")?.[THU]?.enter === at(THU, "16:05"), "とぎれたら別の時間。入室は、いちばん早いもの（予定の15分前から）");
  }

  // ---- 始まりの時刻をすぎてから決めた予定は、きょうは数えない（2026-12-31）
  {
    const THU = "2027-01-14";
    const plan: WatchConfig = { days: { 4: "16:15" }, length: 30, paused: false };
    const w = home(plan);
    w.watches.set("kid", { userId: "kid", owner: "kid", config: plan, updatedAt: iso(at(THU, "17:00")) });
    await runWatchWith(w.io, at(THU, "17:05"));
    ok(w.sent.length === 0 && !w.days.get("kid")?.[THU]?.plan, "すぎてから決めた日は、当日の報告も出さず、予定の日にも数えない");
    const t0 = await watchTodayWith(w.io, "kid", at(THU, "17:06"), async () => null);
    ok(t0.member && t0.today === null, "お子さんの画面にも、きょうの予定としては出さない");
    await runWatchWith(w.io, at("2027-01-21", "16:55"));
    ok(w.sent.length === 1 && w.sent[0].mail.subject.includes("入室の記録なし"), "次の週からは、いつもどおり");
    // 始まる前に決めた予定は、その日から数える。前から同じ予定の日に、ほかの曜日だけ変えても、そのまま続く
    const w2 = home(plan);
    w2.watches.set("kid", { userId: "kid", owner: "kid", config: plan, updatedAt: iso(at(THU, "16:03")) });
    await runWatchWith(w2.io, at(THU, "16:05"));
    w2.watches.set("kid", { userId: "kid", owner: "kid", config: { ...plan, days: { 4: "16:15", 6: "10:00" } }, updatedAt: iso(at(THU, "16:20")) });
    await runWatchWith(w2.io, at(THU, "16:25"));
    ok(w2.sent.length === 1 && w2.sent[0].mail.subject.includes("未着のお知らせ"), `ほかの曜日を変えただけなら、きょうの分は続く：${w2.sent.map((x) => x.mail.subject).join(" / ")}`);
    // 控えのメール：次の予定と、入室と数える時間。すぎてから決めたときは、そのことを書く
    const before = watchChangedMail("ソラ", plan, KEY, at(THU, "16:03")).text;
    ok(before.includes("次の予定：1月14日(木) 16:15〜16:45") && before.includes("16:00〜16:45") && !before.includes("数えません"), `控え（始まる前）：\n${before.split("――")[0]}`);
    const after = watchChangedMail("ソラ", plan, KEY, at(THU, "17:00")).text;
    ok(after.includes("次の予定：1月21日(木) 16:15〜16:45") && after.includes("きょう（16:15〜）の分は、始まりの時刻をすぎてから決めたので、数えません"), `控え（すぎてから）：\n${after.split("――")[0]}`);
    ok(nextWatchSession({ ...plan, paused: true }, at(THU, "10:00")) === null && !watchChangedMail("", { ...plan, paused: true }, KEY, at(THU, "10:00")).text.includes("次の予定"), "止めているあいだは、次の予定を書かない");
    // 設定ページの「さいきんの記録」
    const rows = watchRecent({ "2027-01-14": { plan: "16:15/30", enter: at(THU, "16:19") }, "2027-01-12": { plan: "19:00/60" }, "2027-01-13": { sit: [[1, 2]] }, "2027-01-01": { plan: "19:00/60" } }, at(THU, "18:00"));
    ok(rows.length === 2 && rows[0].state === "in" && rows[0].enter === "16:19" && rows[0].span === "16:15〜16:45" && rows[1].state === "none" && rows[1].day.startsWith("1月12日"), `さいきんの記録：${JSON.stringify(rows)}`);
    ok(watchRecent({ "2027-01-14": { plan: "19:00/60" } }, at(THU, "18:00"))[0].state === "soon", "まだ終わっていない予定は「これから」");
    const kids = await watchKidsWith(w2.io, w2.plus.get("kid")!, at(THU, "16:30"));
    ok(kids[0].recent.length === 1 && kids[0].recent[0].state === "soon", "設定ページに、さいきんの記録が出る");
  }

  // ---- ケーススタディ（2026-12-31 夜。保護者・お子さんの両方の目線で、通しで確かめた場面を、点検に残す）
  {
    // (あ) 予定より前（18:30）から集中していて、そのまま予定の時間に入った：入室は、始めた時刻。未着のお知らせは出ない
    const w = home();
    for (let m = 0; m <= 10; m++) await noteSeatWith(w.io, "kid", at(WED, "18:30") + m * 60_000);
    const before = await watchTodayWith(w.io, "kid", at(WED, "18:41"), async () => null);
    ok(before.today?.entered === false, "予定の15分前より前：まだ、入室ではない");
    for (let m = 11; m <= 50; m++) await noteSeatWith(w.io, "kid", at(WED, "18:30") + m * 60_000);
    const after = await watchTodayWith(w.io, "kid", at(WED, "18:46"), async () => null);
    ok(after.today?.entered === true, "予定の15分前をこえて集中が続いたら、入室");
    await runWatchWith(w.io, at(WED, "19:10"));
    ok(w.sent.length === 0, "前から集中していた日は、未着のお知らせを出さない");
    await runWatchWith(w.io, at(WED, "20:10"));
    const d = w.sent[0]?.mail;
    ok(w.sent.length === 1 && !!d && d.text.includes("入室：18:30（予定より30分まえ）") && d.text.includes("集中：約50分"), `前から集中していた日の報告：\n${d?.text.split("――")[0]}`);

    // (い) 予定の終わりの1分前（19:59）に入室：未着のお知らせ → 入室のお知らせ → 当日の報告（入室 19:59）
    const w2 = home();
    await runWatchWith(w2.io, at(WED, "19:10"));
    await noteSeatWith(w2.io, "kid", at(WED, "19:59"));
    await runWatchWith(w2.io, at(WED, "20:00"));
    await runWatchWith(w2.io, at(WED, "20:10"));
    ok(w2.sent.length === 3 && w2.sent[1].mail.subject.includes("19:59に入室") && w2.sent[2].mail.text.includes("入室：19:59（予定より59分あと）"), `終わりの1分前の入室：${w2.sent.map((x) => x.mail.subject).join(" / ")}`);

    // (う) 予定の終わりをすぎてから（20:01）始めた集中は、入室にしない
    const w3 = home();
    await noteSeatWith(w3.io, "kid", at(WED, "20:01"));
    await runWatchWith(w3.io, at(WED, "20:10"));
    ok(w3.sent.at(-1)?.mail.subject.includes("入室の記録なし") === true, "予定の終わりをすぎてからの集中は、入室にしない");

    // (え) 家族プラン：きょうだい2人が同じ予定。1人だけ入室 → 未着のお知らせは、入室していない子の分だけ。当日の報告は、1人ずつ
    const f = world();
    f.plus.set("dad", rec("dad", { sub: sub("family"), key: KEY, mail: "parent@example.com", kids: ["k1", "k2"] }));
    f.plus.set("k1", rec("k1", { family: "dad" }));
    f.plus.set("k2", rec("k2", { family: "dad" }));
    f.nicks.set("k1", "ソラ");
    f.nicks.set("k2", "ウミ");
    f.watches.set("k1", { userId: "k1", owner: "dad", config: MWF, updatedAt: iso(T0) });
    f.watches.set("k2", { userId: "k2", owner: "dad", config: MWF, updatedAt: iso(T0) });
    await noteSeatWith(f.io, "k1", at(WED, "18:55"));
    await runWatchWith(f.io, at(WED, "19:10"));
    ok(f.sent.length === 1 && f.sent[0].to === "parent@example.com" && f.sent[0].mail.subject.includes("ウミさん") && !f.sent[0].mail.subject.includes("ソラ"), `家族プラン：未着のお知らせは、入室していない子の分だけ：${f.sent.map((x) => x.mail.subject).join(" / ")}`);
    await runWatchWith(f.io, at(WED, "20:10"));
    const subs = f.sent.slice(1).map((x) => x.mail.subject);
    ok(f.sent.length === 3 && subs.some((x) => x.includes("ソラさん") && !x.includes("入室の記録なし")) && subs.some((x) => x.includes("ウミさん") && x.includes("入室の記録なし")), `家族プラン：当日の報告は、1人ずつ：${subs.join(" / ")}`);
    const kids = await watchKidsWith(f.io, f.plus.get("dad")!, at(WED, "20:11"));
    // 設定ページ：申し込んだアカウント（1人め。ここでは予定なし）と、きょうだい2人
    ok(kids.length === 3 && kids[0].recent.length === 0 && kids[1].nick === "ソラ" && kids[1].recent[0]?.state === "in" && kids[2].nick === "ウミ" && kids[2].recent[0]?.state === "none", `家族プラン：設定ページの「さいきんの記録」も、1人ずつ：${JSON.stringify(kids.map((k) => [k.nick, k.recent[0]]))}`);
  }

  // ---- 見本と、書かない言葉
  const samples = watchSamples();
  // 見本に出してよいリンクは、自習室の場所（だれでも開けるページ）だけ。設定ページのリンク（鍵つき）は、出さない
  ok(samples.length === 2 && samples.every((s) => !s.mail.text.replaceAll(WATCH_ROOM_URL, "").includes("http") && !s.mail.text.includes("/plus/hogosha") && !s.mail.text.includes("設定ページ") && s.mail.text.includes("ソラさん")), "見本には、設定ページのリンクと行が入らない");
  ok(samples[0].mail.text.includes(WATCH_HOW_IN), "未着のお知らせの見本に、お子さんの入り方が入る");
  {
    const tell = watchTellKid(MWF);
    ok(tell.startsWith("月・水・金 19:00〜20:00は、自習の時間にしよう。") && tell.includes("「自習室に入る」") && tell.includes("「集中をはじめる」") && tell.includes(WATCH_ROOM_URL) && !/円|料金|申し込/.test(tell), `お子さんに伝える文（予定・ボタンの名前・自習室の場所。値段は書かない）：${tell}`);
  }
  const all = [...samples.map((s) => `${s.mail.subject}\n${s.mail.text}`)].join("\n");
  ok(!/No\.?1|合格|成績が上が|最短|最速|塾|個別指導|オンライン自習室|ラーニング/.test(all), "見本に、書かない言葉が入っていない");
  ok(WATCH.lateMin === 10 && WATCH.reportAfterMin === 10 && WATCH.earlyMin === 15, "時刻の決まり（未着10分・報告は終わりの10分後・15分前から入室）");

  if (errors.length) {
    console.error(`✗ ${errors.length}件`);
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`✓ 問題ありません（見守りの設定：未着のお知らせ ${WATCH.lateMin}分後・当日の報告 終わりの${WATCH.reportAfterMin}分後・入室は${WATCH.earlyMin}分前から／メールに正解の数は入らない）`);
}
void main();
