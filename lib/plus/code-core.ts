import { ADMIN_KINDS, FAMILY_EXTRA, checkCode, normalizePlusCode, type CodeError, type CodeKind, type PlusCode } from "./codes";
import { extendPass, subAlive, type PlusRecord } from "./rules";

// コードを入れる・きょうだい用のコードを出す、の中身（保存先は、呼ぶ側が渡す。lib/plus/code-store.ts が本物の保存先をつなぐ。
// 点検 scripts/check-plus-code.ts は、にせの保存先で、この中身をそのまま動かす）。

export interface CodeIO {
  now(): number;
  getCode(code: string): Promise<PlusCode | null>;
  saveCode(c: PlusCode): Promise<void>;
  /** まだ使われていないコードの文字 */
  freshCode(): Promise<string>;
  getPlus(userId: string): Promise<PlusRecord | null>;
  savePlus(rec: PlusRecord): Promise<void>;
  /** 1回だけの印（同じ名前の2回目は false） */
  claimOnce(name: string): Promise<boolean>;
}

const blank = (userId: string, now: number): PlusRecord => ({ userId, createdAt: new Date(now).toISOString(), trialEnds: null, passEnds: null, passKind: null, sub: null });
const isFamilyOwner = (r: PlusRecord | null): r is PlusRecord => !!r && subAlive(r.sub) && r.sub!.plan === "family";

export type RedeemResult = { ok: true; kind: CodeKind; endsAt: string | null; again: boolean } | { ok: false; reason: CodeError };

/** お子さんのアカウントで、コードを入れる。同じ人が同じコードを2回入れても、期限は1回しかのびない */
export async function redeemWith(io: CodeIO, userId: string, raw: unknown): Promise<RedeemResult> {
  const name = normalizePlusCode(raw);
  const code = name ? await io.getCode(name) : null;
  const now = io.now();
  const check = checkCode(code, userId, now);
  if (!check.ok || !code) return { ok: false, reason: check.ok ? "not_found" : check.reason };
  const rec = (await io.getPlus(userId)) ?? blank(userId, now);

  // ---- きょうだい用：家族プランの契約につなぐ
  if (code.kind === "family") {
    const owner = code.owner ? await io.getPlus(code.owner) : null;
    if (!isFamilyOwner(owner) || owner.familyCode !== code.code) return { ok: false, reason: "family_ended" };
    // 自分で月払いをしているアカウントは、つながない（お支払いが重ならないように。保護者の方が、先に解約する）
    if (subAlive(rec.sub)) return { ok: false, reason: "paid" };
    const kids = owner.kids ?? [];
    const linked = kids.includes(userId);
    if (!linked) {
      if (kids.length >= FAMILY_EXTRA) return { ok: false, reason: "full" };
      await io.savePlus({ ...owner, kids: [...kids, userId] });
    }
    if (rec.family !== owner.userId) await io.savePlus({ ...rec, family: owner.userId });
    if (!code.users.includes(userId)) await io.saveCode({ ...code, users: [...code.users, userId] });
    return { ok: true, kind: "family", endsAt: owner.sub!.periodEnd, again: linked && rec.family === owner.userId };
  }

  // ---- 奨学・お試し・1年パスのコード：入れた日から days 日
  if (check.again || !(await io.claimOnce(`code:${code.code}:${userId}`))) return { ok: true, kind: code.kind, endsAt: rec.passEnds, again: true };
  const next = extendPass(rec, ADMIN_KINDS[code.kind].pass, code.days, now);
  await io.savePlus(next);
  // 人数は、読み直してから足す（ほぼ同時に2人が入れたときの、数えもれを小さくする）
  const fresh = (await io.getCode(code.code)) ?? code;
  if (!fresh.users.includes(userId)) await io.saveCode({ ...fresh, users: [...fresh.users, userId] });
  return { ok: true, kind: code.kind, endsAt: next.passEnds, again: false };
}

// ---------- きょうだい用のコード（保護者の方の設定ページから） ----------

export interface FamilyView {
  code: string | null;
  /** つないである、きょうだいのアカウントの数 */
  kids: number;
  max: number;
}

export const familyView = (owner: PlusRecord): FamilyView => ({ code: owner.familyCode ?? null, kids: (owner.kids ?? []).length, max: FAMILY_EXTRA });

/** きょうだい用のコードを出す（もうあれば、それを返す）。家族プランの契約が続いているアカウントだけ */
export async function ensureFamilyCodeWith(io: CodeIO, ownerId: string): Promise<FamilyView> {
  const owner = await io.getPlus(ownerId);
  if (!isFamilyOwner(owner)) throw new Error("家族プランのご契約が見つかりませんでした。");
  if (owner.familyCode) {
    const cur = await io.getCode(owner.familyCode);
    if (cur && !cur.off && cur.owner === ownerId) return familyView(owner);
  }
  const c: PlusCode = { code: await io.freshCode(), kind: "family", days: 0, max: FAMILY_EXTRA, users: [], note: "", createdAt: new Date(io.now()).toISOString(), expiresAt: null, owner: ownerId };
  await io.saveCode(c);
  const next = { ...owner, familyCode: c.code };
  await io.savePlus(next);
  return familyView(next);
}

/** きょうだいのつながりを、すべて外す。コードも作り直す（前のコードは、使えなくなる） */
export async function resetFamilyWith(io: CodeIO, ownerId: string): Promise<FamilyView> {
  const owner = await io.getPlus(ownerId);
  if (!owner) throw new Error("ご契約が見つかりませんでした。");
  for (const kid of owner.kids ?? []) {
    const k = await io.getPlus(kid).catch(() => null);
    if (k?.family === ownerId) {
      const next = { ...k };
      delete next.family;
      await io.savePlus(next);
    }
  }
  if (owner.familyCode) {
    const old = await io.getCode(owner.familyCode);
    if (old) await io.saveCode({ ...old, off: true });
  }
  const cleared = { ...owner };
  delete cleared.kids;
  delete cleared.familyCode;
  await io.savePlus(cleared);
  return isFamilyOwner(cleared) ? ensureFamilyCodeWith(io, ownerId) : familyView(cleared);
}
