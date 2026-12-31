import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { plusOk } from "@/lib/plus/access";
import { handleSave, type SaveDb } from "@/lib/plus/save-server";
import { TOC_LIVE } from "@/lib/toc/flags";

// アオハル プラスルームの「セーブ」（2026-12-31。決まりは lib/plus/save.ts、中身は lib/plus/save-server.ts、端末側は lib/plus/sync-core.ts と components/plus/PlusSync.tsx）。
//   GET  /api/plus/save            → { plus: true, heads: { <キー>: 時刻 } }（値は返さない。プラスルームでない人には { plus: false }）
//        公開のあとは、ログイン中でまだお試しを始めていない人は、ここでお試しが始まる（登録＝お試しの入口。/plus を開かなくても記録が残るように）。
//   GET  /api/plus/save?keys=a,b   → { plus: true, items: { <キー>: { v, at } } }（1回に6こまで）
//   POST /api/plus/save { items: { <キー>: { v, at, base } } } → { plus: true, stored: { <キー>: 新しい時刻 }, skipped: [キー] }
//        v は端末の localStorage の値（文字列）か null（消した）。base は、端末がさいごに見たサーバーの時刻（無いと思っているときは 0）。
//        base がいまの時刻とちがうキーは書かない（skipped。ほかの端末が先に書いている。端末は、受け取ってから決め直す）。
// 保存先は app_settings（新しいテーブルは作らない）：plus_save:<ユーザーID>:<キー> → { v }。時刻は updated_at の列（値を読まずに、新しさをくらべられる）。
// 受けつけるのは、一覧（lib/plus/save.ts の SAVE_ITEMS）にあるキーだけ。自由に書いた文や設定のキーは、一覧に入れていない。
// 公開の前（TOC_LIVE.plusRoom が false）は、管理者にだけ答える。
// 「プラスルームではない」と答えるのは、読みとりができて、はっきり分かったときだけ（端末は、その答えで「その日かぎり」の記録を消すため）。読めなかったときは 503。
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE });
const timeOf = (iso: string | null | undefined) => {
  const t = iso ? Date.parse(iso) : NaN;
  return Number.isFinite(t) ? t : 0;
};

/** Supabase の app_settings（key・value・updated_at）を、入れ物 SaveDb として使う */
function supaDb(): SaveDb {
  const db = getSupabaseAdmin();
  return {
    async times(keys) {
      const { data, error } = await db.from("app_settings").select("key,updated_at").in("key", keys);
      if (error) throw new Error(`app_settings select: ${error.message}`);
      return new Map(((data ?? []) as { key: string; updated_at: string | null }[]).map((r) => [r.key, timeOf(r.updated_at)]));
    },
    async rows(keys) {
      const { data, error } = await db.from("app_settings").select("key,value,updated_at").in("key", keys);
      if (error) throw new Error(`app_settings select: ${error.message}`);
      return new Map(((data ?? []) as { key: string; value: string; updated_at: string | null }[]).map((r) => [r.key, { value: r.value, at: timeOf(r.updated_at) }]));
    },
    async upsert(rows) {
      const { error } = await db.from("app_settings").upsert(
        rows.map((r) => ({ key: r.key, value: r.value, updated_at: new Date(r.at).toISOString() })),
        { onConflict: "key" },
      );
      if (error) throw new Error(`app_settings upsert: ${error.message}`);
    },
  };
}

async function who(autoTrial: boolean): Promise<{ userId: string } | { res: NextResponse }> {
  const live: boolean = TOC_LIVE.plusRoom;
  if (!live && !(await isAdminUser().catch(() => ({ ok: false }))).ok) return { res: json({ plus: false, live: false }, 404) };
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return { res: json({ plus: false, reason: "auth_required" }, 401) };
  const ok = await plusOk(userId, live && autoTrial);
  if (ok === null) return { res: json({ error: "いまは確かめられません。" }, 503) };
  if (!ok) return { res: json({ plus: false }) };
  return { userId };
}

export async function GET(req: Request) {
  const keys = new URL(req.url).searchParams.get("keys");
  const w = await who(keys === null);
  if ("res" in w) return w.res;
  const out = await handleSave(supaDb(), w.userId, { method: "GET", keys, body: "" }, Date.now());
  return json(out.body, out.status);
}

export async function POST(req: Request) {
  const w = await who(false);
  if ("res" in w) return w.res;
  const body = await req.text().catch(() => null);
  if (body === null) return json({ error: "送信の形式が正しくありません。" }, 400);
  const out = await handleSave(supaDb(), w.userId, { method: "POST", keys: null, body }, Date.now());
  return json(out.body, out.status);
}
