// ToC（生徒・保護者）の見せ方の切りかえ（2026-12-28。じゅんさん OK の提案「生徒と保護者に、ひと目で伝わる見せ方」）。
// いまあるページの最初の画面を変えるものは、まず確認用のURLで見られるようにして、
// 本番で目で見た じゅんさんの OK が出たものだけ true にする（true にすると、もとのURLが新しい形になる）。
// 足すだけのもの（印刷する方へ・このサイトでできること・/start の4つめの案）には、切りかえはない。
//
// 2026-12-29 0:30ごろ：じゅんさん「１から６まで全て切り替えてください」→ 6つとも true にした。
// 前の形にもどすときは、もどしたいものだけ false にする（前の形の部品は、まだ消していない）。

export const TOC_LIVE = {
  /** /parents の最初の画面を新しい形に。確認用：/parents/v2 */
  parents: true,
  /** 直前コース4ページの最初の画面を「あと何日・無料の1歩・有料の線」に。確認用：/station/course/v2/kyotsu・daigaku・koko・shikoko */
  courseTop: true,
  /** 料金を場面で見せる：受験シーズンパスのページ（確認用：/season/v2）と、表紙の料金（確認用：/top/v2） */
  pricing: true,
  /** 表紙（/）の主役と上の帯を、季節で切りかえる（12月29日〜3月15日は入試の直前。lib/toc/season.ts）。確認用：/top/v2 */
  homeSeason: true,
  /**
   * 「アオハルステーション」を「アオハル オンライン自習室」に（自由席＝無料・見守りコース＝月額980円。2026-12-28 じゅんさん決定。lib/station/brand.ts）。
   * true にすると、/station の入口・駅の中の案内の言葉・自由席（/station/room）の題・場面カード（見守りつきの自習）が新しい名前になる。
   * 確認用：/station/v2（入口）・/station/mimamori（見守りコース。申し込みは lib/station/mimamori.ts の MIMAMORI.open が true になるまで閉じている）
   */
  jishushitsu: true,
  /**
   * アオハルラーンの表紙（/learn）を、新しい形「開いている本棚」に（2026-12-28 じゅんさんの依頼：UI/UX の見直し。docs/learn-top.md）。
   * 確認用：/learn/v2。題・説明文（検索に出る文）は変えない。
   */
  learnTop: true,
} as const;
