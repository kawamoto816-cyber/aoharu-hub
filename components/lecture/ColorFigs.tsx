import type { ColorWheelFigure, SwatchesFigure } from "@/lib/lecture/types";
import { Rich } from "./Rich";

// 美術の色の図。色相環 (colorwheel) と色見本の帯 (swatches)。
// 色は画面の表示の目安 (ディスプレイや印刷で見え方が変わる)。色だけに頼らず、色名の文字を必ず添える。

const R = (deg: number) => (deg * Math.PI) / 180;

/** 文字を白にするか黒にするか (背景の明るさで決める) */
function ink(hex: string): string {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#15172B" : "#FFFFFF";
}

export function ColorWheelFig({ fig }: { fig: ColorWheelFigure }) {
  const n = fig.hues.length;
  const step = 360 / n;
  const rOut = 34;
  const rIn = 20;
  const rText = 43;
  const at = (deg: number, r: number) => ({ x: 50 + r * Math.cos(R(deg - 90)), y: 50 + r * Math.sin(R(deg - 90)) });
  const seg = (i: number) => {
    const a0 = i * step - step / 2;
    const a1 = i * step + step / 2;
    const p0 = at(a0, rOut);
    const p1 = at(a1, rOut);
    const q1 = at(a1, rIn);
    const q0 = at(a0, rIn);
    return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${rOut} ${rOut} 0 0 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} L ${q1.x.toFixed(2)} ${q1.y.toFixed(2)} A ${rIn} ${rIn} 0 0 0 ${q0.x.toFixed(2)} ${q0.y.toFixed(2)} Z`;
  };
  return (
    <div className="mx-auto w-full max-w-[400px]">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="block h-auto w-full">
        {fig.hues.map((h, i) => (
          <path key={h.label} d={seg(i)} fill={h.hex} stroke="#FFFFFF" strokeWidth="0.6" />
        ))}
        {fig.pairs?.map(([a, b]) => {
          const p = at(a * step, rIn - 1);
          const q = at(b * step, rIn - 1);
          return <line key={`${a}-${b}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#15172B" strokeWidth="0.7" strokeDasharray="1.6 1.2" />;
        })}
        {fig.hues.map((h, i) => {
          const p = at(i * step, rText);
          return (
            <text key={h.label} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fontSize={n > 12 ? 2.6 : 3.2} fontWeight="700" fill="#15172B">
              {h.label}
            </text>
          );
        })}
        {fig.center && (
          <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="3.6" fontWeight="800" fill="#1533B8">
            {fig.center}
          </text>
        )}
      </svg>
    </div>
  );
}

export function SwatchesFig({ fig }: { fig: SwatchesFigure }) {
  return (
    <div className="grid gap-4">
      {fig.rows.map((row) => (
        <div key={row.label}>
          <p className="m-0 mb-1.5 text-[13px] font-black text-[#15172B]">
            <Rich text={row.label} />
          </p>
          <ul className="m-0 grid list-none gap-1 p-0" style={{ gridTemplateColumns: `repeat(${row.items.length}, minmax(0, 1fr))` }}>
            {row.items.map((it, i) => (
              <li key={i} className="flex min-h-[46px] items-center justify-center rounded-[8px] border border-[#15172B]/20 px-0.5 text-center text-[10.5px] font-bold leading-tight" style={{ background: it.hex, color: ink(it.hex) }}>
                {it.label ?? ""}
              </li>
            ))}
          </ul>
          {row.ends && (
            <p className="m-0 mt-1 flex justify-between text-[11.5px] font-bold text-[#3A3D55]">
              <span>{row.ends[0]}</span>
              <span>{row.ends[1]}</span>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
