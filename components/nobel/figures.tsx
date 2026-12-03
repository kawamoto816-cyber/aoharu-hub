import type { NobelFigKey } from "@/lib/nobel/types";

// ノーベル賞ページの図解（自作の SVG）。本文に書いた事実だけを絵にする。数字を足さない。
// 色：陽子＝赤、中性子＝灰、中間子＝黄、電子＝青。

const INK = "#15172B";
const RED = "#E4572E";
const GRAY = "#9A9DB0";
const YEL = "#F2B705";
const BLUE = "#1533B8";
const T = { fontFamily: "inherit", fill: INK } as const;

function Ball({
  x,
  y,
  r = 16,
  c,
  t,
}: {
  x: number;
  y: number;
  r?: number;
  c: string;
  t?: string;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth="1.5" />
      {t ? (
        <text
          x={x}
          y={y + 4.5}
          textAnchor="middle"
          fontSize="13"
          fontWeight="900"
          fill="#fff"
        >
          {t}
        </text>
      ) : null}
    </g>
  );
}

function Question() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        原子核の中で、プラスの電気をもつ陽子どうしは反発する。それでも原子核がばらばらにならないのはなぜか、という図
      </title>
      <circle
        cx="110"
        cy="92"
        r="62"
        fill="#FFF7E0"
        stroke={INK}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <Ball x={92} y={74} c={RED} t="＋" />
      <Ball x={128} y={80} c={GRAY} />
      <Ball x={104} y={110} c={GRAY} />
      <Ball x={136} y={112} c={RED} t="＋" />
      <text x="110" y="176" textAnchor="middle" fontSize="12.5" {...T}>
        原子核（陽子と中性子）
      </text>
      <g stroke={RED} strokeWidth="2.5" fill="none">
        <path d="M82 64 L62 44" />
        <path d="M62 44 l10 1 M62 44 l1 10" />
        <path d="M146 122 L166 142" />
        <path d="M166 142 l-10 -1 M166 142 l-1 -10" />
      </g>
      <text x="196" y="52" fontSize="13" fontWeight="900" {...T}>
        陽子（＋）どうしは
      </text>
      <text x="196" y="70" fontSize="13" fontWeight="900" {...T}>
        反発する
      </text>
      <text x="196" y="106" fontSize="13" {...T}>
        それなのに、なぜ
      </text>
      <text x="196" y="124" fontSize="13" {...T}>
        ばらばらにならない？
      </text>
      <text x="196" y="152" fontSize="22" fontWeight="900" fill={BLUE}>
        ？ 核力の正体
      </text>
    </svg>
  );
}

function Meson() {
  return (
    <svg viewBox="0 0 360 230" role="img" className="block h-auto w-full">
      <title>
        陽子と中性子が、中間子という粒子をやりとりして結びつくという湯川の考えと、中間子の重さが電子の約200倍と予言されたことの図
      </title>
      <Ball x={70} y={62} r={24} c={RED} t="陽子" />
      <Ball x={290} y={62} r={24} c={GRAY} t="中性子" />
      <path
        d="M98 50 Q180 6 262 50"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <path
        d="M262 74 Q180 118 98 74"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <Ball x={180} y={28} r={11} c={YEL} />
      <text
        x="180"
        y="62"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        中間子をやりとり
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="12" {...T}>
        → たがいに引き合う（核力）
      </text>
      <line x1="20" y1="128" x2="340" y2="128" stroke="#E4E2D8" />
      <text x="20" y="150" fontSize="12.5" fontWeight="900" {...T}>
        重さをくらべると（電子を1として）
      </text>
      <rect x="20" y="162" width="3" height="18" fill={BLUE} />
      <text x="30" y="176" fontSize="12.5" {...T}>
        電子　1
      </text>
      <rect x="20" y="192" width="300" height="18" fill={YEL} stroke={INK} />
      <text x="28" y="206" fontSize="12.5" fontWeight="900" {...T}>
        湯川が予言した中間子　約200
      </text>
    </svg>
  );
}

function Cosmic() {
  return (
    <svg viewBox="0 0 360 210" role="img" className="block h-auto w-full">
      <title>
        宇宙から降ってくる宇宙線の観測で、1937年に予言に近い重さの粒子の手がかりが見つかり、その後、中間子に2種類あることがわかったという図
      </title>
      <rect x="0" y="0" width="360" height="70" fill="#15172B" />
      <text x="14" y="22" fontSize="12" fill="#fff" fontWeight="900">
        宇宙
      </text>
      <rect x="0" y="70" width="360" height="100" fill="#E6EBFA" />
      <text x="14" y="90" fontSize="12" {...T} fontWeight="900">
        地球の大気
      </text>
      <rect x="0" y="170" width="360" height="40" fill="#D9D6C8" />
      <text x="14" y="194" fontSize="12" {...T} fontWeight="900">
        地上の観測
      </text>
      <path d="M190 6 L176 96" stroke={YEL} strokeWidth="3" />
      <text x="200" y="40" fontSize="12.5" fill="#fff" fontWeight="900">
        宇宙線（宇宙から降る粒子）
      </text>
      <g stroke={INK} strokeWidth="1.5" fill="none">
        <path d="M176 96 L140 170" />
        <path d="M176 96 L176 170" />
        <path d="M176 96 L214 170" />
      </g>
      <circle cx="176" cy="96" r="6" fill={RED} stroke={INK} />
      <Ball x={140} y={170} r={8} c={YEL} />
      <Ball x={214} y={170} r={8} c={YEL} />
      <text x="232" y="118" fontSize="12.5" fontWeight="900" {...T}>
        1937年
      </text>
      <text x="232" y="135" fontSize="12" {...T}>
        予言に近い重さの
      </text>
      <text x="232" y="151" fontSize="12" {...T}>
        粒子の手がかり
      </text>
      <text x="216" y="194" fontSize="11.5" fontWeight="900" fill={BLUE}>
        のちに：中間子は2種類
      </text>
    </svg>
  );
}

const FIGS: Record<NobelFigKey, () => React.JSX.Element> = {
  "yukawa-question": Question,
  "yukawa-meson": Meson,
  "yukawa-cosmic": Cosmic,
};

export function NobelFig({ k }: { k: NobelFigKey }) {
  const F = FIGS[k];
  return (
    <figure className="m-0 mt-2.5 overflow-hidden rounded-[10px] border border-[#D9D6C8] bg-white p-2">
      <F />
      <figcaption className="px-1 pt-1 text-[11px] text-[#5A5D73]">
        図：アオハルラーン作成（本文の内容を絵にしたもの）
      </figcaption>
    </figure>
  );
}
