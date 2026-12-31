import "server-only";
import { getOrCreateSubscription, isExpiredSeasonPass } from "@bluespring/aoharu-entitlements";
import { getSetting } from "@/lib/social/store";
import { COURSES, type CourseKind } from "@/lib/station/course-kinds";
import { jukuSeatOf } from "@/lib/team-pass/kyoka-plan";
import { accessOf, type PlusAccess, type PlusContext, type PlusRecord } from "./rules";
import { getPlus } from "./store";

// プラスルームを使えるか（サーバー）。プラスルームの記録に、ほかの契約（教室の席・Pro・受験シーズンパス・直前コース）を合わせて決める。
// 決まりは lib/plus/rules.ts。読めなかったもの（Supabase に届かない など）は「無い」として、ほかの道の読みとりを続ける。

const BLOCKING = ["past_due", "canceled", "incomplete_expired", "unpaid"];
const KINDS = Object.keys(COURSES) as CourseKind[];

export async function plusContext(userId: string): Promise<PlusContext> {
  const row = await getOrCreateSubscription(userId).catch(() => null);
  const planActive = !!row && row.plan !== "free" && !BLOCKING.includes(row.status) && !isExpiredSeasonPass(row);
  const seat = !!row && !!(await jukuSeatOf(userId, row.stripe_price_id).catch(() => null));
  // 直前コース（買ったときの期限まで）。いくつか買っていたら、いちばんおそい期限
  const ends = await Promise.all(KINDS.map((k) => getSetting(`course_pass:${k}:${userId}`).catch(() => null)));
  const times = ends.map((e) => (e ? Date.parse(e) : NaN)).filter((t) => Number.isFinite(t));
  return { planActive, seat, courseEnds: times.length ? new Date(Math.max(...times)).toISOString() : null };
}

export async function plusAccess(userId: string, now: number = Date.now()): Promise<PlusAccess & { rec: PlusRecord | null }> {
  const [rec, ctx] = await Promise.all([getPlus(userId).catch(() => null), plusContext(userId)]);
  return { ...accessOf(rec, ctx, now), rec };
}
