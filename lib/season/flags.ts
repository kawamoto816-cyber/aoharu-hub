// 季節の流入づくり（2026-12-19 じゅんさんの指示）で作ったページの公開スイッチ。
// 2026-12-19 08:40 じゅんさん「決めてほしいこと、全部OKです」→ 4つとも true。false にもどすと noindex・リンクなしの確認用になる。
// じゅんさんの OK が出た番号だけ true にする（キュー：_jugyo-tools/ryunyu-queue-1219.md の「3.」）。

/** OK 1：まとめ・一問一答・ワークシート・冬休みプランナー・あと何日 を検索に出す */
export const SEASON_PUBLIC = true;

/** OK 2：県別ガイド17都府県・英検ライティングを検索に出して、過去問や検定のページからリンクする */
export const KOKO_PUBLIC = true;

/** OK 3：授業ページ・単元模試の題名と説明文の B 案を、半分の単元に出す */
export const TITLE_TEST = true;

/** OK 4：単元ページの「先生へ」に、先生向けパネルとワークシートへのリンクを足す */
export const SENSEI_LINKS = true;

/** 第5便 K3：先生向けページの利用の決まりに「サイトやブログからリンクするとき（リンクは自由・貼りつけ用の文）」を出す。じゅんさんの OK が出たら true（12/20 朝に確認） */
export const LINK_GUIDE = false;

/** 学年末テスト対策（/learn/gakunenmatsu。2026-12-25 作成）を検索に出す。2026-12-25 12時台 じゅんさんの OK（公開と、1月8日からの文面）で true */
export const GAKUNENMATSU_PUBLIC = true;

/** noindex にするかどうか（Metadata の robots にそのまま渡す） */
export const seasonRobots = (on: boolean) => (on ? undefined : { index: false, follow: false });
