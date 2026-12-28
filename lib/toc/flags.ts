// ToC（生徒・保護者）の見せ方の切りかえ（2026-12-28。じゅんさん OK の提案「生徒と保護者に、ひと目で伝わる見せ方」）。
// いまあるページの最初の画面を変えるものは、まず確認用のURLで見られるようにして、
// 本番で目で見た じゅんさんの OK が出たものだけ true にする（true にすると、もとのURLが新しい形になる）。
// 足すだけのもの（印刷する方へ・このサイトでできること・/start の4つめの案）には、切りかえはない。

export const TOC_LIVE = {
  /** /parents の最初の画面を新しい形に。確認用：/parents/v2 */
  parents: false,
  /** 直前コース4ページの最初の画面を「あと何日・無料の1歩・有料の線」に。確認用：/station/course/v2/kyotsu・daigaku・koko・shikoko */
  courseTop: false,
} as const;
