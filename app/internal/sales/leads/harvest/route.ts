import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { claimIfVercelCron } from "@/lib/cron-lock";
import { harvestNext, refetchMissingWebsites, reinspectNoContact } from "@/lib/sales/leads";
import { isPlacesConfigured } from "@/lib/sales/places";
import { setSetting } from "@/lib/social/store";

// Google Places API で見込み先候補を少しずつ拾い、sales_leads に積む (冪等・続き実行)。
//   GET /internal/sales/leads/harvest?token=...
// Authorization: Bearer CRON_SECRET でも可 (GitHub Actions)。1日に複数回呼ぶ想定。
export const dynamic = "force-dynamic";
export const maxDuration = 240; // 拾う100秒＋見直し100秒＋URLの取りなおし20秒

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (!isPlacesConfigured()) {
    return NextResponse.json({ ok: false, error: "GOOGLE_PLACES_API_KEY が未設定です" }, { status: 503 });
  }
  const only = new URL(req.url).searchParams.get("only");
  // Vercel Cron（2026-12-12〜）がまれに同じ実行を2回届けても、Places の検索は1回だけ
  if (!(await claimIfVercelCron(req, only === "reinspect" ? "leads-reinspect" : "leads-harvest", 60))) return NextResponse.json({ ok: true, skipped: "same-slot" });
  try {
    // 新しく拾うのに60秒、そのあと「連絡先なし」で除外になった先のサイトを見直すのに120秒（2026-12-08、12-10 に 35秒→120秒・15件→40件）。
    // 見直しは Places API を使わない（公式サイトを読むだけ）ので、費用はかからない。
    // 2026-12-10：拾う時間を 60秒→100秒（サイトの URL を検索でまとめて取り、サイトは6件ずつ同時に見る）。見直しは 100秒。
    // 2026-12-11 じゅんさん「見込み先探しの有効策を」：?only=reinspect のときは、見直しだけを長く回す（Places は使わない＝無料）。
    //   連絡先なしで外れている先（サイトはある）が5,000件あまりあるので、毎時の実行で見直して、送れる先にもどす。
    if (only === "reinspect") {
      const reinspect = await reinspectNoContact({ limit: 400, budgetMs: 200_000 }).catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
      await setSetting("sales_reinspect_last", JSON.stringify({ at: new Date().toISOString(), reinspect })).catch(() => undefined);
      return NextResponse.json({ ok: true, only: "reinspect", reinspect }, { headers: { "Cache-Control": "no-store" } });
    }
    const result = await harvestNext({ budgetMs: 100_000 });
    const reinspect = await reinspectNoContact({ limit: 150, budgetMs: 100_000 }).catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
    // 2026-12-11：サイトの URL がわからなかった先は、地図の情報で URL を取りなおす（くわしい情報の月の上限を日割りにした中で。20秒）
    const refetch = await refetchMissingWebsites({ limit: 10, budgetMs: 20_000 }).catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
    // 2026-12-11 S44：最後の1回の結果を、管理画面に出すためにのこす（読むだけ）
    await setSetting(
      "sales_harvest_last",
      JSON.stringify({ at: new Date().toISOString(), harvest: { combos: result.combosProcessed, searches: result.searches, found: result.placesFound, added: result.leadsAdded, contact: result.leadsWithContact, parked: result.leadsParked, capped: result.capped }, reinspect, refetch }),
    ).catch(() => undefined);
    return NextResponse.json({ ok: true, ...result, reinspect, refetch }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : String(e) }, { status: 502 });
  }
}
