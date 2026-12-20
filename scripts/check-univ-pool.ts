// 大学別模試（lib/exam/univ）の自己点検。
//   ① poolTag のついた大問それぞれに、同じ tag の節が2つ以上あるか
//      （節が1つだと、解きなおしても毎回まったく同じ問題になってしまう）
//   ② sections の poolTag に対応する節が pool にあるか
//   ③ pool にあるのに、どの大問からも使われていない tag がないか
//   ④ key が重複していないか
// 使い方: npx tsx scripts/check-univ-pool.ts
import { UNIV_EXAMS } from "../lib/exam/univ/index";

let bad = 0;
const ng = (m: string) => {
  console.log(`✕ ${m}`);
  bad++;
};

const seen = new Set<string>();
for (const e of UNIV_EXAMS) {
  const where = `${e.univ} ${e.kamoku}（${e.key}）`;
  if (seen.has(e.key)) ng(`${where}：key が重複しています`);
  seen.add(e.key);

  const counts = new Map<string, number>();
  for (const p of e.pool) counts.set(p.tag, (counts.get(p.tag) ?? 0) + 1);

  const used = new Set<string>();
  for (const s of e.sections) {
    if (!s.poolTag) continue;
    used.add(s.poolTag);
    const n = counts.get(s.poolTag) ?? 0;
    if (n === 0) ng(`${where}：${s.title} の poolTag「${s.poolTag}」に合う節が pool にありません`);
    else if (n < 2) ng(`${where}：${s.title} の節が ${n} つしかありません（2つ以上にしてください）`);
  }
  for (const tag of counts.keys()) {
    if (!used.has(tag)) ng(`${where}：pool の tag「${tag}」は、どの大問からも使われていません`);
  }
}

console.log(`大学別模試 ${UNIV_EXAMS.length} 件を点検しました。`);
console.log(bad === 0 ? "✓ 問題ありません" : `✕ エラー ${bad}`);
if (bad > 0) process.exit(1);
