import crypto from "node:crypto";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";

// アオハルパスポートの共有リンクの鍵（Supabase: station_shares。定義は docs/station-share.sql）。
// マイページの「保護者と共有」（lib/parent-share。受験書類の進み具合）とは別の鍵。こちらの鍵で開けるのは /station/staff/view/[token] だけ。
// テーブルがまだ無いなど読み書きできないときは ready:false / null を返し、画面は「準備中」と出す（parent_shares の鍵で代用しない）。

const newToken = () => crypto.randomBytes(24).toString("base64url");

/** いまの鍵。ready=false は保存先が使えない。token=null はまだ作っていない */
export async function getStationShare(
  userId: string,
): Promise<{ ready: boolean; token: string | null }> {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from("station_shares")
      .select("token")
      .eq("user_id", userId)
      .limit(1);
    if (error) return { ready: false, token: null };
    return {
      ready: true,
      token: (data?.[0] as { token: string } | undefined)?.token ?? null,
    };
  } catch {
    return { ready: false, token: null };
  }
}

/** 新しい鍵を作って置きかえる（前のリンクは開けなくなる）。保存できなければ null */
export async function regenerateStationShare(
  userId: string,
): Promise<string | null> {
  try {
    const token = newToken();
    const { error } = await getSupabaseAdmin()
      .from("station_shares")
      .upsert(
        { user_id: userId, token, created_at: new Date().toISOString() },
        { onConflict: "user_id" },
      );
    return error ? null : token;
  } catch {
    return null;
  }
}

/** まだ無ければ作る。あればそのまま返す */
export async function ensureStationShare(
  userId: string,
): Promise<string | null> {
  const cur = await getStationShare(userId);
  if (!cur.ready) return null;
  return cur.token ?? regenerateStationShare(userId);
}

/** 鍵から持ち主を引く。見つからなければ null（無効なリンク） */
export async function resolveStationShare(
  token: string,
): Promise<string | null> {
  if (!token || token.length < 20) return null;
  try {
    const { data, error } = await getSupabaseAdmin()
      .from("station_shares")
      .select("user_id")
      .eq("token", token)
      .limit(1);
    if (error || !data?.length) return null;
    return (data[0] as { user_id: string }).user_id;
  } catch {
    return null;
  }
}
