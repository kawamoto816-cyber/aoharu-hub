import "server-only";
import { APP_KEYS } from "@/lib/aoharu-entitlements";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { TOC_LIVE } from "@/lib/toc/flags";
import { plusState } from "./access";
import { hasMonthCap, liveTier, monthLeft, monthUnits, type AiTier } from "./ai-rules";

// 教科のAIの回数を、プラスルームにつなぐ（サーバー）。決まりは lib/plus/ai-rules.ts。
// 公開の前（TOC_LIVE.plusRoom が false）は、何も変えない（いままでの段のまま・月の天井も数えない）。

/** 教科のAIで使う段。plan＝lib/team-pass/kyoka-plan.ts の kyokaPlan の答え */
export async function aiTier(plan: "free" | "pro" | "max", userId: string): Promise<AiTier> {
  if (!TOC_LIVE.plusRoom || plan !== "free") return plan;
  // 登録＝お試しの入口：まだお試しを始めていない人は、ここで始まる（autoTrial）
  return liveTier(plan, await plusState(userId, true).catch(() => null));
}

const jstMonthStartIso = () => new Date(`${new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 7)}-01T00:00:00+09:00`).toISOString();

/**
 * 月の天井までの残り（単位）。天井のない段・登録なしは Infinity。
 * usage_log を数える：なぜなぜ先生（start）・ツッコミAI（judge）・声で説明（judge）は1回＝1、オシエル（complete）は1回＝3。
 * 数えられないとき（Supabase 不通）は、通す。
 */
export async function monthLeftFor(tier: AiTier, userId: string | null): Promise<number> {
  if (!userId || !hasMonthCap(tier)) return Infinity;
  try {
    const db = getSupabaseAdmin();
    const since = jstMonthStartIso();
    const [a, b] = await Promise.all([
      db
        .from("usage_log")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId)
        .in("app_key", [APP_KEYS.NAZE, APP_KEYS.TSUKKOMI, APP_KEYS.KOE])
        .in("action", ["start", "judge"])
        .gte("created_at", since),
      db.from("usage_log").select("*", { count: "exact", head: true }).eq("user_id", userId).eq("app_key", APP_KEYS.OSHIERU).eq("action", "complete").gte("created_at", since),
    ]);
    if (a.error || b.error) throw new Error((a.error ?? b.error)?.message ?? "count failed");
    return monthLeft(monthUnits(a.count ?? 0, b.count ?? 0));
  } catch (e) {
    console.warn("[plus-ai] month count skipped:", e instanceof Error ? e.message : e);
    return Infinity;
  }
}
