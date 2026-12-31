import type { DashData } from "@/lib/gakko/dashboard";
import { parseFocus, parseGoal } from "./goal";
import { buildRoom } from "./room";
import { factsOf, type WeekFacts, type WeekSpan } from "./weekly";

// 週のまとめの数を、サーバーに写してある記録（「セーブ」）から作る（純粋な関数。部屋の「今週のまとめ」と同じ数え方 lib/plus/room.ts を使う）。
// 「いま」を、その週の終わり（日曜の 23:59:59.999）にして数えるので、月曜の朝に増えた分は入らない。

/** 週のまとめに使う記録（サーバーに写してあるキー。lib/plus/save.ts の一覧にあるもの） */
export const WEEKLY_KEYS = {
  attendance: "aoharu.gakko.attendance.v1",
  read: "aoharu_lecture_read_v1",
  moshi: "aoharu.moshi.results.v1",
  exam: "aoharu.exam.results.v1",
  tsukkomi: "aoharu:tsukkomi:v1",
  zukan: "aoharu.zukan.v1",
  mistakes: "aoharu:mistakes:v1",
  oshieru: "aoharu:oshieru:v1",
  goal: "aoharu.plus.goal.v1",
  focus: "aoharu.plus.focus.v1",
} as const;
export type WeeklySaved = Record<keyof typeof WEEKLY_KEYS, string | null>;

export function weekFacts(saved: WeeklySaved, ctx: { data: DashData; oshieru: string[]; grade: string }, span: Pick<WeekSpan, "endMs">): WeekFacts {
  const m = buildRoom({
    data: ctx.data,
    oshieru: ctx.oshieru,
    now: span.endMs,
    grade: ctx.grade,
    raw: { attendance: saved.attendance, read: saved.read, moshi: saved.moshi, exam: saved.exam, tsukkomi: saved.tsukkomi, zukan: saved.zukan, mistakes: saved.mistakes, oshieru: saved.oshieru },
    goal: parseGoal(saved.goal),
    focus: parseFocus(saved.focus),
  });
  return factsOf(m.report);
}
