import "server-only";
import { currentUser } from "@clerk/nextjs/server";
import { getOrCreateSubscription, isExpiredSeasonPass } from "@bluespring/aoharu-entitlements";
import { getSetting } from "@/lib/social/store";
import { COURSES, type CourseKind } from "@/lib/station/course-kinds";
import { jukuSeatOf } from "@/lib/team-pass/kyoka-plan";
import { accessOf, familyCovers, type PlusAccess, type PlusContext, type PlusRecord, type PlusVia } from "./rules";
import { ensureTrial, getPlus } from "./store";
import { healPlus } from "./stripe";

// プラスルームを使えるか（サーバー）。プラスルームの記録に、ほかの契約（教室の席・Pro・受験シーズンパス・直前コース）を合わせて決める。
// 決まりは lib/plus/rules.ts。読めなかったもの（Supabase に届かない など）は「無い」として、ほかの道の読みとりを続ける。
// strict を付けると、読めなかったときに例外を投げる（「使えない」と「分からない」を見分けたいとき。plusOk が使う）。

const BLOCKING = ["past_due", "canceled", "incomplete_expired", "unpaid"];
const KINDS = Object.keys(COURSES) as CourseKind[];
const soft = <T,>(p: Promise<T>, strict: boolean): Promise<T | null> => (strict ? p : p.catch(() => null));

export async function plusContext(userId: string, strict = false): Promise<PlusContext> {
  const row = await soft(getOrCreateSubscription(userId), strict);
  const planActive = !!row && row.plan !== "free" && !BLOCKING.includes(row.status) && !isExpiredSeasonPass(row);
  const seat = !!row && !!(await soft(jukuSeatOf(userId, row.stripe_price_id), strict));
  // 直前コース（買ったときの期限まで）。いくつか買っていたら、いちばんおそい期限
  const ends = await Promise.all(KINDS.map((k) => soft(getSetting(`course_pass:${k}:${userId}`), strict)));
  const times = ends.map((e) => (e ? Date.parse(e) : NaN)).filter((t) => Number.isFinite(t));
  return { planActive, seat, courseEnds: times.length ? new Date(Math.max(...times)).toISOString() : null };
}

export async function plusAccess(userId: string, now: number = Date.now(), strict = false): Promise<PlusAccess & { rec: PlusRecord | null }> {
  const [rec, ctx] = await Promise.all([soft(getPlus(userId), strict), plusContext(userId, strict)]);
  // きょうだいのアカウント：つないである家族プランの契約が、続いているか
  if (rec?.family) {
    const owner = await soft(getPlus(rec.family), strict);
    ctx.family = owner?.sub ? { alive: familyCovers(owner, userId), endsAt: owner.sub.periodEnd } : null;
  }
  return { ...accessOf(rec, ctx, now), rec };
}

/** お試しを始める（もう始めていたら、そのまま）。アカウントを作った時刻で、お試しの終わりが決まる（lib/plus/rules.ts の trialEndsFor） */
export async function startTrial(userId: string): Promise<PlusRecord> {
  const u = await currentUser().catch(() => null);
  return ensureTrial(userId, typeof u?.createdAt === "number" ? u.createdAt : Date.now());
}

// 「セーブ」の窓口や教科のAIは、開いているあいだ何度も呼ばれる。「使える」の答えだけ、同じサーバーの中で1分覚えておく
// （「使えない」は覚えない：申し込んだ・お試しを始めたあと、すぐ使えるように）。
const okUntil = new Map<string, { via: PlusVia; exp: number }>();

/** 使える（どの道で）／使えない（読みとりができて、はっきり分かった）／null＝分からない（読めなかった） */
export type PlusState = { ok: true; via: PlusVia } | { ok: false } | null;

/**
 * プラスルームを使えるか。端末は「使えない」を受け取ると「その日かぎり」の記録を消すので、読めなかっただけのときに「使えない」を返さない。
 * autoTrial：まだお試しを始めていない人は、ここで始める（公開のあとの、登録＝お試しの入口）。
 */
export async function plusState(userId: string, autoTrial = false): Promise<PlusState> {
  const now = Date.now();
  const hit = okUntil.get(userId);
  if (hit && hit.exp > now) return { ok: true, via: hit.via };
  let a: PlusAccess;
  try {
    a = await plusAccess(userId, now, true);
    // 使えないとき：支払いは済んでいるのに、写せていないだけかもしれない（Webhook が届かず、支払いのあとにページへ戻らなかった）。確かめ直す
    if (!a.ok && (await healPlus(userId).catch(() => false))) a = await plusAccess(userId, Date.now(), true);
    if (autoTrial && a.canStartTrial) {
      await startTrial(userId);
      a = await plusAccess(userId, Date.now(), true);
    }
  } catch {
    // どこかが読めなかった：読めたところだけで「使える」と分かれば使える。そうでなければ「分からない」
    const s = await plusAccess(userId, now).catch(() => null);
    if (!s?.ok) return null;
    a = s;
  }
  if (!a.ok) return { ok: false };
  okUntil.set(userId, { via: a.via, exp: now + 60_000 });
  if (okUntil.size > 5000) for (const [k, v] of okUntil) if (v.exp <= now) okUntil.delete(k);
  return { ok: true, via: a.via };
}

/** 「セーブ」を使えるか。true＝使える／false＝使えない／null＝分からない */
export async function plusOk(userId: string, autoTrial = false): Promise<boolean | null> {
  const s = await plusState(userId, autoTrial);
  return s ? s.ok : null;
}
