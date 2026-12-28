import { isWeak, type StudentDetail, type StudentRow } from "./dashboard";
import { pctOf } from "./kadai";
import type { KadaiView } from "./kadai-store";
import { coversKyoka, coversSogo, ROLE_NAME } from "./seats";

// 先生用ダッシュボードから書き出すもの：表の CSV と、保護者への報告文の下書き。
// どちらも、画面に出ている数字だけを使う（書いた文章の中身・メールアドレスは入れない）。

/** 表計算ソフトで式として動かないようにする（名前は生徒が自由に決められるため） */
const cell = (v: string | number | null) => {
  const s = v === null ? "" : String(v);
  const safe =
    typeof v === "string" && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
};

const jst = (iso: string) =>
  new Date(Date.parse(iso) + 9 * 3600000).toISOString().slice(0, 10);

/** 確認テスト（画面で解く）の点の一覧。受けていない人は、点の欄を空にする。className：クラスを作っている教室のとき、クラスの列を足す */
export function kadaiTestCsv(view: KadaiView, className?: (no: number) => string): string {
  const head = ["名前", ...(className ? ["クラス"] : []), "はじめの回の点", "満点", "はじめの回の得点率（%）", "はじめの回の日", "いちばん高い点", "受けた回数", ...view.units.map((u) => `${u.name}（はじめの回・%）`)];
  const body = [...view.people]
    .sort((a, b) => a.no - b.no)
    .map((p) => {
      const t = p.test ?? null;
      return [
        p.name,
        ...(className ? [className(p.no)] : []),
        t ? t.first[0] : null,
        t ? t.first[1] : null,
        t ? pctOf(t.first) : null,
        t ? jst(t.first[2]) : null,
        t ? t.best[0] : null,
        t ? t.n : 0,
        ...view.units.map((u) => (t?.units?.[u.id] ? pctOf(t.units[u.id]) : null)),
      ];
    });
  return `\uFEFF${[head, ...body].map((l) => l.map(cell).join(",")).join("\r\n")}\r\n`;
}

/** withSeat：教室版の席があるコードのとき、席の列を足す。席に入っていない側の数字は、空にする。className：クラスを作っている教室のとき、クラスの列を足す */
export function dashboardCsv(rows: StudentRow[], periodLabel: string, withSeat = false, className?: (no: number) => string): string {
  const head = [
    "名前",
    ...(className ? ["クラス"] : []),
    ...(withSeat ? ["席"] : []),
    "最後に使った日",
    "集計する期間",
    "添削",
    "添削（とちゅう）",
    "面接練習",
    "面接練習（とちゅう）",
    "そのほかのAIの学習",
    "解いた問題",
    "正解",
    "正解の割合（%）",
    "勉強した単元",
    "単元模試",
    "覚えたカード",
  ];
  const body = rows.map((r) => {
    const so = coversSogo(r.seat);
    const ky = coversKyoka(r.seat);
    return [
      r.name,
      ...(className ? [className(r.no)] : []),
      ...(withSeat ? [ROLE_NAME[r.seat]] : []),
      r.last ? jst(r.last) : null,
      periodLabel,
      so ? r.tensaku : null,
      so ? r.tensakuSteps : null,
      so ? r.mensetsu : null,
      so ? r.mensetsuSteps : null,
      r.otherAi,
      ky ? r.solved : null,
      ky ? r.correct : null,
      ky && r.solved ? Math.round((r.correct / r.solved) * 100) : null,
      ky ? r.units : null,
      ky ? r.moshi : null,
      r.cards,
    ];
  });
  // Excel で文字化けしないように BOM をつけ、改行は CRLF にする
  return `\uFEFF${[head, ...body].map((l) => l.map(cell).join(",")).join("\r\n")}\r\n`;
}

const md = (iso: string) => {
  const [, m, d] = (iso.length === 10 ? iso : jst(iso)).split("-").map(Number);
  return `${m}月${d}日`;
};

/** 保護者への報告文の下書き。先生が直して使う。事実だけを書き、合格や成績の約束は書かない */
export function parentReport(
  d: StudentDetail,
  opt: { org?: string; days: number | null; now: number },
): string {
  const span =
    opt.days === null
      ? "これまで"
      : `${md(new Date(opt.now - opt.days * 86400000).toISOString())}から${md(new Date(opt.now).toISOString())}まで`;
  const solved = d.units.reduce((a, u) => a + u.solved, 0);
  const correct = d.units.reduce((a, u) => a + u.correct, 0);
  const moshi = d.units.reduce((a, u) => a + u.moshi, 0);
  const facts: string[] = [];
  if (d.tensaku) facts.push(`文章の添削（小論文・志望理由書など）：${d.tensaku}回`);
  if (d.mensetsu) facts.push(`面接練習：${d.mensetsu}回`);
  if (solved)
    facts.push(
      `問題演習：${solved}問（正解の割合 ${Math.round((correct / solved) * 100)}%）`,
    );
  if (moshi) facts.push(`単元模試：${moshi}回`);
  for (const e of d.exams.slice(0, 3))
    facts.push(`模試「${e.title}」（${md(e.at)}）：${e.score} / ${e.total}点`);
  if (d.cards) facts.push(`覚えたカード：${d.cards}枚`);
  if (d.otherAi) facts.push(`そのほかのAIを使った学習：${d.otherAi}回`);

  const lines = [
    "保護者様",
    "",
    `いつもお世話になっております。${opt.org ?? "（塾・教室の名前）"}です。`,
    `${d.name === `${d.no}人目` ? "（お名前）" : d.name}さんの、${span}の学習のようすをお知らせします。`,
    "",
  ];
  if (!facts.length) {
    lines.push(
      "この期間は、アオハルOSでの学習の記録がありませんでした。",
      "次の授業で、使い方と取り組む内容を一緒に確かめます。",
    );
  } else {
    lines.push("■ 取り組んだこと", ...facts.map((f) => `・${f}`));
    const names = d.units
      .filter((u) => u.solved > 0)
      .slice(0, 3)
      .map((u) => u.name);
    if (names.length)
      lines.push("", "■ 勉強した単元", `・${names.join("、")}${d.units.length > names.length ? " など" : ""}`);
    const weak = d.units.filter(isWeak).slice(0, 3);
    if (weak.length)
      lines.push(
        "",
        "■ これから一緒に見直す単元",
        ...weak.map(
          (u) => `・${u.name}（正解の割合 ${Math.round((u.correct / u.solved) * 100)}%）`,
        ),
      );
  }
  lines.push(
    "",
    "■ 担当からひとこと",
    "（授業でのようすや、次の目標を書いてください）",
    "",
    "気になることがございましたら、お気軽にご連絡ください。",
    opt.org ?? "（塾・教室の名前）",
  );
  return lines.join("\n");
}
