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
    case "sphere":
      // 左上からの光。球の明るさの変化 (ハイライト→明部→暗部→反射光) と、床に落ちる影
      return (
        <>
          <defs>
            <radialGradient id="lec-comp-sphere" cx="38%" cy="34%" r="70%">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.18" stopColor="#E6E6E6" />
              <stop offset="0.62" stopColor="#7A7A7A" />
              <stop offset="0.86" stopColor="#3C3C3C" />
              <stop offset="1" stopColor="#5E5E5E" />
            </radialGradient>
          </defs>
          <ellipse cx={W / 2 + 12} cy={H - 9} rx="22" ry="4.5" fill="#2A2A2A" opacity="0.55" />
          <circle cx={W / 2} cy={H / 2 - 2} r="20" fill="url(#lec-comp-sphere)" />
          <path d="M 6 6 L 22 14" stroke="#1533B8" strokeWidth="1" markerEnd="url(#lec-comp-arrow)" />
          <defs>
            <marker id="lec-comp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
              <path d="M0 0L10 5L0 10z" fill="#1533B8" />
            </marker>
          </defs>
        </>
      );
    case "cube":
      // 左上からの光。上の面がいちばん明るく、光の当たらない右の面がいちばん暗い
      return (
        <>
          <path d={`M 30 22 L 50 14 L 70 22 L 50 30 Z`} fill="#F2F2F2" stroke={sub} strokeWidth="0.6" />
          <path d={`M 30 22 L 50 30 L 50 52 L 30 44 Z`} fill="#A6A6A6" stroke={sub} strokeWidth="0.6" />
          <path d={`M 50 30 L 70 22 L 70 44 L 50 52 Z`} fill="#4D4D4D" stroke={sub} strokeWidth="0.6" />
          <path d={`M 70 44 L 86 50 L 66 58 L 50 52 Z`} fill="#2A2A2A" opacity="0.45" />
        </>
      );
    case "onepoint": {
      // 一点透視：目の高さ (水平線) の上の消失点に、奥へ向かう線が集まる
      const vx = W / 2;
      const vy = H * 0.42;
      return (
        <>
          <path d={`M 0 ${vy} H ${W}`} stroke="#1533B8" strokeWidth="0.6" />
          <path d={`M 0 ${H} L ${vx} ${vy} L ${W} ${H} M 22 ${H} L ${vx} ${vy} L ${W - 22} ${H}`} {...guide} />
          <path d={`M 22 ${H} L ${vx - 2.2} ${vy + 1} M ${W - 22} ${H} L ${vx + 2.2} ${vy + 1}`} stroke={sub} strokeWidth="1.4" />
          {[0, 1, 2, 3].map((i) => {
            const t = [0.08, 0.3, 0.5, 0.66][i];
            const y = H - (H - vy) * t;
            const half = (W / 2 - 22) * (1 - t);
            return <path key={i} d={`M ${vx - half} ${y} H ${vx + half}`} stroke={sub} strokeWidth="0.8" />;
          })}
          <circle cx={vx} cy={vy} r="2" fill={main} stroke={sub} strokeWidth="0.6" />
        </>
      );
    }
    case "twopoint": {
      // 二点透視：水平線の左右2つの消失点に向かって、箱の辺が集まる
      const vy = H * 0.45;
      const l = { x: 2, y: vy };
      const r = { x: W - 2, y: vy };
      const top = { x: 46, y: 12 };
      const bot = { x: 46, y: 50 };
      const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      const tl = lerp(top, l, 0.4);
      const bl = lerp(bot, l, 0.4);
      const tr = lerp(top, r, 0.35);
      const br = lerp(bot, r, 0.35);
      return (
        <>
          <path d={`M 0 ${vy} H ${W}`} stroke="#1533B8" strokeWidth="0.6" />
          <path d={`M ${top.x} ${top.y} L ${l.x} ${l.y} M ${bot.x} ${bot.y} L ${l.x} ${l.y} M ${top.x} ${top.y} L ${r.x} ${r.y} M ${bot.x} ${bot.y} L ${r.x} ${r.y}`} {...guide} />
          <path d={`M ${top.x} ${top.y} L ${tl.x} ${tl.y} L ${bl.x} ${bl.y} L ${bot.x} ${bot.y} Z`} fill="#A6A6A6" stroke={sub} strokeWidth="0.8" />
          <path d={`M ${top.x} ${top.y} L ${tr.x} ${tr.y} L ${br.x} ${br.y} L ${bot.x} ${bot.y} Z`} fill="#E6E6E6" stroke={sub} strokeWidth="0.8" />
          <circle cx={l.x} cy={l.y} r="2" fill={main} stroke={sub} strokeWidth="0.6" />
          <circle cx={r.x} cy={r.y} r="2" fill={main} stroke={sub} strokeWidth="0.6" />
        </>
      );
    }
    case "aerial":
      // 空気遠近法：遠い山ほど、うすく青みがかって、明暗の差が小さい
      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#EEF3FA" />
          <path d={`M 0 34 L 18 20 L 34 30 L 52 16 L 72 28 L ${W} 18 L ${W} ${H} L 0 ${H} Z`} fill="#C9D6EA" />
          <path d={`M 0 44 L 22 30 L 44 40 L 64 28 L ${W} 40 L ${W} ${H} L 0 ${H} Z`} fill="#8AA3C8" />
          <path d={`M 0 54 L 26 40 L 50 50 L 74 38 L ${W} 50 L ${W} ${H} L 0 ${H} Z`} fill="#2F4A3A" />
        </>
      );
    case "overlap":
      // 重なりと大きさ：手前の物が奥の物を隠し、遠くの物ほど小さく、画面の上のほうに置かれる
      return (
        <>
          <path d={`M 0 ${H * 0.45} H ${W}`} stroke="#1533B8" strokeWidth="0.6" />
          <circle cx="66" cy={H * 0.45 + 4} r="5" fill="#C9C9C9" stroke={sub} strokeWidth="0.6" />
          <circle cx="50" cy={H * 0.45 + 12} r="9" fill="#9A9A9A" stroke={sub} strokeWidth="0.6" />
          <circle cx="32" cy={H * 0.45 + 22} r="14" fill={main} stroke={sub} strokeWidth="0.8" />
        </>
      );
    case "band": {
      // 二方連続：単位形（黄の三角）を左右にくり返して帯にする
      const xs = [4, 22, 40, 58, 76];
      return (
        <>
          <path d={`M 0 18 H ${W} M 0 42 H ${W}`} {...guide} />
          {xs.map((x) => (
            <path key={x} d={`M ${x} 38 L ${x + 7} 22 L ${x + 14} 38 Z`} fill={main} stroke={sub} strokeWidth="0.7" />
          ))}
        </>
      );
    }
    case "grid4": {
      // 四方連続：単位形を上下左右にくり返して面に広げる
      const cells: [number, number][] = [];
      for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) cells.push([x * 15, y * 15]);
      return (
        <>
          {cells.map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M ${x + 7.5} ${y + 2} L ${x + 13} ${y + 7.5} L ${x + 7.5} ${y + 13} L ${x + 2} ${y + 7.5} Z`} fill={main} stroke={sub} strokeWidth="0.6" />
          ))}
        </>
      );
    }
    case "ichimatsu": {
      // 市松：2色の正方形を交互に並べる
      const cells: [number, number][] = [];
      for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) if ((x + y) % 2 === 0) cells.push([x * 15, y * 15]);
      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#FFFFFF" />
          {cells.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="15" height="15" fill={sub} />
          ))}
        </>
      );
    }
    case "uroko": {
      // 鱗：三角形を、向きと色を交互にして並べる
      const tris: string[] = [];
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 7; c++) {
          const x = c * 15 - (r % 2) * 7.5;
          const y = r * 15;
          tris.push(`M ${x} ${y + 15} L ${x + 7.5} ${y} L ${x + 15} ${y + 15} Z`);
        }
      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#FFFFFF" />
          {tris.map((d, i) => (
            <path key={i} d={d} fill={main} stroke={sub} strokeWidth="0.5" />
          ))}
        </>
      );
    }
    case "seigaiha": {
      // 青海波：同心の半円を、うろこのようにずらして重ねる
      const arcs: { x: number; y: number }[] = [];
      for (let r = 0; r < 6; r++) for (let c = -1; c < 6; c++) arcs.push({ x: c * 18 + (r % 2) * 9 + 9, y: r * 9 + 9 });
      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#DDE3F5" />
          {arcs.map((a, i) => (
            <g key={i}>
              {[9, 6.5, 4, 1.6].map((rad, k) => (
                <path key={k} d={`M ${a.x - rad} ${a.y} A ${rad} ${rad} 0 0 1 ${a.x + rad} ${a.y} Z`} fill={k % 2 === 0 ? "#1533B8" : "#FFFFFF"} />
              ))}
            </g>
          ))}
        </>
      );
    }
    case "shippo": {
      // 七宝：同じ大きさの円を、4分の1ずつ重ねて並べる
      const cs: [number, number][] = [];
      for (let y = 0; y <= 4; y++) for (let x = 0; x <= 6; x++) cs.push([x * 15, y * 15]);
      for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) cs.push([x * 15 + 7.5, y * 15 + 7.5]);
      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#FFFFFF" />
          {cs.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="7.5" fill="none" stroke={sub} strokeWidth="0.8" />
          ))}
        </>
      );
    }
    case "kikko": {
      // 亀甲：正六角形をすき間なく並べる
      const r = 8;
      const hw = r * Math.sqrt(3);
      const hexes: string[] = [];
      for (let row = 0; row < 6; row++)
        for (let col = 0; col < 7; col++) {
          const cx = col * hw + (row % 2) * (hw / 2);
          const cy = row * r * 1.5;
          const pts = [0, 1, 2, 3, 4, 5].map((k) => {
            const a = ((60 * k - 30) * Math.PI) / 180;
            return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
          });
          hexes.push(pts.join(" "));
        }
      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#FFFFFF" />
          {hexes.map((p, i) => (
            <polygon key={i} points={p} fill={i % 3 === 0 ? main : "none"} stroke={sub} strokeWidth="0.8" />
          ))}
        </>
      );
    }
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
