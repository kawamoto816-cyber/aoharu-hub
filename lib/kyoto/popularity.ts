// 人気ランキング（12/2 じゅんさん「人気・穴場でいきましょう」）。歴史の重み指数・歴史偏差値はやめた（価値の優劣に見えるため）。
// 数字は日本語版 Wikipedia の記事の閲覧数（2025年11月〜2026年10月の12か月、利用者による閲覧）。来場者数ではなく「どれだけ調べられているか」の目安。
// 記事名で数える（「金閣寺」など別名からの転送の分はふくまない）。取得：Wikimedia の Pageviews API（2026-12-02）。
// 穴場ランキング（文化財の数 ÷ 閲覧数）は、国宝・重要文化財の数を文化庁のデータベースで全件確かめてから足す。

export const POPULARITY_PERIOD = "2025年11月〜2026年10月";
export const POPULARITY_SOURCE = {
  label: "Wikimedia Pageviews API（日本語版 Wikipedia）",
  url: "https://wikimedia.org/api/rest_v1/",
};

export interface PopularityRow {
  /** ページで見せる名前 */
  name: string;
  /** 数えた記事の名前 */
  article: string;
  views: number;
  /** 寺社ページがあれば、その id */
  spotId?: string;
}

/** 世界遺産「古都京都の文化財」の17か所（文化庁の推薦書の一覧） */
export const POPULARITY: PopularityRow[] = [
  { name: "二条城", article: "二条城", views: 155_509 },
  { name: "延暦寺", article: "延暦寺", views: 139_835 },
  { name: "清水寺", article: "清水寺", views: 135_259, spotId: "kiyomizudera" },
  { name: "金閣寺（鹿苑寺）", article: "鹿苑寺", views: 130_933 },
  { name: "平等院", article: "平等院", views: 96_523 },
  { name: "東寺（教王護国寺）", article: "東寺", views: 85_999 },
  { name: "西本願寺（本願寺）", article: "西本願寺", views: 76_808 },
  { name: "銀閣寺（慈照寺）", article: "慈照寺", views: 59_987 },
  { name: "仁和寺", article: "仁和寺", views: 56_083 },
  { name: "醍醐寺", article: "醍醐寺", views: 48_331 },
  {
    name: "下鴨神社（賀茂御祖神社）",
    article: "賀茂御祖神社",
    views: 47_481,
    spotId: "shimogamo",
  },
  { name: "龍安寺", article: "龍安寺", views: 46_286 },
  {
    name: "上賀茂神社（賀茂別雷神社）",
    article: "賀茂別雷神社",
    views: 43_487,
  },
  { name: "天龍寺", article: "天龍寺", views: 41_705 },
  { name: "宇治上神社", article: "宇治上神社", views: 17_622 },
  { name: "高山寺", article: "高山寺", views: 15_161 },
  { name: "苔寺（西芳寺）", article: "西芳寺", views: 12_059 },
].sort((a, b) => b.views - a.views);

export function popularityRank(spotId: string) {
  const i = POPULARITY.findIndex((r) => r.spotId === spotId);
  if (i < 0) return null;
  return { rank: i + 1, of: POPULARITY.length, row: POPULARITY[i] };
}
