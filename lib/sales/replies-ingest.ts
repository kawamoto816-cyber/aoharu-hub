import { applyReplyRecord, exportDocText, findReplyDocs, parseReplyDoc } from "@/lib/sales/outreach";

// 「返信記録 YYYY-MM-DD」の取り込みの本体（2026-12-12 に route から切り出した）。
// date を渡すとその日のファイルだけ、undefined なら見つかる全件（?all=1 と同じ）。
// 呼ぶのは /internal/sales/replies/ingest（手動・GitHub Actions）と /internal/sales/replies/ingest-all（Vercel Cron）。

export type ReplyIngestResult =
  | { ok: false; stage: "find"; error: string }
  | {
      ok: boolean;
      date: string;
      docs: string[];
      found: number;
      applied: number;
      notFound: number;
      results: { doc: string; match: string; kind: string; status: string; company?: string | null }[];
    };

export async function ingestReplies(date: string | undefined): Promise<ReplyIngestResult> {
  let docs: { id: string; name: string }[];
  try {
    docs = await findReplyDocs(date);
  } catch (e) {
    return { ok: false, stage: "find", error: e instanceof Error ? e.message : String(e) };
  }

  const results: { doc: string; match: string; kind: string; status: string; company?: string | null }[] = [];
  for (const doc of docs) {
    let text: string;
    try {
      text = await exportDocText(doc.id);
    } catch (e) {
      results.push({ doc: doc.name, match: "(doc)", kind: "", status: `failed: ${e instanceof Error ? e.message : String(e)}` });
      continue;
    }
    for (const record of parseReplyDoc(text)) {
      try {
        const r = await applyReplyRecord(record);
        results.push({ doc: doc.name, match: r.match, kind: r.kind, status: r.status, company: r.matchedCompany });
      } catch (e) {
        results.push({ doc: doc.name, match: record.match, kind: record.kind, status: `failed: ${e instanceof Error ? e.message : String(e)}` });
      }
    }
  }

  return {
    ok: !results.some((r) => r.status.startsWith("failed")),
    date: date ?? "(all)",
    docs: docs.map((d) => d.name),
    found: results.length,
    applied: results.filter((r) => r.status === "applied").length,
    notFound: results.filter((r) => r.status === "not_found").length,
    results,
  };
}
