import { getOrCreateSubscription, type Plan } from "@bluespring/aoharu-entitlements";
import { getTeamPass, roleOf, TEAM_METADATA_KIND, type TeamPass } from "./store";
import type { SeatRole } from "./seats";

// 教科の機能（教科のAI・入試モード）で使うプランを、塾の席を見て決める（2026-12-27）。
//
// subscriptions の plan は、ほかのアプリ（添削・面接練習など）と共通なので、席のちがいを書けない：
//   教科の席       … subscriptions は free。ここで、教科の機能だけ Pro と同じにする。
//   総合型選抜の席 … subscriptions は max（総合型選抜のアプリを全部使うため）。ここで、教科の機能だけ無料と同じにする。
//   両方の席・先生・席の種類がないコード … subscriptions のまま（max）。
// 塾のコードで使っていない人は、subscriptions のプランをそのまま返す（コードの読みこみはしない）。

const BLOCKING = ["past_due", "canceled", "incomplete_expired", "unpaid"];
const HEAD = `${TEAM_METADATA_KIND}:`;

export interface JukuSeat {
  code: string;
  org: string;
  role: SeatRole;
  endsAt: string;
  pass: TeamPass;
}

/** いま有効な塾のコードで使っている人なら、その席。そうでなければ null */
export async function jukuSeatOf(userId: string, priceId: string | null | undefined): Promise<JukuSeat | null> {
  if (!priceId?.startsWith(HEAD)) return null;
  const pass = await getTeamPass(priceId.slice(HEAD.length));
  if (!pass || !pass.users.includes(userId) || Date.parse(pass.endsAt) <= Date.now()) return null;
  return { code: pass.code, org: pass.org ?? "", role: roleOf(pass, userId), endsAt: pass.endsAt, pass };
}

/** 教科の機能で使うプラン。読めないときは free */
export async function kyokaPlan(userId: string): Promise<Plan> {
  const row = await getOrCreateSubscription(userId);
  const base: Plan = row.plan !== "free" && BLOCKING.includes(row.status) ? "free" : row.plan;
  const seat = await jukuSeatOf(userId, row.stripe_price_id).catch(() => null);
  if (seat?.role === "kyoka") return "pro";
  if (seat?.role === "sogo") return "free";
  return base;
}
