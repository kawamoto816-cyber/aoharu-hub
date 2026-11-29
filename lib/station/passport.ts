import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { LEVELS } from "@/lib/school";
import {
  addDays,
  binOf,
  isDate,
  isFullRide,
  isSlot,
  jstDate,
  rideMin,
  SLOTS,
  type Slot,
} from "@/lib/station/bin";

// アオハルパスポート：本人の学びの記録を1か所にまとめて読む（2026-11-29 代表の指示・第2段）。
//   ・セルフ学習ログ（station_learn_log。端末から送られた、解いた数・正解の数・単元模試の回数）
//   ・ラーニングトレインの乗車の記録（station_bin_rides）
//   ・アオハルームの集中の記録（station_room_cycles）
// 新しい保存はしない。いまある記録を、日本時間の日ごとに並べるだけ。読めないときは ready:false を返す。
// 同じ形を、本人の画面（/station/passport）・学校に出す記録（/station/passport/record）・職員室の共有リンク（/station/staff/view/[token]）で使う。

const DAY = 24 * 3600 * 1000;
/** 1回に出せる期間の上限（日） */
export const PASSPORT_MAX_DAYS = 92;
/** 何も指定しないときの期間（日） */
export const PASSPORT_DEFAULT_DAYS = 28;

export interface PassUnit {
  id: string;
  name: string;
  /** 教科（例：中学校 数学）。地図に無い単元は空 */
  subject: string;
  solved: number;
  correct: number;
  moshi: number;
}

export interface PassRide {
  slot: Slot;
  name: string;
  inMs: number;
  outMs: number | null;
  /** 乗っていた分（下車していなければ 0） */
  min: number;
  /** 遅れずに乗り、最後まで乗ったか */
  full: boolean;
  /** 本人が書いた「今日やること」。共有リンクでは出さない */
  plan: string;
}

export interface PassDay {
  date: string;
  solved: number;
  correct: number;
  moshi: number;
  units: PassUnit[];
  rides: PassRide[];
  roomMin: number;
  roomCycles: number;
}

export interface PassTotal {
  days: number;
  solved: number;
  correct: number;
  moshi: number;
  units: number;
  rides: number;
  rideMin: number;
  roomMin: number;
}

export interface PassSubject {
  /** 教科（例：中学校 数学）。地図に無い単元は「そのほか」 */
  subject: string;
  /** 学んだ単元の名前（解いた数の多い順） */
  units: string[];
  solved: number;
  correct: number;
  moshi: number;
  /** 学習した日数 */
  days: number;
}

export interface Passport {
  ready: boolean;
  member: { nick: string; grade: string } | null;
  from: string;
  to: string;
  /** 記録のある日だけ。新しい日が先 */
  days: PassDay[];
  total: PassTotal;
  /** 教科ごとのまとめ（解いた数の多い順） */
  subjects: PassSubject[];
}

export interface LogIn {
  at: string;
  unit: string;
  solved: number;
  correct: number;
  moshi: number;
}
export interface RideIn {
  bin_date: string;
  slot: string;
  checkin_at: string;
  checkout_at: string | null;
  plan: string;
}
export interface CycleIn {
  at: string;
  focus_sec: number;
}

let UNIT_NAMES: Map<string, { name: string; subject: string }> | null = null;
/** 単元の id から、名前と教科を引く（学校の教科の地図から） */
export function unitLabel(id: string): { name: string; subject: string } {
  if (!UNIT_NAMES) {
    UNIT_NAMES = new Map();
    for (const l of LEVELS)
      for (const s of l.subjects)
        for (const g of s.groups)
          for (const u of g.units)
            UNIT_NAMES.set(u.id, {
              name: u.name,
              subject: `${l.name} ${s.name}`,
            });
  }
  return UNIT_NAMES.get(id) ?? { name: id, subject: "" };
}

/** 期間を決める（両端を含む・日本時間）。形がおかしい・逆さま・長すぎるときは、きょうまでの28日にする */
export function periodOf(
  from: string | undefined,
  to: string | undefined,
  nowMs = Date.now(),
): { from: string; to: string } {
  const today = jstDate(nowMs);
  const t = isDate(to) && to <= today ? to : today;
  const fallback = addDays(t, -(PASSPORT_DEFAULT_DAYS - 1));
  if (!isDate(from) || from > t) return { from: fallback, to: t };
  const span =
    Math.round(
      (Date.parse(`${t}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY,
    ) + 1;
  return {
    from:
      span > PASSPORT_MAX_DAYS ? addDays(t, -(PASSPORT_MAX_DAYS - 1)) : from,
    to: t,
  };
}

/** 画面でえらべる期間（日） */
export const PASSPORT_SPANS = [7, 28, PASSPORT_MAX_DAYS] as const;

/** 「きょうまでの何日ぶんか」から期間を決める。えらべる日数でなければ28日 */
export function periodOfDays(
  days: string | undefined,
  nowMs = Date.now(),
): { days: number; from: string; to: string } {
  const n = Number(days);
  const span = (PASSPORT_SPANS as readonly number[]).includes(n)
    ? n
    : PASSPORT_DEFAULT_DAYS;
  const to = jstDate(nowMs);
  return { days: span, from: addDays(to, -(span - 1)), to };
}

/** 3種類の記録を、日ごとにまとめる（純粋な関数） */
export function buildPassport(
  input: { logs: LogIn[]; rides: RideIn[]; cycles: CycleIn[] },
  from: string,
  to: string,
): { days: PassDay[]; total: PassTotal; subjects: PassSubject[] } {
  const days = new Map<
    string,
    PassDay & { byUnit: Map<string, PassUnit>; roomSec: number }
  >();
  const dayOf = (date: string) => {
    let d = days.get(date);
    if (!d) {
      d = {
        date,
        solved: 0,
        correct: 0,
        moshi: 0,
        units: [],
        rides: [],
        roomMin: 0,
        roomCycles: 0,
        byUnit: new Map(),
        roomSec: 0,
      };
      days.set(date, d);
    }
    return d;
  };
  const inRange = (date: string) => date >= from && date <= to;

  for (const r of input.logs) {
    const date = jstDate(Date.parse(r.at));
    if (!inRange(date)) continue;
    const d = dayOf(date);
    const u = d.byUnit.get(r.unit) ?? {
      id: r.unit,
      ...unitLabel(r.unit),
      solved: 0,
      correct: 0,
      moshi: 0,
    };
    u.solved += r.solved;
    u.correct += r.correct;
    u.moshi += r.moshi;
    d.byUnit.set(r.unit, u);
    d.solved += r.solved;
    d.correct += r.correct;
    d.moshi += r.moshi;
  }
  for (const r of input.rides) {
    if (!isDate(r.bin_date) || !isSlot(r.slot) || !inRange(r.bin_date))
      continue;
    const bin = binOf(r.bin_date, r.slot);
    const inMs = Date.parse(r.checkin_at);
    const outMs = r.checkout_at ? Date.parse(r.checkout_at) : null;
    dayOf(r.bin_date).rides.push({
      slot: r.slot,
      name: SLOTS[r.slot].name,
      inMs,
      outMs,
      min: outMs ? rideMin(bin, inMs, outMs) : 0,
      full: outMs ? isFullRide(bin, inMs, outMs) : false,
      plan: r.plan ?? "",
    });
  }
  for (const c of input.cycles) {
    const date = jstDate(Date.parse(c.at));
    if (!inRange(date)) continue;
    const d = dayOf(date);
    d.roomSec += c.focus_sec;
    d.roomCycles++;
  }

  const out: PassDay[] = [...days.values()]
    .map(({ byUnit, roomSec, ...d }) => ({
      ...d,
      units: [...byUnit.values()].sort(
        (a, b) => b.solved - a.solved || a.id.localeCompare(b.id),
      ),
      roomMin: Math.round(roomSec / 60),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
  const unitIds = new Set<string>();
  const total: PassTotal = {
    days: out.length,
    solved: 0,
    correct: 0,
    moshi: 0,
    units: 0,
    rides: 0,
    rideMin: 0,
    roomMin: 0,
  };
  for (const d of out) {
    total.solved += d.solved;
    total.correct += d.correct;
    total.moshi += d.moshi;
    for (const u of d.units) unitIds.add(u.id);
    total.rides += d.rides.length;
    total.rideMin += d.rides.reduce((s, r) => s + r.min, 0);
    total.roomMin += d.roomMin;
  }
  total.units = unitIds.size;

  const bySubject = new Map<
    string,
    {
      units: Map<string, number>;
      solved: number;
      correct: number;
      moshi: number;
      days: Set<string>;
    }
  >();
  for (const d of out) {
    for (const u of d.units) {
      const key = u.subject || "そのほか";
      const sub = bySubject.get(key) ?? {
        units: new Map<string, number>(),
        solved: 0,
        correct: 0,
        moshi: 0,
        days: new Set<string>(),
      };
      sub.units.set(u.name, (sub.units.get(u.name) ?? 0) + u.solved);
      sub.solved += u.solved;
      sub.correct += u.correct;
      sub.moshi += u.moshi;
      sub.days.add(d.date);
      bySubject.set(key, sub);
    }
  }
  const subjects: PassSubject[] = [...bySubject.entries()]
    .map(([subject, v]) => ({
      subject,
      units: [...v.units.entries()].sort((a, b) => b[1] - a[1]).map(([n]) => n),
      solved: v.solved,
      correct: v.correct,
      moshi: v.moshi,
      days: v.days.size,
    }))
    .sort(
      (a, b) => b.solved - a.solved || a.subject.localeCompare(b.subject, "ja"),
    );
  return { days: out, total, subjects };
}

const EMPTY_TOTAL: PassTotal = {
  days: 0,
  solved: 0,
  correct: 0,
  moshi: 0,
  units: 0,
  rides: 0,
  rideMin: 0,
  roomMin: 0,
};

/** 1人ぶんのパスポートを読む（期間は両端を含む・日本時間） */
export async function loadPassport(
  userId: string,
  from: string,
  to: string,
): Promise<Passport> {
  const empty: Passport = {
    ready: false,
    member: null,
    from,
    to,
    days: [],
    total: EMPTY_TOTAL,
    subjects: [],
  };
  try {
    const db = getSupabaseAdmin();
    const fromIso = new Date(`${from}T00:00:00+09:00`).toISOString();
    const toIso = new Date(
      Date.parse(`${to}T00:00:00+09:00`) + DAY,
    ).toISOString();
    const [logs, rides, cycles, member] = await Promise.all([
      db
        .from("station_learn_log")
        .select("at,unit,solved,correct,moshi")
        .eq("user_id", userId)
        .gte("at", fromIso)
        .lt("at", toIso)
        .order("at", { ascending: true })
        .limit(5000),
      db
        .from("station_bin_rides")
        .select("bin_date,slot,checkin_at,checkout_at,plan")
        .eq("user_id", userId)
        .gte("bin_date", from)
        .lte("bin_date", to)
        .limit(500),
      db
        .from("station_room_cycles")
        .select("at,focus_sec")
        .eq("user_id", userId)
        .gte("at", fromIso)
        .lt("at", toIso)
        .limit(5000),
      db
        .from("station_members")
        .select("nick,grade")
        .eq("user_id", userId)
        .limit(1),
    ]);
    // 学習ログが読めなければ、保存先が使えないとみなす。乗車・自習室のテーブルが無いだけなら、その分を空にして続ける
    if (logs.error) return empty;
    const built = buildPassport(
      {
        logs: (logs.data ?? []) as LogIn[],
        rides: (rides.data ?? []) as RideIn[],
        cycles: (cycles.data ?? []) as CycleIn[],
      },
      from,
      to,
    );
    const m = (member.data ?? [])[0] as
      { nick: string; grade: string } | undefined;
    return {
      ready: true,
      member: m ? { nick: m.nick ?? "", grade: m.grade ?? "" } : null,
      from,
      to,
      ...built,
    };
  } catch {
    return empty;
  }
}
