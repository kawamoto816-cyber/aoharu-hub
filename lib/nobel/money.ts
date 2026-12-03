import { FX } from "@/lib/art/price";

// アオハルの数字「賞金の重み」（案。じゅんさんの確認待ち）。
// = 受賞年の賞金を2021年12月の価値に直した額（ノーベル財団の表）× 受賞の割合 × 円の換算。
// 遊びの指標であって、本人の収入ではない（賞金は共同受賞者で分ける）。

export const PRIZE_TABLE_SOURCE = {
  label:
    "ノーベル財団「Prize amount and market value of invested capital converted into 2021 year's monetary value」（As per December 2021）",
  url: "https://www.nobelprize.org/uploads/2022/03/prize-amounts-2022.pdf",
};

/** 受賞年 → [名目の賞金（クローナ）, 2021年12月の価値（クローナ）] */
export const PRIZE_SEK: Record<number, [number, number]> = {
  1949: [156290, 2997642],
  1965: [282000, 2846716],
  1973: [510000, 3408293],
  1981: [1000000, 2996875],
  1987: [2175000, 4372799],
  2000: [9000000, 11593015],
  2001: [10000000, 12577049],
  2002: [10000000, 12310655],
  2008: [10000000, 11177156],
  2010: [10000000, 11067513],
  2012: [8000000, 8552954],
  2014: [8000000, 8572067],
  2015: [8000000, 8576859],
  2016: [8000000, 8491422],
  2018: [9000000, 9206400],
  2019: [9000000, 9042431],
  2021: [10000000, 10000000],
};

/** 1ドルあたりのクローナ（FRED「EXSDUS」2026年10月の月平均） */
export const SEK_PER_USD = {
  value: 9.9597,
  source: {
    label:
      "FRED「EXSDUS」（Swedish Kronor to U.S. Dollar、2026年10月の月平均）",
    url: "https://fred.stlouisfed.org/data/EXSDUS",
  },
};

/** 1クローナあたりの円（日本銀行の1ドルの円 ÷ 1ドルのクローナ） */
export const YEN_PER_SEK = FX.yenPerUsd / SEK_PER_USD.value;

export function prizeWeight(year: number, share: number) {
  const row = PRIZE_SEK[year];
  if (!row) return null;
  const [nominal, real2021] = row;
  return {
    nominal: Math.round(nominal * share),
    real2021: Math.round(real2021 * share),
    yen: Math.round(real2021 * share * YEN_PER_SEK),
  };
}

/** 円を「約4,800万円」の形に（上から2けた） */
export function yenLabel(n: number) {
  if (n >= 1e8) return `約${(Math.round(n / 1e7) / 10).toFixed(1)}億円`;
  return `約${(Math.round(n / 1e5) * 10).toLocaleString("ja-JP")}万円`;
}
