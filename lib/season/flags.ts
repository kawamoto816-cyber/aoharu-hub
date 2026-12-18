// 季節の流入づくり（2026-12-19 じゅんさんの指示）で作ったページの公開スイッチ。
// false のあいだは「確認用」：noindex にして、サイトマップにも入れず、ほかのページからリンクもしない。
// じゅんさんの OK が出た番号だけ true にする（キュー：_jugyo-tools/ryunyu-queue-1219.md の「3.」）。

/** OK 1：まとめ・一問一答・ワークシート・冬休みプランナー・あと何日 を検索に出す */
export const SEASON_PUBLIC = false;

/** OK 2：県別ガイド17都府県・英検ライティングを検索に出して、過去問や検定のページからリンクする */
export const KOKO_PUBLIC = false;

/** OK 3：授業ページ・単元模試の題名と説明文の B 案を、半分の単元に出す */
export const TITLE_TEST = false;

/** OK 4：単元ページの「先生へ」に、先生向けパネルとワークシートへのリンクを足す */
export const SENSEI_LINKS = false;

/** noindex にするかどうか（Metadata の robots にそのまま渡す） */
export const seasonRobots = (on: boolean) => (on ? undefined : { index: false, follow: false });
