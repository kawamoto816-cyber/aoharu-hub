// 共通テスト型に足した問題 (lib/exam/pool/kyotsu-tasu-2.ts・kyotsu-tasu-3.ts) の自己点検。
//   ① 数の答え: 採点器が読めるか・模範解答で正解になるか・calc や equations の値と合うか
//   ② えらぶ問題: 選択肢4つ・理由4つ・正解は先頭
//   ③ 小問の単元が、その大問の範囲に入っているか（入っていないと、だまって出なくなる）
//   ④ 資料の頭が「(1)」で始まっていないか（始まると、小問(1)だけの資料とみなされる）
//   ⑤ 第1〜6回を組んで、足した大問に同じ問題がまた出ないか・場面つきの大問が小問を落とさずに出ているか
// 使い方: npx tsx scripts/check-kyotsu-pool.ts
import { assemble, examSpec } from "../lib/exam";
import { scopeUnits } from "../lib/exam/build";
import { SERIES } from "../lib/exam/series";
import { KYOTSU_TASU_POOL_2 } from "../lib/exam/pool/kyotsu-tasu-2";
import { KYOTSU_TASU_POOL_3 } from "../lib/exam/pool/kyotsu-tasu-3";
import { judgeNum, toMathAnswer } from "../lib/moshi/grade";
import { tryParse } from "../lib/math/parse";
import { cIsZero, cKey, pConst, pSub, pSubst, type Coef } from "../lib/math/value";

const POOL = [...KYOTSU_TASU_POOL_2, ...KYOTSU_TASU_POOL_3];
let bad = 0;
const ng = (m: string) => { console.log(`✕ ${m}`); bad++; };
const coefOf = (s: string): Coef | null => { const p = tryParse(s); return p ? pConst(p) : null; };

const WHERE: Record<string, [string, number]> = { "kt-bibun": ["math2bc", 2], "kt-program": ["joho1", 2], "kt-chishi": ["earth", 2], "kt-shinka": ["bio", 0], "kt-seitai": ["bio", 4], "kt-karada": ["biob", 1], "kt-undo": ["phyb", 1], "kt-muki": ["chem", 2], "kt-taikib": ["earthb", 1], "kt-taiki": ["earth", 3] };
const ids = new Set<string>();
for (const s of POOL) {
  const [key, si] = WHERE[s.tag] ?? ["", -1];
  const spec = key ? examSpec("kyotsu", { subject: key }) : null;
  if (!spec) { ng(`${s.section.id}: tag ${s.tag} の行き先がない`); continue; }
  const ds = spec.sections[si];
  if (ds.alsoTag !== s.tag) ng(`${s.section.id}: ${key} ${ds.title} の alsoTag が ${s.tag} ではない`);
  const allowed = new Set(scopeUnits(spec.scope, ds.from));
  if (ids.has(s.section.id!)) ng(`${s.section.id}: 節の id が重なっている`);
  ids.add(s.section.id!);
  for (const m of s.section.material ?? []) if (m.kind === "text" && /^\s*[（(][0-9０-９]/.test(m.body)) ng(`${s.section.id}: 資料の頭が番号で始まっている`);
  const qid = new Set<string>();
  for (const q of s.section.questions) {
    const where = `${s.section.id} ${q.id}`;
    if (qid.has(q.id)) ng(`${where}: 小問の id が重なっている`);
    qid.add(q.id);
    if (q.type === "A") continue;
    if (!allowed.has(q.unit ?? s.unit)) ng(`${where}: 単元 ${q.unit ?? s.unit} が大問の範囲の外`);
    if (!q.steps.length || !q.point) ng(`${where}: 解説がない`);
    const a = q.answer;
    if (a.kind === "choice") {
      if (a.options.length !== 4 || a.why.length !== 4) ng(`${where}: 選択肢か理由が4つでない`);
      if (a.correct !== 0) ng(`${where}: 正解が先頭でない`);
      if (new Set(a.options).size !== a.options.length) ng(`${where}: 同じ選択肢がある`);
    } else if (a.kind === "num") {
      try { toMathAnswer(a); } catch (e) { ng(`${where}: 答え ${a.answer} を採点器が読めない (${(e as Error).message})`); continue; }
      if (judgeNum(a, a.answer).some((v) => v !== "ok")) ng(`${where}: 模範解答 ${a.answer} が正解にならない`);
      if (!a.calc && !a.equations?.length) ng(`${where}: calc も equations もない`);
      if (a.calc) { const c = coefOf(a.calc); const v = coefOf(a.answer[0]); if (!c || !v || cKey(c) !== cKey(v)) ng(`${where}: calc「${a.calc}」が答え ${a.answer[0]} と合わない`); }
      for (const eq of a.equations ?? []) {
        const [l, r] = eq.split("="); const L = tryParse(l); const R = tryParse(r); const x = coefOf(a.answer[0]);
        const v = L && R && x ? pConst(pSubst(pSub(L, R), { x })) : null;
        if (v === null || !cIsZero(v)) ng(`${where}: 答えを代入しても「${eq}」が成り立たない`);
      }
    } else ng(`${where}: マーク式でない形式 ${a.kind}`);
  }
}

// 第1〜6回: 足した大問で、同じ問題がまた出ないか／場面つきの大問が小問を落とさずに出ているか
const sizeOf = new Map(POOL.filter((s) => s.section.material?.length).map((s) => [s.section.id!, s.section.questions.length]));
for (const [tag, [key, si]] of Object.entries(WHERE)) {
  const spec = examSpec("kyotsu", { subject: key })!;
  const seen = new Set<string>();
  let rep = 0, all = 0, fromPool = 0;
  for (let i = 1; i <= 6; i++) {
    const b = assemble(spec, SERIES.kyotsu.seedOf(i));
    if (!b.ok) { ng(`${key} 第${i}回が組めない: ${b.shortages.map((x) => `${x.title} ${x.have}/${x.need}`).join("、")}`); continue; }
    const d = b.round.daimon[si];
    const bySrc = new Map<string, number>();
    for (const x of d.items) {
      all++; if (seen.has(x.id)) rep++; seen.add(x.id);
      const src = x.id.split("~")[0]; bySrc.set(src, (bySrc.get(src) ?? 0) + 1);
      if (src.startsWith(tag)) fromPool++;
    }
    for (const [src, k] of bySrc) { const want = sizeOf.get(src); if (want && k !== want) ng(`${key} 第${i}回: ${src} の小問が ${k}/${want} しか出ていない（答えのもれで外れた小問がある）`); }
    for (let j = 0; j < b.round.daimon.length; j++) if (b.round.daimon[j].points !== spec.sections[j].points) ng(`${key} 第${i}回: 大問${j + 1}の配点が ${b.round.daimon[j].points}`);
  }
  console.log(`${key} ${spec.sections[si].title}: 6回で ${all}問・同じ問題 ${rep}問・足した問題 ${fromPool}問`);
  if (rep) ng(`${key} ${spec.sections[si].title}: 同じ問題が ${rep}問 また出ている`);
}
console.log(bad ? `✕ エラー ${bad}` : `✓ 問題ありません（${POOL.length}節・${POOL.reduce((a, s) => a + s.section.questions.length, 0)}問）`);
process.exit(bad ? 1 : 0);
