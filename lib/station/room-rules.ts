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
