import { TOC_LIVE } from "@/lib/toc/flags";

// アオハルステーションの新しい名前（2026-12-28 じゅんさん決定）。
//   アオハルステーション          → アオハル オンライン自習室
//   アオハルーム（無料の自習室）  → 自由席
//   有料                          → 見守りコース（決めた時刻の入室を記録し、保護者の方にメールで報告する。人は同席しない。lib/station/mimamori.ts）
// 「駅・列車・のりば・便」という言葉は、新しい説明では使わない。URL（/station…）は変えない。
// 人が進行する「ラーニングトレイン」（旧称：学習便。lib/station/gakushubin.ts）は別のもの。いまは募集していない（次は春休みと新学期の予定）。
//
// 名前で気をつけること：
//  - 「個別指導」「塾」とは名乗らない（人が教科を教える中身ではないため）。「一人ひとりの進度で進む」と書く。
//  - 他社の名前・教室の名前は書かない。くらべるときは「プリント学習の教室」「個別指導の塾」という言い方にする。
//  - 「ラーニングステーション」「ラーニングパスポート」は、他社の登録商標にふくまれる言葉なので使わない。
//  - 新しい名前の商標は、まだ調べていない（出願するか・弁理士に見てもらうかは、じゅんさんの判断）。
// 切りかえ：lib/toc/flags.ts の TOC_LIVE.jishushitsu が true になるまで、いまのページの名前は変えない（確認用：/station/v2）。

export const JISHU = {
  name: "アオハル オンライン自習室",
  short: "オンライン自習室",
  /** 無料（いつでも入れる）。旧称：アオハルーム */
  free: "自由席",
  /** 有料（決めた時刻・保護者への報告） */
  paid: "見守りコース",
  formerName: "アオハルステーション",
  formerFree: "アオハルーム",
  home: "/station",
  room: "/station/room",
  /** 見守りコースのご案内・申し込み・設定（保護者の方のページ） */
  mimamori: "/station/mimamori",
  line: "家でできる、見守りつきのオンライン自習室。",
} as const;

/** 新しい名前に切りかわっているか。preview：確認用のページ（/station/v2 など）では、スイッチの前でも新しい名前で見せる */
export const jishuLive = (preview = false) => preview || TOC_LIVE.jishushitsu;

/** 入口のURL。新しい名前に切りかえる前は、確認用のページ（/station は、まだ前の形なので） */
export const jishuHomeHref = () => (TOC_LIVE.jishushitsu ? JISHU.home : "/station/v2");

/** 入口の名前（パンくず・メニューの見出し） */
export const stationName = (preview = false) => (jishuLive(preview) ? JISHU.name : JISHU.formerName);
