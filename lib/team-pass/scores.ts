import { getOrCreateSubscription } from "@bluespring/aoharu-entitlements";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { setSetting } from "@/lib/social/store";
import { getTeamPass, TEAM_METADATA_KIND } from "./store";

// 塾・教室の先生用ダッシュボードに出す「単元模試・模試の得点」。
// 得点は生徒の端末（localStorage）にしか無いので、招待コードを入れた人の分だけ、端末からまとめて受け取って持つ。
// 保存先は app_settings の juku_scores:<userId>（1人1行。届くたびに前の記録と合わせる）。新しいテーブルは作らない。
// 入れるのは、単元のID・回数・得点率・日付だけ。答えの中身は入れない。

export interface MoshiScore {
  /** 解いた回数 */
  c: number;
  /** 最高の得点率（0〜100） */
  best: number;
  /** 最後の得点率（0〜100） */
  last: number;
  /** 最後に解いた日（ISO） */
  at: string;
  /** 最高の得点率をとった日（ISO。2026-12-27 より前に届いた記録には無い） */
  bat?: string;
  /** 1回ごとの記録（いつ・得点率）。届くたびに足していく（新しい順に12回まで）。課題の「できた」に使う */
  log?: [string, number][];
}
/** 分かっている単元模試の記録（いつ・得点率） */
export function triesOf(m: MoshiScore): { at: string; pct: number }[] {
  const out = new Map<string, number>();
  for (const [at, pct] of m.log ?? []) out.set(at, pct);
  if (m.bat) out.set(m.bat, m.best);
  if (m.at) out.set(m.at, m.last);
  return [...out].map(([at, pct]) => ({ at, pct }));
}
export interface ExamScore {
  title: string;
  at: string;
  score: number;
  total: number;
}
export interface ScoreSnap {
  at: string;
  moshi: Record<string, MoshiScore>;
  exams: ExamScore[];
}

const KEY = (userId: string) => `juku_scores:${userId}`;
const UNIT_RE = /^[a-z0-9-]{1,80}$/;
const MAX_UNITS = 1200;
const MAX_EXAMS = 30;
const int = (v: unknown, max: number) =>
  typeof v === "number" && Number.isFinite(v)
    ? Math.max(0, Math.min(max, Math.round(v)))
    : 0;
const iso = (v: unknown) =>
  typeof v === "string" && !Number.isNaN(Date.parse(v))
    ? new Date(v).toISOString()
    : "";

/** 端末から来たものを、決めた形だけにする（純粋な関数） */
export function cleanScores(body: unknown, now = new Date()): ScoreSnap {
  const b = (body && typeof body === "object" ? body : {}) as {
    moshi?: unknown;
    exams?: unknown;
  };
  const moshi: Record<string, MoshiScore> = {};
  if (b.moshi && typeof b.moshi === "object") {
    for (const [unit, v] of Object.entries(
      b.moshi as Record<string, unknown>,
    ).slice(0, MAX_UNITS)) {
      if (!UNIT_RE.test(unit) || !v || typeof v !== "object") continue;
      const r = v as Record<string, unknown>;
      const c = int(r.c, 9999);
      if (!c) continue;
      moshi[unit] = {
        c,
        best: int(r.best, 100),
        last: int(r.last, 100),
        at: iso(r.at),
        ...(iso(r.bat) ? { bat: iso(r.bat) } : {}),
      };
    }
  }
  const exams: ExamScore[] = [];
  if (Array.isArray(b.exams)) {
    for (const v of b.exams.slice(0, MAX_EXAMS)) {
      if (!v || typeof v !== "object") continue;
      const r = v as Record<string, unknown>;
      const total = int(r.total, 100000);
      const at = iso(r.at);
      if (!total || !at || typeof r.title !== "string") continue;
      exams.push({
        title: r.title.replace(/[\u0000-\u001f]/g, "").slice(0, 60),
        at,
        score: Math.min(total, int(r.score, 100000)),
        total,
      });
    }
  }
  return { at: now.toISOString(), moshi, exams };
}

const MAX_TRIES = 12;

/**
 * 前に届いた記録に、いま届いた記録を足す（純粋な関数）。
 * 端末は「いまの記録の全部」を送ってくるので、2台の端末を使う人の片方の記録が、もう片方で消えないようにする。
 * 回数は多いほう、最高点は高いほう、最後の点は新しいほうを残す。
 */
export function mergeScores(prev: ScoreSnap | null, next: ScoreSnap): ScoreSnap {
  const moshi: Record<string, MoshiScore> = { ...(prev?.moshi ?? {}) };
  for (const [unit, n] of Object.entries(next.moshi)) {
    const p = prev?.moshi[unit];
    const tries = new Map<string, number>();
    for (const t of [...(p ? triesOf(p) : []), ...triesOf(n)]) tries.set(t.at, t.pct);
    const log = [...tries].sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, MAX_TRIES);
    const newer = !p || n.at >= p.at ? n : p;
    const top = !p || n.best >= p.best ? n : p;
    moshi[unit] = {
      c: Math.max(p?.c ?? 0, n.c),
      best: top.best,
      last: newer.last,
      at: newer.at,
      ...(top.bat ? { bat: top.bat } : {}),
      ...(log.length ? { log } : {}),
    };
  }
  const exams = new Map<string, ExamScore>();
  for (const e of [...(prev?.exams ?? []), ...next.exams]) exams.set(`${e.at} ${e.title}`, e);
  return {
    at: next.at,
    moshi,
    exams: [...exams.values()].sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, MAX_EXAMS),
  };
}

/** いま、有効な招待コードの利用者か（そうでない人の得点は受け取らない） */
export async function isTeamMember(userId: string): Promise<boolean> {
  const row = await getOrCreateSubscription(userId);
  const price = row.stripe_price_id ?? "";
  const head = `${TEAM_METADATA_KIND}:`;
  if (!price.startsWith(head)) return false;
  const pass = await getTeamPass(price.slice(head.length));
  return (
    !!pass &&
    pass.users.includes(userId) &&
    Date.parse(pass.endsAt) > Date.now()
  );
}

export async function saveScores(
  userId: string,
  snap: ScoreSnap,
): Promise<void> {
  const prev = (await loadScores([userId])).get(userId) ?? null;
  await setSetting(KEY(userId), JSON.stringify(mergeScores(prev, snap)));
}

/** 何人分かをまとめて読む。まだ届いていない人は入らない */
export async function loadScores(
  userIds: string[],
): Promise<Map<string, ScoreSnap>> {
  const out = new Map<string, ScoreSnap>();
  if (!userIds.length) return out;
  const { data, error } = await getSupabaseAdmin()
    .from("app_settings")
    .select("key,value")
    .in("key", userIds.map(KEY));
  if (error) throw new Error(`app_settings select: ${error.message}`);
  for (const x of (data ?? []) as { key: string; value: string }[]) {
    try {
      const v = JSON.parse(x.value) as ScoreSnap;
      out.set(x.key.slice("juku_scores:".length), {
        at: v.at ?? "",
        moshi: v.moshi ?? {},
        exams: v.exams ?? [],
      });
    } catch {
      // こわれた行は読まない
    }
  }
  return out;
}
