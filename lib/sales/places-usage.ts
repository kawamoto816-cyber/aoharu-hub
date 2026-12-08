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

export interface PlacesUsage {
  /** YYYY-MM（UTC） */
  month: string;
  search: number;
  details: number;
}

const monthOf = (now = new Date()) => now.toISOString().slice(0, 7);
const key = (month: string) => `places_usage:${month}`;

export async function getPlacesUsage(now = new Date()): Promise<PlacesUsage> {
  const month = monthOf(now);
  try {
    const v = JSON.parse((await getSetting(key(month))) ?? "null") as Partial<PlacesUsage> | null;
    return { month, search: Number(v?.search) || 0, details: Number(v?.details) || 0 };
  } catch {
    return { month, search: 0, details: 0 };
  }
}

export async function savePlacesUsage(u: PlacesUsage): Promise<void> {
  await setSetting(key(u.month), JSON.stringify({ search: u.search, details: u.details }));
}
