import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { INDEXNOW_ENDPOINT, INDEXNOW_HOST, INDEXNOW_KEY, seasonUrls } from "@/lib/season/indexnow";

// IndexNow で、新しいページの URL を検索エンジンに知らせる（2026-12-19 流入づくり F9）。手で1回だけ動かすためのもの（定時では動かさない）。
//   GET /internal/indexnow?token=...            → 送る URL の数と見本を返すだけ（送らない）
//   GET /internal/indexnow?token=...&send=1     → 送る。応答コードを返す（200＝受け取った／202＝受け取った・キーの確認待ち）
// 同じ URL を、中身が変わっていないのに何度も送らないこと（IndexNow の FAQ）。
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function GET(req: Request) {
  if (!isAdminToken(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const urls = seasonUrls();
  const noStore = { headers: { "Cache-Control": "no-store" } };
  if (new URL(req.url).searchParams.get("send") !== "1") return NextResponse.json({ ok: true, sent: false, count: urls.length, sample: urls.slice(0, 8), keyFile: `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt` }, noStore);
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: INDEXNOW_HOST, key: INDEXNOW_KEY, urlList: urls }),
    cache: "no-store",
  });
  const body = await res.text().catch(() => "");
  return NextResponse.json({ ok: res.ok, sent: res.ok, status: res.status, count: urls.length, body: body.slice(0, 300) }, { status: res.ok ? 200 : 502, ...noStore });
}
