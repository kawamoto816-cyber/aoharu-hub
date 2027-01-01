// 使い方の動画（PV）の点検。npx tsx scripts/check-pv.ts
//   1. 一覧（lib/pv/list.ts）の動画ごとに、public/pv/ に mp4・絵・字幕があるか。大きさは、ほどよいか
//   2. 字幕（＝ナレーションの文）に、使わない言葉が入っていないか。生徒むけの動画に、値段が出てこないか
//   3. 値段が出てくる動画（保護者の方むけ・先生むけ）が、そのページ以外に置かれていないか
import fs from "node:fs";
import path from "node:path";
import { PV, pvSrc, type PvId } from "../lib/pv/list";

const ROOT = path.join(__dirname, "..");
const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

// 外に出す文に使わない言葉（広告の決まり・商標・名乗らない言葉）
const NG = ["No.1", "ナンバーワン", "合格率", "成績が上がる", "最短", "最速", "塾レベル", "塾と同じ", "個別指導", "ラーニングパスポート", "ラーニングステーション", "出席認定", "出席になる", "オンライン自習室", "Pomodoro", "ポモドーロ", "冒険の書"];

const ids = Object.keys(PV) as PvId[];
for (const id of ids) {
  const v = PV[id];
  const s = pvSrc(id);
  const file = (u: string) => path.join(ROOT, "public", u);
  for (const u of [s.mp4, s.poster, s.vtt]) ok(fs.existsSync(file(u)), `${id}：${u} がない`);
  if (!fs.existsSync(file(s.mp4)) || !fs.existsSync(file(s.vtt))) continue;
  const mb = fs.statSync(file(s.mp4)).size / 1e6;
  ok(mb <= 4, `${id}：動画が大きすぎる（${mb.toFixed(1)}MB。4MB まで）`);
  ok(fs.statSync(file(s.poster)).size <= 80_000, `${id}：絵が大きすぎる（80KB まで）`);
  const vtt = fs.readFileSync(file(s.vtt), "utf8");
  ok(vtt.startsWith("WEBVTT"), `${id}：字幕の形が WEBVTT ではない`);
  const text = vtt
    .split("\n")
    .filter((l) => l && !l.startsWith("WEBVTT") && !l.includes("-->"))
    .join("");
  ok(text.length > 20, `${id}：字幕が空に近い`);
  for (const w of NG) ok(!text.includes(w), `${id}：字幕に「${w}」がある`);
  // 「無料」と言うなら、有料の部分も言う（同じ動画の中で）
  if (text.includes("無料")) ok(/円|有料/.test(text), `${id}：「無料」と言っているのに、有料の部分を言っていない`);
  // 生徒むけの動画には、値段を出さない
  if (v.face === "student") ok(!/円|有料|申し込/.test(text), `${id}：生徒むけの動画の字幕に、値段や申し込みの話がある`);
  // 字幕のさいごの時刻が、動画の長さをこえていないか
  const last = [...vtt.matchAll(/--> (\d+):(\d+):([\d.]+)/g)].pop();
  if (last) ok(Number(last[1]) * 3600 + Number(last[2]) * 60 + Number(last[3]) <= v.sec + 1, `${id}：字幕が、動画の長さ（${v.sec}秒）をこえている`);
}

// 置き場所：保護者の方むけ・先生むけの動画は、決めたファイルにだけ
const ALLOW: Record<"parent" | "teacher", string[]> = {
  parent: ["components/parents/ParentsTop.tsx", "components/plus/ParentPage.tsx"],
  teacher: ["app/learn/sensei/page.tsx"],
};
let places = 0;
const walk = (dir: string) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.tsx$/.test(e.name)) {
      const src = fs.readFileSync(p, "utf8");
      const rel = path.relative(ROOT, p);
      for (const m of src.matchAll(/<PvCard\s+id=(?:"([a-z]+)"|\{([^}]+)\})/g)) {
        places++;
        const id = m[1] as PvId | undefined;
        if (!id) continue; // 変数で渡している所（模試の入口）。渡す側は、下で見る
        ok(id in PV, `${rel}：一覧にない動画「${id}」`);
        const face = PV[id]?.face;
        if (face === "parent" || face === "teacher") ok(ALLOW[face].includes(rel), `${rel}：${face === "parent" ? "保護者の方" : "先生"}むけの動画「${id}」は、ここには置かない`);
      }
      for (const m of src.matchAll(/\bpv="([a-z]+)"/g)) {
        const id = m[1] as PvId;
        ok(id in PV && PV[id].face === "student", `${rel}：模試の入口には、生徒むけの動画だけ（pv="${id}"）`);
      }
    }
  }
};
walk(path.join(ROOT, "app"));
walk(path.join(ROOT, "components"));
ok(places >= 9, `置き場所が少ない（${places}か所）`);

console.log(`動画 ${ids.length}本・置き場所 ${places}か所`);
console.log(errors.length ? `✕ エラー ${errors.length}\n${errors.map((e) => "  " + e).join("\n")}` : "✓ 問題ありません");
process.exit(errors.length ? 1 : 0);
