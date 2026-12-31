// 大学別模試（lib/exam/univ）の自己点検。
//   ① poolTag のついた大問それぞれに、同じ tag の節が2つ以上あるか
//      （節が1つだと、解きなおしても毎回まったく同じ問題になってしまう）
//   ② sections の poolTag に対応する節が pool にあるか
//   ③ pool にあるのに、どの大問からも使われていない tag がないか
//   ④ key が重複していないか
//   ⑤ 小問の単元が、その模試の範囲 (学習単元の一覧) に入っているか（入っていないと、その小問はだまって出なくなる）
//   ⑥ 第1回〜第6回と、おまかせ20通りが組めるか（第1回が組めないと、一覧にも出ない）
//   ⑦ 「大学をえらぶ」画面の地方・種別 (lib/exam/univ/area.ts) に書いてあるか
// 使い方: npx tsx scripts/check-univ-pool.ts
import { keywordHits } from "@/lib/moshi/grade";
import { assemble, examSpec } from "../lib/exam";
import { scopeUnits } from "../lib/exam/build";
import { SERIES } from "../lib/exam/series";
import { UNIV_EXAMS } from "../lib/exam/univ/index";
import { UNLISTED } from "../lib/exam/univ/area";

let bad = 0;
const ng = (m: string) => {
  console.log(`✕ ${m}`);
  bad++;
};

for (const x of UNLISTED) ng(`${x}：lib/exam/univ/area.ts の AREA_OF にないので、「大学をえらぶ」画面に出ません`);

/** 記述の解答例が、その問いの字数（語数）の決まりと、採点の手がかりの語に合っているか */
const models = new Set<string>();
for (const e of UNIV_EXAMS) {
  for (const p of e.pool) {
    for (const q of p.section.questions) {
      if (!("answer" in q)) continue;
      const a = q.answer;
      if (a.kind !== "written" || models.has(a.model)) continue;
      models.add(a.model);
      const at = `${e.key} ${p.section.id} ${q.id}`;
      if (a.limit) {
        const len = a.limit.unit === "語" ? a.model.trim().split(/\s+/).length : [...a.model.replace(/\s/g, "")].length;
        if ((a.limit.max && len > a.limit.max) || (a.limit.min && len < a.limit.min)) ng(`${at}：解答例が ${len}${a.limit.unit} です（決まりは ${a.limit.min ?? ""}〜${a.limit.max}${a.limit.unit}）`);
      }
      // 問いの文の「○字以内」と、画面の字数の上限が食いちがっていないか
      const words = a.limit?.unit === "字" ? q.prompt.match(/([0-9]+)\s*字以内/) : null;
      if (words && a.limit?.max !== Number(words[1])) ng(`${at}：問いは ${words[0]}、画面の上限は ${a.limit?.max}字です`);
      // 字数を問いの文だけに書いたもの（「100字程度で」など）も、解答例の長さを見る
      const said = a.limit ? null : q.prompt.match(/([0-9]+)\s*字(程度|以内)/);
      if (said) {
        const len = [...a.model.replace(/\s/g, "")].length;
        if (len > Number(said[1]) * (said[2] === "以内" ? 1 : 1.2)) ng(`${at}：解答例が ${len}字です（問いは ${said[0]}）`);
      }
      // 字数の決まりがある記述（文章で答えるもの）だけ。数式の解答は書き方がいろいろあるので見ない
      if (!a.limit) continue;
      for (const r of a.rubric) {
        if (r.keywords?.length && keywordHits(a.model, r.keywords).length === 0) ng(`${at}：解答例に、採点の手がかりの語がありません（${r.keywords.join("・")}）`);
      }
    }
  }
}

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

  const spec = examSpec("daigaku", { subject: e.key });
  if (!spec) {
    ng(`${where}：仕様が作れません`);
    continue;
  }
  const allowed = new Set(scopeUnits(spec.scope));
  const out = new Set(e.pool.flatMap((p) => p.section.questions.map((q) => q.unit ?? p.unit)).filter((u) => !allowed.has(u)));
  if (out.size) ng(`${where}：範囲の外の単元が使われています（${[...out].join("、")}）`);
  const seeds = [1, 2, 3, 4, 5, 6].map((n) => SERIES.daigaku.seedOf(n)).concat(Array.from({ length: 20 }, (_, i) => 900000 + i * 37));
  const failed = seeds.map((x) => assemble(spec, x)).filter((r) => !r.ok);
  if (failed.length) {
    const r = failed[0];
    ng(`${where}：${failed.length}/${seeds.length} 通りで組めません（${r.ok ? "" : r.shortages.map((x) => `${x.title} ${x.have}/${x.need}問`).join("、")}）`);
  }
}

console.log(`大学別模試 ${UNIV_EXAMS.length} 件を点検しました。`);
console.log(bad === 0 ? "✓ 問題ありません" : `✕ エラー ${bad}`);
if (bad > 0) process.exit(1);
