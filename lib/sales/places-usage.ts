import { getSetting, setSetting } from "@/lib/social/store";

// Google Places API の、その月の呼び出し回数を数えて、無料の回数の中におさめる（2026-12-09 じゅんさん「まずは無料枠で手応えを確かめてから」）。
// 毎月の無料の回数（Google の料金表 https://developers.google.com/maps/billing-and-pricing/pricing 、2026-12-08 に確認）：
//   検索（Text Search Pro）5,000回 ／ くわしい情報（Place Details Pro）5,000回・（Place Details Enterprise）1,000回
// サイトのアドレス（websiteUri）がどちらの区分かは確かめきれていないので、少ないほう（1,000回）に合わせ、余裕をみて 900回を上限にする。
// 上限は環境変数で変えられる（費用を出すと決めたときだけ上げる）：PLACES_SEARCH_MONTHLY_CAP ／ PLACES_DETAILS_MONTHLY_CAP
// 数えているのは、このアプリが呼んだ回数。Google の請求の数字そのものではない（月の区切りも、こちらは UTC）。

const num = (v: string | undefined, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : d;
};
export const PLACES_SEARCH_CAP = num(process.env.PLACES_SEARCH_MONTHLY_CAP, 4500);
export const PLACES_DETAILS_CAP = num(process.env.PLACES_DETAILS_MONTHLY_CAP, 900);
// サイトの URL もいっしょに取る検索（Text Search Enterprise。無料は月1,000回）の上限。余裕をみて 900回（2026-12-10）。
export const PLACES_SEARCH_ENT_CAP = num(process.env.PLACES_SEARCH_ENTERPRISE_MONTHLY_CAP, 900);
// 検索でサイトの URL もいっしょに取るか。"0" にすると、これまでどおり（検索 Pro ＋ 1件ずつ Place Details）にもどる。
export const PLACES_SEARCH_WITH_WEBSITE = process.env.PLACES_SEARCH_WITH_WEBSITE !== "0";

/** 月のはじめに使い切らないよう、その日までに使ってよい回数（上限 × 経過日数 ÷ 月の日数。UTC の日付） */
export function pacedCap(cap: number, now = new Date()): number {
  const days = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0)).getUTCDate();
  return Math.min(cap, Math.ceil((cap * now.getUTCDate()) / days));
}

export interface PlacesUsage {
  /** YYYY-MM（UTC） */
  month: string;
  search: number;
  details: number;
  /** サイトの URL もいっしょに取る検索（Text Search Enterprise）の回数 */
  searchEnt: number;
}

const monthOf = (now = new Date()) => now.toISOString().slice(0, 7);
const key = (month: string) => `places_usage:${month}`;

export async function getPlacesUsage(now = new Date()): Promise<PlacesUsage> {
  const month = monthOf(now);
  try {
    const v = JSON.parse((await getSetting(key(month))) ?? "null") as Partial<PlacesUsage> | null;
    return { month, search: Number(v?.search) || 0, details: Number(v?.details) || 0, searchEnt: Number(v?.searchEnt) || 0 };
  } catch {
    return { month, search: 0, details: 0, searchEnt: 0 };
  }
}

export async function savePlacesUsage(u: PlacesUsage): Promise<void> {
  await setSetting(key(u.month), JSON.stringify({ search: u.search, details: u.details, searchEnt: u.searchEnt }));
}
