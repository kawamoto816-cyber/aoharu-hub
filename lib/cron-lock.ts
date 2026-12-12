import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";

// Vercel Cron の呼び出しを「同じ時間枠で1回だけ」にするための鍵（2026-12-12）。
// Vercel Cron は、まれに同じ実行を2回届けることがある（公式ドキュメント：配信は best effort）。
// 送信のように2回動くと困る処理は、最初に claimCronRun で枠を取り、取れなかったら何もしない。
//
// しくみ：app_settings に「cron_lock:<名前>:<枠の始まり>」の行を insert する。
//   key は主キーなので、同じ枠の2回目の insert は重複エラーになる（＝もう動いている）。upsert ではなく insert を使うのが要点。
// 管理トークンでの手動実行や GitHub Actions からの呼び出しには使わない（Vercel Cron のときだけ鍵を取る）。

const PREFIX = "cron_lock:";

/** Vercel Cron からの呼び出しか（Vercel は user-agent に vercel-cron/1.0 を付ける） */
export function isVercelCron(req: Request): boolean {
  return (req.headers.get("user-agent") ?? "").startsWith("vercel-cron/");
}

/** 時間枠の始まり（UTC・分を bucketMinutes でそろえる）。例：20分枠なら 09:47 → 09:40 */
export function cronBucket(now: Date, bucketMinutes: number): string {
  const ms = bucketMinutes * 60_000;
  return new Date(Math.floor(now.getTime() / ms) * ms).toISOString().slice(0, 16);
}

/**
 * この時間枠の実行権を取る。取れたら true、もう同じ枠で動いていたら false。
 * 表が読めないなど鍵そのものが使えないときは true（止めるより動かすほうを選ぶ。送信側にも同じ宛先へ1日1通の決まりがある）。
 */
export async function claimCronRun(name: string, bucketMinutes: number, now = new Date()): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  const key = `${PREFIX}${name}:${cronBucket(now, bucketMinutes)}`;
  const { error } = await supabase.from("app_settings").insert({ key, value: now.toISOString(), updated_at: now.toISOString() });
  if (error) {
    // 23505 = unique_violation（同じ枠の2回目）
    if ((error as { code?: string }).code === "23505") return false;
    console.warn(`[cron-lock] ${key}: ${error.message}`);
    return true;
  }
  // 古い鍵（3日より前）を片づける。失敗しても実行には関係ない。
  const old = new Date(now.getTime() - 3 * 86_400_000).toISOString();
  await supabase.from("app_settings").delete().like("key", `${PREFIX}%`).lt("updated_at", old).then(
    () => undefined,
    () => undefined,
  );
  return true;
}

/** Vercel Cron のときだけ鍵を取る。手動・GitHub Actions のときはいつも true */
export async function claimIfVercelCron(req: Request, name: string, bucketMinutes: number): Promise<boolean> {
  if (!isVercelCron(req)) return true;
  return claimCronRun(name, bucketMinutes).catch(() => true);
}
