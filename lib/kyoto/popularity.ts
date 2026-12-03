// 人気ランキング（12/2 じゅんさん「人気・穴場でいきましょう」）。歴史の重み指数・歴史偏差値はやめた（価値の優劣に見えるため）。
// 数字は日本語版 Wikipedia の記事の閲覧数（2025年11月〜2026年10月の12か月、利用者による閲覧）。来場者数ではなく「どれだけ調べられているか」の目安。
// 記事名の閲覧数に、別名の題名（「金閣寺」「銀閣寺」など、記事へ転送される題名）で開かれた分を足す（12/3 じゅんさんの決定）。取得：Wikimedia の Pageviews API（2026-12-02・12-03）。
// 穴場ランキング（12/3）：文化財の点 ÷ 閲覧数。文化財の数は、京都市ほか「世界遺産『古都京都の文化財』包括的保存管理計画」（令和5年3月）表5の、世界遺産に登録されたときの数（国宝38棟・重要文化財160棟・特別名勝8・名勝4。17か所の合計が表の小計と合うことを確かめた）。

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
  /** 記事の題名での閲覧数＋別名の題名での閲覧数 */
  views: number;
  /** 足した別名の題名と、その閲覧数 */
  alias?: { title: string; views: number };
  /** 世界遺産の登録時に資産にふくまれていた数：国宝の建物・重要文化財の建物・特別名勝の庭・名勝の庭 */
  assets: { kokuho: number; jubun: number; tokumei: number; meisho: number };
  /** 寺社ページがあれば、その id */
  spotId?: string;
}

/** 世界遺産「古都京都の文化財」の17か所（文化庁の推薦書の一覧） */
export const POPULARITY: PopularityRow[] = [
  {
    name: "二条城",
    article: "二条城",
    assets: { kokuho: 6, jubun: 22, tokumei: 1, meisho: 0 },
    views: 157_165,
    alias: { title: "元離宮二条城", views: 1_656 },
    spotId: "nijojo",
  },
  {
    name: "延暦寺",
    article: "延暦寺",
    assets: { kokuho: 1, jubun: 8, tokumei: 0, meisho: 0 },
    views: 143_899,
    alias: { title: "比叡山延暦寺", views: 4_064 },
    spotId: "enryakuji",
  },
  {
    name: "清水寺",
    article: "清水寺",
    assets: { kokuho: 1, jubun: 18, tokumei: 0, meisho: 1 },
    views: 135_259,
    spotId: "kiyomizudera",
  },
  {
    name: "金閣寺（鹿苑寺）",
    article: "鹿苑寺",
    assets: { kokuho: 0, jubun: 0, tokumei: 1, meisho: 0 },
    views: 137_313,
    alias: { title: "金閣寺", views: 6_380 },
    spotId: "kinkakuji",
  },
  {
    name: "平等院",
    article: "平等院",
    assets: { kokuho: 4, jubun: 1, tokumei: 0, meisho: 1 },
    views: 96_523,
    spotId: "byodoin",
  },
  {
    name: "東寺（教王護国寺）",
    article: "東寺",
    assets: { kokuho: 4, jubun: 10, tokumei: 0, meisho: 0 },
    views: 87_080,
    alias: { title: "教王護国寺", views: 1_081 },
    spotId: "toji",
  },
  {
    name: "西本願寺（本願寺）",
    article: "西本願寺",
    assets: { kokuho: 6, jubun: 6, tokumei: 1, meisho: 1 },
    views: 76_808,
    spotId: "nishihonganji",
  },
  {
    name: "銀閣寺（慈照寺）",
    article: "慈照寺",
    assets: { kokuho: 2, jubun: 0, tokumei: 1, meisho: 0 },
    views: 63_007,
    alias: { title: "銀閣寺", views: 3_020 },
    spotId: "ginkakuji",
  },
  {
    name: "仁和寺",
    article: "仁和寺",
    assets: { kokuho: 1, jubun: 14, tokumei: 0, meisho: 0 },
    views: 56_083,
    spotId: "ninnaji",
  },
  {
    name: "醍醐寺",
    article: "醍醐寺",
    assets: { kokuho: 6, jubun: 10, tokumei: 1, meisho: 0 },
    views: 48_331,
    spotId: "daigoji",
  },
  {
    name: "下鴨神社（賀茂御祖神社）",
    article: "賀茂御祖神社",
    assets: { kokuho: 2, jubun: 31, tokumei: 0, meisho: 0 },
    views: 49_880,
    alias: { title: "下鴨神社", views: 2_399 },
    spotId: "shimogamo",
  },
  {
    name: "龍安寺",
    article: "龍安寺",
    assets: { kokuho: 0, jubun: 1, tokumei: 1, meisho: 1 },
    views: 46_286,
    spotId: "ryoanji",
  },
  {
    name: "上賀茂神社（賀茂別雷神社）",
    article: "賀茂別雷神社",
    assets: { kokuho: 2, jubun: 34, tokumei: 0, meisho: 0 },
    views: 47_461,
    alias: { title: "上賀茂神社", views: 3_974 },
    spotId: "kamigamo",
  },
  {
    name: "天龍寺",
    article: "天龍寺",
    assets: { kokuho: 0, jubun: 0, tokumei: 1, meisho: 0 },
    views: 41_705,
    spotId: "tenryuji",
  },
  {
    name: "宇治上神社",
    article: "宇治上神社",
    assets: { kokuho: 2, jubun: 1, tokumei: 0, meisho: 0 },
    views: 17_622,
    spotId: "ujigami",
  },
  {
    name: "高山寺",
    article: "高山寺",
    assets: { kokuho: 1, jubun: 2, tokumei: 0, meisho: 0 },
    views: 15_161,
    spotId: "kozanji",
  },
  {
    name: "苔寺（西芳寺）",
    article: "西芳寺",
    assets: { kokuho: 0, jubun: 2, tokumei: 1, meisho: 0 },
    views: 12_222,
    alias: { title: "苔寺", views: 163 },
    spotId: "saihoji",
  },
].sort((a, b) => b.views - a.views);

export function popularityRank(spotId: string) {
  const i = POPULARITY.findIndex((r) => r.spotId === spotId);
  if (i < 0) return null;
  return { rank: i + 1, of: POPULARITY.length, row: POPULARITY[i] };
}

export const ASSETS_SOURCE = {
  label:
    "京都市ほか「世界遺産『古都京都の文化財』包括的保存管理計画」（令和5年3月）表5",
  url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000005/5538/CMP01.pdf",
};

/** 文化財の点：国宝の建物×3＋重要文化財の建物×0.5＋特別名勝の庭×3＋名勝の庭×0.5 */
export function assetPoints(r: PopularityRow): number {
  const a = r.assets;
  return a.kokuho * 3 + a.jubun * 0.5 + a.tokumei * 3 + a.meisho * 0.5;
}

/** 穴場の度合い：閲覧1万回あたりの文化財の点 */
export function anabaScore(r: PopularityRow): number {
  return (assetPoints(r) / r.views) * 10_000;
}

/** 穴場ランキング（文化財の点のわりに、あまり調べられていない順） */
export const ANABA: PopularityRow[] = [...POPULARITY].sort(
  (a, b) => anabaScore(b) - anabaScore(a),
);

export function anabaRank(spotId: string) {
  const i = ANABA.findIndex((r) => r.spotId === spotId);
  if (i < 0) return null;
  return { rank: i + 1, of: ANABA.length, row: ANABA[i] };
}
