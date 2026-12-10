// Google Places API (New) の最小クライアント。Text Search と Place Details だけを使う。
// 必要な環境変数: GOOGLE_PLACES_API_KEY (GCPでPlaces API (New)を有効化し、予算アラートを設定しておくこと)
// 無料枠 (2026年時点): Text Search Pro 5,000件/月、Place Details Essentials 10,000件/月。
// website フィールドの取得は上位ティアの課金になる可能性があるため、GCPの請求ダッシュボードで
// 実際のコストを定期確認すること (docs/parent-share.sql と同様、ここも判断はじゅんさんに委ねる)。

const BASE = "https://places.googleapis.com/v1";

export interface PlaceSummary {
  id: string;
  name: string;
  address: string | null;
  /** withWebsite のときだけ入る（公式サイトの URL。のっていなければ null） */
  website?: string | null;
}

export interface PlaceDetail {
  website: string | null;
  phone: string | null;
}

// 閉業（CLOSED_PERMANENTLY）・休業中（CLOSED_TEMPORARILY）のところは見込み先に足さない（2026-12-11 S58）。
//   places.businessStatus は Text Search Pro の項目で、名前・住所（displayName・formattedAddress）と同じ区分なので、課金の区分は変わらない
//   （https://developers.google.com/maps/documentation/places/web-service/text-search 、2026-12-11 確認）。
export function isOpenBusiness(status: string | undefined): boolean {
  return status !== "CLOSED_PERMANENTLY" && status !== "CLOSED_TEMPORARILY";
}

// 名前に「閉校」「閉業」「休校」「移転しました」などと書かれているところも足さない（2026-12-11 S79。Places の状態が「営業中」のままのことがある）
const CLOSED_NAME = /閉校|閉室|閉業|廃業|休校|休業中|移転しました|移転のため|\(旧\)|（旧）/;
export function looksClosedByName(name: string): boolean {
  return CLOSED_NAME.test(name);
}

function apiKey(): string {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) throw new Error("GOOGLE_PLACES_API_KEY が未設定です");
  return key;
}

export function isPlacesConfigured(): boolean {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY);
}

/** テキスト検索 (例: "大阪府 サッカースクール")。名前・住所・place_id だけを取る (安いフィールドのみ) */
export async function textSearch(query: string, pageSize = 20): Promise<PlaceSummary[]> {
  const res = await fetch(`${BASE}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey(),
      "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.businessStatus",
    },
    body: JSON.stringify({ textQuery: query, languageCode: "ja", regionCode: "JP", pageSize }),
  });
  if (!res.ok) throw new Error(`Places textSearch ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const json = (await res.json()) as {
    places?: { id: string; displayName?: { text?: string }; formattedAddress?: string; websiteUri?: string; businessStatus?: string }[];
  };
  return (json.places ?? [])
    .filter((p) => p.id && p.displayName?.text && isOpenBusiness(p.businessStatus) && !looksClosedByName(p.displayName.text))
    .map((p) => ({ id: p.id, name: p.displayName!.text!, address: p.formattedAddress ?? null }));
}

/** テキスト検索を1ページぶん（20件まで）。next があれば、それを渡すと続きのページ（全部で60件まで）。1ページごとに1回と数えられる */
/**
 * Text Search を1ページ（最大20件）。
 * withWebsite のときは、公式サイトの URL（places.websiteUri）もいっしょに取る（2026-12-10）。
 * そのときは「Text Search Enterprise」の課金区分になり、無料は月1,000回（1回の呼び出しで最大20件。課金の単位は「成功した呼び出し」：
 * https://developers.google.com/maps/billing-and-pricing/sku-details/places ・ https://developers.google.com/maps/billing-and-pricing/pricing 、2026-12-10 確認）。
 * これまでは1件ずつ Place Details（無料は月1,000回）でサイトを取っていたので、同じ無料の回数で約20倍の見込み先にサイトがつく。
 */
export async function textSearchPage(
  query: string,
  pageToken?: string,
  opts: { withWebsite?: boolean } = {},
): Promise<{ places: PlaceSummary[]; next: string | null }> {
  const res = await fetch(`${BASE}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey(),
      "X-Goog-FieldMask": `places.id,places.displayName,places.formattedAddress,places.businessStatus${opts.withWebsite ? ",places.websiteUri" : ""},nextPageToken`,
    },
    body: JSON.stringify({ textQuery: query, languageCode: "ja", regionCode: "JP", pageSize: 20, ...(pageToken ? { pageToken } : {}) }),
  });
  if (!res.ok) throw new Error(`Places textSearch ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const json = (await res.json()) as {
    places?: { id: string; displayName?: { text?: string }; formattedAddress?: string; websiteUri?: string; businessStatus?: string }[];
    nextPageToken?: string;
  };
  const places = (json.places ?? [])
    .filter((p) => p.id && p.displayName?.text && isOpenBusiness(p.businessStatus) && !looksClosedByName(p.displayName.text))
    .map((p) => ({
      id: p.id,
      name: p.displayName!.text!,
      address: p.formattedAddress ?? null,
      ...(opts.withWebsite ? { website: p.websiteUri ?? null } : {}),
    }));
  return { places, next: json.nextPageToken ?? null };
}

/** 公式サイトURL・電話番号だけを取る (1件ずつ) */
export async function placeDetails(placeId: string): Promise<PlaceDetail> {
  const res = await fetch(`${BASE}/places/${placeId}`, {
    headers: {
      "X-Goog-Api-Key": apiKey(),
      "X-Goog-FieldMask": "websiteUri,internationalPhoneNumber",
    },
  });
  if (!res.ok) throw new Error(`Places details ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const json = (await res.json()) as { websiteUri?: string; internationalPhoneNumber?: string };
  return { website: json.websiteUri ?? null, phone: json.internationalPhoneNumber ?? null };
}
