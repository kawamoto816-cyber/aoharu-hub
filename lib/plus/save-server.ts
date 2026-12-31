import { LOAD_CHUNK, MAX_BATCH_CHARS, SAVE_KEYS, acceptAt, checkPush, isSaveKey, type PushItem, type Remote } from "./save";

// 「セーブ」のサーバー側の中身（app/api/plus/save が呼ぶ。だれの記録か・使えるかの確認は、呼ぶ側で済ませてある）。
// DB への読み書きは、入れ物 SaveDb をとおす（本番は Supabase の app_settings。点検 scripts/check-plus-save.ts は、にせの入れ物で同じ関数を動かす）。
// 行の名前：plus_save:<ユーザーID>:<キー>。値は { v }（v＝端末の localStorage の値。null＝消した）。時刻は、行の時刻（updated_at）。

export interface SaveDb {
  /** 行の名前 → 時刻（ms）。無い行は入れない。読めなかったら例外 */
  times(rowKeys: string[]): Promise<Map<string, number>>;
  /** 行の名前 → 値（JSON の文字列）と時刻。無い行は入れない。読めなかったら例外 */
  rows(rowKeys: string[]): Promise<Map<string, { value: string; at: number }>>;
  /** 書く（あれば置きかえる）。書けなかったら例外 */
  upsert(rows: { key: string; value: string; at: number }[]): Promise<void>;
}

export const rowKey = (userId: string, k: string) => `plus_save:${userId}:${k}`;

/** サーバーにある記録の時刻（値は読まない） */
export async function readHeads(db: SaveDb, userId: string): Promise<Record<string, number>> {
  const times = await db.times(SAVE_KEYS.map((k) => rowKey(userId, k)));
  const heads: Record<string, number> = {};
  for (const k of SAVE_KEYS) {
    const at = times.get(rowKey(userId, k)) ?? 0;
    if (at > 0) heads[k] = at;
  }
  return heads;
}

/** 値を読む。asked＝キーをコンマでつないだ文字列（1回に LOAD_CHUNK こまで。一覧に無いキーは無視） */
export async function readItems(db: SaveDb, userId: string, asked: string): Promise<Record<string, Remote>> {
  const keys = [...new Set(asked.split(","))].filter(isSaveKey).slice(0, LOAD_CHUNK);
  const items: Record<string, Remote> = {};
  if (!keys.length) return items;
  const rows = await db.rows(keys.map((k) => rowKey(userId, k)));
  for (const k of keys) {
    const row = rows.get(rowKey(userId, k));
    if (!row || !(row.at > 0)) continue;
    try {
      const v = (JSON.parse(row.value) as { v?: unknown }).v;
      if (typeof v === "string" || v === null) items[k] = { v, at: row.at };
    } catch {
      // こわれた行は、無いものとして進める
    }
  }
  return items;
}

/** 送られてきた本文を読む */
export function parsePush(text: string): { ok: true; items: Record<string, unknown> } | { ok: false; status: 400 | 413 } {
  if (text.length > MAX_BATCH_CHARS * 2 + 50_000) return { ok: false, status: 413 };
  try {
    const body: unknown = text ? JSON.parse(text) : {};
    const items = body && typeof body === "object" ? (body as { items?: unknown }).items : null;
    if (!items || typeof items !== "object" || Array.isArray(items)) return { ok: false, status: 400 };
    return { ok: true, items: items as Record<string, unknown> };
  } catch {
    return { ok: false, status: 400 };
  }
}

/**
 * 書く。端末が見ていた時刻（base）と、いまの時刻がちがうキーは書かない（skipped。ほかの端末が先に書いている）。
 * stored＝書いたキーと、その新しい時刻。
 */
export async function writeItems(db: SaveDb, userId: string, raw: Record<string, unknown>, now: number): Promise<{ stored: Record<string, number>; skipped: string[] }> {
  const good: Record<string, PushItem> = {};
  const skipped: string[] = [];
  for (const [k, v] of Object.entries(raw)) {
    const c = checkPush(k, v);
    if (c.ok) good[c.key] = c.value;
    else skipped.push(k.slice(0, 80));
  }
  const keys = Object.keys(good);
  const stored: Record<string, number> = {};
  if (!keys.length) return { stored, skipped };
  // いまサーバーにある値の時刻だけを読む（値は読まない）
  const have = await db.times(keys.map((k) => rowKey(userId, k)));
  const rows: { key: string; value: string; at: number }[] = [];
  for (const k of keys) {
    const at = acceptAt(have.get(rowKey(userId, k)) ?? 0, good[k], now);
    if (at === null) {
      skipped.push(k);
      continue;
    }
    rows.push({ key: rowKey(userId, k), value: JSON.stringify({ v: good[k].v }), at });
    stored[k] = at;
  }
  if (rows.length) await db.upsert(rows);
  return { stored, skipped };
}

/**
 * 窓口の1回ぶん（使える人だと分かったあと）。
 *   GET（keys なし）→ { plus: true, heads }／GET（keys あり）→ { plus: true, items }／POST → { plus: true, stored, skipped }
 * DB に届かなかったときは 503（端末は「分からない」として、何もしない）。
 */
export async function handleSave(db: SaveDb, userId: string, req: { method: "GET" | "POST"; keys: string | null; body: string }, now: number): Promise<{ status: number; body: Record<string, unknown> }> {
  try {
    if (req.method === "GET") {
      if (req.keys === null) return { status: 200, body: { plus: true, heads: await readHeads(db, userId) } };
      return { status: 200, body: { plus: true, items: await readItems(db, userId, req.keys) } };
    }
    const p = parsePush(req.body);
    if (!p.ok) return { status: p.status, body: { error: p.status === 413 ? "送る量が多すぎます。" : "送信の形式が正しくありません。" } };
    return { status: 200, body: { plus: true, ...(await writeItems(db, userId, p.items, now)) } };
  } catch {
    return { status: 503, body: { error: req.method === "GET" ? "読みこめませんでした。" : "保存できませんでした。" } };
  }
}
