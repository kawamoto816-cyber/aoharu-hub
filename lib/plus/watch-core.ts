import { addDays, jstDate } from "@/lib/station/bin";
import { addSit, dailyFacts, dueActions, enterTime, enterWindow, pruneDays, reportAt, sitEnter, type CycleFact, type DayState, type LogFact } from "@/lib/station/mimamori";
import type { Mail } from "./mail";
import type { PlusRecord } from "./rules";
import { EMPTY_WATCH, checkWatch, hasPlan, watchCameMail, watchChangedMail, watchDailyMail, watchKidIds, watchLabel, watchLateMail, watchLinked, watchOn, watchRecent, watchSession, watchWeekCounts, type WatchConfig, type WatchRecent, type WatchRecord } from "./watch";

// 見守りの設定の「動かし方」（決まりと文は lib/plus/watch.ts）。DB・メールには、入れ物 WatchIO をとおして触る
// （本番の入れ物は lib/plus/watch-store.ts。点検 scripts/check-plus-watch.ts は、にせの入れ物で同じ関数を動かす）。

const HOUR = 3_600_000;

export interface WatchIO {
  /** 見守りの設定がある全員ぶん */
  list(): Promise<WatchRecord[]>;
  get(userId: string): Promise<WatchRecord | null>;
  put(rec: WatchRecord): Promise<void>;
  /** 日ごとの記録（日付 → 見たこと・送ったこと） */
  days(userId: string): Promise<Record<string, DayState>>;
  putDays(userId: string, days: Record<string, DayState>): Promise<void>;
  /** プラスルームの記録（送り先・鍵・申し込み） */
  plus(userId: string): Promise<PlusRecord | null>;
  /** そのアカウントが、いまプラスルームを使えるか（お試し・コード・教室の席・ほかのプランもふくむ） */
  access(userId: string): Promise<boolean>;
  /** ニックネーム（決めていなければ空） */
  nick(userId: string): Promise<string>;
  /** いま自由席にいる人（アカウント → 座った時刻） */
  present(nowMs: number): Promise<Map<string, number>>;
  cycles(userId: string, fromMs: number, toMs: number): Promise<CycleFact[]>;
  log(userId: string, fromMs: number, toMs: number): Promise<LogFact[]>;
  /** メールを送る（送れたら true） */
  send(to: string, mail: Mail): Promise<boolean>;
  /** 1回だけの印（同じ名前の2回目は false）と、その取り消し */
  claim(name: string): Promise<boolean>;
  release(name: string): Promise<void>;
}

/**
 * このお子さんの見守りのお知らせを、この送り先に届けてよいか。
 * 送り先とつながっていて（lib/plus/watch.ts の watchLinked）、そのアカウントが、いまプラスルームを使えること。
 * きょうだいは、家族プランが続いていれば使えている（watchLinked が見ている）ので、もう一度は読まない。
 */
export async function allowedWith(io: WatchIO, owner: PlusRecord | null, kidId: string): Promise<boolean> {
  if (!watchLinked(owner, kidId)) return false;
  return owner.userId !== kidId || (await io.access(kidId));
}

/** 設定ページでえらべるお子さん（順番は、いつも同じ） */
async function kidIdsWith(io: WatchIO, owner: PlusRecord): Promise<string[]> {
  const out: string[] = [];
  for (const id of watchKidIds(owner)) if (await allowedWith(io, owner, id)) out.push(id);
  return out;
}

// ---------- 設定ページ（保護者の方） ----------

export interface WatchKidView {
  /** ニックネーム（決めていなければ空） */
  nick: string;
  config: WatchConfig;
  /** さいきん7日の予定と入室（新しい日が上。無ければ空） */
  recent: WatchRecent[];
}

/** 設定ページに出す、お子さんごとの見守りの設定（プラスルームを使えていなければ、空） */
export async function watchKidsWith(io: WatchIO, owner: PlusRecord, nowMs: number = Date.now()): Promise<WatchKidView[]> {
  const out: WatchKidView[] = [];
  for (const id of await kidIdsWith(io, owner)) {
    const rec = await io.get(id);
    // ほかの申し込みで決めた設定（前につないでいた家族プラン など）は、見せない・引きつがない
    const mine = !!rec && rec.owner === owner.userId;
    out.push({ nick: await io.nick(id), config: mine ? rec.config : EMPTY_WATCH, recent: mine ? watchRecent(await io.days(id).catch(() => ({})), nowMs) : [] });
  }
  return out;
}

export type SaveResult = { ok: true; config: WatchConfig } | { ok: false; error: string };

/**
 * 見守りの設定を保存する。kid＝設定ページに出した順の番号（0＝申し込んだアカウント）。アカウントのIDは、画面に出さない。
 * 変わったときは、控えのメールを送り先に送る。
 */
export async function saveWatchWith(io: WatchIO, owner: PlusRecord, kid: unknown, input: unknown, now: number): Promise<SaveResult> {
  const ids = await kidIdsWith(io, owner);
  if (!ids.length) return { ok: false, error: "見守りの設定は、プラスルームを使えているあいだ、使えます。" };
  if (typeof kid !== "number" || !Number.isInteger(kid) || kid < 0 || kid >= ids.length) return { ok: false, error: "お子さんをえらび直してください。" };
  const c = checkWatch(input);
  if (!c.ok) return c;
  const id = ids[kid];
  const cur = await io.get(id);
  const before = cur && cur.owner === owner.userId ? cur.config : null;
  await io.put({ userId: id, owner: owner.userId, config: c.value, updatedAt: new Date(now).toISOString() });
  const same = JSON.stringify(before ?? EMPTY_WATCH) === JSON.stringify(c.value);
  if (!same && owner.mail && owner.key) {
    // 控えが送れなくても、保存は済んでいる
    await io.send(owner.mail, watchChangedMail(await io.nick(id), c.value, owner.key, now)).catch(() => false);
  }
  return { ok: true, config: c.value };
}

// ---------- 定時の処理（5分ごと） ----------

export interface WatchRun {
  /** 見守りの設定がある人数 */
  watched: number;
  /** いまの時間に予定があって、申し込みも生きていて、見にいった人数 */
  checked: number;
  late: number;
  daily: number;
  errors: string[];
  /** 時間切れで、次の回に回した */
  cut: boolean;
}

/**
 * きょうの予定を、始まりの時刻をすぎてから決めた（変えた）か。そのときは、きょうの分は数えない
 * （お子さんが知らないうちに、未着のお知らせや「入室の記録なし」が届くのを防ぐ。2026-12-31）。
 * 前から同じ時刻で見ていた日（日ごとの記録の plan の時刻が同じ）は、ほかの曜日や長さを変えただけなので、そのまま続ける。
 */
const setTooLate = (rec: WatchRecord, s: { startMs: number }, day: DayState | undefined, planKey: string) =>
  day?.plan?.split("/")[0] !== planKey.split("/")[0] && Date.parse(rec.updatedAt) > s.startMs;

/** その日の予定の印（始める時刻と長さ。「19:00/60」の形）。日ごとの記録の plan と、送った印の名前に使う */
function planKeyOf(date: string, c: WatchConfig, length: number): string {
  return `${c.days[new Date(`${date}T00:00:00Z`).getUTCDay()] ?? ""}/${length}`;
}

/**
 * きょうの予定を見て、入室の記録・未着のお知らせ・当日の報告を出す。何度呼ばれても、同じメールは1回だけ。
 * budgetMs：この時間をすぎたら、残りは次の回に回す（未着のお知らせは予定の終わりまで、当日の報告は3時間、送れる）。
 */
export async function runWatchWith(io: WatchIO, nowMs: number, budgetMs = 25_000, clock: () => number = Date.now): Promise<WatchRun> {
  const started = clock();
  const all = await io.list();
  const out: WatchRun = { watched: all.length, checked: 0, late: 0, daily: 0, errors: [], cut: false };
  const today = jstDate(nowMs);
  // いまの時間に、きょうの予定がかかっている人だけを見る（予定の15分前から、当日の報告の3時間後まで）
  const due = all.filter((w) => {
    if (!watchOn(w.config)) return false;
    const s = watchSession(today, w.config);
    return !!s && nowMs >= enterWindow(s).from && nowMs < reportAt(s) + 3 * HOUR;
  });
  if (!due.length) return out;
  let present: Map<string, number> | null = null;
  const owners = new Map<string, PlusRecord | null>();

  for (const w of due) {
    if (clock() - started > budgetMs) {
      out.cut = true;
      break;
    }
    try {
      if (!owners.has(w.owner)) owners.set(w.owner, await io.plus(w.owner));
      const owner = owners.get(w.owner) ?? null;
      if (!watchLinked(owner, w.userId) || !(await allowedWith(io, owner, w.userId))) continue;
      const s = watchSession(today, w.config)!;
      const win = enterWindow(s);
      const days = await io.days(w.userId);
      const before = days[today] ?? {};
      const planKey = planKeyOf(today, w.config, s.length);
      if (setTooLate(w, s, days[today], planKey)) continue;
      out.checked++;
      // きょうの予定が、途中で変わったとき（保護者の方が、設定ページで時刻や長さを変えた）は、新しい予定として、はじめから見る。
      // 前の予定で送ったお知らせ・報告や、前の予定の入室を、新しい予定のものとして数えない（2026-12-31：同じ日に時刻を変えると、当日の報告が届かなかった）
      // ただし、その日に座っていた時間（sit）は、予定によらない事実なので、残す
      const st: DayState = before.plan && before.plan !== planKey ? { plan: planKey, ...(before.sit ? { sit: before.sit } : {}) } : { ...before, plan: planKey };
      // 集中の知らせが届いたときに残した「座っていた時間」から、入室を数える（定時の処理が見ていない間に座って立った人・予定をあとから変えた人も、もれない）
      const sat = sitEnter(s, st.sit);
      if (sat !== null && (st.enter === undefined || sat < st.enter)) st.enter = sat;
      // いま席にいるか（集中の記録は、終わってから届くので、席にいるのを見たら入室と数える）
      if (st.enter === undefined && nowMs <= reportAt(s)) {
        present ??= await io.present(nowMs);
        const since = present.get(w.userId);
        if (since !== undefined && since <= win.to) st.enter = since;
      }
      // 未着のお知らせのあとに入室した：当日の報告を待たずに、入室を知らせる（1回だけ。当日の報告の時刻をすぎていたら、報告にまかせる）
      if (st.late && st.enter !== undefined && !st.came && !st.daily && nowMs < reportAt(s)) {
        const mark = `watch:${w.userId}:${today}:${planKey}:came`;
        if (await io.claim(mark)) {
          let sent = false;
          try {
            sent = await io.send(owner.mail, watchCameMail(await io.nick(w.userId), s, st.enter, owner.key));
          } finally {
            if (!sent) await io.release(mark).catch(() => undefined);
          }
          if (sent) st.came = true;
        } else st.came = true;
      }
      if (dueActions(nowMs, s, st, st.enter !== undefined).length) {
        // 予定より前に始めた長い集中も拾えるように、2時間前から読む
        const cycles = await io.cycles(w.userId, win.from - 2 * HOUR, reportAt(s));
        const t = enterTime(s, { presentSince: null, cycles });
        if (t !== null && (st.enter === undefined || t < st.enter)) st.enter = t;
        let nick: string | null = null;
        const nickOf = async () => (nick ??= await io.nick(w.userId));
        for (const a of dueActions(nowMs, s, st, st.enter !== undefined)) {
          // 記録の保存に失敗した回があっても、同じメールを二度送らないための印（予定ごと。同じ日に予定を変えたら、新しい予定のぶんは、また1回ずつ送れる）
          const mark = `watch:${w.userId}:${today}:${planKey}:${a}`;
          if (!(await io.claim(mark))) {
            if (a === "late") st.late = true;
            else st.daily = true;
            continue;
          }
          let sent = false;
          try {
            if (a === "late") sent = await io.send(owner.mail, watchLateMail(await nickOf(), s, nowMs, owner.key));
            else {
              const log = await io.log(w.userId, win.from - 2 * HOUR, reportAt(s));
              sent = await io.send(owner.mail, watchDailyMail(await nickOf(), s, dailyFacts(s, { presentSince: null, cycles }, log, st.enter, st.sit), owner.key));
            }
          } finally {
            if (!sent) await io.release(mark).catch(() => undefined);
          }
          if (!sent) continue;
          if (a === "late") {
            st.late = true;
            out.late++;
          } else {
            st.daily = true;
            out.daily++;
          }
        }
      }
      if (JSON.stringify(st) !== JSON.stringify(before)) {
        // 読んでから書くまでのあいだに届いた集中の知らせを、消さない
        const latest = await io.days(w.userId);
        const sit = latest[today]?.sit ?? st.sit;
        await io.putDays(w.userId, pruneDays({ ...latest, [today]: { ...st, ...(sit ? { sit } : {}) } }, today));
      }
    } catch (e) {
      out.errors.push(`${w.userId.slice(0, 12)}: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  return out;
}

// ---------- 週のまとめ・お子さんの画面 ----------

/**
 * 自習室から、集中の知らせ（1分ごと）が届いたとき：見守りの予定がある人は、その日の「座っていた時間」に残す。
 * 入室を、5分ごとの定時の処理が見たときだけでなく、その場で残すため（2026-12-31 じゅんさんの本番でのテスト：
 * 16:19〜16:44 に集中したのに、当日の報告が「入室の記録なし」だった。集中の記録は、ふり返りを書くまで届かない）。
 * 予定の時間の中なら、入室の時刻も、その場で入れる。
 */
export async function noteSeatWith(io: WatchIO, userId: string, nowMs: number): Promise<void> {
  const rec = await io.get(userId);
  if (!rec || !hasPlan(rec.config)) return;
  const today = jstDate(nowMs);
  const days = await io.days(userId);
  const before = days[today] ?? {};
  const st: DayState = { ...before, sit: addSit(before.sit, nowMs) };
  const s0 = watchOn(rec.config) ? watchSession(today, rec.config) : null;
  const s = s0 && !setTooLate(rec, s0, days[today], planKeyOf(today, rec.config, s0.length)) ? s0 : null;
  if (s) {
    const planKey = planKeyOf(today, rec.config, s.length);
    const sat = sitEnter(s, st.sit);
    if (sat !== null && (!st.plan || st.plan === planKey) && (st.enter === undefined || sat < st.enter)) {
      st.plan = planKey;
      st.enter = sat;
    }
  }
  if (JSON.stringify(st) !== JSON.stringify(before)) await io.putDays(userId, pruneDays({ ...days, [today]: st }, today));
}

/** 週のまとめに入れる「予定◯回のうち、◯回に入室」（その週に予定が無かった・この申し込みで設定していない人は null）。ownerId＝週のまとめを受け取る申し込みのアカウント */
export async function watchWeekWith(io: WatchIO, ownerId: string, userId: string, monday: string): Promise<{ planned: number; entered: number } | null> {
  const rec = await io.get(userId);
  if (!rec || rec.owner !== ownerId) return null;
  const counts = watchWeekCounts(
    Array.from({ length: 7 }, (_, i) => addDays(monday, i)),
    await io.days(userId),
  );
  return counts.planned > 0 ? counts : null;
}

/**
 * このアカウントに、いま動いている見守りの予定があるか（予定が決めてあり、止めておらず、届けてよい送り先がある）。
 * 自由席は、ニックネームを決めた人だけ、入室と集中の記録を受け取っていた。見守りの予定がある人は、ニックネームを決めていなくても受け取る
 * （2026-12-31。お子さんが自習室に入ったのに、保護者の方に「入室の記録なし」と届くのを防ぐ。ほかの人の画面には、ニックネームが無い席は出ない）。
 */
export async function watchSeatWith(io: WatchIO, userId: string): Promise<boolean> {
  const rec = await io.get(userId);
  if (!rec || !watchOn(rec.config)) return false;
  return allowedWith(io, await io.plus(rec.owner), userId);
}

export interface WatchToday {
  /** 見守りの予定があるか（無ければ、画面には何も出さない） */
  member: boolean;
  /** きょうの予定（無い日・お知らせを止めているあいだは null） */
  today: { start: string; end: string; entered: boolean; over: boolean } | null;
  /** 予定（「月・水・金 19:00〜20:00」の形。無ければ空） */
  plan: string;
  /** 保護者の方が、お知らせを止めている */
  paused: boolean;
  /** きょうの予定は、始まりの時刻をすぎてから決まったので、きょうは数えない（today は null） */
  skipToday?: boolean;
}

/** お子さんの画面（自由席・部屋）に出す、見守りの予定。presentSince＝いま席にいるなら、座った時刻 */
export async function watchTodayWith(io: WatchIO, userId: string, nowMs: number, presentSince: () => Promise<number | null>): Promise<WatchToday> {
  const none: WatchToday = { member: false, today: null, plan: "", paused: false };
  const rec = await io.get(userId);
  if (!rec || !hasPlan(rec.config)) return none;
  if (!(await allowedWith(io, await io.plus(rec.owner), userId))) return none;
  const base = { member: true, plan: watchLabel(rec.config), paused: rec.config.paused };
  // 止めているあいだも、予定があることは、お子さんに見せる（再開したときに、知らないうちに始まっていた、とならないように）
  if (rec.config.paused) return { ...base, today: null };
  const date = jstDate(nowMs);
  const s = watchSession(date, rec.config);
  if (!s) return { ...base, today: null };
  const start = rec.config.days[new Date(`${date}T00:00:00Z`).getUTCDay()]!;
  const end = new Date(s.endMs + 9 * HOUR).toISOString().slice(11, 16);
  // 日ごとの記録の入室は、いまの予定のものだけを数える（同じ日に予定が変わったら、前の予定の入室は、新しい予定の入室ではない）
  const day = (await io.days(userId))[date];
  // 始まりの時刻をすぎてから決めた予定は、きょうは数えないので、きょうの予定としては出さない
  if (setTooLate(rec, s, day, planKeyOf(date, rec.config, s.length))) return { ...base, today: null, skipToday: true };
  let entered = day?.enter !== undefined && (!day.plan || day.plan === planKeyOf(date, rec.config, s.length));
  // その日に座っていた時間が、予定の時間に重なっていれば、入室（予定をあとから変えたときも）
  if (!entered && sitEnter(s, day?.sit) !== null) entered = true;
  // 定時の処理（5分ごと）がまだ見ていなくても、いま席にいれば、入室と出す
  if (!entered && nowMs >= enterWindow(s).from && nowMs <= s.endMs) {
    const since = await presentSince();
    entered = since !== null && since <= s.endMs;
  }
  return { ...base, today: { start, end, entered, over: nowMs > s.endMs } };
}
