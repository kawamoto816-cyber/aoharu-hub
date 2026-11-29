import { NextResponse } from "next/server";
import { getSetting, setSetting } from "@/lib/social/store";
import { sendMail } from "@/lib/social/alert";
import {
  NOTE_MAX,
  PURPOSES,
  SOURCES,
  autoReply,
  purposeLabel,
  sourceLabel,
  type Inquiry,
  type PurposeKey,
  type SourceKey,
} from "@/lib/learn/contact";

// POST /api/learn/contact { purpose, source, email, note?, from?, website? } → { ok: true }
// website は人には見えない欄 (機械の自動送信よけ)。入っていたら受けたふりをして何もしない。
// 同じメールアドレスからは10分に1回まで。
export const dynamic = "force-dynamic";

const KEY = "learn_inquiries";
const KEEP = 300;
const SAME_EMAIL_MS = 10 * 60 * 1000;

async function sendReply(to: string, purpose: PurposeKey): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const from =
    process.env.SALES_FROM_EMAIL ?? "アオハルラーン <pr@bluespring.co.jp>";
  const { subject, text } = autoReply(purpose);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: "pr@bluespring.co.jp",
      subject,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (String(b.website ?? "").trim()) return NextResponse.json({ ok: true });

  const purpose = String(b.purpose ?? "") as PurposeKey;
  const source = String(b.source ?? "") as SourceKey;
  const email = String(b.email ?? "")
    .trim()
    .slice(0, 200);
  const note = String(b.note ?? "")
    .trim()
    .slice(0, NOTE_MAX);
  const from = String(b.from ?? "")
    .trim()
    .slice(0, 200);
  if (!PURPOSES.some((p) => p.key === purpose))
    return NextResponse.json({ error: "purpose" }, { status: 400 });
  if (!SOURCES.some((s) => s.key === source))
    return NextResponse.json({ error: "source" }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "email" }, { status: 400 });

  let list: Inquiry[] = [];
  try {
    const raw = await getSetting(KEY);
    list = raw ? (JSON.parse(raw) as Inquiry[]) : [];
  } catch {
    list = [];
  }
  const now = Date.now();
  const lower = email.toLowerCase();
  if (
    list.some(
      (x) =>
        x.email.toLowerCase() === lower &&
        now - new Date(x.at).getTime() < SAME_EMAIL_MS,
    )
  ) {
    return NextResponse.json({ ok: true }); // 二度押し。受けたことにする
  }

  const item: Inquiry = {
    id: crypto.randomUUID(),
    at: new Date(now).toISOString(),
    purpose,
    source,
    email,
    note,
    from: from.startsWith("/") ? from : "",
  };
  try {
    await setSetting(KEY, JSON.stringify([item, ...list].slice(0, KEEP)));
  } catch (e) {
    console.error(
      "learn contact save failed:",
      e instanceof Error ? e.message : String(e),
    ); // メールアドレスは出さない
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }

  await sendMail(
    `【アオハルラーン お問い合わせ】${purposeLabel(purpose)}（${sourceLabel(source)}）`,
    `目的：${purposeLabel(purpose)}\nどこで知ったか：${sourceLabel(source)}\nメール：${email}\n来たページ：${item.from || "（不明）"}\n\nひとこと：\n${note || "（なし）"}\n\n受けつけ：${item.at}`,
  ).catch(() => undefined);
  await sendReply(email, purpose).catch(() => undefined);

  return NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
