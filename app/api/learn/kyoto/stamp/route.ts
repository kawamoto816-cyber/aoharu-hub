import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { getKyotoSpot } from "@/lib/kyoto";
import { loadStamps, saveStamps, type StampRow } from "@/lib/kyoto/stamp-store";

// アオハルスタンプラリー（京都観光の技法）。登録した人のスタンプをアカウントに置く。無料。
//   GET  /api/learn/kyoto/stamp → { signedIn, stamps: [{spot, mission, at}] }
//   POST /api/learn/kyoto/stamp { stamps: [{spot, mission, at}] } → { signedIn, saved }
// 未登録なら signedIn:false を返すだけ（端末の記録で動く）。写真・位置情報は受け取らない。
export const dynamic = "force-dynamic";

const NO_STORE = { headers: { "Cache-Control": "no-store" } };

function clean(input: unknown): StampRow[] {
  if (!Array.isArray(input)) return [];
  const out: StampRow[] = [];
  const now = Date.now();
  for (const raw of input.slice(0, 600)) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as Record<string, unknown>;
    if (typeof r.spot !== "string" || typeof r.mission !== "string") continue;
    const spot = getKyotoSpot(r.spot);
    if (!spot?.missions?.some((m) => m.id === r.mission)) continue;
    const t = typeof r.at === "string" ? Date.parse(r.at) : NaN;
    const at = new Date(Number.isFinite(t) && t <= now ? t : now).toISOString();
    out.push({ spot: r.spot, mission: r.mission, at });
  }
  return out;
}

export async function GET() {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ signedIn: false }, NO_STORE);
  const stamps = await loadStamps(userId);
  return NextResponse.json({ signedIn: true, stamps: stamps ?? [] }, NO_STORE);
}

export async function POST(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ signedIn: false }, { status: 401 });
  let body: { stamps?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const saved = await saveStamps(userId, clean(body.stamps));
  return NextResponse.json({ signedIn: true, saved }, NO_STORE);
}
