import "server-only";
import { randomInt } from "node:crypto";
import { getSetting, setSetting } from "@/lib/social/store";
import { ensureFamilyCodeWith, familyView, redeemWith, resetFamilyWith, type CodeIO, type FamilyView, type RedeemResult } from "./code-core";
import { CODE_LIMITS, isPlusCode, newPlusCode, type AdminKind, type PlusCode } from "./codes";
import { claimOnce, getPlus, savePlus } from "./store";

// アオハル プラスルームのコードの保存（決まりは lib/plus/codes.ts、入力の処理の中身は lib/plus/code-core.ts）。保存先は app_settings：
//   plus_code:<コード>      → PlusCode（JSON）
//   plus_codes              → 管理画面から出したコードの一覧（きょうだい用は入れない。契約しているアカウントの記録 familyCode から引く）
//   plus_tries:<ユーザーID> → コードを入れた回数（1時間に TRIES_PER_HOUR 回まで。あてずっぽうで当てられないように）
//   plus_once:code:<コード>:<ユーザーID> → その人が、そのコードを使った印（期限を二重にのばさない）

const codeKey = (code: string) => `plus_code:${code}`;
const LIST_KEY = "plus_codes";
const TRIES_PER_HOUR = 10;

export async function getCode(code: string): Promise<PlusCode | null> {
  if (!isPlusCode(code)) return null;
  const raw = await getSetting(codeKey(code));
  if (!raw) return null;
  try {
    const c = JSON.parse(raw) as Partial<PlusCode>;
    if (!c || c.code !== code || (c.kind !== "shogaku" && c.kind !== "otameshi" && c.kind !== "year" && c.kind !== "family")) return null;
    return {
      code,
      kind: c.kind,
      days: typeof c.days === "number" ? c.days : 0,
      max: typeof c.max === "number" ? c.max : 0,
      users: Array.isArray(c.users) ? c.users.filter((x): x is string => typeof x === "string") : [],
      note: typeof c.note === "string" ? c.note : "",
      createdAt: typeof c.createdAt === "string" ? c.createdAt : new Date(0).toISOString(),
      expiresAt: typeof c.expiresAt === "string" ? c.expiresAt : null,
      ...(typeof c.owner === "string" && c.owner ? { owner: c.owner } : {}),
      ...(c.off === true ? { off: true } : {}),
    };
  } catch {
    return null;
  }
}

const saveCode = (c: PlusCode) => setSetting(codeKey(c.code), JSON.stringify(c));

async function listCodeNames(): Promise<string[]> {
  try {
    const v = JSON.parse((await getSetting(LIST_KEY)) ?? "[]") as unknown;
    return Array.isArray(v) ? v.filter(isPlusCode) : [];
  } catch {
    return [];
  }
}

/** 管理画面：出したコードの一覧（新しい順） */
export async function listCodes(): Promise<PlusCode[]> {
  const names = await listCodeNames();
  const all = await Promise.all(names.map((n) => getCode(n).catch(() => null)));
  return all.filter((c): c is PlusCode => !!c).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** まだ使われていないコードの文字を作る */
async function freshCode(): Promise<string> {
  for (let i = 0; i < 8; i++) {
    const code = newPlusCode((n) => randomInt(n));
    if (!(await getSetting(codeKey(code)))) return code;
  }
  throw new Error("コードを作れませんでした。もう一度おためしください。");
}

/** 管理画面からコードを出す。expiresOn＝この日（日本時間）の終わりまでに入れる。空なら期限なし */
export async function createCode(input: { kind: AdminKind; days: number; max: number; note: string; expiresOn: string }): Promise<PlusCode> {
  const days = Math.round(input.days);
  const max = Math.round(input.max);
  if (!(days >= CODE_LIMITS.days.min && days <= CODE_LIMITS.days.max)) throw new Error(`使える日数は、${CODE_LIMITS.days.min}〜${CODE_LIMITS.days.max}日で入れてください。`);
  if (!(max >= CODE_LIMITS.max.min && max <= CODE_LIMITS.max.max)) throw new Error(`使える人数は、${CODE_LIMITS.max.min}〜${CODE_LIMITS.max.max}人で入れてください。`);
  let expiresAt: string | null = null;
  if (input.expiresOn) {
    const t = /^\d{4}-\d{2}-\d{2}$/.test(input.expiresOn) ? Date.parse(`${input.expiresOn}T23:59:59+09:00`) : NaN;
    if (!Number.isFinite(t) || t <= Date.now()) throw new Error("入れられる期限は、きょうより先の日付で入れてください。");
    expiresAt = new Date(t).toISOString();
  }
  const c: PlusCode = { code: await freshCode(), kind: input.kind, days, max, users: [], note: input.note.trim().slice(0, CODE_LIMITS.note), createdAt: new Date(Date.now()).toISOString(), expiresAt };
  await saveCode(c);
  await setSetting(LIST_KEY, JSON.stringify([...(await listCodeNames()), c.code]));
  return c;
}

/** 管理画面：コードを止める・もどす（入れた人の期限は、そのまま） */
export async function setCodeOff(code: string, off: boolean): Promise<void> {
  const c = await getCode(code);
  if (!c || c.kind === "family") throw new Error("コードが見つかりませんでした。");
  const next = { ...c };
  if (off) next.off = true;
  else delete next.off;
  await saveCode(next);
}

/** コードを入れる回数を数える。1時間に TRIES_PER_HOUR 回をこえたら false。数えられないときは通す */
async function countTry(userId: string): Promise<boolean> {
  try {
    const hour = new Date(Date.now()).toISOString().slice(0, 13);
    const k = `plus_tries:${userId}`;
    const v = JSON.parse((await getSetting(k)) ?? "{}") as { hour?: string; n?: number };
    const n = v.hour === hour && typeof v.n === "number" ? v.n : 0;
    if (n >= TRIES_PER_HOUR) return false;
    await setSetting(k, JSON.stringify({ hour, n: n + 1 }));
    return true;
  } catch {
    return true;
  }
}

const io: CodeIO = { now: () => Date.now(), getCode, saveCode, freshCode, getPlus, savePlus, claimOnce };

/** お子さんのアカウントで、コードを入れる（1時間に TRIES_PER_HOUR 回まで） */
export async function redeemCode(userId: string, raw: unknown): Promise<RedeemResult> {
  if (!(await countTry(userId))) return { ok: false, reason: "tries" };
  return redeemWith(io, userId, raw);
}

/** きょうだい用のコードを出す（もうあれば、それを返す）。家族プランの契約が続いているアカウントだけ */
export const ensureFamilyCode = (ownerId: string): Promise<FamilyView> => ensureFamilyCodeWith(io, ownerId);
/** きょうだいのつながりを、すべて外す。コードも作り直す（前のコードは、使えなくなる） */
export const resetFamily = (ownerId: string): Promise<FamilyView> => resetFamilyWith(io, ownerId);
export { familyView, type FamilyView, type RedeemResult };
