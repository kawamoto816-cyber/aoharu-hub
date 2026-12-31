// 入試モード：中学生・小学生が解く型に、有料の案内を出さないスイッチ（lib/exam/kids.ts）の点検。
//   npx tsx scripts/check-exam-kids.ts
//   ・型の分け方が、型の「だれ向け」（lib/exam/modes.ts の target）と合っているか（型を足したときに、分け忘れない）
//   ・スイッチが切れている間は、どの型でも、いままでどおり出るか
import { readFileSync } from "node:fs";
import { MODES } from "@/lib/exam";
import { EXAM_KIDS_NO_PAID, hidePaidFor, isKidsMode } from "@/lib/exam/kids";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

for (const m of MODES) {
  // 「高校向け」だけの型は、いままでどおり（本人も申し込める）。中3・小学生が入る型は、出さない側
  const kids = !/^高校向け$/.test(m.target);
  ok(isKidsMode(m.id) === kids, `${m.id}（${m.target}）：分け方が、だれ向けと合っていない`);
  ok(hidePaidFor(m.id) === (EXAM_KIDS_NO_PAID && kids), `${m.id}：スイッチと、出す・出さないが合っていない`);
}
ok(!isKidsMode("kyotsu") && !isKidsMode("daigaku"), "共通テスト型・大学別型は、いままでどおり出す");
ok(isKidsMode("koritsu") && isKidsMode("shiritsu") && isKidsMode("teiki"), "公立・私立・定期テスト型は、出さない側");
ok(!isKidsMode("") && !isKidsMode("unknown"), "知らない型は、いままでどおり");

// 画面の部品が、スイッチを通っているか（部品を書きかえたときに、外れない）
const gate = readFileSync("components/exam/ExamGate.tsx", "utf8");
const result = readFileSync("components/exam/ExamResult.tsx", "utf8");
ok(gate.includes("hidePaidFor(examMode.mode)") && gate.includes("ExamQuietContext.Provider"), "ExamGate：スイッチを通っていない");
ok(result.includes("useExamQuiet()") && result.includes("{!noSample && ("), "ExamResult：スイッチを通っていない");

console.log(`型 ${MODES.length}・スイッチ ${EXAM_KIDS_NO_PAID ? "入" : "切（いままでどおり）"}`);
console.log(errors.length ? `✕ エラー ${errors.length}\n${errors.map((e) => "  " + e).join("\n")}` : "✓ 問題ありません");
process.exit(errors.length ? 1 : 0);
