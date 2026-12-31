import { randomBytes } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import { trialEndsFor, type PlusRecord } from "./rules";

// プラスルームの記録（お試し・期限・月払いの写し）。保存先は app_settings（key/value。新しいテーブルは作らない）：
//   plus:<ユーザーID> → PlusRecord（JSON）
//   plus_key:<鍵>           → ユーザーID（保護者の方の設定ページのリンクから引く）
//   plus_sub:<契約のID>      → ユーザーID（Stripe の通知から引く）
//   plus_subs               → 月払いの契約がある（あった）ユーザーIDの一覧（毎日の定時処理が見る）
//   plus_mails              → 保護者の方の送り先があるユーザーIDの一覧（週のまとめを送るときに見る。1年パスだけの人も入る）
//   plus_apply:<id>         → 申し込みの控え（支払いの前）
//   plus_once:<名前>         → 1回だけの印
//   plus_sent:<契約のID>     → 申し込みの控えのメールを送った時刻
//   plus_pending            → お支払いの確認を待っている1年パス（コンビニ払い）の一覧
//   plus_open:<ユーザーID>  → そのアカウントで開いた支払いの画面（25時間ぶん・5つまで。支払いのあとの写しもれを、次に開いたときに直す）
//   plus_applies:<ユーザーID> → 支払いの画面を開いた回数（1日10回まで）
//   plus_count:<名前>        → 数（1年パスが売れた数 など）
//   plus_mailreq:<あいことば> → 保護者の方のメールアドレスの登録の、確かめ待ち（lib/plus/parent-mail-store.ts。7日）
//   plus_watch:<アカウント>・plus_watch_days:<アカウント> → 見守りの設定（lib/plus/watch-store.ts）
// お子さんの本名・学校名は持たない（ニックネームと学年は、自習室の登録 station_members を使う）。

const recKey = (userId: string) => `plus:${userId}`;

export async function getPlus(userId: string): Promise<PlusRecord | null> {
  const raw = await getSetting(recKey(userId));
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as Partial<PlusRecord>;
    if (!r || typeof r !== "object" || r.userId !== userId) return null;
    return {
      userId,
      createdAt: typeof r.createdAt === "string" ? r.createdAt : new Date(0).toISOString(),
      trialEnds: typeof r.trialEnds === "string" ? r.trialEnds : null,
      passEnds: typeof r.passEnds === "string" ? r.passEnds : null,
      passKind: r.passKind === "year" || r.passKind === "shogaku" || r.passKind === "otameshi" || r.passKind === "family" ? r.passKind : null,
      sub: r.sub && typeof r.sub === "object" && typeof r.sub.subId === "string" ? r.sub : null,
      ...(isKey(r.key) ? { key: r.key } : {}),
      ...(typeof r.mail === "string" && r.mail ? { mail: r.mail } : {}),
      ...(r.welcomed === true ? { welcomed: true } : {}),
      ...(r.reportOff === true ? { reportOff: true } : {}),
      ...(r.mailBy === "pay" || r.mailBy === "form" ? { mailBy: r.mailBy } : {}),
      ...(typeof r.mailAt === "string" && r.mailAt ? { mailAt: r.mailAt } : {}),
      ...(r.newsOff === true ? { newsOff: true } : {}),
      ...(typeof r.familyCode === "string" && r.familyCode ? { familyCode: r.familyCode } : {}),
      ...(Array.isArray(r.kids) && r.kids.length ? { kids: r.kids.filter((x): x is string => typeof x === "string") } : {}),
      ...(typeof r.family === "string" && r.family ? { family: r.family } : {}),
    };
  } catch {
    return null;
  }
}

export async function savePlus(rec: PlusRecord): Promise<void> {
  await setSetting(recKey(rec.userId), JSON.stringify(rec));
}

/** お試しを始める（もう始めていたら、そのまま返す）。accountCreatedAtMs＝アカウントを作った時刻 */
export async function ensureTrial(userId: string, accountCreatedAtMs: number, now: number = Date.now()): Promise<PlusRecord> {
  const cur = await getPlus(userId);
  if (cur?.trialEnds) return cur;
  // いまの記録（鍵・送り先・きょうだいのつながり など）は、そのまま残す
  const rec: PlusRecord = {
    ...(cur ?? { userId, createdAt: new Date(now).toISOString(), passEnds: null, passKind: null, sub: null }),
    trialEnds: trialEndsFor(accountCreatedAtMs, now),
  };
  await savePlus(rec);
  return rec;
}

// ---------- 鍵・契約から引く ----------

const KEY_RE = /^[A-Za-z0-9_-]{24,64}$/;
export const isKey = (v: unknown): v is string => typeof v === "string" && KEY_RE.test(v);
/** 保護者の方の設定ページの鍵（推測できない長さ） */
export const newKey = (): string => randomBytes(24).toString("base64url");

export async function getPlusByKey(key: unknown): Promise<PlusRecord | null> {
  if (!isKey(key)) return null;
  const userId = await getSetting(`plus_key:${key}`);
  if (!userId) return null;
  const rec = await getPlus(userId);
  return rec && rec.key === key ? rec : null;
}

export async function getPlusBySub(subId: string): Promise<PlusRecord | null> {
  const userId = await getSetting(`plus_sub:${subId}`);
  return userId ? getPlus(userId) : null;
}

export async function listSubUsers(): Promise<string[]> {
  const raw = await getSetting("plus_subs");
  if (!raw) return [];
  try {
    const v = JSON.parse(raw) as unknown;
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** 保護者の方の送り先があるアカウントの一覧（週のまとめを送るときに見る） */
export async function listMailUsers(): Promise<string[]> {
  const raw = await getSetting("plus_mails");
  if (!raw) return [];
  try {
    const v = JSON.parse(raw) as unknown;
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** 記録を保存して、鍵と契約から引けるようにする */
export async function registerPlus(rec: PlusRecord): Promise<void> {
  await savePlus(rec);
  if (rec.key) await setSetting(`plus_key:${rec.key}`, rec.userId);
  if (rec.mail) {
    const mails = await listMailUsers();
    if (!mails.includes(rec.userId)) await setSetting("plus_mails", JSON.stringify([...mails, rec.userId]));
  }
  if (rec.sub) {
    await setSetting(`plus_sub:${rec.sub.subId}`, rec.userId);
    const list = await listSubUsers();
    if (!list.includes(rec.userId)) await setSetting("plus_subs", JSON.stringify([...list, rec.userId]));
  }
}

/** 設定ページの鍵を、使えなくする（送り先の登録を消したとき） */
export async function dropKey(key: string): Promise<void> {
  await getSupabaseAdmin().from("app_settings").delete().eq("key", `plus_key:${key}`);
}

/**
 * 1回だけの印（同じ名前の2回目は false）。Webhook と、支払いから戻った画面が、ほぼ同時に同じ処理をしても、1回にするため。
 * app_settings の主キー（key）に insert する（lib/station/mimamori-store.ts と同じやり方）。印そのものが使えないときは true（止めるより動かす）。
 */
export async function claimOnce(name: string): Promise<boolean> {
  try {
    const now = new Date().toISOString();
    const { error } = await getSupabaseAdmin().from("app_settings").insert({ key: `plus_once:${name}`, value: now, updated_at: now });
    if (error) return (error as { code?: string }).code !== "23505";
    return true;
  } catch {
    return true;
  }
}
/** 印を外す（印を付けたあとの処理が失敗したとき。もう一度ためせるように） */
export async function releaseOnce(name: string): Promise<void> {
  await getSupabaseAdmin().from("app_settings").delete().eq("key", `plus_once:${name}`);
}

/** 数を1つ足す（1年パスが売れた数 など。奨学コードの在庫の計算に使う） */
export async function bumpCount(name: string): Promise<number> {
  const n = (Number(await getSetting(`plus_count:${name}`).catch(() => null)) || 0) + 1;
  await setSetting(`plus_count:${name}`, String(n));
  return n;
}
export const getCount = async (name: string): Promise<number> => Number(await getSetting(`plus_count:${name}`).catch(() => null)) || 0;
