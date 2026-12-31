import { PLUS } from "./config";
import type { PassKind } from "./rules";

// アオハル プラスルームのコード（2026-12-31。純粋な関数だけ。保存は lib/plus/code-store.ts）。
// 形は、教室のコード（JUKU-XXXX-XXXX）と同じ：PLUS-XXXX-XXXX（まぎらわしい 0・O・1・I は使わない）。
//   奨学コード（shogaku）  … 1年パスが1つ売れるごとに、1つ出せる。最初は学校を通して渡す。入れた日から days 日
//   お試しコード（otameshi）… 催しなどで渡す。入れた日から days 日
//   1年パスのコード（year） … 学校・団体がまとめて買ったときなどに渡す。入れた日から days 日
//   きょうだい用（family）  … 家族プランの契約に、きょうだいのアカウントをつなぐ。契約が続いているあいだ使える（日数は持たない）
// コードを入れるのは、お子さんのアカウント（/plus）。値段は、どこにも出さない。

export type CodeKind = "shogaku" | "otameshi" | "year" | "family";

export interface PlusCode {
  code: string;
  kind: CodeKind;
  /** 入れた日から使える日数（きょうだい用は 0） */
  days: number;
  /** 使える人数 */
  max: number;
  /** 入れた人（ユーザーID） */
  users: string[];
  /** 管理用のメモ（渡した先の学校・団体の名前 など。生徒の名前は書かない） */
  note: string;
  createdAt: string;
  /** この時刻までに入れる（ISO）。null＝期限なし */
  expiresAt: string | null;
  /** きょうだい用：家族プランを契約しているアカウント */
  owner?: string;
  /** 止めた（もう入れられない。入れた人の期限は、そのまま） */
  off?: boolean;
}

/** 管理画面から出せるコード（きょうだい用は、保護者の方の設定ページから出す） */
export const ADMIN_KINDS = {
  shogaku: { label: "奨学コード", days: 365, pass: "shogaku" as PassKind },
  otameshi: { label: "お試しコード", days: 60, pass: "otameshi" as PassKind },
  year: { label: "1年パスのコード", days: 365, pass: "year" as PassKind },
} as const;
export type AdminKind = keyof typeof ADMIN_KINDS;
export const isAdminKind = (v: unknown): v is AdminKind => v === "shogaku" || v === "otameshi" || v === "year";
export const kindLabel = (k: CodeKind) => (k === "family" ? "きょうだい用のコード" : ADMIN_KINDS[k].label);

export const CODE_LIMITS = { days: { min: 1, max: 400 }, max: { min: 1, max: 500 }, note: 60 } as const;
/** きょうだい用のコードで、つなげられる人数（申し込んだアカウントのほかに） */
export const FAMILY_EXTRA = PLUS.familyKids - 1;

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CODE_RE = /^PLUS-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
export const isPlusCode = (v: unknown): v is string => typeof v === "string" && CODE_RE.test(v);

/** rand(n) は 0 以上 n 未満の整数を返す（サーバーでは crypto.randomInt） */
export function newPlusCode(rand: (n: number) => number): string {
  const part = () => Array.from({ length: 4 }, () => ALPHABET[rand(ALPHABET.length)]).join("");
  return `PLUS-${part()}-${part()}`;
}

/** 入力されたコードをそろえる（小文字・全角・空白・ハイフンのゆれを直す）。形が合わなければ null */
export function normalizePlusCode(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 60) return null;
  const s = raw
    .normalize("NFKC")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  // 頭の PLUS は、あっても無くてもよい（うしろの8文字が PLUS で始まることもあるので、長さで見分ける）
  const body = s.length === 12 && s.startsWith("PLUS") ? s.slice(4) : s;
  const code = body.length === 8 ? `PLUS-${body.slice(0, 4)}-${body.slice(4)}` : "";
  return isPlusCode(code) ? code : null;
}

export type CodeError = "not_found" | "off" | "expired" | "full" | "own" | "paid" | "family_ended" | "tries";

/** そのコードを、この人が入れられるか（きょうだい用の「契約が続いているか」は、呼ぶ側が確かめる）。again＝この人は、もう入れてある */
export function checkCode(code: PlusCode | null, userId: string, now: number): { ok: true; again: boolean } | { ok: false; reason: CodeError } {
  if (!code) return { ok: false, reason: "not_found" };
  if (code.kind === "family" && code.owner === userId) return { ok: false, reason: "own" };
  if (code.users.includes(userId)) return { ok: true, again: true };
  if (code.off) return { ok: false, reason: "off" };
  if (code.expiresAt && Date.parse(code.expiresAt) <= now) return { ok: false, reason: "expired" };
  if (code.users.length >= code.max) return { ok: false, reason: "full" };
  return { ok: true, again: false };
}

/** 生徒の画面に出す言葉（値段・申し込みのことは書かない） */
export const CODE_MESSAGE: Record<CodeError, string> = {
  not_found: "このコードは、見つかりませんでした。文字をもう一度たしかめてください。",
  off: "このコードは、もう使えません。",
  expired: "このコードは、入れられる期限をすぎています。",
  full: "このコードは、決まった人数まで使われています。",
  own: "このコードは、きょうだい用です。このアカウントは、入れなくても使えます。",
  paid: "このアカウントは、もうとびらが開いています。コードは要りません。",
  family_ended: "このコードは、いまは使えません。おうちの人に聞いてください。",
  tries: "何度も入力されました。1時間ほどあけて、もう一度ためしてください。",
};

/** 奨学コードの在庫：売れた1年パスの数 − もう出した奨学コードの席の数（止めたコードは、使われた分だけ数える） */
export function shogakuStock(yearSold: number, codes: PlusCode[]): { sold: number; issued: number; left: number } {
  const issued = codes.filter((c) => c.kind === "shogaku").reduce((n, c) => n + (c.off ? c.users.length : c.max), 0);
  return { sold: yearSold, issued, left: yearSold - issued };
}
