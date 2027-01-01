// 大学別模試：6回の題の回し方（lib/exam/build.ts の ROTATE「順に回す」）の点検。
//   npx tsx scripts/check-univ-rotate.ts          … 点検だけ
//   npx tsx scripts/check-univ-rotate.ts --list   … 重なりが残っている大問を、候補の数といっしょに出す（題を足す順番を決めるため）
// 見ること：
//   ・6回とも組めるか
//   ・同じ小問が、6回のうち3回以上出ていないか（多くても2回）
//   ・1つの題（文章・資料つきの節）でできている大問で、まだ出ていない題が残っているのに、同じ題をもう一度出していないか
//   ・同じ大問の中で、題ごとの出た回数の差が1より大きくなっていないか（同じ題ばかり3回、を見つける）
// 重なりそのものは、エラーにしない（題が4〜5つしかない大問では、6回のうちに同じ題がもう一度出る。題を足すと、なくなる）。
import { assemble, examSpec } from "@/lib/exam";
import { EXAM_POOL } from "@/lib/exam/pool";
import { SERIES } from "@/lib/exam/series";
import { UNIV_EXAMS } from "@/lib/exam/univ";

const list = process.argv.includes("--list");
const errors: string[] = [];
const S = SERIES.daigaku;

// 大問の tag ごとの、候補の節と小問の数（試験モードだけの問題の一覧から）
const pool = new Map<string, { secs: number; qs: number }>();
for (const p of EXAM_POOL) {
  const e = pool.get(p.tag) ?? { secs: 0, qs: 0 };
  e.secs += 1;
  e.qs += p.section.questions.length;
  pool.set(p.tag, e);
}

const secOf = (id: string) => id.split("~")[0];
let exams = 0;
let daimon = 0;
const left: { key: string; no: number; prefer: string; secs: number; qs: number; need: number; rounds: number; same: number }[] = [];

for (const u of UNIV_EXAMS) {
  const spec = examSpec("daigaku", { subject: u.key });
  if (!spec) {
    errors.push(`${u.key}：仕様が作れない`);
    continue;
  }
  exams += 1;
  // 大問ごと：回ごとの小問と節
  const rounds: { qs: string[]; secs: string[] }[][] = [];
  for (let n = 1; n <= S.rounds; n++) {
    const r = assemble(spec, S.seedOf(n));
    if (!r.ok) {
      errors.push(`${u.key} 第${n}回：組めない（${r.shortages.map((x) => `${x.title} ${x.have}/${x.need}`).join("・")}）`);
      continue;
    }
    r.round.daimon.forEach((d, di) => {
      const qs = d.items.map((i) => String(i.id));
      (rounds[di] ??= []).push({ qs, secs: [...new Set(qs.map(secOf))] });
    });
  }
  rounds.forEach((rs, di) => {
    daimon += 1;
    const ds = spec.sections[di];
    const name = `${u.key} 大問${di + 1}`;
    // 同じ小問が出た回数
    const use = new Map<string, number>();
    for (const r of rs) for (const q of r.qs) use.set(q, (use.get(q) ?? 0) + 1);
    const max = Math.max(0, ...use.values());
    if (max >= 3) errors.push(`${name}：同じ小問が${max}回出ている（${[...use].find(([, n]) => n === max)?.[0]}）`);
    // 1つの題でできている大問：出ていない題が残っているのに、もう一度出していないか・出た回数のかたより
    // （小問1つだけの大問＝英作文の題などは、節ではなく、その小問を「題」として数える。同じ節の、別の題が出るのは重なりではない）
    if (rs.every((r) => r.secs.length === 1)) {
      const order = rs.map((r) => (r.qs.length === 1 ? r.qs[0] : r.secs[0]));
      const all = new Set(order);
      const seen = new Set<string>();
      order.forEach((s, i) => {
        if (seen.has(s) && seen.size < all.size) errors.push(`${name}：第${i + 1}回で「${s}」をもう一度出しているが、まだ出ていない題がある（${[...all].filter((x) => !seen.has(x)).join("・")}）`);
        seen.add(s);
      });
      const counts = [...all].map((s) => order.filter((x) => x === s).length);
      if (Math.max(...counts) - Math.min(...counts) > 1) errors.push(`${name}：題ごとの出た回数がかたよっている（${[...all].map((s, i) => `${s} ${counts[i]}回`).join("・")}）`);
    }
    // 重なりの残り（前の回までに出た小問が、また出た回の数と、小問の数）
    const before = new Set<string>();
    let repRounds = 0;
    let same = 0;
    for (const r of rs) {
      const n = r.qs.filter((q) => before.has(q)).length;
      if (n) {
        repRounds += 1;
        same += n;
      }
      for (const q of r.qs) before.add(q);
    }
    if (repRounds) {
      const a = pool.get(ds.poolTag ?? "") ?? { secs: 0, qs: 0 };
      const b = ds.alsoTag ? (pool.get(ds.alsoTag) ?? { secs: 0, qs: 0 }) : { secs: 0, qs: 0 };
      left.push({ key: u.key, no: di + 1, prefer: ds.prefer ?? "-", secs: a.secs + b.secs, qs: a.qs + b.qs, need: ds.count[0] * S.rounds, rounds: repRounds, same });
    }
  });
}

const by = (f: (x: (typeof left)[number]) => boolean) => left.filter(f).length;
console.log(`型 ${exams}・大問 ${daimon}／重なりが残っている大問 ${left.length}（型 ${new Set(left.map((x) => x.key)).size}）・重なる回 ${left.reduce((a, x) => a + x.rounds, 0)}・重なる小問 ${left.reduce((a, x) => a + x.same, 0)}`);
console.log(`  内わけ：題が4つ ${by((x) => x.prefer === "material" && x.secs === 4)}・題が5つ ${by((x) => x.prefer === "material" && x.secs === 5)}・題は6つ以上だが小問の数が合わない ${by((x) => x.prefer === "material" && x.secs >= 6)}・小問を集める大問で、小問が足りない ${by((x) => x.prefer !== "material")}`);
if (list) for (const x of left) console.log(`  ${x.key} 大問${x.no}（${x.prefer === "material" ? "題" : "小問"}）：候補 節${x.secs}・小問${x.qs}／6回で要る小問 ${x.need}／重なる回 ${x.rounds}・小問 ${x.same}`);
console.log(errors.length ? `✕ エラー ${errors.length}\n${errors.map((e) => "  " + e).join("\n")}` : "✓ 問題ありません");
process.exit(errors.length ? 1 : 0);
