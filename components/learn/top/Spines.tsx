import type { TopSubject } from "@/lib/learn/top";

// 本棚の中の、背表紙の列（1冊＝1単元）。教科の色で塗り、いちばん下の段から順につめる。飾りなので、読み上げには出さない。
// 幅と高さは、場所から決まる数でばらつかせる（毎回同じ絵になる。Math.random は使わない）。
// 1つの教科を1つの path に、背表紙の題の帯は全部で1つの path にまとめて、画面の部品の数をふやさない。

const GAP = 0.9;
const H = 19; // 段の高さ（板をのぞく）
const BOARD = 2.2;
const ROW = H + BOARD;

/** 0〜1 の、場所から決まる数（整数の計算だけなので、サーバーと画面で必ず同じになる） */
const roll = (i: number, k: number) => {
  let h = (i * 374761393 + k * 668265263 + 97) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/** 1冊ずつの場所。w：棚の幅（1冊は 4〜6.4、平均 約5.1） */
function pack(n: number, w: number) {
  const out: { x: number; row: number; bw: number; bh: number }[] = [];
  let x = 0;
  let row = 0;
  for (let i = 0; i < n; i++) {
    const bw = 4 + roll(i, 1) * 2.4;
    if (x + bw > w) {
      x = 0;
      row++;
    }
    out.push({ x, row, bw, bh: 13 + roll(i, 2) * 5 });
    x += bw + GAP;
  }
  return out;
}
/** その棚に入れるのに要る段の数（ならべる棚どうしの高さをそろえるときに使う） */
export const rowsFor = (n: number, w: number) => (n ? pack(n, w)[n - 1].row + 1 : 1);

const f = (v: number) => v.toFixed(1);

export function Spines({ subjects, w, rows, className = "" }: { /** 教科ごとの冊数と色（表紙 / の本棚は、lib/home/stats.ts の小さなデータを渡す） */ subjects: readonly Pick<TopSubject, "name" | "color" | "n">[]; /** 棚の幅（この単位で、1冊が約6） */ w: number; /** 段の数（少ないときは、上の段が空く） */ rows: number; className?: string }) {
  const books = pack(
    subjects.reduce((a, s) => a + s.n, 0),
    w,
  );
  const starts = subjects.map((_, k) => subjects.slice(0, k).reduce((a, s) => a + s.n, 0));
  const y = (b: { row: number; bh: number }) => (rows - 1 - b.row) * ROW + H - b.bh;
  const paths = subjects.map((s, k) => ({
    name: s.name,
    color: s.color,
    d: books
      .slice(starts[k], starts[k] + s.n)
      .map((b) => `M${f(b.x)} ${f(y(b))}h${f(b.bw)}v${f(b.bh)}h-${f(b.bw)}z`)
      .join(""),
  }));
  // 題の帯（2冊に1冊くらい）
  const bands = books.map((b, i) => (roll(i, 3) < 0.55 ? `M${f(b.x + 1)} ${f(y(b) + 2.6 + roll(i, 4) * 1.6)}h${f(b.bw - 2)}` : "")).join("");
  const height = rows * ROW;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${w} ${f(height)}`} className={`h-auto w-full ${className}`}>
      {Array.from({ length: rows }, (_, r) => (
        <rect key={r} x={0} y={r * ROW + H} width={w} height={BOARD} rx={1} fill="#DCCFA9" />
      ))}
      {paths.map((p) => (
        <path key={p.name} d={p.d} fill={p.color} />
      ))}
      <path d={bands} stroke="#fff" strokeOpacity={0.72} strokeWidth={0.8} fill="none" />
    </svg>
  );
}
