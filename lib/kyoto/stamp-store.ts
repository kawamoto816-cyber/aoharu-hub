import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";

// アオハルスタンプラリーの記録をアカウントに保存する（Supabase: kyoto_stamps。定義は docs/kyoto-stamp.sql）。
// テーブルがまだ無いなど読み書きできないときは null / false を返し、画面は端末の記録だけで動き続ける。
// 保存するのは「だれが・どの寺社の・どのミッションに・いつ正解したか」だけ。写真・位置情報・名前は保存しない。

export interface StampRow {
  spot: string;
  mission: string;
  at: string;
}

export async function loadStamps(userId: string): Promise<StampRow[] | null> {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from("kyoto_stamps")
      .select("spot, mission, at")
      .eq("user_id", userId)
      .limit(2000);
    if (error) return null;
    return (data ?? []) as StampRow[];
  } catch {
    return null;
  }
}

export async function saveStamps(
  userId: string,
  rows: StampRow[],
): Promise<boolean> {
  if (!rows.length) return true;
  try {
    const { error } = await getSupabaseAdmin()
      .from("kyoto_stamps")
      .upsert(
        rows.map((r) => ({ user_id: userId, ...r })),
        { onConflict: "user_id,spot,mission", ignoreDuplicates: true },
      );
    return !error;
  } catch {
    return false;
  }
}
