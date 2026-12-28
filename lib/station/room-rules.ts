// アオハルームの決まりのうち、画面（lib/station/room.ts＝"use client"）とサーバー（lib/station/room-store.ts）の両方で使う値。
// ここには "use client" を付けない。"use client" のファイルから値をサーバーで読むと、値ではなく参照になってしまい、
// 計算が壊れる（2026-11-23：部屋のいまが読めなかった原因）。型だけならどちらから読んでもよい。

/** 部屋で選べる学年（小学生〜高校生。2026-12-28：アオハル オンライン自習室の対象に合わせて、小1〜小5を足した） */
export const ROOM_GRADES = ["小1", "小2", "小3", "小4", "小5", "小6", "中1", "中2", "中3", "高1", "高2", "高3"] as const;
/**
 * 画面の「学年」の選択肢。新しい名前（アオハル オンライン自習室。lib/toc/flags.ts の jishushitsu）に切りかえるまでは、いままでどおり小6から。
 * サーバーは、どちらのときも小1〜高3を受けつける。
 */
export const roomGradeOptions = (live: boolean): readonly (typeof ROOM_GRADES)[number][] => (live ? ROOM_GRADES : ROOM_GRADES.slice(5));
/** 継続王になる日数 */
export const ROOM_STREAK_KING = 30;

// ---- 集中タイマーと学びポイントの決まり（2026-12-28：使い方のページ（サーバーの部品）からも読むので、lib/station/room.ts からここに移した。値は変えていない） ----

/** 集中タイマーの長さ（分）と、そのあとの休憩 */
export const ROOM_MODES = [
  { mode: 25, focus: 25, rest: 5, label: "25分＋休憩5分" },
  { mode: 50, focus: 50, rest: 10, label: "50分＋休憩10分" },
] as const;
/** 集中のあとの、ふり返りの選択肢 */
export const ROOM_REFLECT = ["できた", "半分できた", "できなかった"] as const;
/** 学びポイントの決まり（解いた1問・正解1問・単元模試1つ・最後まで集中して1問でも解いたとき） */
export const ROOM_POINT_RULE = { solved: 1, correct: 2, unit: 10, cycle: 5 } as const;
/** この時刻（時）から朝 ROOM_NIGHT_TO 時までに始めた分は、ランキングに数えない（未成年が多いので、深夜の競争をあおらない） */
export const ROOM_NIGHT_FROM = 23;
export const ROOM_NIGHT_TO = 5;

