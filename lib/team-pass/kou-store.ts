import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { COURSE_TOTAL } from "@/lib/juku/course";
import { kouCutoff } from "@/lib/juku/kou";

// 生徒が「先生に見せる」を押した下書きの置き場（2027-01-02。決まりは lib/juku/kou.ts・docs/juku-kou.md）。
// 保存先は app_settings（新しいテーブルは作らない）。1つの下書きが1行：
//   juku_kou:<招待コード>:<userId>:<回の番号> → { t: 本文, n: 字数 }。見せた時刻は、行の updated_at。
// 行を分けてあるのは、
//   ・生徒の「見せる」が、1回の書きこみで済む（読んでから書き直す形にしない）
//   ・先生の名簿の一覧は、鍵と時刻だけ読めば足りる（本文を読まない）
//   ・90日すぎた行を、時刻だけで消せる
// ようにするため。招待コードを鍵に入れてあるので、生徒が別の教室に移っても、前の教室に見せた下書きが、新しい教室に出ることはない。
// 本文は、ログに出さない。AIにも渡さない。

const PREFIX = "juku_kou:";
const okCode = (code: string) => /^[A-Z0-9-]{4,40}$/.test(code);
const okUser = (userId: string) => /^[A-Za-z0-9_-]{3,80}$/.test(userId);
const okNo = (no: number) => Number.isInteger(no) && no >= 1 && no <= COURSE_TOTAL;

function head(code: string, userId?: string): string {
  if (!okCode(code) || (userId !== undefined && !okUser(userId))) throw new Error("juku_kou: 鍵にできない文字");
  return userId === undefined ? `${PREFIX}${code}:` : `${PREFIX}${code}:${userId}:`;
}

export interface KouMeta {
  no: number;
  /** 見せた時刻（ISO） */
  at: string;
}
export interface KouItem extends KouMeta {
  text: string;
  n: number;
}

type Row = { key: string; value?: string; updated_at: string };

/** 「先頭がこの文字」の行を読む（期限の切れていないものだけ）。like の「_」は、どの1文字にも当たるので、読んだあとで先頭を確かめ直す */
async function rows(prefix: string, now: number, withValue: boolean): Promise<Row[]> {
  const out: Row[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await getSupabaseAdmin()
      .from("app_settings")
      .select(withValue ? "key,value,updated_at" : "key,updated_at")
      .like("key", `${prefix}%`)
      .gte("updated_at", kouCutoff(now))
      .order("key")
      .range(from, from + 999);
    if (error) throw new Error(`app_settings select: ${error.message}`);
    const got = (data ?? []) as unknown as Row[];
    out.push(...got.filter((x) => x.key.startsWith(prefix)));
    if (got.length < 1000) return out;
  }
}

function parse(x: Row): KouItem | null {
  const no = Number(x.key.slice(x.key.lastIndexOf(":") + 1));
  if (!okNo(no)) return null;
  try {
    const v = JSON.parse(x.value ?? "") as { t?: unknown; n?: unknown };
    if (typeof v.t !== "string" || !v.t) return null;
    return { no, at: x.updated_at, text: v.t, n: typeof v.n === "number" ? v.n : Array.from(v.t).length };
  } catch {
    return null;
  }
}

/** その教室で、だれが・どの回を見せているか（本文は読まない）。userId → 回と時刻 */
export async function listKouOfCode(code: string, now: number): Promise<Map<string, KouMeta[]>> {
  const h = head(code);
  const out = new Map<string, KouMeta[]>();
  for (const x of await rows(h, now, false)) {
    const rest = x.key.slice(h.length);
    const cut = rest.lastIndexOf(":");
    const userId = rest.slice(0, cut);
    const no = Number(rest.slice(cut + 1));
    if (cut <= 0 || !okNo(no)) continue;
    out.set(userId, [...(out.get(userId) ?? []), { no, at: x.updated_at }]);
  }
  return out;
}

/** その生徒が見せている下書き（本文つき）。回の番号 → 下書き */
export async function loadKouOfUser(code: string, userId: string, now: number): Promise<Record<string, KouItem>> {
  const out: Record<string, KouItem> = {};
  for (const x of await rows(head(code, userId), now, true)) {
    const item = parse(x);
    if (item) out[String(item.no)] = item;
  }
  return out;
}

/** 見せる（同じ回は、上書き）。時刻は、この書きこみの時刻になる */
export async function saveKou(code: string, userId: string, no: number, text: string, n: number, now: number): Promise<KouMeta> {
  if (!okNo(no)) throw new Error("juku_kou: 回の番号");
  const at = new Date(now).toISOString();
  const { error } = await getSupabaseAdmin()
    .from("app_settings")
    .upsert({ key: `${head(code, userId)}${no}`, value: JSON.stringify({ t: text, n }), updated_at: at }, { onConflict: "key" });
  if (error) throw new Error(`app_settings upsert: ${error.message}`);
  return { no, at };
}

async function dropKeys(keys: string[]): Promise<number> {
  for (let i = 0; i < keys.length; i += 50) {
    const { error } = await getSupabaseAdmin().from("app_settings").delete().in("key", keys.slice(i, i + 50));
    if (error) throw new Error(`app_settings delete: ${error.message}`);
  }
  return keys.length;
}

/** 「先頭がこの文字」の行の鍵を、全部読む（期限の切れたものもふくむ）。消すときに使う */
async function allKeys(prefix: string): Promise<string[]> {
  const out: string[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await getSupabaseAdmin().from("app_settings").select("key").like("key", `${prefix}%`).order("key").range(from, from + 999);
    if (error) throw new Error(`app_settings select: ${error.message}`);
    const got = (data ?? []) as { key: string }[];
    out.push(...got.map((x) => x.key).filter((k) => k.startsWith(prefix)));
    if (got.length < 1000) return out;
  }
}

/** 生徒が、その回の下書きを消す（見せるのをやめる） */
export async function dropKou(code: string, userId: string, no: number): Promise<void> {
  if (!okNo(no)) throw new Error("juku_kou: 回の番号");
  const { error } = await getSupabaseAdmin().from("app_settings").delete().eq("key", `${head(code, userId)}${no}`);
  if (error) throw new Error(`app_settings delete: ${error.message}`);
}

/** その生徒の下書きを、全部消す（教室から外れたとき・保護者の方の同意をオフにしたとき）。消した数を返す */
export const dropKouOfUser = async (code: string, userId: string): Promise<number> => dropKeys(await allKeys(head(code, userId)));

/**
 * その教室の下書きのうち、keep に入っていない人の分を消す（keep が空なら、全部）。消した数を返す。
 * 使う所：教室がスイッチを切ったとき・契約が終わったとき（全部）／名簿を開いたとき・席を入れかえたとき（名簿から外れた人の分）。
 */
export async function dropKouOfCode(code: string, keep: ReadonlySet<string> = new Set()): Promise<number> {
  const h = head(code);
  const keys = await allKeys(h);
  return dropKeys(keep.size === 0 ? keys : keys.filter((k) => !keep.has(k.slice(h.length, k.lastIndexOf(":")))));
}

/** 90日すぎた下書きを、まとめて消す（定時の処理から。「_」は、どの1文字にも当たる記号だが、この形（juku?kou:…）に当たる行は、下書きのほかに無い） */
export async function sweepKou(now: number): Promise<void> {
  const { error } = await getSupabaseAdmin().from("app_settings").delete().like("key", `${PREFIX}%`).lt("updated_at", kouCutoff(now));
  if (error) throw new Error(`app_settings delete: ${error.message}`);
}
