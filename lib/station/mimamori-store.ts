import { randomBytes } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import { jstDate } from "./bin";
import {
  MIMAMORI,
  changedMail,
  checkConfig,
  dailyFacts,
  dailyMail,
  dueActions,
  enterTime,
  enterWindow,
  lateMail,
  linkMail,
  pruneDays,
  reportAt,
  sessionOn,
  subActive,
  weekCounts,
  weeklyDue,
  weeklyMail,
  type CycleFact,
  type DayState,
  type LogFact,
  type Mail,
  type MimamoriConfig,
  type MimamoriSub,
  type Session,
} from "./mimamori";
import { buildReport, type Report, type ReportLog } from "./mimamori-report";
import { unitLabel } from "./passport";
import { getRoomMember } from "./room-store";

// アオハル オンライン自習室「見守りコース」の保存と、定時の処理（2026-12-28）。決まりは mimamori.ts、月額の契約は mimamori-stripe.ts。
// 保存先は app_settings（key/value。新しいテーブルは作らない）：
//   mimamori:<ユーザーID>        → MimamoriRecord（設定・契約の写し・送ったものの記録）
//   mimamori_key:<鍵>            → ユーザーID（保護者の方の設定ページの鍵）
//   mimamori_sub:<契約ID>        → ユーザーID（Stripe の通知から引く）
//   mimamori_members             → ユーザーIDの一覧（定時の処理が回る相手）
//   mimamori_apply:<申し込みID>  → 申し込みの控え（支払いが済むまで）
// 入室と学習の記録は、いまある表を読むだけ：station_room_presence（いま席にいる人）・station_room_cycles（集中の記録）・station_learn_log（解いた数）。
// お子さんの本名・学校名は持たない（ニックネームと学年だけ。station_members）。メールアドレスは、保護者の方が入れたもの。

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
/** 席にいるとみなす時間（lib/station/room-store.ts の PRESENT_MS と同じ） */
const PRESENT_MS = 150_000;
const MEMBERS_KEY = "mimamori_members";
const recKey = (userId: string) => `mimamori:${userId}`;

export interface MimamoriRecord {
  userId: string;
  /** 保護者の方の設定ページの鍵（URLに入る） */
  key: string;
  config: MimamoriConfig;
  sub: MimamoriSub | null;
  createdAt: string;
  /** 申し込みの控えを送った */
  welcomed?: boolean;
  /** 日ごとの記録（日付 → 見たこと・送ったこと）。100日ぶん（mimamori.ts の DAYS_KEPT） */
  days: Record<string, DayState>;
  /** 最後に週の報告を出した週（月曜の日付） */
  weekly?: string;
  /** 設定ページのリンクを送り直した時刻 */
  resentAt?: string;
}

export const newKey = () => randomBytes(24).toString("base64url");
export const isKey = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9_-]{24,64}$/.test(v);

export async function getRecord(userId: string): Promise<MimamoriRecord | null> {
  const raw = await getSetting(recKey(userId));
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as MimamoriRecord;
    if (!r || typeof r !== "object" || r.userId !== userId || !isKey(r.key)) return null;
    const c = checkConfig(r.config);
    return { ...r, config: c.ok ? c.value : { days: {}, length: 60, email: "", paused: false }, days: r.days && typeof r.days === "object" ? r.days : {}, sub: r.sub ?? null };
  } catch {
    return null;
  }
}

export async function saveRecord(rec: MimamoriRecord): Promise<void> {
  await setSetting(recKey(rec.userId), JSON.stringify(rec));
}

/** 鍵から引く（保護者の方の設定ページ） */
export async function getRecordByKey(key: unknown): Promise<MimamoriRecord | null> {
  if (!isKey(key)) return null;
  const userId = await getSetting(`mimamori_key:${key}`);
  if (!userId) return null;
  const rec = await getRecord(userId);
  return rec && rec.key === key ? rec : null;
}

export async function getRecordBySub(subId: string): Promise<MimamoriRecord | null> {
  const userId = await getSetting(`mimamori_sub:${subId}`);
  return userId ? getRecord(userId) : null;
}

export async function listMembers(): Promise<string[]> {
  const raw = await getSetting(MEMBERS_KEY);
  if (!raw) return [];
  try {
    const v = JSON.parse(raw) as unknown;
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** 新しい契約を保存して、引くための鍵を置く */
export async function registerRecord(rec: MimamoriRecord): Promise<void> {
  await saveRecord(rec);
  await setSetting(`mimamori_key:${rec.key}`, rec.userId);
  if (rec.sub) await setSetting(`mimamori_sub:${rec.sub.subId}`, rec.userId);
  const list = await listMembers();
  if (!list.includes(rec.userId)) await setSetting(MEMBERS_KEY, JSON.stringify([...list, rec.userId]));
}

/**
 * 1回だけの印（同じ名前の2回目は false）。Webhook と、支払いから戻った画面が、ほぼ同時に同じ処理をしても、メールを1通にするため。
 * app_settings の主キー（key）に insert する（lib/cron-lock.ts と同じやり方）。印そのものが使えないときは true（止めるより動かす）。
 */
export async function claimOnce(name: string): Promise<boolean> {
  try {
    const now = new Date().toISOString();
    const { error } = await getSupabaseAdmin().from("app_settings").insert({ key: `mimamori_once:${name}`, value: now, updated_at: now });
    if (error) return (error as { code?: string }).code !== "23505";
    return true;
  } catch {
    return true;
  }
}

// ---------- メール ----------

/** 1通送る。鍵（RESEND_API_KEY）が無いときは false。送れなかったときは投げる */
export async function sendMimamoriMail(to: string, mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: MIMAMORI.mailFrom, to: [to], reply_to: MIMAMORI.replyTo, subject: mail.subject, text: mail.text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return true;
}

// ---------- 設定の変更（保護者の方の設定ページから） ----------

/** 設定を保存して、控えのメールを送る（送り先が変わったときは、前の送り先にも） */
export async function saveConfig(rec: MimamoriRecord, input: unknown): Promise<{ ok: true; rec: MimamoriRecord } | { ok: false; error: string }> {
  const c = checkConfig(input, true);
  if (!c.ok) return c;
  const before = rec.config;
  const fresh = (await getRecord(rec.userId)) ?? rec;
  const next: MimamoriRecord = { ...fresh, config: c.value };
  await saveRecord(next);
  const same = JSON.stringify(before) === JSON.stringify(c.value);
  if (!same) {
    const mail = changedMail(c.value, next.key);
    const to = [...new Set([c.value.email, before.email].filter(Boolean))];
    for (const t of to) await sendMimamoriMail(t, mail).catch((e) => console.error("[mimamori] changed mail", e instanceof Error ? e.message : e));
  }
  return { ok: true, rec: next };
}

/** 設定ページのリンクを、登録してある送り先に送り直す（1時間に1回まで）。送ったら true */
export async function resendLink(rec: MimamoriRecord, nowMs = Date.now()): Promise<boolean> {
  if (!rec.config.email) return false;
  if (rec.resentAt && nowMs - Date.parse(rec.resentAt) < HOUR) return false;
  const sent = await sendMimamoriMail(rec.config.email, linkMail(rec.key));
  const fresh = (await getRecord(rec.userId)) ?? rec;
  await saveRecord({ ...fresh, resentAt: new Date(nowMs).toISOString() });
  return sent;
}

// ---------- 入室と学習の記録を読む ----------

const iso = (ms: number) => new Date(ms).toISOString();

/** いま席にいる人（ユーザーID → 座った時刻） */
export async function presentNow(nowMs: number): Promise<Map<string, number>> {
  const { data, error } = await getSupabaseAdmin()
    .from("station_room_presence")
    .select("user_id,since,seen_at")
    .gte("seen_at", iso(nowMs - PRESENT_MS))
    .limit(2000);
  if (error) throw new Error(`station_room_presence: ${error.message}`);
  const out = new Map<string, number>();
  for (const r of (data ?? []) as { user_id: string; since: string; seen_at: string }[]) {
    const since = Date.parse(r.since);
    // 偽の DB では絞りこめないことがあるので、ここでも確かめる
    if (Number.isFinite(since) && Date.parse(r.seen_at) >= nowMs - PRESENT_MS) out.set(r.user_id, since);
  }
  return out;
}

/** その人の、期間の中に始めた集中 */
export async function loadCycles(userId: string, fromMs: number, toMs: number): Promise<CycleFact[]> {
  const { data, error } = await getSupabaseAdmin()
    .from("station_room_cycles")
    .select("at,focus_sec,completed")
    .eq("user_id", userId)
    .gte("at", iso(fromMs))
    .lte("at", iso(toMs))
    .limit(1000);
  if (error) throw new Error(`station_room_cycles: ${error.message}`);
  return ((data ?? []) as { at: string; focus_sec: number; completed: boolean }[])
    .map((r) => ({ atMs: Date.parse(r.at), focusSec: Number(r.focus_sec) || 0, completed: r.completed === true }))
    .filter((c) => Number.isFinite(c.atMs) && c.atMs >= fromMs && c.atMs <= toMs);
}

/** その人の、期間の中の学習ログ（単元の名前つき） */
export async function loadLog(userId: string, fromMs: number, toMs: number): Promise<LogFact[]> {
  const { data, error } = await getSupabaseAdmin()
    .from("station_learn_log")
    .select("at,unit,solved,correct,moshi")
    .eq("user_id", userId)
    .gte("at", iso(fromMs))
    .lte("at", iso(toMs))
    .limit(5000);
  if (error) throw new Error(`station_learn_log: ${error.message}`);
  return ((data ?? []) as { at: string; unit: string; solved: number; correct: number; moshi: number }[])
    .map((r) => ({ atMs: Date.parse(r.at), unitName: unitLabel(r.unit).name, solved: Number(r.solved) || 0, correct: Number(r.correct) || 0, moshi: Number(r.moshi) || 0 }))
    .filter((l) => Number.isFinite(l.atMs) && l.atMs >= fromMs && l.atMs <= toMs);
}

// ---------- 図でみる1枚レポート（保護者の方のページ） ----------

/** その人の、これまでの全部の学習ログ（単元のIDのまま）。新しい順に、2万行まで */
export async function loadLogAll(userId: string, max = 20000): Promise<ReportLog[]> {
  const out: ReportLog[] = [];
  while (out.length < max) {
    const { data, error } = await getSupabaseAdmin()
      .from("station_learn_log")
      .select("at,unit,solved,correct,moshi")
      .eq("user_id", userId)
      .order("at", { ascending: false })
      .order("id", { ascending: false })
      .range(out.length, out.length + 999);
    if (error) throw new Error(`station_learn_log: ${error.message}`);
    const rows = (data ?? []) as { at: string; unit: string; solved: number; correct: number; moshi: number }[];
    for (const r of rows) out.push({ at: r.at, unit: r.unit, solved: Number(r.solved) || 0, correct: Number(r.correct) || 0, moshi: Number(r.moshi) || 0 });
    if (rows.length < 1000) break;
  }
  return out;
}

/** その週（月曜から）のレポートを作る。読むのは、いまある記録だけ（新しい保存はしない） */
export async function loadReport(rec: MimamoriRecord, monday: string, nowMs: number = Date.now()): Promise<Report> {
  const from = Date.parse(`${monday}T00:00:00+09:00`);
  const [member, cycles, log] = await Promise.all([getRoomMember(rec.userId), loadCycles(rec.userId, from - 21 * DAY, from + 7 * DAY - 1), loadLogAll(rec.userId)]);
  return buildReport({ nick: member?.nick ?? "", grade: member?.grade ?? "", monday, nowMs, config: rec.config, days: rec.days, cycles, log });
}

// ---------- 定時の処理（5分ごと） ----------

export interface RunResult {
  members: number;
  /** 契約が生きていて、見にいった人数 */
  checked: number;
  late: number;
  daily: number;
  weekly: number;
  errors: string[];
  /** 時間切れで、次の回に回した */
  cut: boolean;
}

const planOf = (c: MimamoriConfig, s: Session) => `${c.days[new Date(`${s.date}T00:00:00Z`).getUTCDay()] ?? ""}/${s.length}`;

/** 日ごとの記録を、読み直した控えに書きもどす（設定ページの保存と重なっても、設定を消さないため） */
async function saveDays(userId: string, patch: (r: MimamoriRecord) => void, today: string): Promise<void> {
  const fresh = await getRecord(userId);
  if (!fresh) return;
  patch(fresh);
  fresh.days = pruneDays(fresh.days, today);
  await saveRecord(fresh);
}

/**
 * 見守りコースの定時の処理。契約が生きている人について、きょうの予定を見て、
 * 入室の記録・未着のお知らせ・当日の報告を出し、月曜の朝は週の報告を出す。何度呼ばれても、同じメールは1回だけ。
 * budgetMs：この時間をすぎたら、残りは次の回に回す（未着のお知らせは予定の終わりまで、当日の報告は3時間、送れる）。
 */
export async function runMimamori(nowMs: number = Date.now(), budgetMs = 45_000): Promise<RunResult> {
  const started = Date.now();
  const ids = await listMembers();
  const out: RunResult = { members: ids.length, checked: 0, late: 0, daily: 0, weekly: 0, errors: [], cut: false };
  if (!ids.length) return out;
  const today = jstDate(nowMs);
  const weekMonday = weeklyDue(nowMs);
  let present: Map<string, number> | null = null;

  for (const id of ids) {
    if (Date.now() - started > budgetMs) {
      out.cut = true;
      break;
    }
    try {
      const rec = await getRecord(id);
      if (!rec || !subActive(rec.sub, nowMs) || !rec.config.email || rec.config.paused) continue;
      out.checked++;
      const { email } = rec.config;
      let nick: string | null = null;
      const nickOf = async () => (nick ??= (await getRoomMember(id))?.nick ?? "");

      // きょうの予定
      const s = sessionOn(today, rec.config);
      if (s && nowMs >= enterWindow(s).from && nowMs < reportAt(s) + 3 * HOUR) {
        const w = enterWindow(s);
        const before = rec.days[today] ?? {};
        const st: DayState = { ...before, plan: before.plan ?? planOf(rec.config, s) };
        // いま席にいるか（集中の記録は、終わってから届くので、席にいるのを見たら入室と数える）
        if (st.enter === undefined && nowMs <= reportAt(s)) {
          present ??= await presentNow(nowMs);
          const since = present.get(id);
          if (since !== undefined && since <= w.to) st.enter = since;
        }
        if (dueActions(nowMs, s, st, st.enter !== undefined).length) {
          // 予定より前に始めた長い集中（50分）も拾えるように、2時間前から読む
          const cycles = await loadCycles(id, w.from - 2 * HOUR, reportAt(s));
          const t = enterTime(s, { presentSince: null, cycles });
          if (t !== null && (st.enter === undefined || t < st.enter)) st.enter = t;
          for (const a of dueActions(nowMs, s, st, st.enter !== undefined)) {
            if (a === "late") {
              if (await sendMimamoriMail(email, lateMail(await nickOf(), s, nowMs, rec.key))) {
                st.late = true;
                out.late++;
              }
            } else {
              const log = await loadLog(id, w.from - 2 * HOUR, reportAt(s));
              const facts = dailyFacts(s, { presentSince: null, cycles }, log, st.enter);
              if (await sendMimamoriMail(email, dailyMail(await nickOf(), s, facts, rec.key))) {
                st.daily = true;
                out.daily++;
              }
            }
          }
        }
        if (JSON.stringify(st) !== JSON.stringify(before)) await saveDays(id, (r) => void (r.days[today] = st), today);
      }

      // 週の報告（月曜の朝）。前の週に、予定か学習の記録が1つでもあるとき
      if (weekMonday && rec.weekly !== weekMonday) {
        const from = Date.parse(`${weekMonday}T00:00:00+09:00`);
        const to = from + 7 * DAY - 1;
        let sent = true;
        if (Date.parse(rec.createdAt) <= to) {
          const fresh = (await getRecord(id)) ?? rec;
          const counts = weekCounts(weekMonday, fresh.days);
          const cycles = await loadCycles(id, from, to);
          const log = await loadLog(id, from, to);
          const units: string[] = [];
          for (const l of log) if (l.unitName && !units.includes(l.unitName)) units.push(l.unitName);
          const facts = {
            ...counts,
            focusMin: Math.floor(cycles.reduce((a, c) => a + c.focusSec, 0) / 60),
            solved: log.reduce((a, l) => a + l.solved, 0),
            correct: log.reduce((a, l) => a + l.correct, 0),
            moshi: log.reduce((a, l) => a + l.moshi, 0),
            units,
          };
          if (facts.planned || facts.focusMin || facts.solved || facts.moshi) {
            sent = await sendMimamoriMail(email, weeklyMail(await nickOf(), weekMonday, facts, rec.key));
            if (sent) out.weekly++;
          }
        }
        if (sent) await saveDays(id, (r) => void (r.weekly = weekMonday), today);
      }
    } catch (e) {
      out.errors.push(`${id.slice(0, 12)}: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  return out;
}

// ---------- 生徒の画面（自由席）に出す、きょうの予定 ----------

export interface TodayView {
  /** 見守りコースを使っているか（使っていなければ、画面には何も出さない） */
  member: boolean;
  /** きょうの予定（無い日・報告を止めている日は null） */
  today: { start: string; end: string; entered: boolean; over: boolean } | null;
}

/** 自由席の画面に出す、きょうの予定（見守りコースを使っている人だけ） */
export async function todayView(userId: string, nowMs: number = Date.now()): Promise<TodayView> {
  const rec = await getRecord(userId).catch(() => null);
  if (!rec || !subActive(rec.sub, nowMs)) return { member: false, today: null };
  if (rec.config.paused) return { member: true, today: null };
  const date = jstDate(nowMs);
  const s = sessionOn(date, rec.config);
  if (!s) return { member: true, today: null };
  const hm = rec.config.days[new Date(`${date}T00:00:00Z`).getUTCDay()]!;
  const end = new Date(s.endMs + 9 * HOUR).toISOString().slice(11, 16);
  let entered = rec.days[date]?.enter !== undefined;
  // 定時の処理（5分ごと）がまだ見ていなくても、いま席にいれば、入室と出す
  if (!entered && nowMs >= enterWindow(s).from && nowMs <= s.endMs) {
    const { data } = await getSupabaseAdmin().from("station_room_presence").select("since,seen_at").eq("user_id", userId).maybeSingle();
    const row = data as { since: string; seen_at: string } | null;
    entered = !!row && Date.parse(row.seen_at) >= nowMs - PRESENT_MS && Date.parse(row.since) <= s.endMs;
  }
  return { member: true, today: { start: hm, end, entered, over: nowMs > s.endMs } };
}
