import { NextResponse } from "next/server";

// 1回払いの「塾向けシーズンプラン」の新しい申し込みは終わった（2026-12-24。月払いに統一）。
// 古い画面を開いたままの人が押しても、支払いに進まないようにする。買った塾のコードと /juku/thanks は、そのまま使える。
export const dynamic = "force-dynamic";

export async function POST() {
  return NextResponse.json({ error: "closed" }, { status: 410 });
}
