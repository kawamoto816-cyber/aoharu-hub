import type { ExamChoice, ModeId } from "./types";

// 試験モードの URL だけ。画面の部品 (client) からは、modes.ts ではなくこちらを読む。
// modes.ts は大学別模試の問題の中身まで読みこむので、client から import すると、ブラウザに数MBのデータが届いてしまう。

export const EXAM_HOME = "/learn/exam";

export const examPlayHref = (mode: ModeId, c: ExamChoice, seed?: number) => {
  const q = new URLSearchParams();
  if (c.level) q.set("l", c.level);
  if (c.subject) q.set("s", c.subject);
  if (c.units?.length) q.set("u", c.units.join(","));
  if (c.minutes) q.set("m", String(c.minutes));
  if (seed) q.set("seed", String(seed));
  return `${EXAM_HOME}/${mode}/play?${q.toString()}`;
};
