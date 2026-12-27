import { NextResponse } from "next/server";
import { autoReply, cleanInquiry, staffMail, type DonyuInquiry, type WantKey } from "@/lib/donyu/inquiry";
import { sendMail } from "@/lib/social/alert";
import { listInquiries, saveInquiries } from "@/lib/donyu/store";

// POST /api/donyu：教育機関向け「導入のご案内」（/donyu）の、お試しの申し込み・導入のご相談を受ける。
//   { kind, org, name?, email, wants: [], size?, note?, website? } → { ok: true, mailed }
//   mailed は、受けつけのメール（自動返信）を送れたかどうか。画面は、送れたときだけ「メールをお送りしました」と書く。
// website は人には見えない欄（機械の自動送信よけ）。入っていたら、受けたふりをして何もしない。
// 同じメールアドレスから10分のうちに：中身も同じなら二度押しとして受けたことにする。中身がちがえば（書き足して送り直した人）
//   3回までは保存して社内に知らせる（自動返信は、はじめの1回だけ）。それより多いときは、待ってもらう（429）。
// 1時間に届く数が多すぎるときは、保存だけして、メールは送らない。
// 招待コードは出さない（社内の人が確かめてから /admin/team-pass で出す）。
// 読んでから書くまでのあいだに別の申し込みが入ると、片方が保存から落ちることがある（app_settings の1行に入れているため）。
//   そのときも、社内へのメールは両方とも出る。
export const dynamic = "force-dynamic";

const SAME_EMAIL_MS = 10 * 60 * 1000;
/** 同じメールアドレスから、10分のうちに受ける数 */
const SAME_EMAIL_MAX = 3;
const HOUR_MS = 60 * 60 * 1000;
/** 1時間にこの数をこえたら、受けつけのメール（自動返信）を止める */
const REPLY_PER_HOUR = 20;
/** 1時間にこの数をこえたら、社内へのお知らせも止める（保存はする） */
const STAFF_PER_HOUR = 60;
const BODY_MAX = 10000;

/** 受けつけのメールを送る。送れたら true（鍵が無い環境では送らず false） */
async function sendReply(to: string, wants: WantKey[]): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const from = process.env.SALES_FROM_EMAIL ?? "アオハルOS（株式会社ブルースプリング） <pr@bluespring.co.jp>";
  const { subject, text } = autoReply(wants);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: "pr@bluespring.co.jp", subject, text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return true;
}

/** 中身が同じか（二度押しを見分ける） */
const sig = (x: Omit<DonyuInquiry, "id" | "at">) => JSON.stringify([x.kind, x.org, x.name, x.wants, x.size, x.note]);

export async function POST(req: Request) {
  const raw = await req.text().catch(() => "");
  if (raw.length > BODY_MAX) return NextResponse.json({ error: "input" }, { status: 413 });
  let body: unknown = null;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "input" }, { status: 400 });
  }
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  if (String(b.website ?? "").trim()) return NextResponse.json({ ok: true });

  const c = cleanInquiry(b);
  if (!c.ok) return NextResponse.json({ error: c.error }, { status: 400 });

  let list: DonyuInquiry[] = [];
  try {
    list = await listInquiries();
  } catch (e) {
    // 読めないときに書くと、前の分を消してしまうので、受けない
    console.error("[donyu] load", e instanceof Error ? e.message : String(e));
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
  const now = Date.now();
  const lower = c.value.email.toLowerCase();
  const age = (x: DonyuInquiry) => now - Date.parse(x.at);
  const same = list.filter((x) => x.email.toLowerCase() === lower && age(x) < SAME_EMAIL_MS);
  // 二度押し。受けたことにする
  if (same.some((x) => sig(x) === sig(c.value))) return NextResponse.json({ ok: true, mailed: false });
  if (same.length >= SAME_EMAIL_MAX) return NextResponse.json({ error: "busy" }, { status: 429 });
  const lastHour = list.filter((x) => age(x) < HOUR_MS).length;

  const item: DonyuInquiry = { id: crypto.randomUUID(), at: new Date(now).toISOString(), ...c.value };
  try {
    await saveInquiries([item, ...list]);
  } catch (e) {
    console.error("[donyu] save", e instanceof Error ? e.message : String(e)); // メールアドレスは出さない
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }

  if (lastHour < STAFF_PER_HOUR) {
    const m = staffMail(item);
    await sendMail(m.subject, m.text).catch((e) => console.error("[donyu] staff mail", e instanceof Error ? e.message : String(e)));
  }
  let mailed = false;
  if (!same.length && lastHour < REPLY_PER_HOUR)
    mailed = await sendReply(item.email, item.wants).catch((e) => {
      console.error("[donyu] reply", e instanceof Error ? e.message : String(e));
      return false;
    });

  return NextResponse.json({ ok: true, mailed }, { headers: { "Cache-Control": "no-store" } });
}
