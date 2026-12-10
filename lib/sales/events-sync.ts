import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { isResendConfigured, markBounced, markClicked, markComplained, markOpened } from "./outreach";

// Resend に「そのメールの最後の出来事（last_event）」を聞いて、開封・クリック・バウンス・苦情を記録する（2026-12-10）。
// 1,416通送って開封が0%のままだった（じゅんさん「量で圧倒する営業」で、効く文面を見分けるのに要る）。
// Webhook（app/api/webhooks/resend）が Resend 側で登録されていなくても、これで拾える。
// ただし、Resend のドメイン設定で「開封の記録（Open tracking）」「クリックの記録（Click tracking）」が
// オフのままだと、opened / clicked は Resend 側で起きない（その設定は Resend の管理画面。じゅんさんが行う）。
// Resend の API は1秒に2回までなので、間をあけて少しずつ聞く。送信はしない。

const GAP_MS = 600;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface EventsSyncResult {
  checked: number;
  opened: number;
  clicked: number;
  bounced: number;
  complained: number;
  /** 聞いたメールの last_event の内わけ（delivered ばかりなら、開封の記録がオフの可能性が高い） */
  lastEvents: Record<string, number>;
  note?: string;
}

export async function syncResendEvents(opts: { limit?: number; days?: number; budgetMs?: number } = {}): Promise<EventsSyncResult> {
  const out: EventsSyncResult = { checked: 0, opened: 0, clicked: 0, bounced: 0, complained: 0, lastEvents: {} };
  if (!isResendConfigured()) return { ...out, note: "メール送信（Resend）の設定がありません" };
  const key = process.env.RESEND_API_KEY as string;
  const limit = opts.limit ?? 60;
  const days = opts.days ?? 7;
  const budgetMs = opts.budgetMs ?? 45_000;
  const started = Date.now();
  const since = new Date(Date.now() - days * 86_400_000).toISOString();

  const supabase = getSupabaseAdmin();
  // まだ開封の記録がなく、バウンスもしていない、最近送ったメール（古いほうから。毎回少しずつ一巡する）
  const { data, error } = await supabase
    .from("sales_outreach")
    .select("external_id")
    .eq("status", "sent")
    .not("external_id", "is", null)
    .is("opened_at", null)
    .is("bounced_at", null)
    .gte("sent_at", since)
    .order("sent_at", { ascending: true })
    .limit(limit);
  if (error) throw new Error(`sales_outreach select (events): ${error.message}`);

  for (const row of (data ?? []) as { external_id: string }[]) {
    if (Date.now() - started > budgetMs) break;
    const id = row.external_id;
    if (!/^[0-9a-f-]{20,}$/i.test(id)) continue;
    const res = await fetch(`https://api.resend.com/emails/${id}`, { headers: { Authorization: `Bearer ${key}` } }).catch(() => null);
    await sleep(GAP_MS);
    if (!res?.ok) continue;
    const email = (await res.json().catch(() => ({}))) as { last_event?: string };
    const ev = email.last_event ?? "unknown";
    out.checked += 1;
    out.lastEvents[ev] = (out.lastEvents[ev] ?? 0) + 1;
    if (ev === "opened") {
      if (await markOpened(id)) out.opened += 1;
    } else if (ev === "clicked") {
      if (await markClicked(id)) out.clicked += 1;
      if (await markOpened(id)) out.opened += 1; // クリックしたなら開封もしている
    } else if (ev === "bounced") {
      if (await markBounced(id)) out.bounced += 1;
    } else if (ev === "complained") {
      if (await markComplained(id)) out.complained += 1;
    }
  }
  if (out.checked >= 10 && !out.lastEvents.opened && !out.lastEvents.clicked) {
    out.note = "聞いたメールに開封・クリックが1通もありません。Resend の Domains で Open tracking / Click tracking がオフの可能性があります（設定はじゅんさん）。";
  }
  return out;
}
