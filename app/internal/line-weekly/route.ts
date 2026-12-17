import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { loadGuideArticles } from "@/lib/guide";
import { buildWeeklyText, jstDate } from "@/lib/line-weekly/message";

// LINE公式アカウントから、友だち全員に「週のお知らせ」を送る（2026-12-17 戦略キュー S23。手順書：_jugyo-tools/line-weekly-tejun.md）。
//   GET /internal/line-weekly  + Authorization: Bearer CRON_SECRET（Vercel Cron。毎週）→ LINE_WEEKLY_SEND=on のときだけ送る
//   GET /internal/line-weekly?token=...（管理トークン）→ 本文を返すだけ。&validate=1 で LINE の検証 API に通す（送らない）
// 送り先は LINE 側の「友だち全員」（broadcast）。こちらは LINE の ID も学習の記録も保存しない。
// チャネルアクセストークンは環境変数 LINE_CHANNEL_ACCESS_TOKEN だけに置く（コードやファイルに書かない）。
// API の形は @line/bot-sdk 11.5.0 の messagingApiClient と同じ：POST https://api.line.me/v2/bot/message/broadcast、
//   Authorization: Bearer <トークン>、本文 { messages: [...]（1〜5通）, notificationDisabled?: boolean }、再送よけの X-Line-Retry-Key（UUID）。
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const API = "https://api.line.me/v2/bot/message";

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

async function callLine(path: "broadcast" | "validate/broadcast", text: string, token: string) {
  const headers: Record<string, string> = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  if (path === "broadcast") headers["X-Line-Retry-Key"] = crypto.randomUUID();
  const res = await fetch(`${API}/${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ messages: [{ type: "text", text }] }),
    cache: "no-store",
  });
  const body = await res.text().catch(() => "");
  return { status: res.status, ok: res.ok, body: body.slice(0, 500) };
}

export async function GET(req: Request) {
  const admin = isAdminToken(req);
  const cron = isCron(req);
  if (!admin && !cron) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const today = jstDate();
  const text = buildWeeklyText(await loadGuideArticles(), today);
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN ?? "";
  const noStore = { headers: { "Cache-Control": "no-store" } };

  if (admin && !cron) {
    const validate = new URL(req.url).searchParams.get("validate") === "1";
    if (!validate) return NextResponse.json({ ok: true, sent: false, today, text }, noStore);
    if (!token) return NextResponse.json({ ok: false, sent: false, reason: "LINE_CHANNEL_ACCESS_TOKEN が未設定", text }, noStore);
    const r = await callLine("validate/broadcast", text, token);
    return NextResponse.json({ ok: r.ok, sent: false, validate: r, text }, noStore);
  }

  // ここからは定時（cron）。スイッチが on でトークンがあるときだけ送る
  if (process.env.LINE_WEEKLY_SEND !== "on") return NextResponse.json({ ok: true, sent: false, reason: "LINE_WEEKLY_SEND が on でない" }, noStore);
  if (!token) return NextResponse.json({ ok: false, sent: false, reason: "LINE_CHANNEL_ACCESS_TOKEN が未設定" }, noStore);
  const r = await callLine("broadcast", text, token);
  return NextResponse.json({ ok: r.ok, sent: r.ok, line: r, today }, { status: r.ok ? 200 : 502, ...noStore });
}
