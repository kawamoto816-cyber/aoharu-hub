import { getLecture } from "@/lib/lecture";
import { hasUnitMoshi } from "@/lib/moshi/unit";
import { LEVELS } from "@/lib/school";

// 「このサイトでできること」と /start の D 案に出す数（図解の授業・単元模試がある単元の数）。
// 手で書かずに教材のデータから数える。数え方は /donyu（lib/donyu/numbers.ts）と同じ：学校の地図にのっている単元のうち、図解の授業があるもの。
// 単元ページごとに数え直さないように、1回数えたら覚えておく。サーバー側だけで使う。
// lib/donyu/numbers.ts をそのまま読まないのは、大学別模試のデータまで単元ページに入ってしまうから（同じ数になることは、テストで確かめる）。
export interface SiteNumbers {
  /** 図解の授業がある単元 */
  lecture: number;
  /** 単元模試がある単元 */
  moshi: number;
}

let cache: SiteNumbers | undefined;
export function siteNumbers(): SiteNumbers {
  if (cache) return cache;
  const ids = [...new Set(LEVELS.flatMap((l) => l.subjects.flatMap((s) => s.groups.flatMap((g) => g.units.map((u) => u.id)))))].filter((id) => getLecture(id));
  cache = { lecture: ids.length, moshi: ids.filter(hasUnitMoshi).length };
  return cache;
}
