// 公立高校入試の県別の型 (lib/exam/koko) の検査。npx tsx scripts/check-koko.ts [県のslug]
// 満点＝県の満点／5教科がそろう／第1〜6回とおまかせが組める・大問の配点と小問の合計・0点の小問がない・同じ問題が2度出ない／回をまたいだ重なり／書く問題の字数・語数
import { assemble, examSpec } from "@/lib/exam";
import { KOKO_PREFS, KOKO_SUBJECTS } from "@/lib/exam/koko";
import { KORITSU_KAKU_POOL } from "@/lib/exam/pool/koritsu-kaku";
import { KORITSU_YOMU_POOL } from "@/lib/exam/pool/koritsu-yomu";
import { KORITSU_HANASHI_POOL } from "@/lib/exam/pool/koritsu-hanashi";
import { KORITSU_MATH_POOL } from "@/lib/exam/pool/koritsu-math";
import { SERIES } from "@/lib/exam/series";
import { PREF_TILES } from "@/lib/learn/japan-tiles";

const only = process.argv[2];
let errors = 0;
const err = (m: string) => (errors++, console.log(`  ✕ ${m}`));
const names = new Set(PREF_TILES.map((p) => p.name));
const seen = new Set<string>();
let built = 0;
const rep: Record<string, number[]> = {};
for (const p of KOKO_PREFS) {
  if (!names.has(p.pref)) err(`${p.slug}: 県の名前 ${p.pref}`);
  if (seen.has(p.slug) || seen.has(p.pref)) err(`${p.slug}: 2度ある`);
  seen.add(p.slug).add(p.pref);
  if (only && p.slug !== only) continue;
  for (const [k, name] of KOKO_SUBJECTS) {
    const spec = examSpec("koritsu", { subject: `${p.slug}-${k}` })!;
    if (spec.total !== p.total) err(`${p.pref} ${name}: 満点 ${spec.total} ≠ ${p.total}`);
    const used = new Map<string, number>();
    let items = 0;
    for (const seed of [...Array.from({ length: 6 }, (_, i) => SERIES.koko.seedOf(i + 1)), 7, 1234]) {
      const b = assemble(spec, seed);
      const w = `${p.pref} ${name} seed=${seed}`;
      if (!b.ok) { err(`${w}: 組めない ${b.shortages.map((s) => `${s.title} ${s.have}/${s.need}`).join("・")}`); continue; }
      built++;
      const ids = new Set<string>();
      b.round.daimon.forEach((d, i) => {
        if (d.items.reduce((a, x) => a + x.points, 0) !== spec.sections[i].points) err(`${w} 大問${i + 1}: 配点の合計`);
        for (const x of d.items) {
          if (x.points < 1) err(`${w} 大問${i + 1} ${x.id}: ${x.points}点`);
          if (ids.has(x.id)) err(`${w}: 同じ問題 ${x.id}`);
          ids.add(x.id);
          if (seed > 200000) { used.set(x.id, (used.get(x.id) ?? 0) + 1); items++; }
        }
      });
    }
    (rep[name] ??= []).push(Math.round((used.size / items) * 100));
  }
}
for (const s of KORITSU_KAKU_POOL) for (const q of s.section.questions) {
  if (q.type !== "C" || q.answer.kind !== "written") continue;
  const { limit, model, rubric } = q.answer;
  const n = limit!.unit === "語" ? model.split(/\s+/).filter(Boolean).length : [...model.replace(/\s/g, "")].length;
  if (n < limit!.min! || n > limit!.max!) err(`${q.id}: 解答例 ${n}${limit!.unit}（${limit!.min}〜${limit!.max}）`);
  if (rubric.reduce((a, r) => a + r.points, 0) !== q.points) err(`${q.id}: 採点基準の合計`);
}
for (const s of [...KORITSU_YOMU_POOL, ...KORITSU_HANASHI_POOL]) {
  const body = (s.section.material ?? []).map((m) => (m.kind === "passage" ? m.body : "")).join("").replace(/[\s　、。「」]/g, "");
  for (const q of s.section.questions) {
    if (q.type === "A") continue;
    if (q.answer.kind === "term" && /ぬき出し|はじめの/.test(q.prompt) && !body.includes(q.answer.accept[0].replace(/[、。]/g, ""))) err(`${s.section.id} ${q.id}: 本文にない「${q.answer.accept[0]}」`);
    const n = q.prompt.match(/([三四五六七八])字(でぬき|を書き)/);
    if (n && q.answer.kind === "term" && [...q.answer.accept[0]].length !== "三四五六七八".indexOf(n[1]) + 3) err(`${s.section.id} ${q.id}: 字数 ${q.answer.accept[0]}`);
    if (q.answer.kind === "written" && [...q.answer.model].length > q.answer.limit!.max!) err(`${s.section.id} ${q.id}: 解答例 ${[...q.answer.model].length}字`);
  }
}
// 数学の資料つき: 計算式 (calc) の値と答えが合うか
const val = (t: string) => { const [a, b] = t.split("/"); return b ? Number(a) / Number(b) : Number(a); };
for (const s of KORITSU_MATH_POOL) for (const q of s.section.questions) {
  if (q.type === "A" || q.answer.kind !== "num" || !q.answer.calc) continue;
  const v = Function(`return (${q.answer.calc})`)() as number;
  if (Math.abs(v - val(q.answer.answer[0])) > 1e-9) err(`${s.section.id} ${q.id}: ${q.answer.calc}＝${v} ≠ ${q.answer.answer[0]}`);
}
console.log(`県 ${KOKO_PREFS.length}・組み立て ${built}回`);
for (const [k, v] of Object.entries(rep)) console.log(`  ${k}: 6回の中で重ならない問題の割合 ${Math.min(...v)}〜${Math.max(...v)}%`);
console.log(errors ? `✕ エラー ${errors}` : "問題ありません");
process.exit(errors ? 1 : 0);
