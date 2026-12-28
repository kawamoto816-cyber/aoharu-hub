import { TOC_LIVE } from "@/lib/toc/flags";

// アオハルステーションの新しい名前（2026-12-28 じゅんさん決定）。
//   アオハルステーション          → アオハル自習室（2026-12-29 じゅんさん決定。はじめの案「アオハル オンライン自習室」は、下の商標の理由でやめた）
//   アオハルーム（無料の自習室）  → 自由席
//   有料                          → 見守りコース（決めた時刻の入室を記録し、保護者の方にメールで報告する。人は同席しない。lib/station/mimamori.ts）
// 「駅・列車・のりば・便」という言葉は、新しい説明では使わない。URL（/station…）は変えない。
// 人が進行する「ラーニングトレイン」（旧称：学習便。lib/station/gakushubin.ts）は別のもの。いまは募集していない（次は春休みと新学期の予定）。
//
// 名前で気をつけること：
//  - 「個別指導」「塾」とは名乗らない（人が教科を教える中身ではないため）。「一人ひとりの進度で進む」と書く。
//  - 他社の名前・教室の名前は書かない。くらべるときは「プリント学習の教室」「個別指導の塾」という言い方にする。
//  - 「ラーニングステーション」「ラーニングパスポート」は、他社の登録商標にふくまれる言葉なので使わない。
//  - 「オンライン自習室」は、41類（教育）で他社の登録商標（登録6391668。2026-12-29 に J-PlatPat で確かめた）。名前・題・見出し・ボタンには使わない。
//    説明の文では「オンラインの自習室」「自習室」と書く。くわしくは docs/jishushitsu.md の「商標」。
// 切りかえ：lib/toc/flags.ts の TOC_LIVE.jishushitsu が true になるまで、いまのページの名前は変えない（確認用：/station/v2）。

export const JISHU = {
  name: "アオハル自習室",
  short: "自習室",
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
  line: "家でできる、見守りつきの自習室。",
} as const;

/** 新しい名前に切りかわっているか。preview：確認用のページ（/station/v2 など）では、スイッチの前でも新しい名前で見せる */
export const jishuLive = (preview = false) => preview || TOC_LIVE.jishushitsu;

/** 入口のURL。新しい名前に切りかえる前は、確認用のページ（/station は、まだ前の形なので） */
export const jishuHomeHref = () => (TOC_LIVE.jishushitsu ? JISHU.home : "/station/v2");

/** 入口の名前（パンくず・メニューの見出し） */
export const stationName = (preview = false) => (jishuLive(preview) ? JISHU.name : JISHU.formerName);

// ---------- 確認用のページ（/station/v2/…） ----------
// 新しい名前に切りかえる前は、入口（/station/v2）から先のページも、確認用の道（/station/v2/…）で新しい形を見せる
// （2026-12-28 じゅんさんの指摘：入口だけが新しく、パスポート・職員室・直前コース・使い方は、前の「駅」のままだった）。
// 本番のページ（/station/…）は、スイッチを入れるまで変えない。確認用のページは app/station/v2 の中。
//   サーバーの部品 … lib/station/preview.ts の jishuNow()・stHref() を読む（確認用のページが、描く前に印をつける）
//   画面の部品（"use client"）… components/station/StLink.tsx の useJishu()・useStHref()・StLink（いまのURLで見分ける）
// 切りかえたあとは、下の jishuHref は何もしない（/station/… をそのまま返す）。app/station/v2 の中は、そのとき消してよい。

/** 確認用のページがある道（/station/v2/<下の名前>）。app/station/v2 の中のページと合わせる。授業のページ（stage/<id>）は、下の jishuHref で別に見る */
export const JISHU_PREVIEW_PAGES = [
  "room",
  "passport",
  "passport/record",
  "staff",
  "guide",
  "course",
  "course/kyotsu",
  "course/koko",
  "course/shikoko",
  "lab",
  "board",
  "circle",
  "stage",
  "ranking",
  "shelf",
] as const;

/** いまのURLが、新しい名前で出すページか（確認用の /station/v2/… と、見守りコースのご案内）。画面の部品が、URLで見分けるときに使う */
export const isJishuPath = (path: string) => /^\/station\/(v2|mimamori)(\/|$)/.test(path);

/**
 * 自習室の中のリンク先。on（確認用で開いている）のとき、確認用のページがある道は /station/v2/… にして返す。
 * 切りかえたあと・確認用でないときは、そのまま返す。「?」「#」より後ろは、そのまま付ける。
 */
export function jishuHref(href: string, on = true): string {
  if (!on || TOC_LIVE.jishushitsu) return href;
  const m = /^\/station(\/[^?#]*)?([?#].*)?$/.exec(href);
  if (!m) return href;
  const rest = (m[1] ?? "").replace(/^\/+|\/+$/g, "");
  const tail = m[2] ?? "";
  if (!rest) return `/station/v2${tail}`;
  const ok = (JISHU_PREVIEW_PAGES as readonly string[]).includes(rest) || /^stage\/[^/]+$/.test(rest);
  return ok ? `/station/v2/${rest}${tail}` : href;
}

/** 確認用の道（/station/v2/…）を、本番の道（/station/…）にもどす。メニューの「いまここ」の見分けに使う */
export const jishuLivePath = (path: string) => path.replace(/^\/station\/v2(?=\/|$)/, "/station");
