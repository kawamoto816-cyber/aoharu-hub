// 新しい1本道の単元ページ（v2）の入口（2026-12-16 戦略キュー S03）。
// いまのページ /learn/lecture/<単元id> はそのままにして、/learn/lecture/<単元id>/v2 に新しい見た目を出す。
// 検索には出さない（noindex・robots で止める・サイトマップに入れない）。本番で目で確かめてから、いまのページと入れ替える。

/** v2 のページの、いまのページからの続き（/learn/lecture/<単元id> のうしろにつける）。
 *  2026-12-19 本ページを v2 に切り替えたので空にした（リンクはすべて /learn/lecture/<単元id> へ。/v2 のルートは残す）。 */
export const LECTURE_V2_SUFFIX = "";

export const lectureV2Href = (unit: string) => `/learn/lecture/${unit}${LECTURE_V2_SUFFIX}`;

/** ビルドのときに先に作っておく単元（小・中・高から少しずつ）。ほかの単元は、開かれたときに作る */
export const LECTURE_V2_SAMPLES = ["e-math-1-kuriagari", "e-math-5-wariai", "j-math-1-seifu", "j-sci-1-kazan", "j-soc-hist-kamakura", "h-math-2-sekibun", "h-civ-kokyo-seinen"];
