import type { CompositionFigure, CompositionKind } from "@/lib/lecture/types";
import { Rich } from "./Rich";

// 構図の型の見本 (composition)。横長の枠 (3:2) に、補助線 (点線) と主役の形 (黄・紺) を描く。
// 絵ではなく「どこに何を置くか」の図。名前と説明は下に文字で添える。

const W = 90;
const H = 60;
const guide = { stroke: "#1533B8", strokeWidth: 0.6, strokeDasharray: "2 1.5", fill: "none" } as const;
const main = "#FFE45C";
const sub = "#15172B";

function Shape({ kind }: { kind: CompositionKind }) {
  switch (kind) {
    case "thirds":
      return (
        <>
          <path d={`M ${W / 3} 0 V ${H} M ${(2 * W) / 3} 0 V ${H} M 0 ${H / 3} H ${W} M 0 ${(2 * H) / 3} H ${W}`} {...guide} />
          <circle cx={(2 * W) / 3} cy={H / 3} r="7" fill={main} stroke={sub} strokeWidth="0.8" />
          <path d={`M 0 ${(2 * H) / 3} H ${W}`} stroke={sub} strokeWidth="1.2" />
        </>
      );
    case "symmetry":
      return (
        <>
          <path d={`M ${W / 2} 0 V ${H}`} {...guide} />
          <path d={`M ${W / 2 - 22} ${H - 8} L ${W / 2} 10 L ${W / 2 + 22} ${H - 8} Z`} fill={main} stroke={sub} strokeWidth="0.8" />
          <rect x={W / 2 - 34} y={H - 22} width="8" height="14" fill={sub} />
          <rect x={W / 2 + 26} y={H - 22} width="8" height="14" fill={sub} />
        </>
      );
    case "triangle":
      return (
        <>
          <path d={`M 18 ${H - 6} L ${W / 2} 8 L ${W - 18} ${H - 6} Z`} {...guide} />
          <circle cx={W / 2} cy="18" r="6" fill={main} stroke={sub} strokeWidth="0.8" />
          <circle cx="28" cy={H - 14} r="6" fill={main} stroke={sub} strokeWidth="0.8" />
          <circle cx={W - 28} cy={H - 14} r="6" fill={main} stroke={sub} strokeWidth="0.8" />
        </>
      );
    case "diagonal":
      return (
        <>
          <path d={`M 0 ${H} L ${W} 0`} {...guide} />
          <path d={`M 6 ${H - 4} L ${W - 6} 4`} stroke={sub} strokeWidth="3" strokeLinecap="round" />
          <circle cx={W - 14} cy="12" r="5" fill={main} stroke={sub} strokeWidth="0.8" />
        </>
      );
    case "scurve":
      return (
        <>
          <path d={`M 20 ${H} C 70 ${H - 12}, 10 ${H / 2}, 55 ${H / 2 - 6} S 60 6, 70 0`} stroke={sub} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d={`M 20 ${H} C 70 ${H - 12}, 10 ${H / 2}, 55 ${H / 2 - 6} S 60 6, 70 0`} stroke={main} strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      );
    case "center":
      return (
        <>
          <path d={`M ${W / 2} 0 V ${H} M 0 ${H / 2} H ${W}`} {...guide} />
          <circle cx={W / 2} cy={H / 2} r="12" fill={main} stroke={sub} strokeWidth="0.8" />
        </>
      );
    case "horizon":
      return (
        <>
          <rect x="0" y={H / 2 + 6} width={W} height={H / 2 - 6} fill="#DDE3F5" />
          <path d={`M 0 ${H / 2 + 6} H ${W}`} stroke={sub} strokeWidth="1.2" />
          <circle cx={W - 24} cy="16" r="6" fill={main} stroke={sub} strokeWidth="0.8" />
        </>
      );
    case "radial":
      return (
        <>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => {
            const r = (d * Math.PI) / 180;
            return <path key={d} d={`M ${W / 2} ${H / 2} L ${W / 2 + 60 * Math.cos(r)} ${H / 2 + 60 * Math.sin(r)}`} {...guide} />;
          })}
          <circle cx={W / 2} cy={H / 2} r="6" fill={main} stroke={sub} strokeWidth="0.8" />
        </>
      );
  }
}

export function CompositionFig({ fig }: { fig: CompositionFigure }) {
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3">
      {fig.items.map((it) => (
        <li key={it.label} className="min-w-0">
          <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-hidden rounded-[8px] border-[1.5px] border-[#15172B] bg-white">
            <Shape kind={it.kind} />
          </svg>
          <p className="m-0 mt-1.5 text-[13px] font-black leading-snug text-[#15172B]">
            <Rich text={it.label} />
          </p>
          {it.sub && (
            <p className="m-0 mt-0.5 text-[11.5px] font-bold leading-snug text-[#3A3D55]">
              <Rich text={it.sub} />
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
