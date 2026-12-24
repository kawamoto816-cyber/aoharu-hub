import { withWinter } from "@/lib/sales/winter";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { markLeadContacted } from "./outreach";
import { formKey, isUsableFormUrl } from "./contact";
import { nameMatchesSuppression, nameSuppressionPatterns } from "./leads";
import { pausedContacts } from "./paused";
import { addFormResult } from "./volume";

// 法人営業のフォーム宛て自動送信 (GitHub Actions の sales-forms ワークフローが使う)。
//   平日09:30 の送信ジョブが、承認済みの [form] 項目を sales_outreach に status='manual' で記録する。
//   GitHub Actions 上のヘッドレスブラウザ (scripts/sales-forms/submit.mjs) が
//     1) GET  /internal/sales/forms  で未処理のフォーム宛てを受け取り
//     2) 各フォームを入力・送信し
//     3) POST /internal/sales/forms  で結果 (送信済み / 見送り / 失敗) を書き戻す。
//   結果を書き戻した行は status が 'manual' でなくなるので、同じフォームに二度送ることはない
//   (失敗・完了画面を確認できなかったものも自動では再送しない。二重送信を避けるため)。

const RESEND_COOLDOWN_DAYS = 90;

export interface PendingForm {
  id: number;
  url: string;
  company: string;
  subject: string;
  body: string;
  /** 季節の案内を足す前の文（字数の上限で入らないフォームには、こちらで送る） */
  plain?: string;
}

export type FormResultStatus = "sent" | "skipped" | "failed";

/** 未処理のフォーム宛てを古い順に返す。NGリスト・送信済み・送れないURLは、その場で「見送り」にする */
export async function listPendingForms(limit = 30): Promise<PendingForm[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("sales_outreach")
    .select("id,recipient,company,subject,body,source")
    .eq("method", "form")
    .eq("status", "manual")
    .order("created_at", { ascending: true })
    .order("id", { ascending: true })
    .limit(Math.max(limit * 3, 100));
  if (error) throw new Error(`sales_outreach select: ${error.message}`);
  const rows = (data ?? []) as { id: number; recipient: string; company: string | null; subject: string | null; body: string | null; source: string | null }[];
  if (rows.length === 0) return [];

  // 90日以内に同じフォームへ送信済みのもの
  const since = new Date(Date.now() - RESEND_COOLDOWN_DAYS * 86400 * 1000).toISOString();
  const urls = [...new Set(rows.map((r) => r.recipient))];
  const { data: sentRows } = await supabase
    .from("sales_outreach")
    .select("recipient,source")
    .in("recipient", urls)
    .in("status", ["sent", "manual_sent"])
    .gte("sent_at", since);
  const alreadySent = new Set(((sentRows ?? []) as { recipient: string }[]).map((r) => r.recipient));
  // 塾向けご案内（source が campaign-form-…）は、以前に送ったフォームへも、代表がボタンで並べたものだけ改めて送る（2026-11-24 じゅんさんの判断）。
  // そのご案内そのものを同じフォームへ二度送ることはしない
  const isCampaign = (source: string | null) => !!source && source.startsWith("campaign-form-");
  const sentBySource = new Set(((sentRows ?? []) as { recipient: string; source: string | null }[]).map((r) => `${r.source ?? ""}\n${r.recipient}`));
  // 以前に自動送信で「見送り・失敗」にした宛先 (同じフォームに何度も送ろうとしない。失敗には押した可能性のあるものも含む)
  const { data: doneRows } = await supabase.from("sales_outreach").select("recipient").in("recipient", urls).in("status", ["skipped", "failed"]);
  const alreadyTried = new Set(((doneRows ?? []) as { recipient: string }[]).map((r) => r.recipient));
  const ngNames = await nameSuppressionPatterns();
  // 送信停止リスト: フォームURLそのもの、または同じドメインのメールアドレスで受信拒否があった先
  const hostOf = (u: string) => {
    try {
      return new URL(u).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  };
  const patterns = [...new Set(urls.flatMap((u) => [u, `@${hostOf(u)}`]))];
  const { data: supRows } = await supabase.from("sales_suppression").select("pattern").in("pattern", patterns);
  const suppressed = new Set(((supRows ?? []) as { pattern: string }[]).map((r) => r.pattern));
  const paused = await pausedContacts(urls).catch(() => new Set<string>());

  // 2026-12-11 S98：同じ日（日本時間）に、同じドメインのフォームへは1件だけ。きょう送れたドメインと、この一覧に入れたドメインの残りは
  //   「見送り」にせず、そのまま次の日以降に回す（チェーン塾の教室ごとのフォームに、一度に何件も届かないように）
  const startJst = new Date(`${new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10)}T00:00:00+09:00`).toISOString();
  const { data: todayRows } = await supabase.from("sales_outreach").select("recipient").eq("method", "form").eq("status", "sent").gte("sent_at", startJst).limit(2000);
  const hostsToday = new Set(((todayRows ?? []) as { recipient: string }[]).map((r) => hostOf(r.recipient)).filter(Boolean));

  const out: PendingForm[] = [];
  const seen = new Set<string>();
  for (const r of rows) {
    const host = hostOf(r.recipient);
    if (host && hostsToday.has(host)) continue; // 次の日以降に回す（記録は書かない）
    const company = r.company ?? "";
    let skip: string | null = null;
    if (seen.has(formKey(r.recipient))) skip = "同じフォームが重複して承認されていたため（同じ塾の別の教室などで、同じフォームを使っている）";
    else if (isCampaign(r.source) ? sentBySource.has(`${r.source}\n${r.recipient}`) : alreadySent.has(r.recipient)) skip = "90日以内に同じフォームへ送信済み";
    else if (alreadyTried.has(r.recipient)) skip = "以前に見送り・失敗になったフォーム (同じフォームに繰り返し送らない)";
    else if (suppressed.has(r.recipient) || suppressed.has(`@${hostOf(r.recipient)}`)) skip = "送信停止リストにある宛先";
    else if (paused.has(r.recipient.toLowerCase())) skip = "送るのを止めているパターン（習い事教室）";
    else if (!isUsableFormUrl(r.recipient)) skip = "フォームのURLではない";
    else if (/^https?:\/\/(lin\.ee|line\.me|page\.line\.me)\//i.test(r.recipient)) skip = "LINEの友だち追加リンク (フォームではない)";
    else if (company && nameMatchesSuppression(company, ngNames)) skip = "送信NGリストの法人";
    else if (!r.subject || !r.body) skip = "件名または本文が空";
    if (skip) {
      await recordFormResult(r.id, "skipped", skip).catch(() => undefined);
      continue;
    }
    seen.add(formKey(r.recipient));
    if (host) hostsToday.add(host);
    const plain = r.body ?? "";
    const body = isCampaign(r.source) ? withWinter(plain, "form") : plain;
    out.push({ id: r.id, url: r.recipient, company, subject: r.subject ?? "", body, ...(body !== plain ? { plain } : {}) });
    if (out.length >= limit) break;
  }
  return out;
}

/** フォーム送信の結果を書き戻す。送信済みなら見込み先リストも「送信済み」にする */
export async function recordFormResult(id: number, status: FormResultStatus, note?: string | null): Promise<{ updated: boolean }> {
  const supabase = getSupabaseAdmin();
  const now = new Date().toISOString();
  const patch: Record<string, unknown> =
    status === "sent"
      ? { status: "manual_sent", sent_at: now, error: note ?? null }
      : { status: status === "skipped" ? "skipped" : "failed", error: note ?? null };
  // status='manual' の行だけを更新する (二重に書き戻しても最初の結果を優先)
  const { data, error } = await supabase.from("sales_outreach").update(patch).eq("id", id).eq("status", "manual").select("recipient");
  if (error) throw new Error(`sales_outreach update: ${error.message}`);
  const row = (data ?? [])[0] as { recipient: string } | undefined;
  if (row && status === "sent") await markLeadContacted(row.recipient).catch(() => undefined);
  if (row) await addFormResult(status).catch(() => undefined); // 日ごとの結果の数（2026-12-11 S46）
  return { updated: Boolean(row) };
}

// ------------------------------------------------------------------
// フォーム宛ての「見送り・失敗」の理由ごとの件数（法人営業ダッシュボード。2026-12-08）。
//   理由の文（sales_outreach.error）を、大きな分類にまとめて数える。どの理由が多いかを見て、直す所を決めるためのもの。
//   「直せるかも」は、送信の作り（scripts/sales-forms/submit.mjs）を直せば届く見こみがある分類。
//   画像認証・営業お断り・問い合わせ以外のフォームは、直さない（送らないのが正しい）。
// ------------------------------------------------------------------
export interface FormReasonRow {
  label: string;
  count: number;
  fixable: boolean;
}

const FORM_REASONS: { label: string; re: RegExp; fixable: boolean }[] = [
  { label: "画像認証（CAPTCHA）", re: /CAPTCHA|画像認証/, fixable: false },
  // 2026-12-11 S70：S66・S69・S55 で足した見送りの理由（上の行ほど先に当てはめる）
  { label: "本文の文字数の上限が本文より短い", re: /本文の文字数の上限/, fixable: false },
  { label: "送信ボタンが押せない（入力の不足かも）", re: /送信ボタンが押せない/, fixable: true },
  { label: "何ページかに分かれたフォーム（2ページ目は入れていない）", re: /何ページかに分かれたフォーム/, fixable: true },
  { label: "次の画面を確認画面とみなさず押していない", re: /確認画面とみなさず/, fixable: true },
  { label: "「営業お断り」の記載", re: /営業お断り/, fixable: false },
  { label: "問い合わせ以外のフォーム・コメント欄", re: /問い合わせ以外が目的|コメント欄/, fixable: false },
  { label: "フォームなし・LINE や電話での問い合わせのみ", re: /フォームなし・(LINE|電話)/, fixable: false },
  { label: "フォームが見つからない（メール・電話・LINEだけ等）", re: /フォームが見つからない|LINEの友だち追加|フォームのURLではない/, fixable: true },
  { label: "答えられない必須項目がある", re: /正しく答えられない必須項目/, fixable: true },
  { label: "入力できない・本文欄がない・送信ボタンがない", re: /フォームに入力できない|本文欄が見つからない|送信ボタンが見つからない/, fixable: true },
  { label: "ページを開けない", re: /ページを開けない/, fixable: true },
  { label: "入力エラーで届かなかった", re: /入力エラー/, fixable: true },
  { label: "サイト側で送信を拒否された", re: /サイト側で送信を拒否/, fixable: false },
  { label: "完了の表示を確かめられなかった", re: /完了表示を確認できない/, fixable: true },
  { label: "以前に見送り・失敗／90日以内に送信済み／重複", re: /以前に見送り・失敗|90日以内|重複して承認/, fixable: false },
  { label: "送信停止・NG・止めているパターン", re: /送信停止リスト|送信NGリスト|止めているパターン/, fixable: false },
  { label: "処理エラー", re: /処理エラー/, fixable: true },
];

/** 「正しく答えられない必須項目あり: 学年, 志望校」の項目名を取り出す（どの項目に答えられるようにすると届く数が増えるかを見るため） */
export function missingFieldNames(note: string | null): string[] {
  const m = (note ?? "").match(/正しく答えられない必須項目あり:\s*(.+)$/);
  if (!m) return [];
  return m[1]
    .split(/[,、]/)
    .map((x) => x.replace(/[*＊※（(]?必須[)）]?/g, "").replace(/\s+/g, " ").trim().slice(0, 30))
    .filter((x) => Boolean(x) && !/^本文の文字数の上限/.test(x));
}

export interface FormReasonBreakdown {
  skipped: FormReasonRow[];
  failed: FormReasonRow[];
  /** 答えられなかった必須項目の名前（多い順、上位15。ここ30日ぶん。いまも直すと効く項目はこちら） */
  missingFields: { name: string; count: number }[];
  /** 同じものの全期間ぶん（すでに直した項目も含むので、比べるためだけに使う） */
  missingFieldsAll: { name: string; count: number }[];
  /** 「完了表示を確認できない」失敗の、フォームの作りごとの数（2026-12-11 S37。印のない古い記録は「記録なし」） */
  unconfirmedByKind: { kind: string; count: number }[];
  /** ここ7日に並べた分（行を作った日で数える）のうち、見送り・失敗の件数 */
  recent7: { skipped: number; failed: number };
}

export async function formReasonBreakdown(): Promise<FormReasonBreakdown> {
  const supabase = getSupabaseAdmin();
  const fields = new Map<string, number>();
  // 2026-12-21 じゅんさんOK：全期間で数えると、すでに直した項目（住所・郵便番号は 12/11 に入れられるようにした）が
  // 上位に残り続け、「次に何を直すと効くか」が読めなくなる。ここ30日ぶんを主に見る。
  const fieldsRecent = new Map<string, number>();
  const since = new Date(Date.now() - 7 * 86400_000).toISOString();
  const since30 = new Date(Date.now() - 30 * 86400_000).toISOString();
  const recent7 = { skipped: 0, failed: 0 };
  const kinds = new Map<string, number>();
  const tally = async (status: "skipped" | "failed"): Promise<FormReasonRow[]> => {
    const counts = new Map<string, number>();
    for (let from = 0; from < 10000; from += 1000) {
      const { data, error } = await supabase
        .from("sales_outreach")
        .select("error, created_at")
        .eq("method", "form")
        .eq("status", status)
        .order("id", { ascending: true })
        .range(from, from + 999);
      if (error) throw new Error(`sales_outreach select (form reasons): ${error.message}`);
      for (const r of (data ?? []) as { error: string | null; created_at: string | null }[]) {
        if (r.created_at && r.created_at >= since) recent7[status] += 1;
        for (const f of missingFieldNames(r.error)) {
          fields.set(f, (fields.get(f) ?? 0) + 1);
          if (r.created_at && r.created_at >= since30) fieldsRecent.set(f, (fieldsRecent.get(f) ?? 0) + 1);
        }
        if (status === "failed" && /完了表示を確認できない/.test(r.error ?? "")) {
          const k = (r.error ?? "").match(/完了表示を確認できない \[(\w+)\]/)?.[1] ?? "記録なし";
          kinds.set(k, (kinds.get(k) ?? 0) + 1);
        }
        const hit = FORM_REASONS.find((x) => x.re.test(r.error ?? ""));
        const label = hit?.label ?? "そのほか";
        counts.set(label, (counts.get(label) ?? 0) + 1);
      }
      if ((data?.length ?? 0) < 1000) break;
    }
    return [...counts.entries()]
      .map(([label, count]) => ({ label, count, fixable: FORM_REASONS.find((x) => x.label === label)?.fixable ?? false }))
      .sort((a, b) => b.count - a.count);
  };
  const [skipped, failed] = await Promise.all([tally("skipped"), tally("failed")]);
  const top15 = (m: Map<string, number>) =>
    [...m.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);
  const missingFields = top15(fieldsRecent);
  const missingFieldsAll = top15(fields);
  const unconfirmedByKind = [...kinds.entries()].map(([kind, count]) => ({ kind, count })).sort((a, b) => b.count - a.count);
  return { skipped, failed, missingFields, missingFieldsAll, recent7, unconfirmedByKind };
}
