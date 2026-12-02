// アオハル推定価格（遊びの推定。11/29 じゅんさんが OK した式。入門のフック）。
// 推定 = 基準価格（下の「基準の選び方」）× 物価の補正（米国の消費者物価指数）
//        × 知名度（Wikipedia の12か月の閲覧数の比。上限3倍・下限1/3倍）× 美術史の重み（5つの物差しの合計の比）× 状態・来歴
// 幅は推定の 0.5〜1.5 倍。円は日本銀行の17時のレート。数字はすべて出典つき。
// 基準の選び方の考え方は docs/art-price.md。

/**
 * 基準の選び方（2026-12-01 じゅんさんの指示「同じ作者で国宝ではない作品の落札額などを駆使して策定。国宝でも。論拠があればよい」）。
 * 上から順に探し、見つかった段を使う。どの段を使ったかを作品ページに書く。
 */
export const ANCHOR_RULES = [
  "① 同じ作者の作品の落札額（国宝でない作品。形や格が近い代表作級のもの）",
  "② ①がないとき：同じ時代・同じ分野の、その国・地域の絵画の落札記録",
  "③ ②もないとき：同じ時代の、その国・地域の美術全体の落札記録",
] as const;

export const CPI_NOW = {
  value: 337.511,
  label: "2026年10月",
  source: {
    label: "FRED「CPIAUCNS」（米国労働統計局の消費者物価指数・全項目）",
    url: "https://fred.stlouisfed.org/series/CPIAUCNS",
  },
};

/** 落札年の年平均（米国 CPI-U、1982-84=100） */
export const CPI_YEAR: Record<number, number> = {
  1990: 130.7,
  2002: 179.9,
  2004: 188.9,
  2005: 195.3,
  2007: 207.3,
  2008: 215.303,
  2009: 214.537,
  2010: 218.056,
  2011: 224.939,
  2012: 229.594,
  2013: 232.957,
  2014: 236.736,
  2015: 237.017,
  2016: 240.007,
  2017: 245.12,
  2018: 251.107,
  2019: 255.657,
  2020: 258.811,
  2021: 270.97,
  2022: 292.655,
  2023: 304.702,
  2024: 313.689,
  2025: 321.943,
};
export const CPI_YEAR_SOURCE = {
  label:
    "米国労働統計局「Consumer Price Index, annual and semi-annual」（1990・2002・2004・2005・2007・2008・2009・2010・2011・2012・2013・2014年は US Inflation Calculator の表）",
  url: "https://www.bls.gov/regions/mid-atlantic/data/consumerpriceindexannualandsemiannual_table.htm",
};

export const FX = {
  yenPerUsd: 159.34,
  label:
    "1ドル＝159.34円（日本銀行、2026年11月27日 17時時点のスポット 159.33〜159.35円の中値）",
  source: {
    label: "日本銀行「外国為替市況（日次）」2026年11月27日",
    url: "https://www.boj.or.jp/statistics/market/forex/fxdaily/fxlist/fx261127.pdf",
  },
};

export const VIEWS = {
  period: "2025年11月〜2026年10月の12か月（Wikipedia・人による閲覧）",
  source: {
    label: "Wikimedia Pageviews API",
    url: "https://wikimedia.org/api/rest_v1/",
  },
  cap: 3,
  floor: 1 / 3,
};

export interface PriceInput {
  anchor: {
    /** 基準にした作品 */
    title: string;
    artist: string;
    /** 例「2017年11月、クリスティーズ（ニューヨーク）」 */
    sale: string;
    year: number;
    usd: number;
    /** 金額の書き方（例「約4億5,030万ドル」） */
    usdLabel: string;
    source: { label: string; url: string };
    /** この基準を選んだ理由（基準の選び方のどの段か、なぜこの作品か） */
    rule?: string;
    /** 基準の作品の5つの物差しの合計と、その理由 */
    scoreTotal: number;
    scoreWhy: string;
    /** 基準の12か月の閲覧数（取れたとき） */
    views?: number;
    /** 基準の作品の記事がなく、作者の記事などでくらべたときの説明 */
    viewsNote?: string;
  };
  /** この作品の12か月の閲覧数 */
  views?: number;
  /** 閲覧数をくらべた Wikipedia の言語（日本の作品は日本語版。省くと英語版） */
  lang?: "ja" | "en";
  /** 知名度の倍率を決め打ちにするとき（例：同じ版画の別の刷りが基準なので 1） */
  popularityFixed?: { value: number; why: string };
  condition: { value: number; why: string };
  /** 数の補正（基準が1点で、この作品が何点かの組のとき。例：30幅の連作なら30） */
  quantity?: { value: number; why: string };
}

export interface PriceResult {
  base: number;
  cpiFactor: number;
  popularity: number;
  popularityWhy: string;
  weight: number;
  usd: number;
  yen: number;
  low: number;
  high: number;
}

export function estimatePrice(p: PriceInput, scoreTotal: number): PriceResult {
  const cpiThen = CPI_YEAR[p.anchor.year];
  const cpiFactor = CPI_NOW.value / cpiThen;
  const base = p.anchor.usd * cpiFactor;
  let popularity: number;
  let popularityWhy: string;
  if (p.popularityFixed) {
    popularity = p.popularityFixed.value;
    popularityWhy = p.popularityFixed.why;
  } else if (p.views && p.anchor.views) {
    const r = p.views / p.anchor.views;
    popularity = Math.max(VIEWS.floor, Math.min(VIEWS.cap, r));
    const lang = p.lang === "ja" ? "日本語版" : "英語版";
    const limit =
      r > VIEWS.cap
        ? `（上限の${VIEWS.cap}倍）`
        : r < VIEWS.floor
          ? "（下限の1/3倍）"
          : "";
    const note = p.anchor.viewsNote ? `（${p.anchor.viewsNote}）` : "";
    popularityWhy = `${lang}の閲覧数 ${p.views.toLocaleString("ja-JP")} ÷ 基準 ${p.anchor.views.toLocaleString("ja-JP")}${note} ＝ ${r.toFixed(2)}倍${limit}`;
  } else {
    popularity = 1;
    popularityWhy = "閲覧数が取れなかったため1倍";
  }
  const weight = scoreTotal / p.anchor.scoreTotal;
  const usd =
    base * popularity * weight * p.condition.value * (p.quantity?.value ?? 1);
  const yen = usd * FX.yenPerUsd;
  return {
    base,
    cpiFactor,
    popularity,
    popularityWhy,
    weight,
    usd,
    yen,
    low: yen * 0.5,
    high: yen * 1.5,
  };
}

/** 円を「約3,900億円」「約18億円」のように丸めて書く */
export function yenLabel(yen: number): string {
  const oku = yen / 1e8;
  if (oku >= 10000) return `約${(oku / 10000).toFixed(1)}兆円`;
  if (oku >= 100)
    return `約${(Math.round(oku / 10) * 10).toLocaleString("ja-JP")}億円`;
  if (oku >= 1) return `約${Math.round(oku).toLocaleString("ja-JP")}億円`;
  return `約${Math.round(yen / 1e4).toLocaleString("ja-JP")}万円`;
}

export function usdLabel(usd: number): string {
  const oku = usd / 1e8;
  if (oku >= 1) return `約${oku.toFixed(1)}億ドル`;
  return `約${Math.round(usd / 1e4).toLocaleString("ja-JP")}万ドル`;
}
