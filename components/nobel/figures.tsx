import { cloneElement, Fragment, isValidElement } from "react";
import { FIG_TEXT_EN } from "@/lib/nobel/en/figText";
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

function Box({
  x,
  y,
  w,
  h,
  fill = "#fff",
  lines,
  bold,
  color = INK,
  fs = 12.5,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  lines: string[];
  bold?: boolean;
  color?: string;
  fs?: number;
}) {
  const lh = fs + 4;
  const top = y + h / 2 - ((lines.length - 1) * lh) / 2 + fs * 0.36;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="8"
        fill={fill}
        stroke={INK}
        strokeWidth="1.5"
      />
      {lines.map((t, i) => (
        <text
          key={i}
          x={x + w / 2}
          y={top + i * lh}
          textAnchor="middle"
          fontSize={fs}
          fontWeight={bold ? 900 : 400}
          fill={color}
        >
          {t}
        </text>
      ))}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: Record<"x1" | "y1" | "x2" | "y2", number>) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 7;
  const p = (d: number) =>
    `${x2 - h * Math.cos(a + d)},${y2 - h * Math.sin(a + d)}`;
  return (
    <g stroke={INK} strokeWidth="1.8" fill={INK}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon points={`${x2},${y2} ${p(0.45)} ${p(-0.45)}`} />
    </g>
  );
}

function TomonagaInfinity() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        電子と光の理論で電子の質量や電気の量を計算すると、答えが無限大になってしまう、という図
      </title>
      <Ball x={38} y={50} r={15} c={BLUE} t="電子" />
      <path
        d="M56 50 q8 -12 16 0 t16 0 t16 0"
        fill="none"
        stroke={YEL}
        strokeWidth="3"
      />
      <text x="64" y="82" fontSize="11.5" textAnchor="middle" {...T}>
        電子と光
      </text>
      <Arrow x1={112} y1={50} x2={136} y2={50} />
      <Box
        x={140}
        y={28}
        w={104}
        h={44}
        lines={["質量・電気の量", "を計算する"]}
      />
      <Arrow x1={248} y1={50} x2={272} y2={50} />
      <text
        x="312"
        y="66"
        textAnchor="middle"
        fontSize="46"
        fontWeight="900"
        fill={RED}
      >
        ∞
      </text>
      <text
        x="180"
        y="118"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        答えが「無限大」になり、使えない
      </text>
      <text x="180" y="138" textAnchor="middle" fontSize="11.5" fill="#5A5D73">
        量子電磁力学の行きづまり
      </text>
    </svg>
  );
}

function TomonagaRenorm() {
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>
        計算の中の質量や電気の量を、実験で測った値に置きかえると、無限大どうしが打ち消しあって意味のある答えが残る、という「くりこみ」の図
      </title>
      <Box
        x={14}
        y={14}
        w={150}
        h={50}
        fill="#FDECEA"
        lines={["計算の中の", "質量・電気の量（∞）"]}
        fs={11.5}
      />
      <Box
        x={196}
        y={14}
        w={150}
        h={50}
        fill="#E6EBFA"
        lines={["実験で測った", "質量・電気の量"]}
        bold
      />
      <text
        x="180"
        y="45"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        {...T}
      >
        ⇄
      </text>
      <text
        x="180"
        y="84"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        fill={BLUE}
      >
        置きかえる ＝「くりこみ」
      </text>
      <Arrow x1={180} y1={92} x2={180} y2={112} />
      <Box x={60} y={116} w={240} h={32} lines={["∞ と ∞ が打ち消しあう"]} />
      <Arrow x1={180} y1={150} x2={180} y2={164} />
      <Box
        x={60}
        y={166}
        w={240}
        h={28}
        fill={YEL}
        lines={["意味のある答えが残る"]}
        bold
      />
    </svg>
  );
}

function TomonagaThree() {
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>
        1947年にラムシフトが実験で見つかり、1948年に朝永がくりこみで計算して測定と合った。朝永とシュウィンガーはくりこみで数を出し、ファインマンは図を使う方法をつくり、3人が1965年に受賞した、という図
      </title>
      <Box
        x={10}
        y={10}
        w={160}
        h={46}
        lines={["1947年 実験", "ラムシフトが見つかる"]}
        fs={12}
      />
      <Arrow x1={172} y1={33} x2={190} y2={33} />
      <Box
        x={192}
        y={10}
        w={158}
        h={46}
        fill="#E6EBFA"
        lines={["1948年 朝永が計算", "測定とよく合う"]}
        fs={12}
        bold
      />
      <line x1="10" y1="72" x2="350" y2="72" stroke="#E4E2D8" />
      <text
        x="180"
        y="92"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        {...T}
      >
        別々の道から、同じ問題を解いた3人
      </text>
      <Box
        x={10}
        y={102}
        w={104}
        h={50}
        lines={["朝永", "くりこみで数を出す"]}
        fs={11}
      />
      <Box
        x={128}
        y={102}
        w={104}
        h={50}
        lines={["シュウィンガー", "くりこみで数を出す"]}
        fs={11}
      />
      <Box
        x={246}
        y={102}
        w={104}
        h={50}
        lines={["ファインマン", "図で計算する方法"]}
        fs={11}
      />
      <Arrow x1={62} y1={154} x2={150} y2={172} />
      <Arrow x1={180} y1={154} x2={180} y2={170} />
      <Arrow x1={298} y1={154} x2={210} y2={172} />
      <text
        x="180"
        y="192"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={BLUE}
      >
        1965年 3人で受賞
      </text>
    </svg>
  );
}

function Mol({ x, y, label }: { x: number; y: number; label: string }) {
  const pts: [number, number][] = [
    [0, 0],
    [26, -14],
    [52, 0],
    [78, -14],
  ];
  return (
    <g>
      <polyline
        points={pts.map(([a, b]) => `${x + a},${y + b}`).join(" ")}
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      {pts.map(([a, b], i) => (
        <circle
          key={i}
          cx={x + a}
          cy={y + b}
          r="8"
          fill={GRAY}
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      <text x={x + 39} y={y + 30} textAnchor="middle" fontSize="12" {...T}>
        {label}
      </text>
    </g>
  );
}

function FukuiQuestion() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        2つの分子が近づいたとき、分子のどの場所で反応が起きるのかを前もって知る物差しがなかった、という図
      </title>
      <Mol x={30} y={56} label="分子A" />
      <Mol x={250} y={56} label="分子B" />
      <Arrow x1={126} y1={48} x2={160} y2={48} />
      <Arrow x1={234} y1={48} x2={200} y2={48} />
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text
        x="180"
        y="112"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        どの場所で反応する？
      </text>
      <text x="180" y="132" textAnchor="middle" fontSize="11.5" fill="#5A5D73">
        前もって見通す物差しがなかった
      </text>
    </svg>
  );
}

function Levels({
  x,
  label,
  hi,
}: {
  x: number;
  label: string;
  hi: "ho" | "lv";
}) {
  const ys = [150, 128, 106, 70, 48];
  return (
    <g>
      {ys.map((y, i) => {
        const filled = i < 3;
        const on = (hi === "ho" && i === 2) || (hi === "lv" && i === 3);
        return (
          <g key={y}>
            <line
              x1={x}
              y1={y}
              x2={x + 70}
              y2={y}
              stroke={on ? RED : INK}
              strokeWidth={on ? 4 : 2}
            />
            {filled ? (
              <>
                <circle cx={x + 26} cy={y - 6} r="4.5" fill={BLUE} />
                <circle cx={x + 44} cy={y - 6} r="4.5" fill={BLUE} />
              </>
            ) : null}
          </g>
        );
      })}
      <text
        x={x + 35}
        y="176"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        {label}
      </text>
    </g>
  );
}

function FukuiFrontier() {
  return (
    <svg viewBox="0 0 360 215" role="img" className="block h-auto w-full">
      <title>
        分子の電子の軌道のうち、電子が入っているいちばん外側の軌道と、いちばん入りやすい空いた軌道の2つ（フロンティア軌道）が反応を決める、という図
      </title>
      <text x="14" y="18" fontSize="11" fill="#5A5D73">
        ↑ エネルギーが高い
      </text>
      <Levels x={40} label="分子A" hi="ho" />
      <Levels x={250} label="分子B" hi="lv" />
      <path
        d="M114 100 Q180 60 246 70"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <polygon points="246,70 236,66 238,76" fill={RED} />
      <text
        x="180"
        y="52"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        電子がうつる
      </text>
      <text x="118" y="122" fontSize="10.5" {...T}>
        いちばん外側の
      </text>
      <text x="118" y="135" fontSize="10.5" {...T}>
        電子がいる軌道
      </text>
      <text x="246" y="92" textAnchor="end" fontSize="10.5" {...T}>
        いちばん入りやすい
      </text>
      <text x="246" y="105" textAnchor="end" fontSize="10.5" {...T}>
        空いた軌道
      </text>
      <text
        x="180"
        y="202"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        fill={BLUE}
      >
        この2つ（赤い線）＝フロンティア軌道
      </text>
    </svg>
  );
}

function FukuiTimeline() {
  return (
    <svg viewBox="0 0 360 130" role="img" className="block h-auto w-full">
      <title>
        1952年に最初の論文、1960年代の半ばに福井とホフマンが別々に軌道の対称性で反応の進み方を説明、1981年に2人で受賞、という年表の図
      </title>
      <line x1="30" y1="40" x2="330" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [50, "1952年", "最初の論文", "（あまり注目されず）"],
        [180, "1960年代半ば", "福井とホフマンが別々に", "軌道の対称性で説明"],
        [310, "1981年", "2人で", "ノーベル化学賞"],
      ].map(([x, a, b, c]) => (
        <g key={a as string}>
          <circle
            cx={x as number}
            cy="40"
            r="7"
            fill={YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={x as number}
            y="24"
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="900"
            {...T}
          >
            {a}
          </text>
          <text x={x as number} y="66" textAnchor="middle" fontSize="11" {...T}>
            {b}
          </text>
          <text x={x as number} y="82" textAnchor="middle" fontSize="11" {...T}>
            {c}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="116"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        最初の論文から受賞まで29年
      </text>
    </svg>
  );
}

const PART = ["#E4572E", "#F2B705", "#1533B8", "#3A9D5D", "#9A9DB0"];

function Seg({
  x,
  y,
  c,
  w = 22,
}: {
  x: number;
  y: number;
  c: string;
  w?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height="14"
      rx="3"
      fill={c}
      stroke={INK}
      strokeWidth="1.2"
    />
  );
}

function TonegawaQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        抗体は何億種類もあるのに、遺伝子の数はそれよりずっと少ない。少ない遺伝子からどうやって多くの抗体を作るのかがなぞだった、という図
      </title>
      <Box
        x={14}
        y={22}
        w={120}
        h={70}
        lines={["遺伝子の数", "ずっと少ない"]}
        bold
      />
      <Arrow x1={140} y1={57} x2={188} y2={57} />
      <text
        x="164"
        y="46"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <rect
        x="194"
        y="12"
        width="152"
        height="90"
        rx="8"
        fill="#FFF7E0"
        stroke={INK}
        strokeWidth="1.5"
      />
      {Array.from({ length: 40 }, (_, i) => (
        <text
          key={i}
          x={206 + (i % 10) * 14.5}
          y={32 + Math.floor(i / 10) * 15}
          fontSize="12"
          fontWeight="900"
          fill={PART[i % 5]}
        >
          Y
        </text>
      ))}
      <text
        x="270"
        y="96"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        {...T}
      >
        抗体は何億種類
      </text>
      <text
        x="180"
        y="132"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        少ない遺伝子から、どうやって？
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="11" fill="#5A5D73">
        Y の形は抗体を表す
      </text>
    </svg>
  );
}

function TonegawaParts() {
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>
        抗体の遺伝子はいくつかの部品に分かれていて、細胞が育つあいだに部品を選んで組み合わせるので、少ない部品から多くの種類ができる、という図
      </title>
      <text x="14" y="20" fontSize="12.5" fontWeight="900" {...T}>
        遺伝子の部品（グループごとに、いくつかずつある）
      </text>
      {[0, 1, 2, 3].map((i) => (
        <Seg key={`a${i}`} x={14 + i * 26} y={30} c={PART[0]} />
      ))}
      {[0, 1, 2].map((i) => (
        <Seg key={`b${i}`} x={140 + i * 26} y={30} c={PART[1]} />
      ))}
      {[0, 1, 2].map((i) => (
        <Seg key={`c${i}`} x={240 + i * 26} y={30} c={PART[2]} />
      ))}
      <Arrow x1={180} y1={54} x2={180} y2={74} />
      <text x="190" y="70" fontSize="11.5" fill={BLUE} fontWeight="900">
        1つずつ選んで、つなぐ
      </text>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <Seg x={70} y={84 + r * 26} c={PART[0]} />
          <Seg x={92} y={84 + r * 26} c={PART[1]} />
          <Seg x={114} y={84 + r * 26} c={PART[2]} />
          <Arrow x1={146} y1={91 + r * 26} x2={176} y2={91 + r * 26} />
          <text
            x="186"
            y={96 + r * 26}
            fontSize="13"
            fontWeight="900"
            fill={PART[[0, 3, 2][r]]}
          >
            Y
          </text>
          <text x="204" y={96 + r * 26} fontSize="11.5" {...T}>
            {["抗体その1", "抗体その2", "抗体その3 …"][r]}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="186"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        {...T}
      >
        部品は少なくても、組み合わせで種類が増える
      </text>
    </svg>
  );
}

function TonegawaCompare() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1976年の研究で、ネズミの胎児の細胞と、抗体を作る細胞とで、抗体の遺伝子の並び方がちがうことを示した、という図
      </title>
      <text x="14" y="22" fontSize="12.5" fontWeight="900" {...T}>
        胎児の細胞
      </text>
      <line x1="14" y1="45" x2="346" y2="45" stroke={INK} strokeWidth="2" />
      <Seg x={40} y={38} c={PART[0]} />
      <Seg x={150} y={38} c={PART[1]} />
      <Seg x={270} y={38} c={PART[2]} />
      <text x="180" y="72" textAnchor="middle" fontSize="11.5" fill="#5A5D73">
        もとの並び方
      </text>
      <text x="14" y="100" fontSize="12.5" fontWeight="900" {...T}>
        抗体を作る細胞
      </text>
      <line x1="14" y1="123" x2="346" y2="123" stroke={INK} strokeWidth="2" />
      <Seg x={147} y={116} c={PART[0]} />
      <Seg x={169} y={116} c={PART[1]} />
      <Seg x={191} y={116} c={PART[2]} />
      <text x="180" y="150" textAnchor="middle" fontSize="11.5" fill="#5A5D73">
        並び方が変わっている（組みかえ）
      </text>
      <text
        x="346"
        y="22"
        textAnchor="end"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        1976年の研究
      </text>
    </svg>
  );
}

function TanakaProblem() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        質量分析は、分子をイオンにして飛ばし、届くまでの時間で重さを調べる。たんぱく質のような大きな分子は、イオンにしようとするとこわれてしまった、という図
      </title>
      <text x="14" y="20" fontSize="12.5" fontWeight="900" {...T}>
        質量分析のしくみ
      </text>
      <Ball x={30} y={48} r={9} c={BLUE} />
      <Arrow x1={44} y1={48} x2={250} y2={48} />
      <Ball x={30} y={78} r={13} c={BLUE} />
      <Arrow x1={48} y1={78} x2={170} y2={78} />
      <rect x="300" y="32" width="10" height="62" fill={INK} />
      <text x="322" y="60" fontSize="11" {...T}>
        検
      </text>
      <text x="322" y="74" fontSize="11" {...T}>
        出
      </text>
      <text x="150" y="38" textAnchor="middle" fontSize="11" fill="#5A5D73">
        軽いイオンは早く届く
      </text>
      <text x="110" y="100" textAnchor="middle" fontSize="11" fill="#5A5D73">
        重いイオンはおそく届く
      </text>
      <line x1="14" y1="112" x2="346" y2="112" stroke="#E4E2D8" />
      <Ball x={50} y={138} r={16} c={GRAY} />
      <text x="50" y="170" textAnchor="middle" fontSize="11" {...T}>
        たんぱく質
      </text>
      <Arrow x1={78} y1={144} x2={120} y2={144} />
      <text x="99" y="134" textAnchor="middle" fontSize="10.5" {...T}>
        イオンに
      </text>
      {[
        [140, 136],
        [156, 152],
        [170, 134],
        [186, 150],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill={GRAY} stroke={INK} />
      ))}
      <text x="214" y="140" fontSize="13" fontWeight="900" fill={RED}>
        ✕ こわれてしまう
      </text>
      <text x="214" y="158" fontSize="11" fill="#5A5D73">
        重さが測れなかった
      </text>
    </svg>
  );
}

function TanakaMatrix() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        試料にコバルトの細かい粉とグリセリンを混ぜ、そこにレーザーを当てると、混ぜものがエネルギーを受け止めて、大きな分子がこわれずにイオンになる、という図
      </title>
      <rect
        x="40"
        y="120"
        width="130"
        height="34"
        rx="6"
        fill="#E6EBFA"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[52, 70, 92, 112, 134, 152].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 144 : 132} r="3" fill={INK} />
      ))}
      <Ball x={82} y={137} r={9} c={GRAY} />
      <Ball x={124} y={137} r={9} c={GRAY} />
      <text x="105" y="172" textAnchor="middle" fontSize="11.5" {...T}>
        試料＋混ぜもの
      </text>
      <text x="105" y="186" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        （コバルトの粉とグリセリン）
      </text>
      <path d="M16 18 L92 116" stroke={RED} strokeWidth="4" />
      <text x="20" y="14" fontSize="12" fontWeight="900" fill={RED}>
        レーザー
      </text>
      <Arrow x1={124} y1={116} x2={196} y2={56} />
      <Ball x={214} y={44} r={14} c={GRAY} t="＋" />
      <text x="236" y="40" fontSize="12.5" fontWeight="900" {...T}>
        こわれずに
      </text>
      <text x="236" y="57" fontSize="12.5" fontWeight="900" {...T}>
        イオンになって飛ぶ
      </text>
      <text x="196" y="112" fontSize="11.5" fill={BLUE} fontWeight="900">
        混ぜものが、レーザーの
      </text>
      <text x="196" y="128" fontSize="11.5" fill={BLUE} fontWeight="900">
        エネルギーを受け止める
      </text>
    </svg>
  );
}

function TanakaTimeline() {
  const ev: [number, string, string, string][] = [
    [34, "1984年10月", "開発を", "はじめる"],
    [112, "1985年2月", "こわさずに", "イオンに成功"],
    [190, "1987〜88年", "学会で発表", "論文・製品に"],
    [320, "2002年", "ノーベル", "化学賞"],
  ];
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1984年10月に開発をはじめ、1985年2月に成功、1987年に学会で発表、1988年に論文と製品、2002年にノーベル化学賞、という年表の図
      </title>
      <line x1="20" y1="44" x2="340" y2="44" stroke={INK} strokeWidth="2" />
      {ev.map(([x, a, b, c]) => (
        <g key={a}>
          <circle
            cx={x}
            cy="44"
            r="7"
            fill={YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={x}
            y="28"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {a}
          </text>
          <text x={x} y="68" textAnchor="middle" fontSize="10.5" {...T}>
            {b}
          </text>
          <text x={x} y="82" textAnchor="middle" fontSize="10.5" {...T}>
            {c}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="108"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        5人のチームの発見から、受賞まで17年
      </text>
    </svg>
  );
}

function Chain({ y, hole }: { y: number; hole?: number }) {
  const xs = [30, 80, 130, 180, 230, 280, 330];
  return (
    <g>
      {xs.slice(0, -1).map((x, i) => (
        <g key={x} stroke={INK} strokeWidth="2">
          <line x1={x + 9} y1={y} x2={x + 41} y2={y} />
          {i % 2 === 0 ? (
            <line x1={x + 9} y1={y - 6} x2={x + 41} y2={y - 6} />
          ) : null}
        </g>
      ))}
      {xs.map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="9"
          fill={hole === i ? "#fff" : GRAY}
          stroke={hole === i ? RED : INK}
          strokeWidth={hole === i ? 2.5 : 1.5}
          strokeDasharray={hole === i ? "3 3" : undefined}
        />
      ))}
    </g>
  );
}

function ShirakawaCommon() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        電線は、電気を通す銅線のまわりを、電気を通さないプラスチックでおおっている。プラスチックは電気を通さないと教えられてきた、という図
      </title>
      <rect
        x="40"
        y="40"
        width="230"
        height="44"
        rx="22"
        fill="#E6EBFA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="20"
        y="54"
        width="290"
        height="16"
        rx="4"
        fill="#C98A3B"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="320" y="66" fontSize="11.5" {...T}>
        銅線
      </text>
      <text x="155" y="30" textAnchor="middle" fontSize="12" {...T}>
        まわりはプラスチック（電気を通さない）
      </text>
      <text x="165" y="102" textAnchor="middle" fontSize="11.5" fill="#5A5D73">
        銅は電気を通す
      </text>
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        「プラスチックは電気を通さない」
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="11.5" fill="#5A5D73">
        そう教えられてきた
      </text>
    </svg>
  );
}

function ShirakawaChain() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        電気を通すポリマーの2つの条件。炭素のあいだの結合が、1本と2本で交互に並んでいること。そしてドーピングで電子を取りのぞくか、加えること、という図
      </title>
      <text x="14" y="20" fontSize="12.5" fontWeight="900" {...T}>
        条件1　結合が、1本・2本・1本・2本…と交互
      </text>
      <Chain y={52} />
      <text x="180" y="80" textAnchor="middle" fontSize="11" fill="#5A5D73">
        丸は炭素の原子。長い鎖の一部
      </text>
      <line x1="14" y1="92" x2="346" y2="92" stroke="#E4E2D8" />
      <text x="14" y="114" fontSize="12.5" fontWeight="900" {...T}>
        条件2　ドーピング（電子を取りのぞく、または加える）
      </text>
      <Chain y={146} hole={3} />
      <text
        x="180"
        y="178"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        電子がぬけた「穴」ができる
      </text>
    </svg>
  );
}

function ShirakawaMove() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        ドーピングでできた穴や余分な電子が、分子の鎖にそって動けるので、電気が流れる。帯電防止、電磁波のシールド、スマート窓、発光ダイオード、太陽電池、表示画面などに使われる、という図
      </title>
      <Chain y={34} hole={2} />
      <Arrow x1={140} y1={58} x2={250} y2={58} />
      <text
        x="195"
        y="76"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        穴が鎖にそって動く ＝ 電気が流れる
      </text>
      <line x1="14" y1="90" x2="346" y2="90" stroke="#E4E2D8" />
      <text x="14" y="110" fontSize="12" fontWeight="900" {...T}>
        使われているところ（ノーベル財団の発表より）
      </text>
      {[
        "フィルムの帯電防止",
        "画面の電磁波シールド",
        "スマート窓",
        "発光ダイオード",
        "太陽電池",
        "表示画面",
      ].map((t, i) => (
        <Box
          key={t}
          x={14 + (i % 3) * 112}
          y={118 + Math.floor(i / 3) * 26}
          w={106}
          h={22}
          lines={[t]}
          fs={10.5}
          fill="#F3F5FD"
        />
      ))}
    </svg>
  );
}

function KoshibaNeutrino() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        太陽の核融合で生まれたニュートリノは、物質とほとんど反応せず、地球も人の体も通りぬけてしまうので、つかまえるのがむずかしい、という図
      </title>
      <circle
        cx="44"
        cy="70"
        r="30"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="44"
        y="74"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        太陽
      </text>
      <text x="44" y="118" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        核融合で生まれる
      </text>
      <circle
        cx="262"
        cy="70"
        r="40"
        fill="#E6EBFA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="262"
        y="74"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        地球
      </text>
      {[52, 70, 88].map((y) => (
        <g key={y}>
          <line
            x1="78"
            y1={y}
            x2="346"
            y2={y}
            stroke={RED}
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />
          <polygon points={`346,${y} 338,${y - 4} 338,${y + 4}`} fill={RED} />
        </g>
      ))}
      <text
        x="150"
        y="40"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        ニュートリノ
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        ほとんど何とも反応せず、通りぬける
      </text>
      <text x="180" y="158" textAnchor="middle" fontSize="11" fill="#5A5D73">
        毎秒、何兆個もが私たちの体を通りぬけている
      </text>
    </svg>
  );
}

function KoshibaTank() {
  const dots: [number, number][] = [];
  for (let i = 0; i < 7; i++) {
    dots.push([96 + i * 28, 44], [96 + i * 28, 156]);
  }
  for (let i = 1; i < 4; i++) {
    dots.push([84, 44 + i * 28], [276, 44 + i * 28]);
  }
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>
        カミオカンデは鉱山の中の大きな水のタンクで、内がわは光電子増倍管でおおわれている。ニュートリノがまれに水の中で反応して出す光を、光電子増倍管がとらえる、という図
      </title>
      <rect x="0" y="0" width="360" height="200" fill="#D9D6C8" />
      <text x="10" y="18" fontSize="11.5" fontWeight="900" {...T}>
        鉱山の中（地下）
      </text>
      <rect
        x="76"
        y="36"
        width="208"
        height="128"
        rx="10"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="2"
      />
      {dots.map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="5.5"
          fill={YEL}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        水のタンク
      </text>
      <line
        x1="10"
        y1="60"
        x2="170"
        y2="100"
        stroke={RED}
        strokeWidth="1.8"
        strokeDasharray="6 5"
      />
      <text x="14" y="50" fontSize="11" fontWeight="900" fill={RED}>
        ニュートリノ
      </text>
      <polygon
        points="170,100 232,84 232,122"
        fill="#FFF7B0"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <circle cx="170" cy="100" r="4" fill={RED} />
      <text x="204" y="72" fontSize="10.5" fontWeight="900" {...T}>
        光
      </text>
      <text x="290" y="60" fontSize="10.5" {...T}>
        光電子
      </text>
      <text x="290" y="74" fontSize="10.5" {...T}>
        増倍管が
      </text>
      <text x="290" y="88" fontSize="10.5" {...T}>
        光を記録
      </text>
      <text
        x="180"
        y="188"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        光の向きから、どこから来たかがわかる
      </text>
    </svg>
  );
}

function KoshibaSn() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1987年2月23日、約17万光年はなれた超新星 SN 1987A
        からのニュートリノが地球に届き、検出器を通りぬけた約1京個のうち12個をカミオカンデがつかまえた、という図
      </title>
      <rect x="0" y="0" width="360" height="110" fill="#15172B" />
      <polygon
        points="40,30 46,48 64,54 46,60 40,78 34,60 16,54 34,48"
        fill={YEL}
      />
      <text
        x="8"
        y="96"
        textAnchor="start"
        fontSize="11"
        fill="#fff"
        fontWeight="900"
      >
        超新星 SN 1987A
      </text>
      <line
        x1="68"
        y1="54"
        x2="286"
        y2="54"
        stroke={RED}
        strokeWidth="1.8"
        strokeDasharray="6 5"
      />
      <polygon points="286,54 278,50 278,58" fill={RED} />
      <text x="176" y="42" textAnchor="middle" fontSize="11.5" fill="#fff">
        約17万光年
      </text>
      <circle
        cx="316"
        cy="54"
        r="22"
        fill="#CFE3F7"
        stroke="#fff"
        strokeWidth="1.5"
      />
      <text
        x="316"
        y="58"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        地球
      </text>
      <text x="176" y="74" textAnchor="middle" fontSize="11" fill="#fff">
        1987年2月23日に届く
      </text>
      <Box
        x={14}
        y={122}
        w={150}
        h={40}
        lines={["検出器を通りぬけた数", "約1京個（10の16乗）"]}
        fs={11}
      />
      <Arrow x1={168} y1={142} x2={196} y2={142} />
      <Box
        x={200}
        y={122}
        w={146}
        h={40}
        fill={YEL}
        lines={["つかまえた数", "12個"]}
        bold
        fs={12}
      />
    </svg>
  );
}

function EsakiWall() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        ボールはかべをこえられずにはね返るが、波としてふるまう電子は、うすいかべならすりぬけることがある、という図
      </title>
      <text x="8" y="16" fontSize="12" fontWeight="900" {...T}>
        ふつうのボール
      </text>
      <rect
        x="170"
        y="24"
        width="20"
        height="56"
        fill={GRAY}
        stroke={INK}
        strokeWidth="1.5"
      />
      <Ball x={60} y={62} r={12} c={RED} />
      <Arrow x1={78} y1={62} x2={160} y2={62} />
      <path
        d="M160 50 Q120 30 90 44"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text x="270" y="58" textAnchor="middle" fontSize="12" {...T}>
        こえられない
      </text>
      <text x="270" y="74" textAnchor="middle" fontSize="11" fill="#5A5D73">
        （はね返る）
      </text>
      <line x1="0" y1="94" x2="360" y2="94" stroke="#D9D6C8" />
      <text x="8" y="112" fontSize="12" fontWeight="900" {...T}>
        電子（波としてふるまう）
      </text>
      <rect
        x="170"
        y="120"
        width="20"
        height="56"
        fill={GRAY}
        stroke={INK}
        strokeWidth="1.5"
      />
      <path
        d="M20 150 q10 -24 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 q5 -12 10 -12"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.2"
      />
      <path
        d="M190 150 q10 -8 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.2"
        opacity="0.6"
      />
      <Arrow x1={276} y1={150} x2={300} y2={150} />
      <text
        x="300"
        y="130"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        すりぬける
      </text>
      <text x="180" y="188" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        うすいかべ
      </text>
    </svg>
  );
}

function EsakiDiode() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        江崎が半導体の中でトンネル効果を確かめ、それを使った部品「トンネルダイオード（エサキダイオード）」が生まれた、という図
      </title>
      <Box
        x={10}
        y={14}
        w={104}
        h={56}
        lines={["半導体で", "ごくうすい", "かべをつくる"]}
        fs={11.5}
      />
      <Arrow x1={118} y1={42} x2={136} y2={42} />
      <Box
        x={140}
        y={14}
        w={96}
        h={56}
        lines={["電子が", "すりぬける", "（トンネル効果）"]}
        fs={11.5}
      />
      <Arrow x1={240} y1={42} x2={258} y2={42} />
      <Box
        x={262}
        y={14}
        w={90}
        h={56}
        fill={YEL}
        lines={["トンネル", "ダイオード"]}
        bold
        fs={12}
      />
      <line x1="60" y1="112" x2="300" y2="112" stroke={INK} strokeWidth="1.8" />
      <polygon
        points="160,96 160,128 192,112"
        fill={BLUE}
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="192" y1="96" x2="192" y2="128" stroke={INK} strokeWidth="2.5" />
      <text x="180" y="146" textAnchor="middle" fontSize="11" fill="#5A5D73">
        回路図でのダイオードの記号
      </text>
    </svg>
  );
}

function EsakiThree() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1973年のノーベル物理学賞は、半分を江崎とジェーバーが分け（4分の1ずつ）、のこり半分をジョセフソンが受けた、という図
      </title>
      <Box
        x={8}
        y={12}
        w={108}
        h={64}
        fill={YEL}
        lines={["江崎玲於奈", "半導体の", "トンネル効果"]}
        fs={11.5}
      />
      <Box
        x={126}
        y={12}
        w={108}
        h={64}
        lines={["ジェーバー", "超伝導体の", "トンネル効果"]}
        fs={11.5}
      />
      <Box
        x={244}
        y={12}
        w={108}
        h={64}
        lines={["ジョセフソン", "超伝導体を流れる", "電流の理論"]}
        fs={11}
      />
      <rect
        x="8"
        y="100"
        width="86"
        height="30"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="94"
        y="100"
        width="86"
        height="30"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="180"
        y="100"
        width="172"
        height="30"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="51"
        y="120"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        4分の1
      </text>
      <text x="137" y="120" textAnchor="middle" fontSize="12" {...T}>
        4分の1
      </text>
      <text x="266" y="120" textAnchor="middle" fontSize="12" {...T}>
        2分の1
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="11" fill="#5A5D73">
        1973年 ノーベル物理学賞の分け方
      </text>
    </svg>
  );
}

const GREEN = "#3A9D5D";

function ShimomuraJelly() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        オワンクラゲの光る器官から、青く光るたんぱく質と、紫外線をあてると緑に光るたんぱく質（GFP）の2つが見つかった、という図
      </title>
      <path
        d="M20 86 Q70 10 120 86 Z"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <path
        d="M32 86 v26 M52 86 v34 M70 86 v38 M88 86 v34 M108 86 v26"
        stroke={INK}
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M22 86 H118" stroke={GREEN} strokeWidth="4" />
      <text
        x="70"
        y="146"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        オワンクラゲ
      </text>
      <text x="70" y="162" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        光る器官をもつ
      </text>
      <Arrow x1={130} y1={60} x2={166} y2={40} />
      <Arrow x1={130} y1={90} x2={166} y2={116} />
      <Box
        x={170}
        y={14}
        w={182}
        h={52}
        fill="#CFE3F7"
        lines={["1つめのたんぱく質", "青く光る"]}
        fs={11.5}
      />
      <Box
        x={170}
        y={92}
        w={182}
        h={66}
        fill="#CDEBD6"
        lines={[
          "2つめのたんぱく質（GFP）",
          "自分では光らないが、",
          "紫外線をあてると緑に光る",
        ]}
        fs={11}
      />
    </svg>
  );
}

function ShimomuraTag() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        調べたいたんぱく質に GFP
        を目印としてつなぐと、細胞の中でそのたんぱく質がある場所が緑に光って見える、という図
      </title>
      <Ball x={36} y={46} r={18} c={GRAY} />
      <text x="36" y="84" textAnchor="middle" fontSize="10.5" {...T}>
        調べたいもの
      </text>
      <text
        x="70"
        y="52"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        {...T}
      >
        ＋
      </text>
      <Ball x={104} y={46} r={14} c={GREEN} />
      <text x="104" y="84" textAnchor="middle" fontSize="10.5" {...T}>
        GFP（目印）
      </text>
      <Arrow x1={130} y1={46} x2={164} y2={46} />
      <ellipse
        cx="262"
        cy="70"
        rx="88"
        ry="58"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="232"
        cy="62"
        r="20"
        fill="#EFEDE4"
        stroke={INK}
        strokeWidth="1.2"
      />
      <g>
        <circle
          cx="286"
          cy="50"
          r="9"
          fill={GRAY}
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle
          cx="298"
          cy="44"
          r="7"
          fill={GREEN}
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle
          cx="300"
          cy="92"
          r="9"
          fill={GRAY}
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle
          cx="312"
          cy="86"
          r="7"
          fill={GREEN}
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle
          cx="262"
          cy="104"
          r="9"
          fill={GRAY}
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle
          cx="274"
          cy="98"
          r="7"
          fill={GREEN}
          stroke={INK}
          strokeWidth="1.2"
        />
      </g>
      <text x="180" y="150" textAnchor="middle" fontSize="11" fill="#5A5D73">
        細胞の中で、どこにあるかが緑に光って見える
      </text>
    </svg>
  );
}

function NambuPencil() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        たとえ：先を下にして立てたえんぴつは、どの向きにもたおれることができるが、たおれると1つの向きだけがえらばれる、という図
      </title>
      <text
        x="90"
        y="16"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        立っているとき
      </text>
      <ellipse
        cx="90"
        cy="128"
        rx="62"
        ry="14"
        fill="#EFEDE4"
        stroke={INK}
        strokeWidth="1.2"
      />
      <polygon
        points="84,40 96,40 96,112 90,126 84,112"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <g stroke={GRAY} strokeWidth="1.4" strokeDasharray="4 4">
        <line x1="90" y1="128" x2="40" y2="122" />
        <line x1="90" y1="128" x2="140" y2="122" />
        <line x1="90" y1="128" x2="62" y2="138" />
        <line x1="90" y1="128" x2="118" y2="138" />
      </g>
      <text x="90" y="160" textAnchor="middle" fontSize="11" fill="#5A5D73">
        どの向きも同じ（対称）
      </text>
      <Arrow x1={166} y1={90} x2={196} y2={90} />
      <text
        x="270"
        y="16"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        たおれたあと
      </text>
      <ellipse
        cx="270"
        cy="128"
        rx="62"
        ry="14"
        fill="#EFEDE4"
        stroke={INK}
        strokeWidth="1.2"
      />
      <polygon
        points="258,122 264,132 326,118 322,108 266,118"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="160"
        textAnchor="middle"
        fontSize="11"
        fill={RED}
        fontWeight="900"
      >
        1つの向きがえらばれる
      </text>
    </svg>
  );
}

function NambuSuper() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1957年の超伝導の理論を手がかりに、南部が1960年から1961年に、対称性の自発的な破れの考えを素粒子の世界にあてはめた、という図
      </title>
      <Box
        x={8}
        y={20}
        w={132}
        h={64}
        fill="#CFE3F7"
        lines={["1957年", "超伝導の理論", "（BCS理論）"]}
        fs={11.5}
      />
      <Arrow x1={144} y1={52} x2={196} y2={52} />
      <text x="170" y="40" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        手がかり
      </text>
      <Box
        x={200}
        y={20}
        w={152}
        h={64}
        fill={YEL}
        lines={["1960〜1961年 南部", "素粒子の世界に", "あてはめる"]}
        bold
        fs={11.5}
      />
      <text x="180" y="108" textAnchor="middle" fontSize="11" fill="#5A5D73">
        金属の中の電子の話から、素粒子の話へ
      </text>
    </svg>
  );
}

function NambuShare() {
  return (
    <svg viewBox="0 0 360 130" role="img" className="block h-auto w-full">
      <title>
        2008年のノーベル物理学賞は、半分を南部が、のこり半分を小林と益川が4分の1ずつ受けた、という図
      </title>
      <Box
        x={8}
        y={10}
        w={170}
        h={50}
        fill={YEL}
        lines={["南部陽一郎", "対称性の自発的な破れ"]}
        fs={11.5}
      />
      <Box
        x={182}
        y={10}
        w={170}
        h={50}
        lines={["小林誠・益川敏英", "クォークは3世代以上と予言"]}
        fs={11}
      />
      <rect
        x="8"
        y="76"
        width="172"
        height="26"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="180"
        y="76"
        width="86"
        height="26"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="266"
        y="76"
        width="86"
        height="26"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="94"
        y="94"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        2分の1
      </text>
      <text x="223" y="94" textAnchor="middle" fontSize="12" {...T}>
        4分の1
      </text>
      <text x="309" y="94" textAnchor="middle" fontSize="12" {...T}>
        4分の1
      </text>
      <text x="180" y="122" textAnchor="middle" fontSize="11" fill="#5A5D73">
        2008年 ノーベル物理学賞の分け方
      </text>
    </svg>
  );
}

function MaskawaBalance() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        宇宙のはじまりに、反物質100億個につき物質が1個だけ多かった。そのわずかな差が、いまの世界をつくる物質としてのこった、という図
      </title>
      <Box
        x={8}
        y={14}
        w={150}
        h={54}
        fill="#CFE3F7"
        lines={["反物質", "100億個"]}
        fs={12}
      />
      <Box
        x={8}
        y={78}
        w={150}
        h={54}
        fill={YEL}
        lines={["物質", "100億個 ＋ 1個"]}
        bold
        fs={12}
      />
      <Arrow x1={164} y1={74} x2={206} y2={74} />
      <text x="191" y="62" textAnchor="middle" fontSize="9.5" fill="#5A5D73">
        打ち消しあう
      </text>
      <Ball x={250} y={74} r={16} c={RED} t="1" />
      <text
        x="310"
        y="70"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        のこった
      </text>
      <text
        x="310"
        y="86"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        物質
      </text>
      <text x="270" y="122" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        このわずかな差が、いまの世界に
      </text>
    </svg>
  );
}

function MaskawaSix() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        クォークが3つの家族（世代）、あわせて6種類あれば、対称性の破れを説明できる、という図
      </title>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={24 + i * 108}
            y={12}
            width={96}
            height={100}
            rx="8"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={72 + i * 108}
            y={30}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {`${i + 1}つめの家族`}
          </text>
          <Ball x={72 + i * 108} y={56} r={13} c={BLUE} />
          <Ball x={72 + i * 108} y={90} r={13} c={BLUE} />
        </g>
      ))}
      <text x="180" y="134" textAnchor="middle" fontSize="11.5" {...T}>
        クォークが6種類あれば、説明できる
      </text>
    </svg>
  );
}

function MaskawaCheck() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1972年の小林と益川の予言が、2001年にアメリカの BaBar と日本の Belle
        という2つの検出器で、べつべつに確かめられた、という図
      </title>
      <Box
        x={8}
        y={30}
        w={110}
        h={56}
        fill={YEL}
        lines={["1972年", "小林・益川の", "理論"]}
        bold
        fs={11.5}
      />
      <Arrow x1={122} y1={48} x2={176} y2={30} />
      <Arrow x1={122} y1={68} x2={176} y2={90} />
      <Box
        x={180}
        y={8}
        w={172}
        h={44}
        lines={["2001年 BaBar", "（アメリカ・スタンフォード）"]}
        fs={11}
      />
      <Box
        x={180}
        y={68}
        w={172}
        h={44}
        lines={["2001年 Belle", "（日本・つくば）"]}
        fs={11}
      />
    </svg>
  );
}

function Chiral({ x, flip }: { x: number; flip?: boolean }) {
  const d = flip ? -1 : 1;
  return (
    <g>
      <line x1={x} y1={70} x2={x} y2={36} stroke={INK} strokeWidth="2" />
      <line
        x1={x}
        y1={70}
        x2={x - 30 * d}
        y2={92}
        stroke={INK}
        strokeWidth="2"
      />
      <line
        x1={x}
        y1={70}
        x2={x + 30 * d}
        y2={92}
        stroke={INK}
        strokeWidth="2"
      />
      <line
        x1={x}
        y1={70}
        x2={x + 8 * d}
        y2={104}
        stroke={INK}
        strokeWidth="2"
      />
      <Ball x={x} y={70} r={12} c={GRAY} />
      <Ball x={x} y={34} r={9} c={RED} />
      <Ball x={x - 30 * d} y={92} r={9} c={BLUE} />
      <Ball x={x + 30 * d} y={92} r={9} c={YEL} />
      <Ball x={x + 8 * d} y={106} r={9} c={GREEN} />
    </g>
  );
}

function NoyoriMirror() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        右手と左手のように、鏡にうつした形どうしで、重ねあわせることができない2つの分子がある、という図
      </title>
      <Chiral x={100} />
      <Chiral x={260} flip />
      <line
        x1="180"
        y1="14"
        x2="180"
        y2="124"
        stroke={INK}
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
      <text x="180" y="12" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        鏡
      </text>
      <text
        x="100"
        y="140"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        左手の形
      </text>
      <text
        x="260"
        y="140"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        右手の形
      </text>
      <text x="180" y="156" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        部品は同じでも、重ねあわせられない
      </text>
    </svg>
  );
}

function NoyoriCatalyst() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        ふつうに作ると2つの形がまざってできるが、片方の形をした触媒を使うと、ほしい形だけを作ることができる、という図
      </title>
      <Box
        x={8}
        y={10}
        w={96}
        h={44}
        lines={["ふつうに", "作ると"]}
        fs={11.5}
      />
      <Arrow x1={108} y1={32} x2={150} y2={32} />
      <Box
        x={154}
        y={10}
        w={198}
        h={44}
        lines={["左手の形と右手の形が", "まざってできる"]}
        fs={11.5}
      />
      <Box
        x={8}
        y={78}
        w={96}
        h={56}
        fill={YEL}
        lines={["片方の形の", "触媒を", "使うと"]}
        bold
        fs={11.5}
      />
      <Arrow x1={108} y1={106} x2={150} y2={106} />
      <Box
        x={154}
        y={78}
        w={198}
        h={56}
        fill="#CDEBD6"
        lines={["ほしい形だけができる", "触媒1個で、数百万個"]}
        fs={11.5}
      />
    </svg>
  );
}

function NoyoriShare() {
  return (
    <svg viewBox="0 0 360 130" role="img" className="block h-auto w-full">
      <title>
        2001年のノーベル化学賞は、半分をノールズと野依が分け（4分の1ずつ）、のこり半分をシャープレスが受けた、という図
      </title>
      <Box
        x={8}
        y={10}
        w={108}
        h={50}
        lines={["ノールズ", "水素を足す反応"]}
        fs={11}
      />
      <Box
        x={126}
        y={10}
        w={108}
        h={50}
        fill={YEL}
        lines={["野依良治", "水素を足す反応"]}
        fs={11}
      />
      <Box
        x={244}
        y={10}
        w={108}
        h={50}
        lines={["シャープレス", "酸化の反応"]}
        fs={11}
      />
      <rect
        x="8"
        y="76"
        width="86"
        height="26"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="94"
        y="76"
        width="86"
        height="26"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="180"
        y="76"
        width="172"
        height="26"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="51" y="94" textAnchor="middle" fontSize="12" {...T}>
        4分の1
      </text>
      <text
        x="137"
        y="94"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        4分の1
      </text>
      <text x="266" y="94" textAnchor="middle" fontSize="12" {...T}>
        2分の1
      </text>
      <text x="180" y="122" textAnchor="middle" fontSize="11" fill="#5A5D73">
        2001年 ノーベル化学賞の分け方
      </text>
    </svg>
  );
}

function YamanakaClock() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        受精卵の細胞は、成長とともにいろいろな細胞に分かれていく。いちど分かれた細胞は、もとにはもどらないと考えられていた、という図
      </title>
      <Ball x={40} y={64} r={20} c={YEL} />
      <text x="40" y="104" textAnchor="middle" fontSize="11" {...T}>
        受精卵
      </text>
      <Arrow x1={66} y1={56} x2={196} y2={30} />
      <Arrow x1={66} y1={64} x2={196} y2={64} />
      <Arrow x1={66} y1={72} x2={196} y2={98} />
      <Box x={200} y={12} w={96} h={30} lines={["皮ふの細胞"]} fs={11.5} />
      <Box x={200} y={49} w={96} h={30} lines={["神経の細胞"]} fs={11.5} />
      <Box x={200} y={86} w={96} h={30} lines={["筋肉の細胞"]} fs={11.5} />
      <path
        d="M300 126 Q180 150 60 126"
        fill="none"
        stroke={RED}
        strokeWidth="1.8"
        strokeDasharray="5 5"
      />
      <polygon points="60,126 70,122 68,132" fill={RED} />
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        もどれない？
      </text>
    </svg>
  );
}

function YamanakaFour() {
  return (
    <svg viewBox="0 0 360 140" role="img" className="block h-auto w-full">
      <title>
        マウスの皮ふの細胞に4つの遺伝子を入れると、いろいろな細胞になれる
        iPS細胞ができた、という図
      </title>
      <Box
        x={8}
        y={34}
        w={92}
        h={52}
        lines={["皮ふの細胞", "（マウス）"]}
        fs={11.5}
      />
      <text
        x="118"
        y="66"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        {...T}
      >
        ＋
      </text>
      {[0, 1, 2, 3].map((i) => (
        <Ball
          key={i}
          x={146 + (i % 2) * 28}
          y={46 + Math.floor(i / 2) * 28}
          r={11}
          c={[RED, BLUE, GREEN, YEL][i]}
        />
      ))}
      <text x="160" y="104" textAnchor="middle" fontSize="11" {...T}>
        4つの遺伝子
      </text>
      <Arrow x1={200} y1={60} x2={232} y2={60} />
      <Box
        x={236}
        y={30}
        w={116}
        h={60}
        fill={YEL}
        lines={["iPS細胞", "いろいろな細胞に", "なれる"]}
        bold
        fs={11.5}
      />
      <text x="180" y="130" textAnchor="middle" fontSize="11" fill="#5A5D73">
        2006年に発表（翌年、ヒトの細胞でも成功）
      </text>
    </svg>
  );
}

function YamanakaUse() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        患者の細胞からiPS細胞をつくり、病気の原因をさぐったり、薬をさがしたり、再生医療に使ったりする、という図
      </title>
      <Box x={8} y={50} w={84} h={48} lines={["患者の", "細胞"]} fs={11.5} />
      <Arrow x1={96} y1={74} x2={116} y2={74} />
      <Box
        x={120}
        y={50}
        w={84}
        h={48}
        fill={YEL}
        lines={["iPS細胞"]}
        bold
        fs={12}
      />
      <Arrow x1={208} y1={64} x2={232} y2={30} />
      <Arrow x1={208} y1={74} x2={232} y2={74} />
      <Arrow x1={208} y1={84} x2={232} y2={118} />
      <Box
        x={236}
        y={8}
        w={116}
        h={38}
        lines={["病気の原因をさぐる"]}
        fs={11}
      />
      <Box x={236} y={55} w={116} h={38} lines={["薬をさがす"]} fs={11} />
      <Box x={236} y={102} w={116} h={38} lines={["再生医療"]} fs={11} />
    </svg>
  );
}

function CouplingMeet() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        ふだんは反応しにくい2つの炭素原子が、パラジウム原子の上で出会い、近づくことでつながる、という図
      </title>
      <text
        x="62"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        はなれたまま
      </text>
      <Ball x={34} y={52} r={15} c={GRAY} t="C" />
      <Ball x={92} y={52} r={15} c={GRAY} t="C" />
      <text x="62" y="92" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        反応しにくい
      </text>
      <Arrow x1={124} y1={52} x2={150} y2={52} />
      <text
        x="208"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        パラジウムの上で出会う
      </text>
      <Ball x={208} y={74} r={22} c={YEL} t="Pd" />
      <Ball x={186} y={44} r={14} c={GRAY} t="C" />
      <Ball x={230} y={44} r={14} c={GRAY} t="C" />
      <Arrow x1={262} y1={52} x2={288} y2={52} />
      <line x1="308" y1="52" x2="338" y2="52" stroke={INK} strokeWidth="4" />
      <Ball x={306} y={52} r={14} c={GRAY} t="C" />
      <Ball x={340} y={52} r={14} c={GRAY} t="C" />
      <text
        x="323"
        y="92"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        つながる
      </text>
      <text x="180" y="136" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        パラジウム（Pd）は反応を助けるが、できあがったものには入らない
      </text>
    </svg>
  );
}

function CouplingThree() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        ヘックが1960年代の末にパラジウムの研究を始め、根岸が1977年に亜鉛を、鈴木が1979年にホウ素を使いはじめた。3人が3分の1ずつ受賞した、という図
      </title>
      <Box
        x={8}
        y={12}
        w={108}
        h={70}
        lines={["ヘック", "1960年代の末", "パラジウムの", "研究を始める"]}
        fs={11}
      />
      <Box
        x={126}
        y={12}
        w={108}
        h={70}
        lines={["根岸英一", "1977年", "亜鉛を使う"]}
        fs={11.5}
      />
      <Box
        x={244}
        y={12}
        w={108}
        h={70}
        lines={["鈴木章", "1979年", "ホウ素を使う"]}
        fs={11.5}
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={8 + i * 114.7}
            y={100}
            width={114.7}
            height={26}
            fill="#fff"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={65 + i * 114.7}
            y={118}
            textAnchor="middle"
            fontSize="12"
            {...T}
          >
            3分の1
          </text>
        </g>
      ))}
      <text x="180" y="144" textAnchor="middle" fontSize="11" fill="#5A5D73">
        2010年 ノーベル化学賞の分け方
      </text>
    </svg>
  );
}

function CouplingUse() {
  return (
    <svg viewBox="0 0 360 130" role="img" className="block h-auto w-full">
      <title>
        炭素をつなぐ反応が、薬、農作物を守る薬、うすいディスプレイの材料などに使われている、という図
      </title>
      <Box
        x={110}
        y={8}
        w={140}
        h={36}
        fill={YEL}
        lines={["炭素をつなぐ反応"]}
        bold
        fs={12}
      />
      <Arrow x1={150} y1={46} x2={70} y2={76} />
      <Arrow x1={180} y1={46} x2={180} y2={76} />
      <Arrow x1={210} y1={46} x2={290} y2={76} />
      <Box x={8} y={80} w={108} h={42} lines={["薬"]} fs={12} />
      <Box
        x={126}
        y={80}
        w={108}
        h={42}
        lines={["作物をカビから", "守る薬"]}
        fs={11}
      />
      <Box
        x={244}
        y={80}
        w={108}
        h={42}
        lines={["光る材料", "（うすい画面）"]}
        fs={11}
      />
    </svg>
  );
}

function OhsumiRecycle() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        細胞は、自分の中のたんぱく質を分解してアミノ酸にもどし、それを材料に新しいたんぱく質をつくる。細胞の中のリサイクル、という図
      </title>
      <Box
        x={8}
        y={50}
        w={104}
        h={50}
        lines={["細胞の中の", "たんぱく質"]}
        fs={11.5}
      />
      <Arrow x1={116} y1={66} x2={140} y2={50} />
      <Box
        x={144}
        y={12}
        w={80}
        h={44}
        fill={YEL}
        lines={["分解する"]}
        bold
        fs={12}
      />
      <Arrow x1={228} y1={40} x2={250} y2={62} />
      <Box
        x={248}
        y={50}
        w={104}
        h={50}
        fill="#CDEBD6"
        lines={["アミノ酸", "（材料）"]}
        fs={11.5}
      />
      <path
        d="M300 104 Q180 150 62 104"
        fill="none"
        stroke={INK}
        strokeWidth="1.8"
      />
      <polygon points="62,104 73,103 68,113" fill={INK} />
      <text
        x="180"
        y="146"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        新しいたんぱく質をつくる
      </text>
    </svg>
  );
}

function OhsumiVacuole() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        栄養がなくなった酵母の細胞では、細胞質の一部が膜に包まれて液胞に運ばれる。分解する酵素がない酵母では、液胞の中に粒がたまって動き回るのが見えた、という図
      </title>
      <text
        x="90"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        ふつうのとき
      </text>
      <ellipse
        cx="90"
        cy="82"
        rx="74"
        ry="54"
        fill="#FDF3CF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="104"
        cy="84"
        r="28"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="104" y="88" textAnchor="middle" fontSize="11" {...T}>
        液胞
      </text>
      <text x="90" y="152" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        酵母の細胞
      </text>
      <Arrow x1={170} y1={82} x2={192} y2={82} />
      <text
        x="270"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        栄養がなくなると
      </text>
      <ellipse
        cx="270"
        cy="82"
        rx="74"
        ry="54"
        fill="#FDF3CF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="284"
        cy="84"
        r="34"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[
        [272, 72],
        [292, 68],
        [300, 90],
        [280, 98],
        [266, 92],
        [288, 82],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          fill={RED}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <circle cx="222" cy="70" r="6" fill={RED} stroke={INK} strokeWidth="1" />
      <Arrow x1={230} y1={72} x2={248} y2={78} />
      <text
        x="270"
        y="152"
        textAnchor="middle"
        fontSize="10.5"
        fill={RED}
        fontWeight="900"
      >
        粒が液胞の中で動き回る
      </text>
    </svg>
  );
}

function OhsumiGenes() {
  return (
    <svg viewBox="0 0 360 130" role="img" className="block h-auto w-full">
      <title>
        1993年からオートファジーにかかわる遺伝子をさがし、おもな14個を見つけた。のちに全部で18個とされ、同じなかまの遺伝子はヒトや植物にもある、という図
      </title>
      <Box
        x={8}
        y={14}
        w={104}
        h={56}
        lines={["1993年から", "遺伝子をさがす"]}
        fs={11.5}
      />
      <Arrow x1={116} y1={42} x2={132} y2={42} />
      <Box
        x={136}
        y={14}
        w={96}
        h={56}
        fill={YEL}
        lines={["ATG遺伝子", "おもな14個"]}
        bold
        fs={11.5}
      />
      <Arrow x1={236} y1={42} x2={252} y2={42} />
      <Box
        x={256}
        y={14}
        w={96}
        h={56}
        lines={["のちに", "全部で18個"]}
        fs={11.5}
      />
      <Box
        x={60}
        y={86}
        w={240}
        h={34}
        fill="#CDEBD6"
        lines={["酵母だけでなく、ヒトや植物にもある"]}
        fs={11.5}
      />
    </svg>
  );
}

function OmuraSoil() {
  return (
    <svg viewBox="0 0 360 140" role="img" className="block h-auto w-full">
      <title>
        土の中から見つけた新しい菌がつくる物質エバーメクチンをもとに、製薬会社との共同研究で薬イベルメクチンができた、という図
      </title>
      <Box
        x={8}
        y={20}
        w={76}
        h={56}
        fill="#EADFC8"
        lines={["土"]}
        bold
        fs={13}
      />
      <Arrow x1={88} y1={48} x2={100} y2={48} />
      <Box
        x={104}
        y={20}
        w={76}
        h={56}
        lines={["新種の菌", "（放線菌）"]}
        fs={11}
      />
      <Arrow x1={184} y1={48} x2={196} y2={48} />
      <Box
        x={200}
        y={20}
        w={76}
        h={56}
        lines={["エバー", "メクチン"]}
        fs={11}
      />
      <Arrow x1={280} y1={48} x2={292} y2={48} />
      <Box
        x={296}
        y={20}
        w={58}
        h={56}
        fill={YEL}
        lines={["イベル", "メクチン"]}
        bold
        fs={10.5}
      />
      <text x="48" y="96" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        静岡県・川奈
      </text>
      <text x="142" y="96" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        大村が発見
      </text>
      <text x="238" y="96" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        菌がつくる物質
      </text>
      <text x="325" y="96" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        薬
      </text>
      <text x="180" y="126" textAnchor="middle" fontSize="11" {...T}>
        アメリカのメルク社との共同研究で薬になった
      </text>
    </svg>
  );
}

function OmuraWorm() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        イベルメクチンは、目が見えなくなるオンコセルカ症と、手足がはれるリンパ系フィラリア症という、寄生虫による2つの病気にきく、という図
      </title>
      <Box
        x={130}
        y={8}
        w={100}
        h={34}
        fill={YEL}
        lines={["イベルメクチン"]}
        bold
        fs={12}
      />
      <Arrow x1={160} y1={44} x2={96} y2={64} />
      <Arrow x1={200} y1={44} x2={264} y2={64} />
      <Box
        x={8}
        y={68}
        w={164}
        h={44}
        lines={["オンコセルカ症（河川盲目症）", "目が見えなくなることがある"]}
        fs={10.5}
      />
      <Box
        x={188}
        y={68}
        w={164}
        h={44}
        lines={["リンパ系フィラリア症（象皮病）", "手足などがはれる"]}
        fs={10.5}
      />
    </svg>
  );
}

function OmuraTimeline() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1981年に動物の薬として発売、1987年に人の薬として承認、1988年から無償でくばりはじめ、2012年には世界で3億人以上に使われた、という年表
      </title>
      <line x1="20" y1="40" x2="340" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [40, "1981年", "動物の薬", "として発売"],
        [130, "1987年", "人の薬", "として承認"],
        [220, "1988年", "無償で", "くばりはじめる"],
        [310, "2012年", "3億人以上に", "使われる"],
      ].map(([x, y, a, b]) => (
        <g key={String(x)}>
          <circle
            cx={Number(x)}
            cy={40}
            r="6"
            fill={x === 310 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={24}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text x={Number(x)} y={64} textAnchor="middle" fontSize="10.5" {...T}>
            {a}
          </text>
          <text x={Number(x)} y={79} textAnchor="middle" fontSize="10.5" {...T}>
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="108" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        イベルメクチンのあゆみ
      </text>
    </svg>
  );
}

function KajitaThree() {
  return (
    <svg viewBox="0 0 360 130" role="img" className="block h-auto w-full">
      <title>
        ニュートリノには電子型・ミュー型・タウ型の3種類があり、飛んでいるあいだに別の型に変わることがある、という図
      </title>
      <Ball x={60} y={40} r={18} c={BLUE} />
      <Ball x={180} y={40} r={18} c={RED} />
      <Ball x={300} y={40} r={18} c={GREEN} />
      <text
        x="60"
        y="78"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        電子型
      </text>
      <text
        x="180"
        y="78"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ミュー型
      </text>
      <text
        x="300"
        y="78"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        タウ型
      </text>
      <path
        d="M204 30 Q240 6 276 30"
        fill="none"
        stroke={INK}
        strokeWidth="1.8"
      />
      <polygon points="276,30 266,28 271,20" fill={INK} />
      <text x="180" y="112" textAnchor="middle" fontSize="11.5" {...T}>
        飛んでいるあいだに、別の型に変わる（ニュートリノ振動）
      </text>
    </svg>
  );
}

function KajitaEarth() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        上の空から来るニュートリノは短い距離で届き、地球の裏側から来るニュートリノは1万キロ以上を飛んでくる。裏側から来たミュー型の半分近くが別の型に変わっていた、という図
      </title>
      <circle
        cx="180"
        cy="100"
        r="62"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="146"
        y="104"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        地球
      </text>
      <rect
        x="170"
        y="42"
        width="20"
        height="14"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="232" y="54" textAnchor="start" fontSize="10.5" {...T}>
        検出器
      </text>
      <line x1="196" y1="50" x2="228" y2="50" stroke={INK} strokeWidth="1" />
      <Arrow x1={180} y1={8} x2={180} y2={38} />
      <text x="96" y="18" textAnchor="middle" fontSize="11" {...T}>
        上の空から（短い距離）
      </text>
      <line
        x1="180"
        y1="186"
        x2="180"
        y2="60"
        stroke={RED}
        strokeWidth="1.8"
        strokeDasharray="6 5"
      />
      <polygon points="180,58 175,68 185,68" fill={RED} />
      <text x="282" y="150" textAnchor="middle" fontSize="11" {...T}>
        地球の裏側から
      </text>
      <text x="282" y="165" textAnchor="middle" fontSize="11" {...T}>
        （1万キロ以上）
      </text>
      <text
        x="282"
        y="182"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        半分近くが別の型に
      </text>
    </svg>
  );
}

function KajitaMass() {
  return (
    <svg viewBox="0 0 360 80" role="img" className="block h-auto w-full">
      <title>
        ニュートリノの型が変わるということは、ニュートリノに質量があるということで、質量ゼロと考えていた理論の見直しが必要になった、という図
      </title>
      <Box x={8} y={14} w={100} h={50} lines={["型が変わる"]} fs={12} />
      <Arrow x1={112} y1={39} x2={126} y2={39} />
      <Box
        x={130}
        y={14}
        w={100}
        h={50}
        fill={YEL}
        lines={["質量がある"]}
        bold
        fs={12}
      />
      <Arrow x1={234} y1={39} x2={248} y2={39} />
      <Box
        x={252}
        y={14}
        w={100}
        h={50}
        lines={["理論の", "見直しへ"]}
        fs={12}
      />
    </svg>
  );
}

function LedRgb() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        赤・緑・青の3色の光がそろうと白い光になる。赤と緑のLEDは早くからあったが、青だけが30年ものあいだ作れなかった、という図
      </title>
      <circle cx="70" cy="52" r="32" fill={RED} opacity="0.85" />
      <circle cx="108" cy="52" r="32" fill={GREEN} opacity="0.85" />
      <circle cx="89" cy="84" r="32" fill={BLUE} opacity="0.85" />
      <circle cx="89" cy="64" r="9" fill="#fff" stroke={INK} strokeWidth="1" />
      <text x="89" y="138" textAnchor="middle" fontSize="11" {...T}>
        赤＋緑＋青＝白
      </text>
      <Box
        x={186}
        y={10}
        w={166}
        h={34}
        lines={["赤・緑のLED：早くからあった"]}
        fs={10.5}
      />
      <Box
        x={186}
        y={54}
        w={166}
        h={50}
        fill="#CFE3F7"
        lines={["青のLED", "30年ものあいだ作れなかった"]}
        bold
        fs={10.5}
      />
      <text x="269" y="128" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        青がないと、白い光が作れない
      </text>
    </svg>
  );
}

function LedLayers() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        LEDは、電子が多いn型の層と、電子が足りない（穴が多い）p型の層を重ねたもの。電子と穴がまん中で出会うと光が出る、という図
      </title>
      <rect
        x="60"
        y="14"
        width="240"
        height="36"
        fill="#FDF3CF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="180" y="37" textAnchor="middle" fontSize="12" {...T}>
        p型の層（電子が足りない＝穴が多い）
      </text>
      <rect
        x="60"
        y="50"
        width="240"
        height="22"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="66"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        ここで出会って光が出る
      </text>
      <rect
        x="60"
        y="72"
        width="240"
        height="36"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="180" y="95" textAnchor="middle" fontSize="12" {...T}>
        n型の層（電子が多い）
      </text>
      <Arrow x1={308} y1={61} x2={346} y2={61} />
      <Arrow x1={52} y1={61} x2={14} y2={61} />
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        青い光には「窒化ガリウム」が必要。
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        きれいな結晶も、p型の層も、作るのがむずかしかった
      </text>
    </svg>
  );
}

function Bar({
  y,
  w,
  label,
  value,
  c,
}: {
  y: number;
  w: number;
  label: string;
  value: string;
  c: string;
}) {
  return (
    <g>
      <text x="92" y={y + 13} textAnchor="end" fontSize="11" {...T}>
        {label}
      </text>
      <rect
        x="98"
        y={y}
        width={w}
        height="18"
        fill={c}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x={104 + w} y={y + 13} fontSize="11" fontWeight="900" {...T}>
        {value}
      </text>
    </g>
  );
}

function LedCompare() {
  return (
    <svg viewBox="0 0 360 210" role="img" className="block h-auto w-full">
      <title>
        明るさの効率は、白熱電球が16、蛍光灯が70近く、LEDの最高記録が300あまり（ルーメン毎ワット）。寿命は白熱電球が1000時間、蛍光灯が約1万時間、LEDが10万時間、というグラフ
      </title>
      <text x="8" y="16" fontSize="11.5" fontWeight="900" {...T}>
        同じ電気でどれだけ明るいか（ルーメン／ワット）
      </text>
      <Bar y={24} w={10} label="白熱電球" value="16" c={GRAY} />
      <Bar y={48} w={44} label="蛍光灯" value="70近く" c={GRAY} />
      <Bar y={72} w={190} label="LED（記録）" value="300あまり" c={YEL} />
      <text x="8" y="122" fontSize="11.5" fontWeight="900" {...T}>
        どれだけ長く使えるか（時間）
      </text>
      <Bar y={130} w={2} label="白熱電球" value="1,000" c={GRAY} />
      <Bar y={154} w={19} label="蛍光灯" value="約10,000" c={GRAY} />
      <Bar y={178} w={190} label="LED" value="100,000" c={YEL} />
    </svg>
  );
}

function HonjoBrake() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        免疫の細胞（T細胞）の表面にはPD-1というブレーキがある。ブレーキがおされると、がん細胞への攻撃が止まってしまう、という図
      </title>
      <circle
        cx="96"
        cy="70"
        r="46"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="96"
        y="66"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        免疫の細胞
      </text>
      <text x="96" y="82" textAnchor="middle" fontSize="10.5" {...T}>
        （T細胞）
      </text>
      <rect
        x="140"
        y="60"
        width="26"
        height="20"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="153"
        y="50"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        PD-1
      </text>
      <rect
        x="166"
        y="64"
        width="26"
        height="12"
        fill={RED}
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="252"
        cy="70"
        r="46"
        fill="#F3D6D0"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="262"
        y="74"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        がん細胞
      </text>
      <text
        x="180"
        y="136"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        ブレーキがおされる → 攻撃が止まる
      </text>
    </svg>
  );
}

function HonjoRelease() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        PD-1に薬（抗体）がくっつくと、ブレーキがおされなくなり、免疫の細胞ががん細胞を攻撃できるようになる、という図
      </title>
      <circle
        cx="96"
        cy="70"
        r="46"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="96"
        y="66"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        免疫の細胞
      </text>
      <text x="96" y="82" textAnchor="middle" fontSize="10.5" {...T}>
        （T細胞）
      </text>
      <rect
        x="140"
        y="60"
        width="26"
        height="20"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <path
        d="M166 56 h14 v28 h-14 Z"
        fill={GREEN}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="14"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        薬（抗体）がふたをする
      </text>
      <circle
        cx="262"
        cy="70"
        r="46"
        fill="#F3D6D0"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="262"
        y="74"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        がん細胞
      </text>
      <Arrow x1={184} y1={98} x2={214} y2={98} />
      <text
        x="180"
        y="136"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={GREEN}
      >
        ブレーキがはずれる → 攻撃できる
      </text>
    </svg>
  );
}

function HonjoTimeline() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1992年にPD-1を発見、1998年にブレーキのはたらきがわかり、2002年にがんで証明、2012年に薬の臨床試験の結果が発表され、2018年にノーベル賞、という年表
      </title>
      <line x1="16" y1="40" x2="344" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [34, "1992", "PD-1を", "発見"],
        [104, "1998", "ブレーキと", "わかる"],
        [180, "2002", "がんで", "証明"],
        [256, "2012", "薬の試験の", "結果"],
        [326, "2018", "ノーベル", "賞"],
      ].map(([x, y, a, b]) => (
        <g key={String(x)}>
          <circle
            cx={Number(x)}
            cy={40}
            r="6"
            fill={x === 326 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={24}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text x={Number(x)} y={64} textAnchor="middle" fontSize="10" {...T}>
            {a}
          </text>
          <text x={Number(x)} y={78} textAnchor="middle" fontSize="10" {...T}>
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="108" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        発見から薬になるまで、約20年
      </text>
    </svg>
  );
}

function YoshinoRelay() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        1970年代にウィッティンガムが2ボルトあまりの電池を、1980年にグッドイナフが4ボルトを出せる正極を、1985年に吉野が世の中で使える電池をつくった、という図
      </title>
      <Box
        x={8}
        y={12}
        w={108}
        h={84}
        lines={[
          "ウィッティンガム",
          "1970年代",
          "2ボルトあまり",
          "爆発しやすい",
        ]}
        fs={10.5}
      />
      <Arrow x1={118} y1={54} x2={124} y2={54} />
      <Box
        x={126}
        y={12}
        w={108}
        h={84}
        lines={["グッドイナフ", "1980年", "4ボルトを出せる", "正極"]}
        fs={10.5}
      />
      <Arrow x1={236} y1={54} x2={242} y2={54} />
      <Box
        x={244}
        y={12}
        w={108}
        h={84}
        fill={YEL}
        lines={["吉野彰", "1985年", "世の中で使える", "電池"]}
        bold
        fs={10.5}
      />
      <text x="180" y="122" textAnchor="middle" fontSize="11.5" {...T}>
        1991年、リチウムイオン電池が発売される
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        3人が3分の1ずつ受賞（2019年）
      </text>
    </svg>
  );
}

function YoshinoCell() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        リチウムイオン電池は、コバルトの酸化物の正極と、石油コークス（炭素の材料）の負極のあいだを、リチウムイオンが行ったり来たりする、という図
      </title>
      <rect
        x="20"
        y="20"
        width="100"
        height="84"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="70"
        y="56"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        負極
      </text>
      <text x="70" y="74" textAnchor="middle" fontSize="10.5" {...T}>
        石油コークス
      </text>
      <text x="70" y="88" textAnchor="middle" fontSize="10.5" {...T}>
        （炭素の材料）
      </text>
      <rect
        x="240"
        y="20"
        width="100"
        height="84"
        fill="#FDF3CF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="290"
        y="56"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        正極
      </text>
      <text x="290" y="74" textAnchor="middle" fontSize="10.5" {...T}>
        コバルトの
      </text>
      <text x="290" y="88" textAnchor="middle" fontSize="10.5" {...T}>
        酸化物
      </text>
      <Ball x={150} y={46} r={9} c={RED} />
      <Ball x={180} y={46} r={9} c={RED} />
      <Ball x={210} y={46} r={9} c={RED} />
      <Arrow x1={136} y1={72} x2={224} y2={72} />
      <Arrow x1={224} y1={90} x2={136} y2={90} />
      <text
        x="180"
        y="124"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        リチウムイオンが行ったり来たり
      </text>
      <text x="180" y="142" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        はげしく反応する金属のリチウムを、負極に使わない
      </text>
    </svg>
  );
}

function YoshinoUse() {
  return (
    <svg viewBox="0 0 360 110" role="img" className="block h-auto w-full">
      <title>
        リチウムイオン電池は、けいたい電話、ノートパソコン、電気自動車に使われ、太陽光や風力でつくった電気をためることもできる、という図
      </title>
      <Box x={8} y={10} w={80} h={44} lines={["けいたい", "電話"]} fs={11} />
      <Box x={96} y={10} w={80} h={44} lines={["ノート", "パソコン"]} fs={11} />
      <Box x={184} y={10} w={80} h={44} lines={["電気", "自動車"]} fs={11} />
      <Box
        x={272}
        y={10}
        w={80}
        h={44}
        fill="#CDEBD6"
        lines={["太陽光・風力", "の電気をためる"]}
        fs={10}
      />
      <text x="180" y="82" textAnchor="middle" fontSize="11.5" {...T}>
        軽くて、じょうぶで、何百回も充電できる
      </text>
      <text x="180" y="100" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        化石燃料にたよらない社会への道
      </text>
    </svg>
  );
}

function ManabeCo2() {
  return (
    <svg viewBox="0 0 360 110" role="img" className="block h-auto w-full">
      <title>
        大気の中の二酸化炭素がふえると、地球の表面の気温が上がる、という図
      </title>
      <Box
        x={8}
        y={24}
        w={150}
        h={56}
        fill="#CFE3F7"
        lines={["大気の中の", "二酸化炭素がふえる"]}
        fs={12}
      />
      <Arrow x1={164} y1={52} x2={196} y2={52} />
      <Box
        x={202}
        y={24}
        w={150}
        h={56}
        fill="#F3D6D0"
        lines={["地球の表面の", "気温が上がる"]}
        bold
        fs={12}
      />
      <text x="180" y="102" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        真鍋が、物理のモデルで示したこと
      </text>
    </svg>
  );
}

function ManabeColumn() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        太陽から入るエネルギーと地球から出ていくエネルギーのつりあいと、空気が上下に動いて熱を運ぶこと。この2つのかかわりを、真鍋ははじめて調べた、という図
      </title>
      <rect
        x="0"
        y="130"
        width="360"
        height="20"
        fill="#CDEBD6"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        地球の表面
      </text>
      <polygon
        points="52,14 58,30 74,36 58,42 52,58 46,42 30,36 46,30"
        fill={YEL}
        stroke={INK}
        strokeWidth="1"
      />
      <Arrow x1={70} y1={54} x2={104} y2={124} />
      <text x="44" y="108" textAnchor="middle" fontSize="10.5" {...T}>
        入るエネルギー
      </text>
      <Arrow x1={300} y1={124} x2={300} y2={24} />
      <text x="300" y="16" textAnchor="middle" fontSize="10.5" {...T}>
        出ていくエネルギー
      </text>
      <Arrow x1={170} y1={124} x2={170} y2={56} />
      <Arrow x1={206} y1={56} x2={206} y2={124} />
      <text
        x="188"
        y="44"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        空気の上下の動き
      </text>
      <text x="180" y="166" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        エネルギーのつりあい × 空気の動き
      </text>
    </svg>
  );
}

function ManabeShare() {
  return (
    <svg viewBox="0 0 360 130" role="img" className="block h-auto w-full">
      <title>
        2021年のノーベル物理学賞は、半分を真鍋とハッセルマンが分け（4分の1ずつ）、のこり半分をパリージが受けた、という図
      </title>
      <Box
        x={8}
        y={10}
        w={108}
        h={50}
        fill={YEL}
        lines={["真鍋淑郎", "気候のモデル"]}
        fs={11}
      />
      <Box
        x={126}
        y={10}
        w={108}
        h={50}
        lines={["ハッセルマン", "天気と気候をつなぐ"]}
        fs={10.5}
      />
      <Box
        x={244}
        y={10}
        w={108}
        h={50}
        lines={["パリージ", "乱れた物質の規則"]}
        fs={10.5}
      />
      <rect
        x="8"
        y="76"
        width="86"
        height="26"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="94"
        y="76"
        width="86"
        height="26"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="180"
        y="76"
        width="172"
        height="26"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="51"
        y="94"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        4分の1
      </text>
      <text x="137" y="94" textAnchor="middle" fontSize="12" {...T}>
        4分の1
      </text>
      <text x="266" y="94" textAnchor="middle" fontSize="12" {...T}>
        2分の1
      </text>
      <text x="180" y="122" textAnchor="middle" fontSize="11" fill="#5A5D73">
        2021年 ノーベル物理学賞の分け方
      </text>
    </svg>
  );
}

function Mouse({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx="30"
        ry="17"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx={x + 26}
        cy={y - 14}
        r="7"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle cx={x + 22} cy={y - 2} r="1.8" fill={INK} />
      <path
        d={`M${x - 30} ${y} q-14 -4 -18 10`}
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
    </g>
  );
}

function SakaguchiPuzzle() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        マウスから胸腺を取りのぞくと、免疫が弱まると予想されたのに、じっさいには自分の組織を攻撃する炎症が起きた、という図
      </title>
      <Mouse x={80} y={84} />
      <circle cx="76" cy="84" r="6" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="84" y="124" textAnchor="middle" fontSize="10.5" {...T}>
        胸腺（T細胞が育つ場所）
      </text>
      <text
        x="84"
        y="140"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        を取りのぞく
      </text>
      <Arrow x1={126} y1={66} x2={166} y2={44} />
      <Arrow x1={126} y1={100} x2={166} y2={122} />
      <rect
        x="172"
        y="22"
        width="176"
        height="44"
        rx="8"
        fill="#fff"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <text x="260" y="40" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        予想
      </text>
      <text x="260" y="56" textAnchor="middle" fontSize="11.5" {...T}>
        免疫が弱まるはず
      </text>
      <rect
        x="172"
        y="100"
        width="176"
        height="48"
        rx="8"
        fill="#FBE3DC"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="260"
        y="118"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        じっさい
      </text>
      <text
        x="260"
        y="136"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        自分の組織を攻撃する炎症
      </text>
    </svg>
  );
}

function SakaguchiTreg() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        攻撃するT細胞が自分の組織を攻撃しようとするのを、制御性T細胞がおさえている、という図
      </title>
      <circle
        cx="64"
        cy="74"
        r="38"
        fill="#CFE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="64"
        y="71"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        攻撃する
      </text>
      <text
        x="64"
        y="86"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        T細胞
      </text>
      <line
        x1="106"
        y1="74"
        x2="232"
        y2="74"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <line x1="168" y1="60" x2="168" y2="88" stroke={INK} strokeWidth="4" />
      <line x1="168" y1="88" x2="168" y2="104" stroke={INK} strokeWidth="1.5" />
      <circle
        cx="168"
        cy="126"
        r="24"
        fill="#CDEBD6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="168"
        y="124"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        制御性
      </text>
      <text
        x="168"
        y="137"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        T細胞
      </text>
      <rect
        x="240"
        y="40"
        width="104"
        height="68"
        rx="10"
        fill="#FFF3C9"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="292"
        y="71"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        自分の体の
      </text>
      <text
        x="292"
        y="86"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        組織
      </text>
      <text
        x="168"
        y="24"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={GREEN}
      >
        「おさえる役」が攻撃を止める
      </text>
    </svg>
  );
}

function SakaguchiTimeline() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1977年に愛知県がんセンターへ、1979年に研究を始め、1995年に制御性T細胞を見分け、2003年にFoxp3とのつながりを示し、2025年にノーベル賞、という年表
      </title>
      <line x1="16" y1="40" x2="344" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [34, "1977", "がん", "センターへ"],
        [104, "1979", "研究を", "始める"],
        [180, "1995", "細胞を", "見分ける"],
        [256, "2003", "Foxp3と", "つながる"],
        [326, "2025", "ノーベル", "賞"],
      ].map(([x, y, a, b]) => (
        <g key={String(x)}>
          <circle
            cx={Number(x)}
            cy={40}
            r="6"
            fill={x === 326 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={24}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text x={Number(x)} y={64} textAnchor="middle" fontSize="10" {...T}>
            {a}
          </text>
          <text x={Number(x)} y={78} textAnchor="middle" fontSize="10" {...T}>
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="108" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        研究を始めてから受賞まで、46年
      </text>
    </svg>
  );
}

function Lattice({
  x,
  y,
  n = 3,
  d = 40,
}: {
  x: number;
  y: number;
  n?: number;
  d?: number;
}) {
  const pts = Array.from({ length: n }, (_, i) => i);
  return (
    <g>
      {pts.map((i) => (
        <g key={i}>
          <line
            x1={x}
            y1={y + i * d}
            x2={x + (n - 1) * d}
            y2={y + i * d}
            stroke={BLUE}
            strokeWidth="4"
          />
          <line
            x1={x + i * d}
            y1={y}
            x2={x + i * d}
            y2={y + (n - 1) * d}
            stroke={BLUE}
            strokeWidth="4"
          />
        </g>
      ))}
      {pts.map((i) =>
        pts.map((j) => (
          <circle
            key={`${i}-${j}`}
            cx={x + i * d}
            cy={y + j * d}
            r="7"
            fill={YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
        )),
      )}
    </g>
  );
}

function KitagawaFrame() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        金属のイオンをつなぎ目に、有機分子を棒にして組み立てると、中にすきまのある骨組みができる、という図
      </title>
      <Lattice x={24} y={36} />
      <circle
        cx="150"
        cy="46"
        r="7"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="164" y="50" fontSize="11.5" fontWeight="900" {...T}>
        金属のイオン（つなぎ目）
      </text>
      <line x1="140" y1="80" x2="160" y2="80" stroke={BLUE} strokeWidth="4" />
      <text x="168" y="84" fontSize="11.5" fontWeight="900" {...T}>
        有機分子（棒）
      </text>
      <rect
        x="142"
        y="104"
        width="16"
        height="16"
        fill="#fff"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <text x="168" y="116" fontSize="11.5" fontWeight="900" {...T}>
        すきま（穴）
      </text>
      <text x="180" y="156" textAnchor="middle" fontSize="11" fill="#5A5D73">
        ジャングルジムのような骨組みが、規則正しくくり返す
      </text>
    </svg>
  );
}

function KitagawaGas() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        骨組みの穴に気体の分子が入り、また出ていく。出し入れしても骨組みの形は変わらない、という図
      </title>
      <Lattice x={30} y={40} />
      <Lattice x={250} y={40} />
      {[
        [270, 60],
        [310, 60],
        [270, 100],
        [310, 100],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="6"
          fill={RED}
          stroke={INK}
          strokeWidth="1.2"
        />
      ))}
      <Arrow x1={136} y1={66} x2={222} y2={66} />
      <text
        x="180"
        y="56"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        吸いこむ
      </text>
      <Arrow x1={222} y1={98} x2={136} y2={98} />
      <text
        x="180"
        y="116"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        出す
      </text>
      <text x="70" y="22" textAnchor="middle" fontSize="11" {...T}>
        空の骨組み
      </text>
      <text x="290" y="22" textAnchor="middle" fontSize="11" {...T}>
        気体が入った骨組み
      </text>
      <text
        x="180"
        y="156"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={GREEN}
      >
        メタン・窒素・酸素を出し入れしても、形は変わらない
      </text>
    </svg>
  );
}

function KitagawaArea() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1グラムあたりの表面の広さをくらべた図。活性炭はサッカー場のおよそ半分、ゼオライトはバスケットボールのコート1面ほど、北川たちの材料はサッカー場1面以上
      </title>
      <text
        x="180"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        1グラムあたりの表面の広さ（北川の講演から）
      </text>
      <rect
        x="20"
        y="62"
        width="50"
        height="64"
        fill="#CDEBD6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="45"
        y="144"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        活性炭
      </text>
      <text x="45" y="158" textAnchor="middle" fontSize="9.5" {...T}>
        サッカー場の約半分
      </text>
      <rect
        x="136"
        y="96"
        width="34"
        height="30"
        fill="#FFF3C9"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="153"
        y="144"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        ゼオライト
      </text>
      <text x="153" y="158" textAnchor="middle" fontSize="9.5" {...T}>
        バスケのコート1面
      </text>
      <rect
        x="230"
        y="62"
        width="100"
        height="64"
        fill="#CDEBD6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="280" y1="62" x2="280" y2="126" stroke={INK} strokeWidth="1" />
      <circle
        cx="280"
        cy="94"
        r="10"
        fill="none"
        stroke={INK}
        strokeWidth="1"
      />
      <text
        x="280"
        y="50"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        ＋それ以上
      </text>
      <text
        x="280"
        y="144"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        北川たちの材料
      </text>
      <text x="280" y="158" textAnchor="middle" fontSize="9.5" {...T}>
        サッカー場1面以上
      </text>
    </svg>
  );
}

function SoaiMirror() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        鏡うつしの2種類の分子。ふつうの反応では同じ数だけできるが、生き物は片方だけを使っている、という図
      </title>
      <Chiral x={100} />
      <Chiral x={260} flip />
      <line
        x1="180"
        y1="18"
        x2="180"
        y2="118"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <text x="180" y="12" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        鏡
      </text>
      <text
        x="100"
        y="136"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        左手型
      </text>
      <text
        x="260"
        y="136"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        右手型
      </text>
      <text
        x="180"
        y="160"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        生き物が使うのは片方だけ。なぜ？
      </text>
    </svg>
  );
}

function SoaiAuto() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        自己触媒のしくみ。できた分子が触媒になって、自分と同じ型の分子をつくるのを助ける。くり返すうちに同じ型がふえていく、という図
      </title>
      <Box x={16} y={56} w={84} h={40} lines={["材料"]} />
      <Arrow x1={104} y1={76} x2={188} y2={76} />
      <text x="146" y="66" textAnchor="middle" fontSize="10.5" {...T}>
        反応
      </text>
      <Ball x={214} y={76} r={14} c={YEL} />
      <Ball x={250} y={62} r={14} c={YEL} />
      <Ball x={250} y={92} r={14} c={YEL} />
      <Ball x={286} y={76} r={14} c={YEL} />
      <text
        x="250"
        y="126"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        できた分子（同じ型）
      </text>
      <path
        d="M250 44 C250 14 146 14 146 52"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        markerEnd="url(#soaiA)"
      />
      <defs>
        <marker
          id="soaiA"
          markerUnits="userSpaceOnUse"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0 0 L8 4 L0 8 Z" fill={RED} />
        </marker>
      </defs>
      <text
        x="198"
        y="14"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        できた分子が触媒になる
      </text>
      <text x="180" y="156" textAnchor="middle" fontSize="11" fill="#5A5D73">
        同じ型が、自分と同じ型をふやしていく
      </text>
    </svg>
  );
}

function SoaiRatio({
  y,
  a,
  label,
  value,
}: {
  y: number;
  a: number;
  label: string;
  value: string;
}) {
  const w = 190;
  return (
    <g>
      <text
        x="76"
        y={y + 14}
        textAnchor="end"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        {label}
      </text>
      <rect
        x="84"
        y={y}
        width={w * a}
        height="20"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x={84 + w * a}
        y={y}
        width={w * (1 - a)}
        height="20"
        fill={BLUE}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="282" y={y + 14} fontSize="10.5" fontWeight="900" {...T}>
        {value}
      </text>
    </g>
  );
}

function SoaiAmplify() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        片寄りがふえるようす。1995年の実験では、片方が2%多い状態から87%多い状態になった。2003年の反応では、生成物の99.99%が片方になりうる、という図
      </title>
      <text
        x="180"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        2つの型の割合（黄＝片方の型、青＝もう片方の型）
      </text>
      <SoaiRatio y={32} a={0.51} label="はじめ" value="2%多い" />
      <SoaiRatio y={72} a={0.935} label="1995年" value="87%多い" />
      <SoaiRatio y={112} a={0.9999} label="2003年" value="99.99%" />
      <text x="180" y="156" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        「2%多い」は51：49、「87%多い」は93.5：6.5の割合
      </text>
    </svg>
  );
}

function CurieRays() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        ウランの塩を、光を当てずに写真の乾板の上に置いておくだけで、乾板に跡がつく。目に見えない線が出ている、という図
      </title>
      <rect
        x="40"
        y="96"
        width="150"
        height="16"
        fill="#D9DCE8"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="115" y="130" textAnchor="middle" fontSize="11" {...T}>
        写真の乾板（引き出しの中）
      </text>
      <path
        d="M92 96 l14 -26 l26 0 l12 26 Z"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="118"
        y="60"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        ウランの塩
      </text>
      {[100, 112, 124, 136].map((x) => (
        <line
          key={x}
          x1={x}
          y1={98}
          x2={x}
          y2={110}
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="3 3"
        />
      ))}
      <Arrow x1={200} y1={104} x2={236} y2={104} />
      <rect
        x="244"
        y="82"
        width="90"
        height="44"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <ellipse cx="289" cy="104" rx="24" ry="12" fill="#5A5D73" opacity="0.7" />
      <text x="289" y="142" textAnchor="middle" fontSize="11" {...T}>
        乾板に跡がつく
      </text>
      <text
        x="180"
        y="24"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        光を当てていないのに、なぜ？
      </text>
    </svg>
  );
}

function CurieOre() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        線の強さをくらべた図。ウランをふくむ鉱石ピッチブレンドは、ウランそのものよりずっと強い線を出す。鉱石の中に、まだ知られていない元素がかくれているはずだ、という考え
      </title>
      <text
        x="180"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        線の強さをくらべる（長さはイメージ）
      </text>
      <text x="92" y="52" textAnchor="end" fontSize="11" {...T}>
        ウラン
      </text>
      <rect
        x="98"
        y="38"
        width="70"
        height="20"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="92" y="92" textAnchor="end" fontSize="11" {...T}>
        ピッチブレンド
      </text>
      <rect
        x="98"
        y="78"
        width="70"
        height="20"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="168"
        y="78"
        width="150"
        height="20"
        fill={RED}
        stroke={INK}
        strokeWidth="1.2"
      />
      <path d="M243 102 v14" stroke={INK} strokeWidth="1.5" />
      <text
        x="243"
        y="132"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        この分は、どこから？
      </text>
      <text x="180" y="156" textAnchor="middle" fontSize="11" fill="#5A5D73">
        まだ知られていない元素が、鉱石の中にかくれているはず
      </text>
    </svg>
  );
}

function CurieTimeline() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1896年にベクレルが発見、1898年7月にポロニウム、1898年12月にラジウムを発表、1903年に物理学賞、1910年に金属のラジウム、1911年に化学賞、という年表
      </title>
      <line x1="16" y1="40" x2="344" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [30, "1896", "ベクレル", "の発見"],
        [90, "1898.7", "ポロ", "ニウム"],
        [150, "1898.12", "ラジ", "ウム"],
        [210, "1903", "物理", "学賞"],
        [270, "1910", "金属の", "ラジウム"],
        [330, "1911", "化学", "賞"],
      ].map(([x, y, a, b]) => (
        <g key={String(x)}>
          <circle
            cx={Number(x)}
            cy={40}
            r="6"
            fill={x === 210 || x === 330 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={24}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text x={Number(x)} y={64} textAnchor="middle" fontSize="10" {...T}>
            {a}
          </text>
          <text x={Number(x)} y={78} textAnchor="middle" fontSize="10" {...T}>
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="108" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        赤い丸がノーベル賞（2つの分野で受賞）
      </text>
    </svg>
  );
}

function Metal({ x, y, w = 130 }: { x: number; y: number; w?: number }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="18"
        fill="#D9DCE8"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x={x + w / 2} y={y + 34} textAnchor="middle" fontSize="10.5" {...T}>
        金属
      </text>
    </g>
  );
}

function EinsteinPuzzle() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        振動数の低い赤い光は、どんなに強くしても電子が飛び出さない。振動数の高い紫の光は、弱くても電子が飛び出す、という図
      </title>
      <text
        x="90"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        強い赤い光
      </text>
      {[52, 72, 92, 112, 132].map((x) => (
        <path
          key={x}
          d={`M${x} 28 q5 8 0 16 q-5 8 0 16 q5 8 0 16 q-5 8 0 16`}
          fill="none"
          stroke={RED}
          strokeWidth="2.5"
        />
      ))}
      <Metal x={25} y={98} />
      <text
        x="90"
        y="158"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        電子は出ない
      </text>
      <text
        x="270"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        弱い紫の光
      </text>
      <path
        d="M262 28 q4 4 0 8 q-4 4 0 8 q4 4 0 8 q-4 4 0 8 q4 4 0 8 q-4 4 0 8 q4 4 0 8 q-4 4 0 8"
        fill="none"
        stroke="#7A3FC4"
        strokeWidth="2.5"
      />
      <Metal x={205} y={98} />
      <Arrow x1={282} y1={94} x2={316} y2={62} />
      <circle
        cx="322"
        cy="56"
        r="6"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="322" y="42" textAnchor="middle" fontSize="10" {...T}>
        電子
      </text>
      <text
        x="270"
        y="158"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={GREEN}
      >
        電子が飛び出す
      </text>
      <text x="180" y="176" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        決め手は、光の強さではなく振動数（色）
      </text>
    </svg>
  );
}

function EinsteinQuanta() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        光はエネルギーのつぶ。電子はつぶを1つまるごと受けとり、エネルギーの一部を金属の外へ出るために使い、残りが運動のエネルギーになる、という図
      </title>
      <circle
        cx="60"
        cy="40"
        r="13"
        fill="#7A3FC4"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="18"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        光のつぶ1つ
      </text>
      <Arrow x1={72} y1={50} x2={104} y2={86} />
      <Metal x={60} y={96} w={140} />
      <circle
        cx="112"
        cy="96"
        r="6"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <Arrow x1={120} y1={90} x2={166} y2={54} />
      <circle
        cx="172"
        cy="48"
        r="6"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="188" y="44" fontSize="10.5" {...T}>
        電子
      </text>
      <text
        x="282"
        y="22"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        つぶ1つのエネルギー
      </text>
      <rect
        x="226"
        y="30"
        width="112"
        height="22"
        fill="#7A3FC4"
        stroke={INK}
        strokeWidth="1.2"
        opacity="0.85"
      />
      <text
        x="282"
        y="72"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ＝
      </text>
      <rect
        x="226"
        y="82"
        width="50"
        height="22"
        fill={GRAY}
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="276"
        y="82"
        width="62"
        height="22"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="251" y="120" textAnchor="middle" fontSize="9.5" {...T}>
        外へ出る
      </text>
      <text x="251" y="132" textAnchor="middle" fontSize="9.5" {...T}>
        ために使う
      </text>
      <text x="307" y="120" textAnchor="middle" fontSize="9.5" {...T}>
        電子の運動の
      </text>
      <text x="307" y="132" textAnchor="middle" fontSize="9.5" {...T}>
        エネルギー
      </text>
      <text x="180" y="168" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        つぶが小さすぎる（振動数が低い）と、外へ出る分に足りない
      </text>
    </svg>
  );
}

function EinsteinTimeline() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1887年にヘルツが気づき、1899年にレーナルトが電子とつきとめ、1900年にプランクが量子の考えを出し、アインシュタインが光のつぶで説明し、1922年にノーベル賞、1923年にミリカンがノーベル賞、という年表
      </title>
      <line x1="16" y1="40" x2="344" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [34, "1887", "ヘルツ", "が気づく"],
        [104, "1899", "レーナルト", "電子と判明"],
        [174, "1900", "プランク", "の量子"],
        [250, "1922", "アインシュ", "タイン受賞"],
        [322, "1923", "ミリカン", "受賞"],
      ].map(([x, y, a, b]) => (
        <g key={String(x)}>
          <circle
            cx={Number(x)}
            cy={40}
            r="6"
            fill={x === 250 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={24}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text x={Number(x)} y={64} textAnchor="middle" fontSize="10" {...T}>
            {a}
          </text>
          <text x={Number(x)} y={78} textAnchor="middle" fontSize="10" {...T}>
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="108" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        1922年に受けたのは「1921年の賞」
      </text>
    </svg>
  );
}

function RontgenSetup() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        ガラスの管の中を流れる陰極線は、管のすぐ近くまでしかとどかない、と考えられていた、という図
      </title>
      <ellipse
        cx="120"
        cy="80"
        rx="80"
        ry="34"
        fill="#EAF2FB"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="28"
        y="72"
        width="16"
        height="16"
        fill={GRAY}
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="196"
        y="72"
        width="16"
        height="16"
        fill={GRAY}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="36"
        y="66"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        −
      </text>
      <text
        x="204"
        y="66"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ＋
      </text>
      <Arrow x1={52} y1={80} x2={186} y2={80} />
      <text
        x="120"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        陰極線
      </text>
      <text x="120" y="134" textAnchor="middle" fontSize="11" {...T}>
        空気をほとんどぬいたガラスの管
      </text>
      <line
        x1="232"
        y1="44"
        x2="232"
        y2="116"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <text x="292" y="72" textAnchor="middle" fontSize="11" {...T}>
        陰極線は
      </text>
      <text x="292" y="88" textAnchor="middle" fontSize="11" {...T}>
        ここまでしか
      </text>
      <text x="292" y="104" textAnchor="middle" fontSize="11" {...T}>
        とどかないはず
      </text>
      <text x="180" y="158" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        陰極線の性質は、すでによく知られていた
      </text>
    </svg>
  );
}

function RontgenThrough() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        黒い紙でおおった管から、2メートルはなれた蛍光の板が光った。光ももれず、陰極線もとどかないのに、未知の線がとどいている、という図
      </title>
      <rect
        x="20"
        y="52"
        width="110"
        height="56"
        fill="#2A2C3E"
        stroke={INK}
        strokeWidth="1.5"
      />
      <ellipse
        cx="75"
        cy="80"
        rx="42"
        ry="18"
        fill="none"
        stroke="#9A9DB0"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <text x="75" y="126" textAnchor="middle" fontSize="11" {...T}>
        厚い黒い紙でおおった管
      </text>
      {[66, 80, 94].map((y) => (
        <line
          key={y}
          x1="134"
          y1={y}
          x2="286"
          y2={y}
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="6 5"
        />
      ))}
      <text
        x="210"
        y="56"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        X線（正体不明の線）
      </text>
      <line
        x1="140"
        y1="140"
        x2="286"
        y2="140"
        stroke={INK}
        strokeWidth="1.2"
      />
      <line
        x1="140"
        y1="135"
        x2="140"
        y2="145"
        stroke={INK}
        strokeWidth="1.2"
      />
      <line
        x1="286"
        y1="135"
        x2="286"
        y2="145"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="213" y="156" textAnchor="middle" fontSize="11" {...T}>
        2メートル
      </text>
      <rect
        x="292"
        y="44"
        width="14"
        height="72"
        fill="#B8F27A"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="322"
        y="34"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        板が光る
      </text>
      <text x="326" y="84" textAnchor="middle" fontSize="9.5" {...T}>
        蛍光の
      </text>
      <text x="326" y="97" textAnchor="middle" fontSize="9.5" {...T}>
        板
      </text>
    </svg>
  );
}

function RontgenSpread() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1895年11月8日に発見、12月28日に論文が受理、1896年1月1日に90通を発送、1月6日に新聞が報道、1896年の終わりまでに1,000点以上の本と論文、1901年にノーベル賞、という年表
      </title>
      <line x1="16" y1="40" x2="344" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [30, "11/8", "発見", "(1895)"],
        [90, "12/28", "論文が", "受理"],
        [150, "1/1", "90通を", "発送(1896)"],
        [210, "1/6", "新聞が", "報道"],
        [270, "1896末", "1,000点", "以上"],
        [330, "1901", "ノーベル", "賞"],
      ].map(([x, y, a, b]) => (
        <g key={String(x)}>
          <circle
            cx={Number(x)}
            cy={40}
            r="6"
            fill={x === 330 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={24}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text x={Number(x)} y={64} textAnchor="middle" fontSize="9.5" {...T}>
            {a}
          </text>
          <text x={Number(x)} y={78} textAnchor="middle" fontSize="9.5" {...T}>
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="108" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        発見から2か月で、世界じゅうに広まった
      </text>
    </svg>
  );
}

function FlemingPlate() {
  const dots: [number, number][] = [];
  for (let i = 0; i < 46; i++) {
    const a = (i * 137.5 * Math.PI) / 180;
    const r = 12 + ((i * 29) % 52);
    const x = 110 + r * Math.cos(a);
    const y = 86 + r * Math.sin(a);
    if ((x - 132) ** 2 + (y - 66) ** 2 > 34 ** 2) dots.push([x, y]);
  }
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        細菌を育てている丸い皿にカビが生え、カビのまわりだけ細菌が消えている、という図
      </title>
      <circle
        cx="110"
        cy="86"
        r="72"
        fill="#F4EBD0"
        stroke={INK}
        strokeWidth="2"
      />
      <circle
        cx="132"
        cy="66"
        r="34"
        fill="#fff"
        stroke={GRAY}
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      {dots.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3.2"
          fill={YEL}
          stroke={INK}
          strokeWidth="0.8"
        />
      ))}
      <circle
        cx="132"
        cy="66"
        r="13"
        fill={GREEN}
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="145" y1="60" x2="216" y2="36" stroke={INK} strokeWidth="1" />
      <text x="220" y="40" fontSize="11.5" fontWeight="900" fill={GREEN}>
        たまたま生えたカビ
      </text>
      <line x1="160" y1="80" x2="216" y2="80" stroke={INK} strokeWidth="1" />
      <text x="220" y="78" fontSize="11.5" fontWeight="900" fill={RED}>
        まわりだけ
      </text>
      <text x="220" y="94" fontSize="11.5" fontWeight="900" fill={RED}>
        細菌が消えている
      </text>
      <line x1="150" y1="128" x2="216" y2="134" stroke={INK} strokeWidth="1" />
      <text x="220" y="138" fontSize="11" {...T}>
        細菌のかたまり
      </text>
      <text x="110" y="174" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        細菌を育てている皿
      </text>
    </svg>
  );
}

function FlemingDilute() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        カビを育てた液を500倍から800倍にうすめても、細菌がふえるのをおさえた、という図
      </title>
      <path
        d="M40 40 h44 v70 a22 22 0 0 1 -44 0 Z"
        fill="#CDEBD6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="62"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        カビを育てた液
      </text>
      <Arrow x1={96} y1={84} x2={146} y2={84} />
      <text x="121" y="74" textAnchor="middle" fontSize="10.5" {...T}>
        うすめる
      </text>
      <path
        d="M158 40 h44 v70 a22 22 0 0 1 -44 0 Z"
        fill="#EEF7F0"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        500〜800倍
      </text>
      <Arrow x1={214} y1={84} x2={258} y2={84} />
      <circle
        cx="302"
        cy="84"
        r="36"
        fill="#F4EBD0"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="302"
        y="80"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={GREEN}
      >
        細菌が
      </text>
      <text
        x="302"
        y="95"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={GREEN}
      >
        ふえない
      </text>
      <text x="180" y="156" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        それほどうすめても、ブドウ球菌がふえるのをおさえた
      </text>
    </svg>
  );
}

function FlemingTimeline() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        1922年にリゾチーム、1928年にカビに気づく、1929年に論文、1938年にオックスフォードで研究が決まる、1941年に人への使用の結果、1945年にノーベル賞、という年表
      </title>
      <line x1="16" y1="40" x2="344" y2="40" stroke={INK} strokeWidth="2" />
      {[
        [30, "1922", "リゾ", "チーム"],
        [90, "1928", "カビに", "気づく"],
        [150, "1929", "論文", ""],
        [210, "1938", "オックス", "フォード"],
        [270, "1941", "人への", "使用の結果"],
        [330, "1945", "ノーベル", "賞"],
      ].map(([x, y, a, b]) => (
        <g key={String(x)}>
          <circle
            cx={Number(x)}
            cy={40}
            r="6"
            fill={x === 330 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={24}
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text x={Number(x)} y={64} textAnchor="middle" fontSize="9.5" {...T}>
            {a}
          </text>
          <text x={Number(x)} y={78} textAnchor="middle" fontSize="9.5" {...T}>
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="108" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        カビに気づいてから、薬になるまで10年あまり
      </text>
    </svg>
  );
}

const BASE: Record<string, string> = {
  A: "#E4572E",
  T: "#F2B705",
  G: "#1533B8",
  C: "#3A9D5D",
};

function BaseBox({
  x,
  y,
  b,
  w = 26,
}: {
  x: number;
  y: number;
  b: string;
  w?: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="18"
        rx="3"
        fill={BASE[b]}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x={x + w / 2}
        y={y + 13}
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={b === "T" ? INK : "#fff"}
      >
        {b}
      </text>
    </g>
  );
}

function DnaParts() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        DNAは糖とリン酸と4種類の塩基A・T・G・Cからできている。AとTの量、GとCの量はほぼ同じとわかっていたが、立体の形はわかっていなかった、という図
      </title>
      <text
        x="100"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        4種類の塩基
      </text>
      {["A", "T", "G", "C"].map((b, i) => (
        <BaseBox key={b} x={40 + i * 32} y={28} b={b} />
      ))}
      <text x="100" y="78" textAnchor="middle" fontSize="11" {...T}>
        量をはかると…
      </text>
      <BaseBox x={36} y={90} b="A" w={50} />
      <text
        x="100"
        y="104"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        ≒
      </text>
      <BaseBox x={114} y={90} b="T" w={50} />
      <BaseBox x={46} y={118} b="G" w={40} />
      <text
        x="100"
        y="132"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        ≒
      </text>
      <BaseBox x={114} y={118} b="C" w={40} />
      <text x="100" y="158" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        シャルガフ（1949年）
      </text>
      <rect
        x="210"
        y="40"
        width="130"
        height="92"
        rx="10"
        fill="#fff"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <text
        x="275"
        y="78"
        textAnchor="middle"
        fontSize="26"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text
        x="275"
        y="104"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        立体の形は？
      </text>
      <text x="275" y="120" textAnchor="middle" fontSize="10.5" {...T}>
        どうやってコピーする？
      </text>
    </svg>
  );
}

function DnaHelix() {
  const pairs: [string, string][] = [
    ["A", "T"],
    ["G", "C"],
    ["T", "A"],
    ["C", "G"],
    ["A", "T"],
    ["G", "C"],
  ];
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        2本のくさりがらせんにからみあい、内がわでAはTと、GはCと対になって結びつく、という二重らせんの図
      </title>
      {[0, 1].map((k) => (
        <path
          key={k}
          d={Array.from({ length: 49 }, (_, n) => {
            const y = 26 + n * 2.6;
            const x =
              80 + (k === 0 ? 1 : -1) * 30 * Math.sin((n / 48) * Math.PI * 3);
            return `${n === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke={BLUE}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      {Array.from({ length: 11 }, (_, n) => {
        const y = 32 + n * 11.4;
        const half = Math.abs(30 * Math.sin(((y - 26) / 124.8) * Math.PI * 3));
        return half > 6 ? (
          <line
            key={n}
            x1={(80 - half + 3).toFixed(1)}
            y1={y.toFixed(1)}
            x2={(80 + half - 3).toFixed(1)}
            y2={y.toFixed(1)}
            stroke={INK}
            strokeWidth="1.8"
          />
        ) : null;
      })}
      <text
        x="80"
        y="172"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        二重らせん
      </text>
      <text x="80" y="186" textAnchor="middle" fontSize="9.5" fill="#5A5D73">
        （くさりは糖とリン酸）
      </text>
      <text
        x="250"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        ほどいて横から見ると
      </text>
      <line x1="186" y1="28" x2="186" y2="160" stroke={BLUE} strokeWidth="5" />
      <line x1="314" y1="28" x2="314" y2="160" stroke={BLUE} strokeWidth="5" />
      {pairs.map(([a, b], i) => (
        <g key={i}>
          <BaseBox x={190} y={32 + i * 21} b={a} w={56} />
          <BaseBox x={254} y={32 + i * 21} b={b} w={56} />
        </g>
      ))}
      <text
        x="250"
        y="178"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        AはTと、GはCと、かならず対になる
      </text>
    </svg>
  );
}

function DnaCopy() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        2本のくさりがファスナーのように開き、それぞれのくさりに決まった相手の塩基がついて、もとと同じDNAが2つできる、という図
      </title>
      <text
        x="60"
        y="16"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        もとのDNA
      </text>
      {(["A", "G", "T", "C"] as const).map((a, i) => {
        const b = { A: "T", G: "C", T: "A", C: "G" }[a];
        return (
          <g key={i}>
            <BaseBox x={22} y={26 + i * 22} b={a} w={36} />
            <BaseBox x={62} y={26 + i * 22} b={b} w={36} />
          </g>
        );
      })}
      <Arrow x1={108} y1={68} x2={138} y2={68} />
      <text x="123" y="58" textAnchor="middle" fontSize="10" {...T}>
        開く
      </text>
      {[0, 1].map((k) => (
        <g key={k}>
          <text
            x={198 + k * 104}
            y="16"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {k === 0 ? "コピー1" : "コピー2"}
          </text>
          {(["A", "G", "T", "C"] as const).map((a, i) => {
            const b = { A: "T", G: "C", T: "A", C: "G" }[a];
            return (
              <g key={i}>
                <g opacity={k === 0 ? 1 : 0.45}>
                  <BaseBox x={160 + k * 104} y={26 + i * 22} b={a} w={36} />
                </g>
                <g opacity={k === 0 ? 0.45 : 1}>
                  <BaseBox x={200 + k * 104} y={26 + i * 22} b={b} w={36} />
                </g>
              </g>
            );
          })}
        </g>
      ))}
      <text x="180" y="132" textAnchor="middle" fontSize="10.5" {...T}>
        こい色＝もとのくさり、うすい色＝新しくついた塩基
      </text>
      <text
        x="180"
        y="164"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={GREEN}
      >
        相手が決まっているから、同じものが2つできる
      </text>
    </svg>
  );
}

function BohrCollapse() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        それまでの理論では、原子核のまわりを回る電子は光を出しながらエネルギーを失い、うずをまいて原子核に落ちてしまうはずだった、という図
      </title>
      <path
        d={Array.from({ length: 90 }, (_, n) => {
          const t = (n / 89) * Math.PI * 6;
          const r = 62 - (n / 89) * 54;
          return `${n === 0 ? "M" : "L"}${(100 + r * Math.cos(t)).toFixed(1)} ${(88 + r * Math.sin(t)).toFixed(1)}`;
        }).join(" ")}
        fill="none"
        stroke={BLUE}
        strokeWidth="1.8"
        strokeDasharray="5 3"
      />
      <circle
        cx="100"
        cy="88"
        r="8"
        fill={RED}
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="162"
        cy="88"
        r="5"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="100" y="170" textAnchor="middle" fontSize="11" {...T}>
        うずをまいて落ちるはず
      </text>
      <text
        x="262"
        y="34"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        それまでの理論だと
      </text>
      <text x="262" y="58" textAnchor="middle" fontSize="11" {...T}>
        ・原子はつぶれてしまう
      </text>
      <text x="262" y="76" textAnchor="middle" fontSize="11" {...T}>
        ・光はなめらかな色の帯になる
      </text>
      <text
        x="262"
        y="108"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        じっさいは
      </text>
      <text x="262" y="130" textAnchor="middle" fontSize="11" {...T}>
        ・原子はつぶれない
      </text>
      <text x="262" y="148" textAnchor="middle" fontSize="11" {...T}>
        ・光は決まった色の線だけ
      </text>
    </svg>
  );
}

function BohrOrbits() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        電子は決まった軌道だけを回る。外がわの軌道から内がわの軌道へとびうつるとき、差のエネルギーが光として出る、という図
      </title>
      {[22, 46, 78].map((r) => (
        <circle
          key={r}
          cx="110"
          cy="96"
          r={r}
          fill="none"
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <circle
        cx="110"
        cy="96"
        r="8"
        fill={RED}
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="188"
        cy="96"
        r="5"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
      <circle
        cx="156"
        cy="96"
        r="5"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <Arrow x1={182} y1={96} x2={164} y2={96} />
      <path
        d="M160 86 q8 -10 16 0 q8 10 16 0 q8 -10 16 0 q8 10 16 0 q8 -10 16 0"
        fill="none"
        stroke="#7A3FC4"
        strokeWidth="2.5"
      />
      <text
        x="262"
        y="72"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill="#7A3FC4"
      >
        光が出る
      </text>
      <text x="270" y="116" textAnchor="middle" fontSize="10.5" {...T}>
        光のエネルギー
      </text>
      <text x="270" y="132" textAnchor="middle" fontSize="10.5" {...T}>
        ＝2つの軌道の
      </text>
      <text x="270" y="148" textAnchor="middle" fontSize="10.5" {...T}>
        エネルギーの差
      </text>
      <text x="110" y="186" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        ゆるされた軌道は、とびとび
      </text>
    </svg>
  );
}

function BohrLines() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        水素の出す光は、赤、青緑、青、紫の決まった色の線になる。ボーアの考えで計算すると、この線の位置が説明できた、という図
      </title>
      <text
        x="180"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        水素が出す光（目に見える線。位置はイメージ）
      </text>
      <rect
        x="30"
        y="30"
        width="300"
        height="46"
        fill="#15172B"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[
        [296, "#E4572E"],
        [148, "#3FC4C4"],
        [96, "#4A6CF2"],
        [68, "#7A3FC4"],
      ].map(([x, c]) => (
        <line
          key={String(x)}
          x1={Number(x)}
          y1={32}
          x2={Number(x)}
          y2={74}
          stroke={String(c)}
          strokeWidth="4"
        />
      ))}
      <text x="296" y="92" textAnchor="middle" fontSize="10" {...T}>
        赤
      </text>
      <text x="148" y="92" textAnchor="middle" fontSize="10" {...T}>
        青緑
      </text>
      <text x="96" y="92" textAnchor="middle" fontSize="10" {...T}>
        青
      </text>
      <text x="68" y="92" textAnchor="middle" fontSize="10" {...T}>
        紫
      </text>
      <text
        x="180"
        y="118"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={GREEN}
      >
        軌道のとびうつりで、線の色が計算どおりに出る
      </text>
      <text x="180" y="138" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        計算した定数と、実験の値とのちがいは1%
      </text>
    </svg>
  );
}

function PavlovQuestion() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        食べものが胃に入ると消化の液が出る。その液は、いつ、どれだけ、何の合図で出るのか、わかっていなかった、という図
      </title>
      <circle
        cx="60"
        cy="50"
        r="16"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="26"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        食べもの
      </text>
      <Arrow x1={78} y1={60} x2={118} y2={84} />
      <path
        d="M124 70 q40 -20 62 14 q14 30 -18 46 q-40 14 -52 -18 q-6 -24 8 -42 Z"
        fill="#F7D9D0"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="150"
        y="104"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        胃
      </text>
      {[136, 150, 164].map((x) => (
        <path
          key={x}
          d={`M${x} 118 v10`}
          stroke={BLUE}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
      <text x="150" y="148" textAnchor="middle" fontSize="10.5" fill={BLUE}>
        消化の液
      </text>
      <text
        x="270"
        y="50"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        液が出る合図は？
      </text>
      <text x="270" y="78" textAnchor="middle" fontSize="11" {...T}>
        ・神経は関係ない？
      </text>
      <text x="270" y="98" textAnchor="middle" fontSize="11" {...T}>
        ・何かがふれれば出る？
      </text>
      <text x="270" y="118" textAnchor="middle" fontSize="11" {...T}>
        ・食べものでちがう？
      </text>
      <text x="270" y="148" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        体の中は、外から見えない
      </text>
    </svg>
  );
}

function PavlovNerve() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        食べものを口に入れると、合図が神経を通って胃にとどき、胃の液が出る。神経を切ると液は出ない、という図
      </title>
      <text
        x="92"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        神経がつながっている
      </text>
      <Box x={20} y={28} w={56} h={30} lines={["口"]} />
      <Box x={110} y={28} w={56} h={30} lines={["脳"]} />
      <Arrow x1={78} y1={43} x2={106} y2={43} />
      <line x1="138" y1="60" x2="138" y2="100" stroke={RED} strokeWidth="3" />
      <text x="146" y="84" fontSize="10" fill={RED}>
        神経
      </text>
      <Box x={110} y={102} w={56} h={30} lines={["胃"]} />
      <text
        x="92"
        y="156"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={GREEN}
      >
        液が出る
      </text>
      <line
        x1="184"
        y1="14"
        x2="184"
        y2="166"
        stroke={GRAY}
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <text
        x="272"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        神経を切ると
      </text>
      <Box x={200} y={28} w={56} h={30} lines={["口"]} />
      <Box x={290} y={28} w={56} h={30} lines={["脳"]} />
      <Arrow x1={258} y1={43} x2={286} y2={43} />
      <line x1="318" y1="60" x2="318" y2="74" stroke={RED} strokeWidth="3" />
      <line x1="318" y1="88" x2="318" y2="100" stroke={RED} strokeWidth="3" />
      <text x="330" y="86" fontSize="12" fontWeight="900" fill={INK}>
        ×
      </text>
      <Box x={290} y={102} w={56} h={30} lines={["胃"]} />
      <text
        x="272"
        y="156"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={RED}
      >
        液が出ない
      </text>
      <text x="180" y="176" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        合図は、神経を通っていた
      </text>
    </svg>
  );
}

function PavlovFoods() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        食べものの種類によって、出る胃の液の性質がちがう。パンは消化の成分がいちばん多く酸がいちばん少ない。肉は酸がいちばん多い。牛乳は消化の成分がいちばん少ない、という図
      </title>
      <text
        x="180"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        食べものによって、出る液がちがう
      </text>
      {[
        [64, "パン", "消化の成分が", "いちばん多い", "酸はいちばん少ない"],
        [180, "肉", "酸が", "いちばん多い", ""],
        [296, "牛乳", "消化の成分が", "いちばん少ない", ""],
      ].map(([x, name, a, b, c]) => (
        <g key={String(x)}>
          <rect
            x={Number(x) - 50}
            y={30}
            width="100"
            height="34"
            rx="8"
            fill="#FFF3C9"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={Number(x)}
            y={52}
            textAnchor="middle"
            fontSize="13"
            fontWeight="900"
            {...T}
          >
            {name}
          </text>
          <path d={`M${Number(x)} 66 v14`} stroke={INK} strokeWidth="1.5" />
          <text x={Number(x)} y={98} textAnchor="middle" fontSize="10.5" {...T}>
            {a}
          </text>
          <text
            x={Number(x)}
            y={113}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="900"
            {...T}
          >
            {b}
          </text>
          <text x={Number(x)} y={128} textAnchor="middle" fontSize="10" {...T}>
            {c}
          </text>
        </g>
      ))}
      <text x="180" y="152" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        胃は、食べものに合わせて液を出し分けている
      </text>
    </svg>
  );
}

function RutherfordRays() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        ウランから出る線には、性質のちがうアルファ線とベータ線の2種類がある、という図
      </title>
      <rect
        x="20"
        y="64"
        width="54"
        height="40"
        rx="6"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="47"
        y="89"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ウラン
      </text>
      <Arrow x1={80} y1={76} x2={190} y2={50} />
      <Arrow x1={80} y1={92} x2={190} y2={118} />
      <circle
        cx="200"
        cy="48"
        r="7"
        fill={RED}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="214" y="44" fontSize="12" fontWeight="900" fill={RED}>
        アルファ線
      </text>
      <circle
        cx="200"
        cy="120"
        r="4"
        fill={BLUE}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="214" y="124" fontSize="12" fontWeight="900" fill={BLUE}>
        ベータ線
      </text>
      <text x="180" y="160" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        性質のちがう2種類の線がある（1890年代の終わり）
      </text>
    </svg>
  );
}

function RutherfordChange() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        放射性の元素は、線を出しながらこわれて、別の元素に変わっていく、という図
      </title>
      <circle
        cx="70"
        cy="70"
        r="34"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="70"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        元素A
      </text>
      <text x="70" y="82" textAnchor="middle" fontSize="9.5" {...T}>
        （放射性）
      </text>
      <Arrow x1={110} y1={70} x2={236} y2={70} />
      <text
        x="173"
        y="58"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        こわれる
      </text>
      <Arrow x1={170} y1={76} x2={196} y2={116} />
      <text x="214" y="128" fontSize="10.5" fill={RED}>
        線が出る
      </text>
      <circle
        cx="282"
        cy="70"
        r="34"
        fill="#CDEBD6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="282"
        y="74"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        元素B
      </text>
      <text x="180" y="144" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        ラザフォードとソディの「崩壊説」（1902年）
      </text>
    </svg>
  );
}

function RutherfordChain() {
  return (
    <svg viewBox="0 0 360 120" role="img" className="block h-auto w-full">
      <title>
        ラジウムは、少なくとも7つの段階をへて、つぎつぎと別の物質に変わっていく、という図
      </title>
      <text
        x="180"
        y="18"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        ラジウムは、少なくとも7つの段階をへて変わっていく
      </text>
      <rect
        x="10"
        y="40"
        width="54"
        height="32"
        rx="6"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="37"
        y="61"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        ラジウム
      </text>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <line
            x1={66 + i * 40}
            y1={56}
            x2={82 + i * 40}
            y2={56}
            stroke={INK}
            strokeWidth="1.5"
          />
          <circle
            cx={92 + i * 40}
            cy={56}
            r="10"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text x={92 + i * 40} y={60} textAnchor="middle" fontSize="10" {...T}>
            {i + 1}
          </text>
        </g>
      ))}
      <text x="180" y="98" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        それぞれの段階に、決まった「平均の寿命」がある
      </text>
    </svg>
  );
}

function MorganFly() {
  const rows: [string, string][] = [
    ["新しい世代", "およそ12日ごと"],
    ["1年で", "30世代ほど"],
    ["メスが産む卵", "およそ1000こ"],
    ["染色体の数", "4つ"],
  ];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        ショウジョウバエは世代が短く、たくさん卵を産み、染色体が少ないので、遺伝の研究に向いている、という図
      </title>
      <g transform="translate(62 84)">
        <ellipse
          cx="-22"
          cy="-14"
          rx="22"
          ry="10"
          fill="#DDE3F7"
          stroke={INK}
          strokeWidth="1.2"
          transform="rotate(-25 -22 -14)"
        />
        <ellipse
          cx="22"
          cy="-14"
          rx="22"
          ry="10"
          fill="#DDE3F7"
          stroke={INK}
          strokeWidth="1.2"
          transform="rotate(25 22 -14)"
        />
        <ellipse
          cx="0"
          cy="8"
          rx="11"
          ry="24"
          fill={YEL}
          stroke={INK}
          strokeWidth="1.5"
        />
        <circle
          cx="0"
          cy="-22"
          r="10"
          fill={YEL}
          stroke={INK}
          strokeWidth="1.5"
        />
        <circle cx="-6" cy="-25" r="4" fill={RED} />
        <circle cx="6" cy="-25" r="4" fill={RED} />
      </g>
      <text
        x="62"
        y="146"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ショウジョウバエ
      </text>
      {rows.map(([k, v], i) => (
        <g key={k} transform={`translate(132 ${22 + i * 36})`}>
          <rect
            width="214"
            height="28"
            rx="6"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="10" y="18" fontSize="10.5" {...T}>
            {k}
          </text>
          <text
            x="204"
            y="18"
            textAnchor="end"
            fontSize="12"
            fontWeight="900"
            fill={BLUE}
          >
            {v}
          </text>
        </g>
      ))}
      <text x="239" y="170" textAnchor="middle" fontSize="9.5" fill="#5A5D73">
        数は授賞式のスピーチ（1933年）による
      </text>
    </svg>
  );
}

function MorganWhite() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        白い目のハエが見つかり、白い目の遺伝子は、性を決める染色体といっしょに伝わることがわかった、という図
      </title>
      <g transform="translate(60 70)">
        <circle
          cx="0"
          cy="0"
          r="24"
          fill={YEL}
          stroke={INK}
          strokeWidth="1.5"
        />
        <circle
          cx="-10"
          cy="-4"
          r="8"
          fill={RED}
          stroke={INK}
          strokeWidth="1"
        />
        <circle cx="10" cy="-4" r="8" fill={RED} stroke={INK} strokeWidth="1" />
      </g>
      <text
        x="60"
        y="114"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ふつうは赤い目
      </text>
      <g transform="translate(150 70)">
        <circle
          cx="0"
          cy="0"
          r="24"
          fill={YEL}
          stroke={INK}
          strokeWidth="1.5"
        />
        <circle
          cx="-10"
          cy="-4"
          r="8"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle
          cx="10"
          cy="-4"
          r="8"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="1.2"
        />
      </g>
      <text
        x="150"
        y="114"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        白い目（変異）
      </text>
      <Arrow x1={184} y1={70} x2={226} y2={70} />
      <rect
        x="234"
        y="34"
        width="116"
        height="72"
        rx="8"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect x="250" y="48" width="84" height="14" rx="7" fill={BLUE} />
      <circle
        cx="300"
        cy="55"
        r="5"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1"
      />
      <text
        x="292"
        y="80"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        性を決める染色体に
      </text>
      <text
        x="292"
        y="96"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        のっている
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        オスとメスで、白い目の伝わり方がちがう（伴性遺伝）
      </text>
    </svg>
  );
}

function MorganMap() {
  const genes = [30, 70, 120, 150, 210, 250];
  const cols = [RED, YEL, BLUE, GREEN, RED, YEL];
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        遺伝子は染色体の上に首かざりの玉のように一列にならび、染色体どうしが一部を交換する（乗換え）ので、ならび順と距離の地図が作れる、という図
      </title>
      <text x="16" y="22" fontSize="11" fontWeight="900" {...T}>
        遺伝子は、染色体の上に一列にならぶ
      </text>
      <rect
        x="30"
        y="36"
        width="270"
        height="16"
        rx="8"
        fill="#DDE3F7"
        stroke={INK}
        strokeWidth="1.2"
      />
      {genes.map((g, i) => (
        <circle
          key={g}
          cx={30 + g}
          cy="44"
          r="7"
          fill={cols[i]}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <text x="16" y="84" fontSize="11" fontWeight="900" {...T}>
        乗換え：2本の染色体が、一部を入れかえる
      </text>
      <rect
        x="30"
        y="96"
        width="140"
        height="14"
        rx="7"
        fill="#DDE3F7"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="170"
        y="96"
        width="130"
        height="14"
        rx="7"
        fill="#F9D9CF"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="30"
        y="122"
        width="140"
        height="14"
        rx="7"
        fill="#F9D9CF"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="170"
        y="122"
        width="130"
        height="14"
        rx="7"
        fill="#DDE3F7"
        stroke={INK}
        strokeWidth="1.2"
      />
      <line
        x1="170"
        y1="90"
        x2="170"
        y2="142"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text x="310" y="108" fontSize="9.5" {...T}>
        1本目
      </text>
      <text x="310" y="134" fontSize="9.5" {...T}>
        2本目
      </text>
      <text x="180" y="168" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        入れかわる割合から、遺伝子のならび順の「地図」を作った
      </text>
      <text x="180" y="184" textAnchor="middle" fontSize="9.5" fill="#5A5D73">
        地図は、かけ合わせの結果を数えて計算で求めた
      </text>
    </svg>
  );
}

function InsulinSugar() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        すい臓の中の「ランゲルハンス島」が、血液の中の糖をととのえる物質を出していると考えられていた、という図
      </title>
      <path
        d="M30 90 C 60 50, 130 50, 170 70 C 200 85, 220 80, 240 70 L 246 92 C 220 104, 196 108, 166 96 C 130 82, 70 120, 30 90 Z"
        fill="#F9D9CF"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[
        [80, 82],
        [120, 74],
        [160, 84],
        [205, 88],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="7"
          fill={YEL}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <text
        x="130"
        y="40"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        すい臓
      </text>
      <text x="130" y="132" textAnchor="middle" fontSize="10.5" {...T}>
        黄色の点：ランゲルハンス島（1869年に見つかる）
      </text>
      <Arrow x1={252} y1={80} x2={290} y2={80} />
      <rect
        x="296"
        y="52"
        width="56"
        height="56"
        rx="8"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="324"
        y="76"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        血液の
      </text>
      <text
        x="324"
        y="92"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        糖
      </text>
      <text x="180" y="160" textAnchor="middle" fontSize="10" fill="#5A5D73">
        すい臓をとった犬は糖尿病になる（1889年）
      </text>
    </svg>
  );
}

function InsulinDuct() {
  const box = (x: number, label: string, sub: string, fill: string) => (
    <g transform={`translate(${x} 40)`}>
      <rect
        width="100"
        height="70"
        rx="8"
        fill={fill}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="50"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        {label}
      </text>
      <text x="50" y="50" textAnchor="middle" fontSize="9.5" {...T}>
        {sub}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        すい臓の管をしばると、消化液トリプシンをつくる細胞はこわれるが、島はのこる。そこからインスリンを取り出す、という図
      </title>
      {box(8, "管をしばる", "すい臓の管", "#FFFFFF")}
      <Arrow x1={112} y1={75} x2={128} y2={75} />
      {box(130, "トリプシンの", "細胞がこわれる", "#F9D9CF")}
      <Arrow x1={234} y1={75} x2={250} y2={75} />
      {box(252, "島がのこる", "→ とり出す", "#FCEBB0")}
      <text x="180" y="140" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        トリプシンがインスリンをこわしてしまうのを、さけるくふう
      </text>
    </svg>
  );
}

function InsulinTimeline() {
  const ev: [string, string][] = [
    ["1869年", "ランゲルハンスが島を記す"],
    ["1889年", "すい臓をとると糖尿病に"],
    ["1921年5月", "トロントで実験開始"],
    ["1922年1月", "はじめて患者に注射"],
    ["1923年", "ノーベル賞"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>インスリンの発見までの年表</title>
      <line x1="40" y1="20" x2="40" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="40"
            cy="0"
            r="6"
            fill={i >= 2 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="56" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="140" y="4" fontSize="11" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function LandsteinerClump() {
  const cells = (cx: number, cy: number, clump: boolean) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i / 6) * Math.PI * 2;
      const r = clump ? 9 : 26;
      return (
        <circle
          key={i}
          cx={cx + r * Math.cos(a) + (clump ? 0 : (i % 2) * 6)}
          cy={cy + r * Math.sin(a)}
          r="7"
          fill={RED}
          stroke={INK}
          strokeWidth="1"
        />
      );
    });
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        ある人の血清に、別の人の赤血球をまぜると、かたまる組み合わせと、かたまらない組み合わせがある、という図
      </title>
      <text
        x="90"
        y="22"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        かたまらない
      </text>
      <circle
        cx="90"
        cy="82"
        r="48"
        fill="#FCEBB0"
        stroke={INK}
        strokeWidth="1.2"
      />
      {cells(90, 82, false)}
      <text
        x="270"
        y="22"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        かたまる（凝集）
      </text>
      <circle
        cx="270"
        cy="82"
        r="48"
        fill="#FCEBB0"
        stroke={INK}
        strokeWidth="1.2"
      />
      {cells(270, 82, true)}
      <text x="180" y="152" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        黄色：ある人の血清　赤：別の人の赤血球（1900年）
      </text>
    </svg>
  );
}

function LandsteinerGroups() {
  const g: [string, string[], string][] = [
    ["A型", ["A"], YEL],
    ["B型", ["B"], BLUE],
    ["AB型", ["A", "B"], GREEN],
    ["O型", [], GRAY],
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        赤血球の表面にある2種類の目じるしAとBの、あるなしで、血液はA型・B型・AB型・O型の4つに分かれる、という図
      </title>
      {g.map(([name, marks, col], i) => {
        const cx = 50 + i * 87;
        return (
          <g key={name}>
            <circle
              cx={cx}
              cy="70"
              r="30"
              fill="#F9D9CF"
              stroke={INK}
              strokeWidth="1.5"
            />
            {marks.map((m, k) => (
              <g key={m}>
                <rect
                  x={cx - 22 + k * 24}
                  y="34"
                  width="20"
                  height="16"
                  rx="3"
                  fill={col}
                  stroke={INK}
                  strokeWidth="1"
                />
                <text
                  x={cx - 12 + k * 24}
                  y="46"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="900"
                  fill={col === BLUE || col === GREEN ? "#FFFFFF" : INK}
                >
                  {m}
                </text>
              </g>
            ))}
            <text
              x={cx}
              y="122"
              textAnchor="middle"
              fontSize="13"
              fontWeight="900"
              {...T}
            >
              {name}
            </text>
          </g>
        );
      })}
      <text x="180" y="156" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        Oは「AやBの目じるしがない」ことをあらわす
      </text>
    </svg>
  );
}

function LandsteinerTimeline() {
  const ev: [string, string][] = [
    ["1900年", "血液がかたまる組み合わせに気づく"],
    ["1901年", "血液を3つのグループに分ける"],
    ["その翌年", "別の研究者がもう1つ（AB）を見つける"],
    ["1909年", "A・B・AB・Oの4つの分け方"],
    ["1930年", "ノーベル賞"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>血液型の発見の年表</title>
      <line x1="30" y1="20" x2="30" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 4 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="112" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function RamanScatter() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1つの色にしぼった光を物質に当てると、散らばった光の中に、ほんの少しだけ、ちがう色の光がまじっている、という図
      </title>
      <rect
        x="10"
        y="62"
        width="56"
        height="36"
        rx="6"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="38"
        y="84"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        水銀灯
      </text>
      <Arrow x1={70} y1={80} x2={140} y2={80} />
      <text x="105" y="70" textAnchor="middle" fontSize="9.5" {...T}>
        1つの色
      </text>
      <circle
        cx="170"
        cy="80"
        r="26"
        fill="#DDE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="170"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        物質
      </text>
      <Arrow x1={196} y1={70} x2={270} y2={30} />
      <Arrow x1={200} y1={80} x2={280} y2={80} />
      <Arrow x1={196} y1={92} x2={270} y2={132} />
      <text x="276" y="28" fontSize="10" fontWeight="900" fill={BLUE}>
        同じ色（多い）
      </text>
      <text x="286" y="84" fontSize="10" fontWeight="900" fill={RED}>
        ちがう色
      </text>
      <text x="286" y="98" fontSize="9" fill={RED}>
        （ほんの少し）
      </text>
      <text x="276" y="140" fontSize="10" fontWeight="900" fill={BLUE}>
        同じ色（多い）
      </text>
      <text x="180" y="164" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        散らばった光を分光器で調べた（1928年）
      </text>
    </svg>
  );
}

function RamanLines() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        分光器で見ると、もとの光の線の両がわに、同じ間かくで新しい線があらわれる、という図
      </title>
      <rect x="20" y="30" width="320" height="60" rx="6" fill="#15172B" />
      <line
        x1="180"
        y1="34"
        x2="180"
        y2="86"
        stroke="#FFFFFF"
        strokeWidth="5"
      />
      <line
        x1="120"
        y1="40"
        x2="120"
        y2="80"
        stroke="#7FA3FF"
        strokeWidth="2.5"
      />
      <line
        x1="240"
        y1="40"
        x2="240"
        y2="80"
        stroke="#FF8A65"
        strokeWidth="2.5"
      />
      <text
        x="180"
        y="108"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        もとの光
      </text>
      <text
        x="120"
        y="108"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        新しい線
      </text>
      <text
        x="240"
        y="108"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        新しい線
      </text>
      <text x="180" y="136" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        間かくは物質ごとに決まっている → 分子を知る手がかり
      </text>
    </svg>
  );
}

function RamanEnergy() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        光と分子のあいだでエネルギーがやりとりされるので、出てくる光の色が少し変わる、という図
      </title>
      <Arrow x1={20} y1={70} x2={120} y2={70} />
      <text
        x="70"
        y="58"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={BLUE}
      >
        入る光
      </text>
      <circle
        cx="160"
        cy="70"
        r="10"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="200"
        cy="70"
        r="10"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <path
        d="M170 70 q5 -8 10 0 q5 8 10 0"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="100"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        ふるえる分子
      </text>
      <Arrow x1={222} y1={70} x2={330} y2={70} />
      <text
        x="276"
        y="58"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        出る光（色が少し変わる）
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        光と分子のあいだで、エネルギーがやりとりされる
      </text>
    </svg>
  );
}

function PlanckCurve() {
  const real = Array.from({ length: 41 }, (_, i) => {
    const x = 0.15 + i * 0.12;
    const y = (x * x * x) / (Math.exp(x) - 1);
    return `${30 + i * 7},${130 - y * 70}`;
  }).join(" ");
  const classic = Array.from({ length: 17 }, (_, i) => {
    const x = 0.15 + i * 0.12;
    const y = x * x;
    return [30 + i * 7, 130 - y * 70] as const;
  })
    .filter(([, y]) => y >= 14)
    .map(([x, y]) => `${x},${y}`)
    .join(" ");
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        熱い物が出す光の強さは、実際には山の形になるのに、古い物理の計算では、波長の短い光ほど強くなり、どこまでも大きくなってしまう、という図
      </title>
      <line x1="30" y1="132" x2="330" y2="132" stroke={INK} strokeWidth="1.5" />
      <line x1="30" y1="132" x2="30" y2="20" stroke={INK} strokeWidth="1.5" />
      <polyline points={real} fill="none" stroke={BLUE} strokeWidth="3" />
      <polyline
        points={classic}
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
        strokeDasharray="6 4"
      />
      <text x="96" y="16" fontSize="10.5" fontWeight="900" fill={RED}>
        ↑ 古い計算：どこまでも大きく
      </text>
      <text x="200" y="100" fontSize="10.5" fontWeight="900" fill={BLUE}>
        実際の光：山の形
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" {...T}>
        光の振動数（右ほど、波長が短い）→
      </text>
      <text x="180" y="172" textAnchor="middle" fontSize="10" fill="#5A5D73">
        熱い物（黒体）が出す光の強さ。図は形のイメージ
      </text>
    </svg>
  );
}

function PlanckSteps() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        エネルギーは、なめらかな坂ではなく、hνという決まった大きさの階段のように、とびとびの値しかとれない、という図
      </title>
      <text
        x="90"
        y="20"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        それまでの考え
      </text>
      <polygon
        points="20,140 160,140 160,40"
        fill="#DDE3F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="90" y="160" textAnchor="middle" fontSize="10" {...T}>
        なめらかな坂（どんな値も）
      </text>
      <text
        x="270"
        y="20"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        プランクの考え
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={200 + i * 28}
          y={120 - i * 20}
          width="28"
          height={20 + i * 20}
          fill="#FCEBB0"
          stroke={INK}
          strokeWidth="1.2"
        />
      ))}
      <text
        x="214"
        y="114"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        hν
      </text>
      <text x="270" y="160" textAnchor="middle" fontSize="10" {...T}>
        hνずつの階段（とびとび）
      </text>
    </svg>
  );
}

function PlanckTimeline() {
  const ev: [string, string][] = [
    ["1879年", "ミュンヘンで博士に"],
    ["1889年", "ベルリン大学へ（キルヒホフのあと）"],
    ["1900年", "エネルギー量子の考えを発表"],
    ["その後", "アインシュタイン・ボーアが発展"],
    ["1919年", "1918年のノーベル賞を受ける"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>プランクと量子の考えの年表</title>
      <line x1="30" y1="20" x2="30" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 2 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="104" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function KochCulture() {
  const dots: [number, number, string][] = [
    [40, 70, RED],
    [58, 84, BLUE],
    [48, 96, YEL],
    [66, 64, RED],
    [34, 88, BLUE],
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        まざった細菌を、かためた栄養（寒天など）の上にうすくぬると、1つずつがはなれて育って「集落」になり、1種類だけを取り出せる、という図
      </title>
      <circle
        cx="52"
        cy="80"
        r="40"
        fill="#F3EFE2"
        stroke={INK}
        strokeWidth="1.5"
      />
      {dots.map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={c} />
      ))}
      <text
        x="52"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        まざった細菌
      </text>
      <Arrow x1={98} y1={80} x2={132} y2={80} />
      <ellipse
        cx="180"
        cy="80"
        rx="44"
        ry="40"
        fill="#FCEBB0"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[
        [160, 64, RED],
        [196, 62, BLUE],
        [168, 98, YEL],
        [200, 96, RED],
        [182, 80, BLUE],
      ].map(([x, y, c], i) => (
        <circle
          key={i}
          cx={x as number}
          cy={y as number}
          r="7"
          fill={c as string}
          stroke={INK}
          strokeWidth="0.8"
        />
      ))}
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        かためた栄養の上で
      </text>
      <text
        x="180"
        y="154"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        はなれて育つ（集落）
      </text>
      <Arrow x1={228} y1={80} x2={262} y2={80} />
      <circle
        cx="306"
        cy="80"
        r="40"
        fill="#F3EFE2"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[
        [292, 66],
        [316, 70],
        [300, 92],
        [322, 94],
        [306, 80],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={RED} />
      ))}
      <text
        x="306"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        1種類だけ
      </text>
      <text
        x="306"
        y="154"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        （純粋培養）
      </text>
    </svg>
  );
}

function KochSteps() {
  const s: [string, string][] = [
    ["見つける", "病気の体から"],
    ["染めて見る", "顕微鏡で"],
    ["育てる", "1種類だけ"],
    ["うつす", "動物で確かめる"],
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        結核の菌を、見つける、染めて見る、1種類だけ育てる、動物で確かめる、の順に調べた、という図
      </title>
      {s.map(([a, b], i) => {
        const x = 8 + i * 88;
        return (
          <g key={a}>
            <rect
              x={x}
              y="40"
              width="78"
              height="70"
              rx="8"
              fill={i === 3 ? "#F9D9CF" : "#FFFFFF"}
              stroke={INK}
              strokeWidth="1.2"
            />
            <text
              x={x + 39}
              y="70"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="900"
              {...T}
            >
              {a}
            </text>
            <text x={x + 39} y="90" textAnchor="middle" fontSize="9.5" {...T}>
              {b}
            </text>
            {i < 3 && <Arrow x1={x + 80} y1={75} x2={x + 88} y2={75} />}
          </g>
        );
      })}
      <text x="180" y="140" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        1882年3月24日、ベルリンの学会で発表した内容
      </text>
    </svg>
  );
}

function KochTimeline() {
  const ev: [string, string][] = [
    ["1876年", "炭疽（たんそ）の菌の研究"],
    ["1880年", "ベルリンの帝国保健局へ"],
    ["1882年", "結核の菌を発表"],
    ["1883年", "エジプトでコレラの菌"],
    ["1890年", "ツベルクリンを発表"],
    ["1905年", "ノーベル賞"],
  ];
  return (
    <svg viewBox="0 0 360 230" role="img" className="block h-auto w-full">
      <title>コッホの研究の年表</title>
      <line x1="30" y1="20" x2="30" y2="214" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 37})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 2 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="104" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BecquerelQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        X線が出るとき管が光っていたので、光る物（りん光を出す物）もX線を出すのではないか、と考えた、という図
      </title>
      <rect
        x="14"
        y="40"
        width="110"
        height="60"
        rx="10"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="69"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        X線の管
      </text>
      <text x="69" y="84" textAnchor="middle" fontSize="10" {...T}>
        ぼんやり光っていた
      </text>
      <Arrow x1={130} y1={70} x2={170} y2={70} />
      <text
        x="150"
        y="58"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={RED}
      >
        ?
      </text>
      <rect
        x="176"
        y="40"
        width="170"
        height="60"
        rx="10"
        fill="#FCEBB0"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="261"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        光る物（ウランの塩など）も
      </text>
      <text
        x="261"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        X線を出すのでは？
      </text>
      <text x="180" y="136" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        ポアンカレとX線の話をしたあと、確かめることにした
      </text>
    </svg>
  );
}

function BecquerelPlate() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        黒い紙でつつんだ写真の板の上にウランの塩をおくと、光を当てなくても、板が黒くなった、という図
      </title>
      <rect x="30" y="96" width="140" height="22" rx="3" fill="#15172B" />
      <text
        x="100"
        y="111"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill="#FFFFFF"
      >
        黒い紙でつつんだ写真の板
      </text>
      <rect
        x="70"
        y="72"
        width="60"
        height="22"
        rx="4"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="100"
        y="87"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ウランの塩
      </text>
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={84 + i * 16}
          y1="94"
          x2={84 + i * 16}
          y2="104"
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="2 2"
        />
      ))}
      <text x="100" y="146" textAnchor="middle" fontSize="10.5" {...T}>
        光を当てなくても…
      </text>
      <Arrow x1={182} y1={100} x2={214} y2={100} />
      <rect
        x="222"
        y="60"
        width="120"
        height="80"
        rx="4"
        fill="#F3EFE2"
        stroke={INK}
        strokeWidth="1.2"
      />
      <ellipse cx="282" cy="100" rx="34" ry="16" fill="#5A5D73" opacity="0.8" />
      <text
        x="282"
        y="160"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        板が黒くなった
      </text>
      <text
        x="180"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        1896年、ウランは自分で、見えない放射線を出していた
      </text>
    </svg>
  );
}

function BecquerelTimeline() {
  const ev: [string, string][] = [
    ["1896年", "ベクレルが、ウランの出す放射線を見つける"],
    ["その後", "キュリー夫妻が、ほかの元素を調べる"],
    ["", "ポロニウム・ラジウムを見つける"],
    ["1903年", "3人でノーベル物理学賞"],
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>放射能の発見からノーベル賞までの年表</title>
      <line x1="30" y1="20" x2="30" y2="150" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={i} transform={`translate(0 ${28 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 3 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="100" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function JjthomsonTube() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        空気をぬいたガラス管に電気を流すと出る「陰極線」の正体は何か、という問いの図
      </title>
      <path
        d="M30 60 Q30 40 60 40 L300 40 Q330 40 330 70 Q330 100 300 100 L60 100 Q30 100 30 80 Z"
        fill="#EEF2FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="42"
        y="56"
        width="10"
        height="28"
        fill={GRAY}
        stroke={INK}
        strokeWidth="1"
      />
      <text x="47" y="122" textAnchor="middle" fontSize="10" {...T}>
        陰極（−）
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={90 + i * 46} cy={70} r="4" fill={BLUE} />
      ))}
      <line
        x1="58"
        y1="70"
        x2="300"
        y2="70"
        stroke={BLUE}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text
        x="190"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        空気をぬいたガラス管
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        この「陰極線」の正体は？
      </text>
    </svg>
  );
}

function JjthomsonMass() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        陰極線のつぶ（電子）は、いちばん軽い水素の原子より、およそ1000分の1しか重さがない、という図
      </title>
      <circle
        cx="100"
        cy="80"
        r="44"
        fill="#FCEBB0"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="100"
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        水素の原子
      </text>
      <text x="100" y="94" textAnchor="middle" fontSize="9.5" {...T}>
        いちばん軽い原子
      </text>
      <circle cx="260" cy="80" r="4" fill={BLUE} />
      <text
        x="260"
        y="104"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        電子（−）
      </text>
      <text
        x="180"
        y="84"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        {...T}
      >
        ≫
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10.5" fill="#5A5D73">
        重さは、水素の原子のおよそ1000分の1（授賞式のスピーチ）
      </text>
    </svg>
  );
}

function JjthomsonTimeline() {
  const ev: [string, string][] = [
    ["1884年", "ケンブリッジのキャベンディッシュ教授に"],
    ["1897年", "王立研究所の講演で発表（4月30日）"],
    ["1906年", "ノーベル物理学賞"],
    ["1908年", "ナイトの称号"],
    ["1937年", "息子のジョージもノーベル物理学賞"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>J.J.トムソンの年表</title>
      <line x1="30" y1="20" x2="30" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 1 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="104" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

// マルコーニ：電線をはる有線の電信と、電波で送る無線電信のちがい
function MarconiWire() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        有線の電信は電線で結ぶ。無線電信は電波で、電線なしに海もこえる
      </title>
      <text x="12" y="22" fontSize="12" fontWeight="900" {...T}>
        有線の電信
      </text>
      <rect
        x="20"
        y="36"
        width="34"
        height="26"
        rx="4"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="306"
        y="36"
        width="34"
        height="26"
        rx="4"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="54" y1="49" x2="306" y2="49" stroke={INK} strokeWidth="2" />
      <text x="180" y="42" textAnchor="middle" fontSize="10.5" fill={GRAY}>
        電線をはらないと、とどかない
      </text>
      <text x="12" y="98" fontSize="12" fontWeight="900" {...T}>
        無線電信
      </text>
      <rect
        x="20"
        y="130"
        width="34"
        height="26"
        rx="4"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="37" y1="130" x2="37" y2="108" stroke={INK} strokeWidth="1.5" />
      <rect
        x="306"
        y="130"
        width="34"
        height="26"
        rx="4"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line
        x1="323"
        y1="130"
        x2="323"
        y2="108"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${60 + i * 14} ${104 - i * 6} q${10 + i * 6} ${8 + i * 4} 0 ${18 + i * 10}`}
          fill="none"
          stroke={BLUE}
          strokeWidth="1.8"
        />
      ))}
      <path
        d="M120 150 q30 -8 60 0 t60 0 t60 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="1.2"
        opacity="0.5"
      />
      <text x="180" y="176" textAnchor="middle" fontSize="10.5" fill={BLUE}>
        電波で送る。海の上の船にもとどく
      </text>
    </svg>
  );
}

// マルコーニ：とどいた距離の記録（棒の長さは実際の比ではない）
function MarconiDistance() {
  const ev: [string, string, number][] = [
    ["1895年", "父の家の実験　約2.4km", 40],
    ["1897年", "スペツィア　約19km", 80],
    ["1899年", "イギリス海峡をこえる", 140],
    ["1901年", "大西洋をこえる　約3400km", 240],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>
        マルコーニの無線がとどいた距離の記録。1895年の約2.4kmから、1901年の大西洋横断へ
      </title>
      {ev.map(([y, t, w], i) => (
        <g key={y} transform={`translate(0 ${18 + i * 42})`}>
          <text x="8" y="16" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <rect
            x="60"
            y="4"
            width={w}
            height="16"
            rx="3"
            fill={i === 3 ? RED : YEL}
            stroke={INK}
            strokeWidth="1"
          />
          <text x="62" y="36" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="194" textAnchor="middle" fontSize="10" fill={GRAY}>
        棒の長さは順番を示すだけで、実際の距離の比ではありません
      </text>
    </svg>
  );
}

// マルコーニとブラウン：2人の仕事の分担（授賞式のスピーチの説明）
function MarconiBraun() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        マルコーニは無線電信を使えるしくみに仕上げ、ブラウンは送信機の回路を改良した
      </title>
      <rect
        x="10"
        y="14"
        width="160"
        height="120"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="36"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        マルコーニ
      </text>
      <text x="90" y="62" textAnchor="middle" fontSize="10.5" {...T}>
        無線電信を
      </text>
      <text x="90" y="78" textAnchor="middle" fontSize="10.5" {...T}>
        使えるしくみに仕上げた
      </text>
      <text x="90" y="104" textAnchor="middle" fontSize="10" fill={GRAY}>
        最初の実験・特許・会社
      </text>
      <rect
        x="190"
        y="14"
        width="160"
        height="120"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="36"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        ブラウン
      </text>
      <text x="270" y="62" textAnchor="middle" fontSize="10.5" {...T}>
        送信機の回路を改良
      </text>
      <text x="270" y="78" textAnchor="middle" fontSize="10.5" {...T}>
        弱まる・まざるを減らした
      </text>
      <text x="270" y="104" textAnchor="middle" fontSize="10" fill={GRAY}>
        ドイツ・シュトラスブルク大学
      </text>
      <text
        x="180"
        y="162"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1909年 2人で ノーベル物理学賞
      </text>
      <text x="180" y="182" textAnchor="middle" fontSize="10" fill={GRAY}>
        授賞式のスピーチの説明をもとにした図
      </text>
    </svg>
  );
}

// エールリヒ：色素で、細胞や細菌を染め分ける
function EhrlichStain() {
  const dots: [number, number, string][] = [
    [40, 60, BLUE],
    [70, 90, RED],
    [100, 55, BLUE],
    [130, 95, RED],
    [60, 125, BLUE],
    [115, 130, RED],
  ];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        染める前は見分けにくいものも、色素で染めると色で見分けられる
      </title>
      <circle
        cx="85"
        cy="92"
        r="66"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      {dots.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="9"
          fill="#E6E6EC"
          stroke={GRAY}
          strokeWidth="1"
        />
      ))}
      <text x="85" y="174" textAnchor="middle" fontSize="11" {...T}>
        染める前
      </text>
      <path
        d="M162 92 H198 M190 85 L199 92 L190 99"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="180" y="78" textAnchor="middle" fontSize="10.5" fill={BLUE}>
        色素
      </text>
      <circle
        cx="275"
        cy="92"
        r="66"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      {dots.map(([x, y, c], i) => (
        <circle
          key={i}
          cx={x + 190}
          cy={y}
          r="9"
          fill={c}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <text x="275" y="174" textAnchor="middle" fontSize="11" {...T}>
        染めると、色で見分けられる
      </text>
    </svg>
  );
}

// エールリヒ：血清の強さを「単位」でそろえる
function EhrlichUnit() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>強さのわからない血清を、基準とくらべて単位で表す</title>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${24 + i * 56} 30)`}>
          <rect
            x="0"
            y="0"
            width="30"
            height="70"
            rx="6"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect
            x="2"
            y={70 - (i + 1) * 18}
            width="26"
            height={(i + 1) * 18 - 2}
            rx="4"
            fill={YEL}
          />
          <text
            x="15"
            y="94"
            textAnchor="middle"
            fontSize="16"
            fontWeight="900"
            {...T}
          >
            ?
          </text>
        </g>
      ))}
      <text x="96" y="148" textAnchor="middle" fontSize="11" {...T}>
        強さがわからない血清
      </text>
      <path
        d="M200 66 H236 M228 59 L237 66 L228 73"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="252"
        y="30"
        width="90"
        height="70"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="297"
        y="60"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        基準とくらべて
      </text>
      <text
        x="297"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        「単位」で表す
      </text>
      <text x="297" y="148" textAnchor="middle" fontSize="11" {...T}>
        同じものさしで
      </text>
    </svg>
  );
}

// エールリヒとメチニコフ：授賞式のスピーチが説明した、2つの免疫
function EhrlichTwo() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        細胞が病原菌を食べる免疫（メチニコフ）と、毒にはたらく抗体の免疫（エールリヒ）
      </title>
      <rect
        x="10"
        y="14"
        width="160"
        height="118"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="36"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        {...T}
      >
        メチニコフ
      </text>
      <circle
        cx="78"
        cy="78"
        r="22"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle cx="112" cy="78" r="6" fill={RED} />
      <text x="90" y="122" textAnchor="middle" fontSize="10.5" {...T}>
        細胞が病原菌を食べる
      </text>
      <rect
        x="190"
        y="14"
        width="160"
        height="118"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="36"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        {...T}
      >
        エールリヒ
      </text>
      <path
        d="M252 66 v14 M252 80 l-9 -9 M252 80 l9 -9"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="290" cy="76" r="8" fill={YEL} stroke={INK} strokeWidth="1" />
      <text x="270" y="122" textAnchor="middle" fontSize="10.5" {...T}>
        抗体が毒にはたらく
      </text>
      <text
        x="180"
        y="160"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1908年 2人で 免疫の研究に ノーベル賞
      </text>
    </svg>
  );
}

// ベーリング：細菌を殺すのではなく、細菌の「毒」を打ち消す
function BehringToxin() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>細菌が毒を出す。抗毒素は、その毒を打ち消す</title>
      <ellipse
        cx="60"
        cy="70"
        rx="34"
        ry="18"
        fill={GRAY}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="60" y="110" textAnchor="middle" fontSize="11" {...T}>
        細菌
      </text>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={120 + i * 22}
          cy={60 + (i % 2) * 18}
          r="7"
          fill={RED}
        />
      ))}
      <text x="142" y="110" textAnchor="middle" fontSize="11" fill={RED}>
        毒
      </text>
      <path
        d="M200 70 H232 M224 63 L233 70 L224 77"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx="270" cy="70" r="7" fill={RED} />
      <path
        d="M290 58 v14 M290 72 l-8 -8 M290 72 l8 -8"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
        strokeLinecap="round"
        transform="rotate(90 290 66)"
      />
      <text x="290" y="110" textAnchor="middle" fontSize="11" fill={BLUE}>
        抗毒素が毒を打ち消す
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10.5" fill={GRAY}>
        細菌を殺すのではなく、毒にはたらく、という考え
      </text>
    </svg>
  );
}

// ベーリングと北里：弱めた毒を少しずつ → 血に抗毒素 → その血清をうつす
function BehringSerum() {
  const box = (x: number, t1: string, t2: string) => (
    <g>
      <rect
        x={x}
        y="40"
        width="96"
        height="70"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x={x + 48}
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        {t1}
      </text>
      <text x={x + 48} y="88" textAnchor="middle" fontSize="10" {...T}>
        {t2}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        弱めた毒を少しずつ動物にあたえると、血に抗毒素ができ、その血清をべつの動物にうつすと効く
      </title>
      {box(6, "弱めた毒を", "少しずつあたえる")}
      {box(132, "血の中に", "抗毒素ができる")}
      {box(258, "その血清を", "べつの動物へ")}
      <path
        d="M104 75 H128 M120 68 L129 75 L120 82 M230 75 H254 M246 68 L255 75 L246 82"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        1890年 ベーリングと北里柴三郎が発表
      </text>
    </svg>
  );
}

// ベーリングの年表
function BehringTimeline() {
  const ev: [string, string][] = [
    ["1888年", "ベルリンでコッホの助手に"],
    ["1890年", "北里とともに抗毒素を発表"],
    ["1900年", "馬の血清がジフテリアの治療と予防に"],
    ["1901年", "ノーベル生理学・医学賞"],
    ["1913年", "毒と抗毒素をまぜたものを発表"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>ベーリングの年表</title>
      <line x1="30" y1="20" x2="30" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 1 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="104" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ロス：わかっていたこと（ラヴラン）と、まだわからなかったこと
function RossQuestion() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        マラリアの原虫は血の中にいるとわかっていた。どうやって体に入るのかがわからなかった
      </title>
      <rect
        x="10"
        y="20"
        width="150"
        height="100"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="85"
        y="42"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        わかっていた
      </text>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={55 + i * 30}
          cy="72"
          r="10"
          fill="#F6C7C0"
          stroke={RED}
          strokeWidth="1.2"
        />
      ))}
      <text x="85" y="108" textAnchor="middle" fontSize="10" {...T}>
        血の中に原虫（ラヴラン）
      </text>
      <rect
        x="200"
        y="20"
        width="150"
        height="100"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="42"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        わからなかった
      </text>
      <text
        x="275"
        y="80"
        textAnchor="middle"
        fontSize="28"
        fontWeight="900"
        fill={RED}
      >
        ?
      </text>
      <text x="275" y="108" textAnchor="middle" fontSize="10" {...T}>
        どうやって体に入る？
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10.5" fill={BLUE}>
        マンソンの考え：蚊が運ぶのでは？
      </text>
    </svg>
  );
}

// ロス：原虫は蚊の体の中で育つ（スピーチの説明をもとにした図）
function RossCycle() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        蚊が血をすう。原虫は蚊の体の中で育つ。その蚊がまたさすと、原虫がうつる
      </title>
      <rect
        x="20"
        y="60"
        width="80"
        height="50"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="90"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        鳥・人
      </text>
      <rect
        x="260"
        y="60"
        width="80"
        height="50"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="300"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        蚊
      </text>
      <text x="300" y="100" textAnchor="middle" fontSize="9.5" {...T}>
        原虫が育つ
      </text>
      <path
        d="M104 72 Q180 30 256 72"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <path
        d="M248 66 L257 72 L247 76"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="180" y="40" textAnchor="middle" fontSize="10.5" fill={RED}>
        血をすうと原虫が蚊へ
      </text>
      <path
        d="M256 100 Q180 142 104 100"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <path
        d="M112 95 L103 100 L113 105"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="180" y="148" textAnchor="middle" fontSize="10.5" fill={BLUE}>
        その蚊がさすと、原虫がうつる
      </text>
      <text x="180" y="172" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        ロスは鳥のマラリアで確かめた。人ではグラッシらが確かめた
      </text>
    </svg>
  );
}

// ロスの年表
function RossTimeline() {
  const ev: [string, string][] = [
    ["1881年", "インド医務局に入る"],
    ["1894年", "インドで実験を始める"],
    ["1897年", "蚊の胃のかべに原虫を見つける（8月）"],
    ["1899年", "リバプール熱帯医学校へ"],
    ["1902年", "ノーベル生理学・医学賞"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>ロスの年表</title>
      <line x1="30" y1="20" x2="30" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 2 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="104" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ゼーマン：ファラデー・マクスウェルから続く問い
function ZeemanQuestion() {
  const ev: [string, string][] = [
    ["ファラデー", "磁気が光の偏光の向きを回す"],
    ["マクスウェル", "光は電磁波と考えた"],
    ["ゼーマン", "光を出すもとに磁気は効く？"],
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>ファラデー、マクスウェルから、ゼーマンの問いへ</title>
      {ev.map(([n, t], i) => (
        <g key={n} transform={`translate(0 ${16 + i * 50})`}>
          <rect
            x="14"
            y="0"
            width="108"
            height="36"
            rx="8"
            fill={i === 2 ? "#FFF7D6" : "#fff"}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x="68"
            y="23"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {n}
          </text>
          <text x="134" y="23" fontSize="11" fill={i === 2 ? RED : INK}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ゼーマン効果：磁場の中で、スペクトルの線が分かれる
function ZeemanSplit() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>磁場がないと1本の線。磁場の中では、何本かの線に分かれる</title>
      <rect x="20" y="30" width="130" height="80" rx="6" fill="#15172B" />
      <line x1="85" y1="34" x2="85" y2="106" stroke={YEL} strokeWidth="4" />
      <text x="85" y="132" textAnchor="middle" fontSize="11" {...T}>
        磁場なし：1本
      </text>
      <path
        d="M160 70 H196 M188 63 L197 70 L188 77"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <rect x="210" y="30" width="130" height="80" rx="6" fill="#15172B" />
      {[255, 275, 295].map((x) => (
        <line
          key={x}
          x1={x}
          y1="34"
          x2={x}
          y2="106"
          stroke={YEL}
          strokeWidth="3"
        />
      ))}
      <text x="275" y="132" textAnchor="middle" fontSize="11" {...T}>
        磁場の中：何本かに分かれる
      </text>
      <text x="180" y="160" textAnchor="middle" fontSize="10" fill={GRAY}>
        図はイメージです（分かれる本数や間かくは、条件でかわります）
      </text>
    </svg>
  );
}

// ローレンツとゼーマン：理論と実験
function ZeemanPair() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        ローレンツの電子論（理論）が、ゼーマンの発見（実験）を説明し、細かい点まで予想した
      </title>
      <rect
        x="10"
        y="14"
        width="160"
        height="110"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="36"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        {...T}
      >
        ローレンツ（理論）
      </text>
      <text x="90" y="64" textAnchor="middle" fontSize="10.5" {...T}>
        1892年 電子論
      </text>
      <text x="90" y="84" textAnchor="middle" fontSize="10.5" {...T}>
        分かれ方を説明し
      </text>
      <text x="90" y="102" textAnchor="middle" fontSize="10.5" {...T}>
        細かい点まで予想
      </text>
      <rect
        x="190"
        y="14"
        width="160"
        height="110"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="36"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        {...T}
      >
        ゼーマン（実験）
      </text>
      <text x="270" y="64" textAnchor="middle" fontSize="10.5" {...T}>
        1896年 線が分かれる
      </text>
      <text x="270" y="84" textAnchor="middle" fontSize="10.5" {...T}>
        予想された点も
      </text>
      <text x="270" y="102" textAnchor="middle" fontSize="10.5" {...T}>
        あとで確かめた
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1902年 先生と教え子が2人で受賞
      </text>
      <text x="180" y="170" textAnchor="middle" fontSize="10" fill={GRAY}>
        授賞式のスピーチの説明をもとにした図
      </text>
    </svg>
  );
}

// ラムゼー：空気の窒素と、化合物の窒素の重さがちがう
function RamsayQuestion() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        空気からとった窒素は、化合物からとった窒素より、ほんの少し重い
      </title>
      <line x1="180" y1="40" x2="180" y2="120" stroke={INK} strokeWidth="2" />
      <line x1="70" y1="44" x2="290" y2="60" stroke={INK} strokeWidth="2.5" />
      <rect
        x="40"
        y="46"
        width="70"
        height="40"
        rx="6"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="75" y="64" textAnchor="middle" fontSize="10" {...T}>
        化合物から
      </text>
      <text x="75" y="79" textAnchor="middle" fontSize="10" {...T}>
        とった窒素
      </text>
      <rect
        x="250"
        y="62"
        width="70"
        height="40"
        rx="6"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="285" y="80" textAnchor="middle" fontSize="10" {...T}>
        空気から
      </text>
      <text x="285" y="95" textAnchor="middle" fontSize="10" {...T}>
        とった窒素
      </text>
      <polygon points="170,120 190,120 180,104" fill={INK} />
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ほんの少しちがう。空気に何かまじっている？
      </text>
      <text x="180" y="166" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージです（てんびんのかたむきは、ちがいを大きく見せています）
      </text>
    </svg>
  );
}

// ラムゼー：見つけた5つの気体
function RamsayGases() {
  const g: [string, string, string][] = [
    ["Ar", "アルゴン", "1894年"],
    ["He", "ヘリウム", "1895年"],
    ["Ne", "ネオン", "1898年"],
    ["Kr", "クリプトン", "1898年"],
    ["Xe", "キセノン", "1898年"],
  ];
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>ラムゼーが見つけた5つの気体と、その年</title>
      {g.map(([s, n, y], i) => (
        <g key={s} transform={`translate(${8 + i * 70} 20)`}>
          <rect
            x="0"
            y="0"
            width="64"
            height="64"
            rx="8"
            fill={i === 0 ? "#EAF0FF" : "#fff"}
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x="32"
            y="40"
            textAnchor="middle"
            fontSize="20"
            fontWeight="900"
            fill={BLUE}
          >
            {s}
          </text>
          <text x="32" y="82" textAnchor="middle" fontSize="10" {...T}>
            {n}
          </text>
          <text
            x="32"
            y="98"
            textAnchor="middle"
            fontSize="10"
            fontWeight="900"
            fill={RED}
          >
            {y}
          </text>
        </g>
      ))}
      <text x="180" y="140" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        アルゴンはレイリーとともに発表
      </text>
    </svg>
  );
}

// ラムゼー：周期表に新しい族
function RamsayTable() {
  const cols: [string, string[], boolean][] = [
    ["ハロゲン", ["F", "Cl", "Br", "I"], false],
    ["新しい族", ["He", "Ne", "Ar", "Kr", "Xe"], true],
    ["アルカリ金属", ["Li", "Na", "K", "Rb", "Cs"], false],
  ];
  return (
    <svg viewBox="0 0 360 230" role="img" className="block h-auto w-full">
      <title>
        5つの気体は、ハロゲンとアルカリ金属のあいだをうめる新しい族になった
      </title>
      {cols.map(([name, els, hi], c) => (
        <g key={name} transform={`translate(${40 + c * 100} 14)`}>
          <text
            x="40"
            y="12"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            fill={hi ? RED : INK}
          >
            {name}
          </text>
          {els.map((e, r) => (
            <g
              key={e}
              transform={`translate(10 ${22 + (hi || c === 2 ? r : r + 1) * 36})`}
            >
              <rect
                x="0"
                y="0"
                width="60"
                height="30"
                rx="5"
                fill={hi ? "#FFF7D6" : "#fff"}
                stroke={hi ? RED : INK}
                strokeWidth={hi ? 2 : 1.2}
              />
              <text
                x="30"
                y="20"
                textAnchor="middle"
                fontSize="13"
                fontWeight="900"
                fill={hi ? RED : INK}
              >
                {e}
              </text>
            </g>
          ))}
        </g>
      ))}
      <text x="180" y="224" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージです（列のならびは、スピーチの説明をもとに簡単にしています）
      </text>
    </svg>
  );
}

// オストワルト：「触媒」という言葉はあったが、しくみはわからなかった
function OstwaldQuestion() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        1835年に触媒という言葉ができたが、しくみははっきりしなかった
      </title>
      <rect
        x="14"
        y="24"
        width="150"
        height="80"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="89"
        y="50"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        1835年
      </text>
      <text x="89" y="72" textAnchor="middle" fontSize="10.5" {...T}>
        ベルツェリウスが
      </text>
      <text x="89" y="90" textAnchor="middle" fontSize="10.5" {...T}>
        「触媒」と名づける
      </text>
      <path
        d="M170 64 H200 M192 57 L201 64 L192 71"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="208"
        y="24"
        width="140"
        height="80"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="278"
        y="60"
        textAnchor="middle"
        fontSize="24"
        fontWeight="900"
        fill={RED}
      >
        ?
      </text>
      <text x="278" y="90" textAnchor="middle" fontSize="10.5" {...T}>
        しくみがわからない
      </text>
      <text x="180" y="134" textAnchor="middle" fontSize="10" fill={GRAY}>
        少しの物質が、自分は変わらずに反応を進めるように見えた
      </text>
    </svg>
  );
}

// オストワルト：たくさんの反応の速さをはかる
function OstwaldSpeed() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        反応の速さをはかり、くらべる。速い反応ほど、決まった時間に多く進む
      </title>
      <line x1="40" y1="130" x2="330" y2="130" stroke={INK} strokeWidth="1.5" />
      <line x1="40" y1="130" x2="40" y2="20" stroke={INK} strokeWidth="1.5" />
      <text x="330" y="148" textAnchor="end" fontSize="10" {...T}>
        時間 →
      </text>
      <text x="46" y="18" fontSize="10" {...T}>
        進んだ量
      </text>
      <path
        d="M40 130 Q90 40 320 34"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <path
        d="M40 130 Q170 100 320 74"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text x="250" y="28" fontSize="10.5" fontWeight="900" fill={RED}>
        速い反応
      </text>
      <text x="250" y="94" fontSize="10.5" fontWeight="900" fill={BLUE}>
        おそい反応
      </text>
      <text x="180" y="166" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージです（線の形は説明のためのもの）
      </text>
    </svg>
  );
}

// オストワルト：触媒は、自分は変わらずに、反応の速さを変える
function OstwaldCatalyst() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        触媒は、反応の速さを変えるが、最後にできるものの一部にはならない
      </title>
      <rect
        x="10"
        y="40"
        width="80"
        height="50"
        rx="8"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="50"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        もとの物質
      </text>
      <path
        d="M96 65 H250 M242 58 L251 65 L242 72"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <circle
        cx="173"
        cy="65"
        r="16"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="173"
        y="69"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        触媒
      </text>
      <text x="173" y="30" textAnchor="middle" fontSize="10.5" fill={RED}>
        速さを変える
      </text>
      <rect
        x="256"
        y="40"
        width="94"
        height="50"
        rx="8"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="303"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        できたもの
      </text>
      <text
        x="180"
        y="122"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        触媒は、できたものの一部にならない
      </text>
      <text x="180" y="146" textAnchor="middle" fontSize="10" fill={GRAY}>
        速さを上げることも、下げることもある（授賞式のスピーチ）
      </text>
    </svg>
  );
}

// レイリー：2つの窒素の重さをくらべる
function RayleighWeigh() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>空気からとった窒素は、化合物からつくった窒素より重かった</title>
      <rect
        x="30"
        y="30"
        width="120"
        height="70"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="58"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        空気からとった
      </text>
      <text
        x="90"
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        窒素
      </text>
      <text
        x="180"
        y="72"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ＞
      </text>
      <rect
        x="210"
        y="30"
        width="120"
        height="70"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="58"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        化合物から
      </text>
      <text
        x="270"
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        つくった窒素
      </text>
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        同じ体積で、いつも少しだけ重い
      </text>
    </svg>
  );
}

// レイリー：空気の窒素には、重い気体がまじっている
function RayleighMix() {
  const dots: [number, number, boolean][] = [
    [40, 50, false],
    [70, 80, false],
    [100, 45, false],
    [130, 85, true],
    [60, 115, false],
    [110, 115, false],
    [150, 55, false],
    [160, 110, false],
  ];
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>空気の窒素の中に、重い気体（アルゴン）がまじっていた</title>
      <rect
        x="20"
        y="24"
        width="160"
        height="116"
        rx="12"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      {dots.map(([x, y, a], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={a ? 11 : 8}
          fill={a ? RED : "#C9CCE0"}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <text x="100" y="160" textAnchor="middle" fontSize="10.5" {...T}>
        空気からとった「窒素」
      </text>
      <circle
        cx="220"
        cy="60"
        r="8"
        fill="#C9CCE0"
        stroke={INK}
        strokeWidth="1"
      />
      <text x="236" y="64" fontSize="10.5" {...T}>
        窒素
      </text>
      <circle cx="220" cy="96" r="11" fill={RED} stroke={INK} strokeWidth="1" />
      <text x="238" y="100" fontSize="10.5" fill={RED}>
        重い気体（アルゴン）
      </text>
      <text x="180" y="182" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージです（つぶの数や大きさは実際とちがいます）
      </text>
    </svg>
  );
}

// レイリーの年表
function RayleighTimeline() {
  const ev: [string, string][] = [
    ["1877年", "『音の理論』を出しはじめる"],
    ["1879年", "キャベンディッシュ研究所の所長に"],
    ["1894年", "ラムゼーとアルゴンをとり出す"],
    ["1904年", "ノーベル物理学賞（ラムゼーは化学賞）"],
    ["1905年", "王立協会の会長に"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>レイリーの年表</title>
      <line x1="30" y1="20" x2="30" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 2 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="104" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

// アレニウス：塩をとかした水には電気が流れる。なぜ？
function ArrheniusQuestion() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        真水にはほとんど電気が流れないが、塩をとかした水には流れる。なぜか
      </title>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${30 + i * 170} 20)`}>
          <rect
            x="0"
            y="30"
            width="130"
            height="80"
            rx="6"
            fill="#EAF0FF"
            stroke={INK}
            strokeWidth="1.5"
          />
          <line x1="30" y1="10" x2="30" y2="90" stroke={INK} strokeWidth="3" />
          <line
            x1="100"
            y1="10"
            x2="100"
            y2="90"
            stroke={INK}
            strokeWidth="3"
          />
          <circle
            cx="65"
            cy="10"
            r="9"
            fill={i === 1 ? YEL : "#fff"}
            stroke={INK}
            strokeWidth="1.5"
          />
          <path d="M30 10 H56 M74 10 H100" stroke={INK} strokeWidth="1.5" />
          <text
            x="65"
            y="130"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {i === 0 ? "真水" : "塩をとかした水"}
          </text>
          <text
            x="65"
            y="146"
            textAnchor="middle"
            fontSize="10"
            fill={i === 1 ? RED : GRAY}
          >
            {i === 0 ? "ほとんど流れない" : "電気が流れる"}
          </text>
        </g>
      ))}
    </svg>
  );
}

// アレニウス：電解質は水の中で＋と－のイオンに分かれる
function ArrheniusIons() {
  const ions: [number, number, string][] = [
    [210, 50, "+"],
    [250, 90, "−"],
    [290, 55, "+"],
    [230, 120, "−"],
    [300, 110, "+"],
    [270, 140, "−"],
  ];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        塩は水にとけると、プラスのイオンとマイナスのイオンに分かれる
      </title>
      <rect
        x="20"
        y="60"
        width="70"
        height="56"
        rx="6"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="55"
        y="93"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        塩
      </text>
      <path
        d="M100 88 H160 M152 81 L161 88 L152 95"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="130" y="76" textAnchor="middle" fontSize="10" {...T}>
        水にとかす
      </text>
      <rect
        x="180"
        y="28"
        width="160"
        height="130"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      {ions.map(([x, y, c], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r="13"
            fill={c === "+" ? "#FBD9CF" : "#D6E0FF"}
            stroke={c === "+" ? RED : BLUE}
            strokeWidth="1.5"
          />
          <text
            x={x}
            y={y + 5}
            textAnchor="middle"
            fontSize="15"
            fontWeight="900"
            fill={c === "+" ? RED : BLUE}
          >
            {c}
          </text>
        </g>
      ))}
      <text x="260" y="174" textAnchor="middle" fontSize="10.5" {...T}>
        ＋と－のイオンに分かれる（電離）
      </text>
    </svg>
  );
}

// アレニウスの年表
function ArrheniusTimeline() {
  const ev: [string, string][] = [
    ["1884年", "博士論文で電離を結論（はじめは認められず）"],
    ["1886年", "オストワルトらのもとで研究"],
    ["1895年", "ストックホルムで物理学の教授に"],
    ["1903年", "ノーベル化学賞"],
    ["1905年", "ノーベル物理化学研究所の所長に"],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>アレニウスの年表</title>
      <line x1="30" y1="20" x2="30" y2="184" stroke={GRAY} strokeWidth="2" />
      {ev.map(([y, t], i) => (
        <g key={y} transform={`translate(0 ${26 + i * 38})`}>
          <circle
            cx="30"
            cy="0"
            r="6"
            fill={i === 0 ? RED : YEL}
            stroke={INK}
            strokeWidth="1.2"
          />
          <text x="44" y="4" fontSize="11" fontWeight="900" fill={BLUE}>
            {y}
          </text>
          <text x="104" y="4" fontSize="10.5" {...T}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

// カハール：ふつうの顕微鏡では、細胞の形が見分けにくい
function CajalQuestion() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        脳の細胞はこまかく入りくんでいて、1つひとつの形を見分けにくかった
      </title>
      <circle
        cx="90"
        cy="80"
        r="64"
        fill="#F3EFE6"
        stroke={INK}
        strokeWidth="1.5"
      />
      {Array.from({ length: 26 }).map((_, i) => (
        <circle
          key={i}
          cx={52 + ((i * 37) % 80)}
          cy={42 + ((i * 23) % 78)}
          r="5"
          fill="#D8D2C4"
        />
      ))}
      <text x="90" y="162" textAnchor="middle" fontSize="11" {...T}>
        染めないと…
      </text>
      <text
        x="250"
        y="70"
        textAnchor="middle"
        fontSize="28"
        fontWeight="900"
        fill={RED}
      >
        ?
      </text>
      <text x="250" y="100" textAnchor="middle" fontSize="11" {...T}>
        1つひとつの形が
      </text>
      <text x="250" y="118" textAnchor="middle" fontSize="11" {...T}>
        見分けられない
      </text>
    </svg>
  );
}

// ゴルジの黒い反応：銀で染めると、神経細胞の形が黒く浮かびあがる
function CajalStain() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>硝酸銀で染めると、神経細胞の体と突起、細い枝まで黒く見える</title>
      <rect
        x="20"
        y="16"
        width="320"
        height="130"
        rx="10"
        fill="#F7E7C4"
        stroke={INK}
        strokeWidth="1.2"
      />
      <circle cx="140" cy="80" r="14" fill={INK} />
      {[
        "M140 66 L120 30 L108 22",
        "M128 72 L90 50 L70 44",
        "M128 88 L92 112 L74 128",
        "M150 92 L170 124 L166 140",
        "M154 80 L230 80 L290 70 L320 66",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={INK}
          strokeWidth={i === 4 ? 3 : 2}
          strokeLinecap="round"
        />
      ))}
      <path
        d="M120 30 L130 22 M90 50 L88 36 M92 112 L106 128 M290 70 L300 84"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
      />
      <text x="180" y="168" textAnchor="middle" fontSize="10.5" {...T}>
        硝酸銀で染めると、突起や細い枝まで黒くたどれる
      </text>
      <text x="300" y="40" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージ
      </text>
    </svg>
  );
}

// ゴルジとカハールの考えのちがい
function CajalTwo() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        ゴルジは神経がつながった網と考え、カハールは1つひとつ独立した細胞がシナプスで信号を伝えると考えた
      </title>
      <rect
        x="10"
        y="14"
        width="160"
        height="130"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="34"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ゴルジの考え
      </text>
      <path
        d="M30 70 Q60 50 90 70 T150 70 M30 100 Q60 80 90 100 T150 100 M60 60 L60 110 M120 60 L120 110"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="90" y="134" textAnchor="middle" fontSize="10.5" {...T}>
        切れ目なくつながった網
      </text>
      <rect
        x="190"
        y="14"
        width="160"
        height="130"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="34"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        カハールの考え
      </text>
      {[215, 270, 325].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="85" r="9" fill={INK} />
          {i < 2 && (
            <line
              x1={x + 9}
              y1="85"
              x2={x + 40}
              y2="85"
              stroke={INK}
              strokeWidth="2"
            />
          )}
          {i < 2 && (
            <circle
              cx={x + 46}
              cy="85"
              r="3"
              fill="#fff"
              stroke={RED}
              strokeWidth="1.5"
            />
          )}
        </g>
      ))}
      <text x="270" y="122" textAnchor="middle" fontSize="10.5" {...T}>
        1つひとつ独立した細胞
      </text>
      <text x="270" y="137" textAnchor="middle" fontSize="9.5" fill={RED}>
        すきま（シナプス）で信号を伝える
      </text>
      <text
        x="180"
        y="168"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        長い議論のすえ、カハールの考えが認められた
      </text>
      <text x="180" y="184" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージです
      </text>
    </svg>
  );
}

// ファント・ホッフ：平らな構造式では説明しきれない
function VanthoffFlat() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        紙の上の平らな構造式では、同じ原子でできているのに性質がちがう物質を説明しきれなかった
      </title>
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${40 + k * 170} 20)`}>
          <circle
            cx="50"
            cy="50"
            r="14"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            {...T}
          >
            C
          </text>
          {[
            [50, 8],
            [92, 50],
            [50, 92],
            [8, 50],
          ].map(([x, y], i) => (
            <g key={i}>
              <line
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                stroke={INK}
                strokeWidth="1.5"
              />
              <circle
                cx={x}
                cy={y}
                r="9"
                fill={[RED, BLUE, YEL, GRAY][(i + k * 1) % 4]}
                stroke={INK}
                strokeWidth="1"
              />
            </g>
          ))}
          <circle
            cx="50"
            cy="50"
            r="14"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            {...T}
          >
            C
          </text>
        </g>
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="10.5" {...T}>
        紙の上だと、つながり方は同じに見える。なのに性質がちがう？
      </text>
    </svg>
  );
}

// ファント・ホッフ：炭素の手は空間の決まった向きにのびる（立体）
function Vanthoff3d() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        炭素原子の手は空間の決まった向きにのびる。立体で考えると、平らな図では同じに見えた2つがちがう形だとわかる
      </title>
      {[0, 1].map((k) => {
        const s = k === 0 ? 1 : -1;
        const cx = k === 0 ? 100 : 260;
        return (
          <g key={k}>
            <line
              x1={cx}
              y1="80"
              x2={cx}
              y2="30"
              stroke={INK}
              strokeWidth="2"
            />
            <line
              x1={cx}
              y1="80"
              x2={cx - 40 * s}
              y2="115"
              stroke={INK}
              strokeWidth="2"
            />
            <line
              x1={cx}
              y1="80"
              x2={cx + 44 * s}
              y2="105"
              stroke={INK}
              strokeWidth="4"
            />
            <line
              x1={cx}
              y1="80"
              x2={cx + 14 * s}
              y2="125"
              stroke={INK}
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <circle cx={cx} cy="30" r="9" fill={RED} stroke={INK} />
            <circle cx={cx - 40 * s} cy="115" r="9" fill={BLUE} stroke={INK} />
            <circle cx={cx + 44 * s} cy="105" r="9" fill={YEL} stroke={INK} />
            <circle cx={cx + 14 * s} cy="125" r="9" fill={GRAY} stroke={INK} />
            <circle
              cx={cx}
              cy="80"
              r="12"
              fill="#fff"
              stroke={INK}
              strokeWidth="1.5"
            />
            <text
              x={cx}
              y="84"
              textAnchor="middle"
              fontSize="11"
              fontWeight="900"
              {...T}
            >
              C
            </text>
          </g>
        );
      })}
      <line
        x1="180"
        y1="20"
        x2="180"
        y2="130"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <text x="180" y="150" textAnchor="middle" fontSize="10.5" {...T}>
        立体で考えると、平らな図では同じに見えた2つが、ちがう形だとわかる
      </text>
      <text x="180" y="166" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージです（太い線は手前、点線はおく）
      </text>
    </svg>
  );
}

// ファント・ホッフ：うすい溶液の浸透圧は、気体の圧力と同じ形の式
function VanthoffOsmotic() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        うすい溶液の浸透圧は、濃さと温度に比例し、気体の圧力と同じ形の式で表せる
      </title>
      <rect
        x="20"
        y="20"
        width="140"
        height="90"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="46"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        気体の圧力
      </text>
      <text x="90" y="80" textAnchor="middle" fontSize="11" {...T}>
        量と温度に比例
      </text>
      <text
        x="180"
        y="70"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ＝
      </text>
      <rect
        x="200"
        y="20"
        width="140"
        height="90"
        rx="10"
        fill="#FFF7D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="46"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        うすい溶液の浸透圧
      </text>
      <text x="270" y="80" textAnchor="middle" fontSize="11" {...T}>
        濃さと温度に比例
      </text>
      <text
        x="180"
        y="138"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        同じ形の式で表せる（1885年）
      </text>
      <text x="180" y="158" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        アボガドロの法則が溶液にもあてはまる（授賞式のスピーチ）
      </text>
    </svg>
  );
}

// フィッシャー：よく似た糖がたくさんある
function EfischerSugars() {
  const n = ["ブドウ糖", "果糖", "マンノース"];
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>ブドウ糖、果糖、マンノースなど、よく似た糖がたくさんあった</title>
      {n.map((t, i) => (
        <g key={t} transform={`translate(${20 + i * 112} 24)`}>
          <rect
            x="0"
            y="0"
            width="96"
            height="70"
            rx="10"
            fill="#FFF7D6"
            stroke={INK}
            strokeWidth="1.5"
          />
          <polygon
            points="48,14 70,26 70,46 48,58 26,46 26,26"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.3"
          />
          <text
            x="48"
            y="90"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="140" textAnchor="middle" fontSize="10.5" fill={RED}>
        よく似ているけれど、つくりはどうちがう？
      </text>
    </svg>
  );
}

// フィッシャー：グリセロールから糖をつくる
function EfischerMake() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        1890年、グリセロールからブドウ糖・果糖・マンノースを人工的につくった
      </title>
      <rect
        x="14"
        y="44"
        width="100"
        height="56"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="64"
        y="77"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        {...T}
      >
        グリセロール
      </text>
      <path
        d="M120 72 H170 M162 65 L171 72 L162 79"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="145" y="58" textAnchor="middle" fontSize="10" fill={BLUE}>
        1890年
      </text>
      {["ブドウ糖", "果糖", "マンノース"].map((t, i) => (
        <g key={t} transform={`translate(186 ${18 + i * 42})`}>
          <rect
            x="0"
            y="0"
            width="150"
            height="34"
            rx="8"
            fill="#FFF7D6"
            stroke={INK}
            strokeWidth="1.3"
          />
          <text
            x="75"
            y="22"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="156" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        図はイメージです（とちゅうの反応は省いています）
      </text>
    </svg>
  );
}

// フィッシャー：尿酸もカフェインも、同じプリンの骨組み
function EfischerPurine() {
  const n = ["尿酸", "カフェイン", "キサンチン", "アデニン"];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>尿酸やカフェインなどは、プリンという同じ骨組みをもつ</title>
      <rect
        x="130"
        y="14"
        width="100"
        height="50"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="45"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={BLUE}
      >
        プリン
      </text>
      {n.map((t, i) => {
        const x = 20 + i * 84;
        return (
          <g key={t}>
            <line
              x1="180"
              y1="64"
              x2={x + 36}
              y2="110"
              stroke={GRAY}
              strokeWidth="1.5"
            />
            <rect
              x={x}
              y="110"
              width="72"
              height="34"
              rx="8"
              fill="#fff"
              stroke={INK}
              strokeWidth="1.3"
            />
            <text
              x={x + 36}
              y="132"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="900"
              {...T}
            >
              {t}
            </text>
          </g>
        );
      })}
      <text x="180" y="170" textAnchor="middle" fontSize="10.5" {...T}>
        同じ骨組みをもつなかま。プリンは1898年に合成
      </text>
    </svg>
  );
}

function MichelsonInterfere() {
  const wave = (y: number, ph: number, a: number) => {
    let d = "";
    for (let x = 0; x <= 140; x += 4) {
      const yy = y + a * Math.sin((x / 140) * 4 * Math.PI + ph);
      d += (x === 0 ? "M" : "L") + (20 + x) + " " + yy.toFixed(1) + " ";
    }
    return d;
  };
  const wave2 = (ox: number, y: number, ph: number, a: number) => {
    let d = "";
    for (let x = 0; x <= 140; x += 4) {
      const yy = y + a * Math.sin((x / 140) * 4 * Math.PI + ph);
      d += (x === 0 ? "M" : "L") + (ox + x) + " " + yy.toFixed(1) + " ";
    }
    return d;
  };
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>
        光の波は、山と山が重なると強め合い、山と谷が重なると弱め合う
      </title>
      <text
        x="90"
        y="20"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        山と山 → 強め合う
      </text>
      <path d={wave(50, 0, 12)} fill="none" stroke={BLUE} strokeWidth="1.5" />
      <path d={wave(80, 0, 12)} fill="none" stroke={BLUE} strokeWidth="1.5" />
      <path d={wave(140, 0, 24)} fill="none" stroke={BLUE} strokeWidth="2.5" />
      <text x="90" y="186" textAnchor="middle" fontSize="11" {...T}>
        明るくなる
      </text>
      <text
        x="270"
        y="20"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        山と谷 → 弱め合う
      </text>
      <path
        d={wave2(200, 50, 0, 12)}
        fill="none"
        stroke={RED}
        strokeWidth="1.5"
      />
      <path
        d={wave2(200, 80, Math.PI, 12)}
        fill="none"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line
        x1="200"
        y1="140"
        x2="340"
        y2="140"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="270" y="186" textAnchor="middle" fontSize="11" {...T}>
        暗くなる
      </text>
      <text x="180" y="112" textAnchor="middle" fontSize="16" fill={GRAY}>
        ＋
      </text>
    </svg>
  );
}

function MichelsonDevice() {
  return (
    <svg viewBox="0 0 360 220" role="img" className="block h-auto w-full">
      <title>
        干渉計：半分だけ光を通す鏡で光を2つに分け、鏡ではね返して、また重ねる
      </title>
      <rect
        x="10"
        y="92"
        width="44"
        height="28"
        rx="6"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="32"
        y="110"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        光
      </text>
      <line x1="54" y1="106" x2="150" y2="106" stroke={RED} strokeWidth="2" />
      <line x1="150" y1="106" x2="290" y2="106" stroke={RED} strokeWidth="2" />
      <line x1="150" y1="106" x2="150" y2="24" stroke={BLUE} strokeWidth="2" />
      <line
        x1="150"
        y1="106"
        x2="150"
        y2="186"
        stroke={GREEN}
        strokeWidth="2"
      />
      <line x1="134" y1="122" x2="166" y2="90" stroke={INK} strokeWidth="3" />
      <text x="176" y="136" fontSize="10" {...T}>
        半分だけ通す鏡
      </text>
      <rect x="290" y="86" width="8" height="40" fill={GRAY} />
      <text x="294" y="80" textAnchor="middle" fontSize="10" {...T}>
        鏡A
      </text>
      <rect x="130" y="16" width="40" height="8" fill={GRAY} />
      <text x="190" y="24" fontSize="10" {...T}>
        鏡B
      </text>
      <rect
        x="120"
        y="186"
        width="60"
        height="22"
        rx="5"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="150"
        y="201"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        しま模様
      </text>
      <text x="200" y="44" fontSize="10" {...T}>
        2つの道の長さが
      </text>
      <text x="200" y="58" fontSize="10" {...T}>
        少しちがうと…
      </text>
    </svg>
  );
}

function MichelsonMeter() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>1メートルは、カドミウムの光の波長の1,553,164.03個分</title>
      <line x1="20" y1="60" x2="340" y2="60" stroke={INK} strokeWidth="3" />
      <line x1="20" y1="50" x2="20" y2="70" stroke={INK} strokeWidth="2" />
      <line x1="340" y1="50" x2="340" y2="70" stroke={INK} strokeWidth="2" />
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        1メートル
      </text>
      <text x="180" y="96" textAnchor="middle" fontSize="11" {...T}>
        ＝ カドミウムの光の波長
      </text>
      <text
        x="180"
        y="124"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={BLUE}
      >
        1,553,164.03 個分
      </text>
      <text x="180" y="158" textAnchor="middle" fontSize="10" fill={GRAY}>
        別の方法の値との差は 0.1波長（0.00006mm）
      </text>
    </svg>
  );
}

function LaveranBlood() {
  const cells = [
    [60, 60],
    [130, 90],
    [70, 130],
    [150, 40],
    [200, 120],
  ];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        マラリアの患者の血液には黒い色素のつぶが見られたが、原因はわかっていなかった
      </title>
      <circle
        cx="130"
        cy="90"
        r="80"
        fill="#FFF7F5"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      {cells.map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r="20"
            fill="#F7C7BC"
            stroke={RED}
            strokeWidth="1.2"
          />
          {i % 2 === 0 && <circle cx={x + 4} cy={y - 3} r="3" fill={INK} />}
        </g>
      ))}
      <text x="290" y="70" textAnchor="middle" fontSize="11" {...T}>
        黒い色素のつぶ
      </text>
      <text
        x="290"
        y="100"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="290" y="128" textAnchor="middle" fontSize="11" {...T}>
        原因は何？
      </text>
    </svg>
  );
}

function LaveranProtozoa() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        染めずに新鮮な血液を顕微鏡で見て、細菌ではなく原虫を見つけた
      </title>
      <rect x="30" y="120" width="70" height="14" fill={GRAY} />
      <rect x="55" y="40" width="20" height="80" fill={INK} />
      <rect x="50" y="26" width="30" height="16" rx="3" fill={INK} />
      <text x="65" y="160" textAnchor="middle" fontSize="10.5" {...T}>
        顕微鏡
      </text>
      <text x="65" y="176" textAnchor="middle" fontSize="10" fill={GRAY}>
        とったばかりの血液
      </text>
      <line x1="110" y1="80" x2="150" y2="80" stroke={GRAY} strokeWidth="1.5" />
      <rect
        x="160"
        y="20"
        width="85"
        height="120"
        rx="10"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.2"
      />
      <text
        x="202"
        y="44"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GRAY}
      >
        細菌
      </text>
      <text x="202" y="92" textAnchor="middle" fontSize="26" fill={GRAY}>
        ×
      </text>
      <rect
        x="260"
        y="20"
        width="85"
        height="120"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="302"
        y="44"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        原虫
      </text>
      <circle
        cx="302"
        cy="88"
        r="22"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="1.2"
      />
      <ellipse cx="300" cy="88" rx="9" ry="6" fill={BLUE} />
      <text x="302" y="128" textAnchor="middle" fontSize="9.5" {...T}>
        赤血球をおそう
      </text>
      <text x="252" y="170" textAnchor="middle" fontSize="10.5" {...T}>
        単細胞の生き物だった
      </text>
    </svg>
  );
}

function LaveranMosquito() {
  const box = (x: number, t1: string, t2: string, c: string) => (
    <g>
      <rect
        x={x}
        y="50"
        width="96"
        height="64"
        rx="10"
        fill="#fff"
        stroke={c}
        strokeWidth="1.5"
      />
      <text
        x={x + 48}
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={c}
      >
        {t1}
      </text>
      <text x={x + 48} y="98" textAnchor="middle" fontSize="10" {...T}>
        {t2}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>ラヴランは蚊が原虫を運ぶと考え、のちにロスが確かめた</title>
      {box(10, "1882年", "イタリアでも発見", BLUE)}
      {box(132, "考え", "蚊の体で育つ？", INK)}
      {box(254, "1898年", "ロスが確かめる", RED)}
      <line x1="106" y1="82" x2="132" y2="82" stroke={GRAY} strokeWidth="1.5" />
      <line x1="228" y1="82" x2="254" y2="82" stroke={GRAY} strokeWidth="1.5" />
      <text x="180" y="146" textAnchor="middle" fontSize="10.5" {...T}>
        1884年の本：患者480人をもとに書いた
      </text>
    </svg>
  );
}

function BuchnerBefore() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        それまでの考え：糖からアルコールをつくるには、生きた酵母が必要
      </title>
      <rect
        x="14"
        y="50"
        width="80"
        height="50"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="54"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        糖
      </text>
      <circle
        cx="180"
        cy="75"
        r="34"
        fill="#EAF7EE"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        生きた
      </text>
      <text
        x="180"
        y="88"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        酵母
      </text>
      <rect
        x="266"
        y="50"
        width="80"
        height="50"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="306"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        アルコール
      </text>
      <line x1="94" y1="75" x2="146" y2="75" stroke={GRAY} strokeWidth="1.5" />
      <line x1="214" y1="75" x2="266" y2="75" stroke={GRAY} strokeWidth="1.5" />
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        発酵は「生きていることのあらわれ」と考えられていた
      </text>
    </svg>
  );
}

function BuchnerJuice() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>酵母の細胞をすりつぶして、生きた酵母のいない汁をしぼり出す</title>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={40 + i * 22}
          cy={70}
          r="10"
          fill="#EAF7EE"
          stroke={GREEN}
          strokeWidth="1.3"
        />
      ))}
      <text x="62" y="104" textAnchor="middle" fontSize="10.5" {...T}>
        酵母の細胞
      </text>
      <line x1="100" y1="70" x2="140" y2="70" stroke={GRAY} strokeWidth="1.5" />
      <path
        d="M150 50 Q180 100 210 50"
        fill="#F1F2F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="180" y="104" textAnchor="middle" fontSize="10.5" {...T}>
        すりつぶす・しぼる
      </text>
      <line x1="220" y1="70" x2="256" y2="70" stroke={GRAY} strokeWidth="1.5" />
      <rect
        x="266"
        y="40"
        width="70"
        height="60"
        rx="8"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="301"
        y="76"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        汁
      </text>
      <text x="301" y="118" textAnchor="middle" fontSize="10" fill={RED}>
        生きた酵母はいない
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="10.5" {...T}>
        1893年に最初の実験 → 中断 → 1896年に再開
      </text>
    </svg>
  );
}

function BuchnerEnzyme() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>1897年：汁だけでもアルコールができた。発酵を起こすのは酵素</title>
      <rect
        x="14"
        y="40"
        width="80"
        height="50"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="54"
        y="70"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        糖
      </text>
      <rect
        x="140"
        y="30"
        width="80"
        height="70"
        rx="10"
        fill="#FFF4D6"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="62"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        酵母の汁
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="9.5" {...T}>
        （酵素）
      </text>
      <rect
        x="266"
        y="40"
        width="80"
        height="50"
        rx="10"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="306"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        アルコール
      </text>
      <line x1="94" y1="65" x2="140" y2="65" stroke={GRAY} strokeWidth="1.5" />
      <line x1="220" y1="65" x2="266" y2="65" stroke={GRAY} strokeWidth="1.5" />
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        生きた細胞がなくても、発酵は起こる
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="10" fill={GRAY}>
        起こしているのは、細胞がつくる物質（酵素）
      </text>
    </svg>
  );
}

function MoissanHard() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        フッ素は激しく反応し、水のないフッ化水素は電気を通さないので、取り出せなかった
      </title>
      <circle
        cx="80"
        cy="70"
        r="34"
        fill="#FFF4D6"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="80"
        y="76"
        textAnchor="middle"
        fontSize="15"
        fontWeight="900"
        fill={RED}
      >
        F
      </text>
      <text x="80" y="124" textAnchor="middle" fontSize="10.5" {...T}>
        すぐに激しく反応
      </text>
      <text x="80" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        冷たい水とも反応する
      </text>
      <rect
        x="200"
        y="36"
        width="130"
        height="64"
        rx="10"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.3"
      />
      <text
        x="265"
        y="62"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        水のないフッ化水素
      </text>
      <text x="265" y="84" textAnchor="middle" fontSize="11" fill={RED}>
        電気を通さない
      </text>
      <text x="265" y="124" textAnchor="middle" fontSize="10.5" {...T}>
        電気分解ができない
      </text>
    </svg>
  );
}

function MoissanElectrolysis() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        フッ化カリウムをとかしたフッ化水素を、0度より低い温度で電気分解する
      </title>
      <path
        d="M110 50 L110 150 Q110 160 120 160 L240 160 Q250 160 250 150 L250 50"
        fill="#EAF0FF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="145" y1="30" x2="145" y2="140" stroke={INK} strokeWidth="4" />
      <line x1="215" y1="30" x2="215" y2="140" stroke={INK} strokeWidth="4" />
      <text
        x="145"
        y="24"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ＋
      </text>
      <text
        x="215"
        y="24"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        －
      </text>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={152 + (i % 2) * 6}
          cy={110 - i * 22}
          r="4"
          fill="#FFF4D6"
          stroke={RED}
          strokeWidth="1"
        />
      ))}
      <text x="300" y="70" textAnchor="middle" fontSize="10.5" {...T}>
        フッ化水素
      </text>
      <text x="300" y="86" textAnchor="middle" fontSize="10.5" {...T}>
        ＋フッ化カリウム
      </text>
      <text x="55" y="70" textAnchor="middle" fontSize="10.5" fill={RED}>
        ＋極に
      </text>
      <text x="55" y="86" textAnchor="middle" fontSize="10.5" fill={RED}>
        フッ素の気体
      </text>
      <text x="180" y="182" textAnchor="middle" fontSize="10.5" {...T}>
        0度より低い温度でも液体のまま電気分解できた（1885年）
      </text>
    </svg>
  );
}

function MoissanGas() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1886年、フッ素を初めて取り出し、何時間もつづけて気体を得られるようになった
      </title>
      <rect
        x="130"
        y="20"
        width="100"
        height="44"
        rx="10"
        fill="#FFF4D6"
        stroke={RED}
        strokeWidth="1.8"
      />
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1886年
      </text>
      <text x="180" y="56" textAnchor="middle" fontSize="10.5" {...T}>
        フッ素を取り出す
      </text>
      {[
        ["炭素", 70],
        ["ケイ素", 180],
        ["水素", 290],
      ].map(([t, x]) => (
        <g key={t as string}>
          <line
            x1="180"
            y1="64"
            x2={x as number}
            y2="100"
            stroke={GRAY}
            strokeWidth="1.3"
          />
          <rect
            x={(x as number) - 40}
            y="100"
            width="80"
            height="32"
            rx="8"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.2"
          />
          <text
            x={x as number}
            y="121"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="158" textAnchor="middle" fontSize="10" fill={GRAY}>
        炭素・ケイ素とはふつうの温度で、水素とは約－230度でも反応する
      </text>
    </svg>
  );
}

function LippmannWave() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        ふつうは色素で色をのこす。リップマンは光の波そのもので色をのこそうとした
      </title>
      <rect
        x="20"
        y="30"
        width="140"
        height="80"
        rx="10"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.3"
      />
      <text
        x="90"
        y="56"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GRAY}
      >
        色素で色をつける
      </text>
      {["#E4572E", "#3A9D5D", "#1533B8"].map((c, i) => (
        <circle key={c} cx={60 + i * 30} cy="84" r="10" fill={c} />
      ))}
      <rect
        x="200"
        y="30"
        width="140"
        height="80"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="56"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        光の波で色をのこす
      </text>
      <path
        d="M215 84 q10 -14 20 0 t20 0 t20 0 t20 0 t20 0 t10 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        色の材料を使わずに、写真に色をのこせないか？
      </text>
    </svg>
  );
}

function LippmannPlate() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        感光膜のうしろの水銀の鏡で光がはね返り、入ってきた光と重なって定在波ができる
      </title>
      <rect
        x="110"
        y="30"
        width="14"
        height="120"
        fill="#D8E6F3"
        stroke={INK}
        strokeWidth="1"
      />
      <rect
        x="124"
        y="30"
        width="60"
        height="120"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1"
      />
      <rect x="184" y="30" width="16" height="120" fill={GRAY} />
      <text x="117" y="168" textAnchor="middle" fontSize="9.5" {...T}>
        ガラス
      </text>
      <text x="154" y="168" textAnchor="middle" fontSize="9.5" {...T}>
        感光膜
      </text>
      <text x="200" y="168" textAnchor="middle" fontSize="9.5" {...T}>
        水銀の鏡
      </text>
      <line x1="20" y1="70" x2="182" y2="70" stroke={RED} strokeWidth="2" />
      <text x="60" y="62" textAnchor="middle" fontSize="10" fill={RED}>
        入る光 →
      </text>
      <line
        x1="182"
        y1="100"
        x2="124"
        y2="100"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <text x="248" y="104" fontSize="10" fill={BLUE}>
        ← はね返る光
      </text>
      <text
        x="280"
        y="60"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        重なって
      </text>
      <text
        x="280"
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        定在波ができる
      </text>
      <text x="180" y="186" textAnchor="middle" fontSize="10" fill={GRAY}>
        山と谷の間かくは、光の波長の半分
      </text>
    </svg>
  );
}

function LippmannColor() {
  const rows = [
    { c: "#E4572E", gap: 14, label: "赤い光" },
    { c: "#3A9D5D", gap: 11, label: "緑の光" },
    { c: "#1533B8", gap: 8, label: "青い光" },
  ];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        膜の中に、光の色に合わせた間かくで銀のうすい面がならび、もとの色が見える
      </title>
      {rows.map((r, k) => (
        <g key={r.label}>
          <text
            x="20"
            y={44 + k * 44}
            fontSize="10.5"
            fontWeight="900"
            fill={r.c}
          >
            {r.label}
          </text>
          {Array.from({ length: Math.floor(140 / r.gap) }).map((_, i) => (
            <line
              key={i}
              x1={100 + i * r.gap}
              y1={30 + k * 44}
              x2={100 + i * r.gap}
              y2={52 + k * 44}
              stroke={GRAY}
              strokeWidth="2"
            />
          ))}
          <rect
            x="270"
            y={30 + k * 44}
            width="40"
            height="22"
            rx="5"
            fill={r.c}
          />
        </g>
      ))}
      <text x="170" y="172" textAnchor="middle" fontSize="10.5" {...T}>
        銀の面の間かくが、光の色をおぼえている（1891年に発表）
      </text>
    </svg>
  );
}

function KocherNeck() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        甲状腺は首にあり、はれて大きくなると息がしにくくなることがある
      </title>
      <ellipse
        cx="120"
        cy="40"
        rx="34"
        ry="30"
        fill="#F1F2F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="100"
        y="66"
        width="40"
        height="80"
        rx="10"
        fill="#F1F2F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="114"
        y="70"
        width="12"
        height="70"
        fill="#D8E6F3"
        stroke={GRAY}
        strokeWidth="1"
      />
      <path
        d="M96 96 q-12 12 0 24 q12 4 24 -6 q12 10 24 6 q12 -12 0 -24 q-12 -4 -24 6 q-12 -10 -24 -6z"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="40"
        y="112"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        甲状腺
      </text>
      <text x="146" y="142" fontSize="9.5" fill={GRAY}>
        気管
      </text>
      <text
        x="250"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        はれて大きくなると
      </text>
      <text x="250" y="90" textAnchor="middle" fontSize="11" {...T}>
        息がしにくくなる
      </text>
      <text x="250" y="124" textAnchor="middle" fontSize="10" fill={GRAY}>
        手術でとるのは、危険だった
      </text>
    </svg>
  );
}

function KocherTotal() {
  const s = ["筋力が弱くなる", "手足や顔のむくみ", "貧血"];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>甲状腺を全部とると、しばらくして重い障害が出ることがあった</title>
      <rect
        x="20"
        y="40"
        width="110"
        height="60"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="75"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        甲状腺を
      </text>
      <text
        x="75"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        全部とる
      </text>
      <line x1="130" y1="70" x2="170" y2="70" stroke={GRAY} strokeWidth="1.5" />
      <text x="150" y="60" textAnchor="middle" fontSize="9" fill={GRAY}>
        しばらくして
      </text>
      {s.map((t, i) => (
        <g key={t}>
          <rect
            x="180"
            y={22 + i * 40}
            width="160"
            height="30"
            rx="8"
            fill="#fff"
            stroke={RED}
            strokeWidth="1.2"
          />
          <text
            x="260"
            y={42 + i * 40}
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="170" textAnchor="middle" fontSize="10.5" {...T}>
        甲状腺は、体に欠かせないはたらきをしている
      </text>
    </svg>
  );
}

function KocherKeep() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>手術では、はたらける甲状腺の一部を必ずのこす</title>
      <path
        d="M90 60 q-30 30 0 60 q30 10 60 -15 q30 25 60 15 q30 -30 0 -60 q-30 -10 -60 15 q-30 -25 -60 -15z"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 3"
      />
      <path
        d="M180 75 q20 -12 40 -10 q18 25 0 50 q-20 2 -40 -10z"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="110" y="95" textAnchor="middle" fontSize="10" fill={GRAY}>
        とる
      </text>
      <text
        x="210"
        y="95"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        のこす
      </text>
      <text
        x="300"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        1883年
      </text>
      <text x="300" y="98" textAnchor="middle" fontSize="10" {...T}>
        全部とらない
      </text>
      <text x="180" y="155" textAnchor="middle" fontSize="10.5" {...T}>
        この原則で、何千人もの人が健康をとりもどした
      </text>
    </svg>
  );
}

function WaalsGap() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        強くおすと気体は法則からずれる。臨界温度より上では液体と気体がつながる
      </title>
      <rect
        x="20"
        y="30"
        width="140"
        height="80"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="56"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        気体
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={40 + i * 25}
          cy={84 + (i % 2) * 10}
          r="5"
          fill={BLUE}
        />
      ))}
      <rect
        x="200"
        y="30"
        width="140"
        height="80"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="56"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        液体
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle
          key={i}
          cx={222 + (i % 4) * 30}
          cy={78 + Math.floor(i / 4) * 14}
          r="6"
          fill={INK}
        />
      ))}
      <text x="180" y="76" textAnchor="middle" fontSize="18" fill={RED}>
        ？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10.5" {...T}>
        気体と液体は、どんな関係なのか
      </text>
    </svg>
  );
}

function WaalsMolecule() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>分子には大きさがあり、分子どうしは引き合う</title>
      <circle
        cx="100"
        cy="80"
        r="26"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <circle
        cx="200"
        cy="80"
        r="26"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <line
        x1="128"
        y1="80"
        x2="172"
        y2="80"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text x="150" y="72" textAnchor="middle" fontSize="10" fill={RED}>
        引き合う
      </text>
      <line
        x1="74"
        y1="118"
        x2="126"
        y2="118"
        stroke={GRAY}
        strokeWidth="1.3"
      />
      <text x="100" y="134" textAnchor="middle" fontSize="10" {...T}>
        大きさがある
      </text>
      <text
        x="290"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        この2つを
      </text>
      <text
        x="290"
        y="90"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        式に入れた
      </text>
      <text x="180" y="166" textAnchor="middle" fontSize="10" fill={GRAY}>
        引き合う力は、いま「ファン・デル・ワールス力」とよばれる
      </text>
    </svg>
  );
}

function WaalsCritical() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1873年：気体と液体は1つの式でつながる。1880年：対応状態の法則
      </title>
      <rect
        x="20"
        y="30"
        width="90"
        height="44"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="65"
        y="57"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        液体
      </text>
      <rect
        x="250"
        y="30"
        width="90"
        height="44"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.3"
      />
      <text
        x="295"
        y="57"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        気体
      </text>
      <line x1="110" y1="52" x2="250" y2="52" stroke={RED} strokeWidth="2.5" />
      <text
        x="180"
        y="44"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        1つの式（1873年）
      </text>
      <rect
        x="70"
        y="100"
        width="220"
        height="40"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="180"
        y="118"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        対応状態の法則（1880年）
      </text>
      <text x="180" y="133" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        臨界点の値から、ほかの物質も計算できる
      </text>
    </svg>
  );
}

function WienGlow() {
  const c = ["#8B1E1E", "#E4572E", "#F2A93B", "#FFF4D6"];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>熱い物は光を出す。温度で、どの波長がどれだけ強く出るのか</title>
      {c.map((col, i) => (
        <g key={col}>
          <rect
            x={20 + i * 85}
            y="40"
            width="70"
            height="50"
            rx="8"
            fill={col}
            stroke={INK}
            strokeWidth="1"
          />
        </g>
      ))}
      <line
        x1="20"
        y1="110"
        x2="340"
        y2="110"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="20" y="128" fontSize="10" {...T}>
        低い温度
      </text>
      <text x="340" y="128" textAnchor="end" fontSize="10" {...T}>
        高い温度
      </text>
      <text x="180" y="158" textAnchor="middle" fontSize="10.5" {...T}>
        温度で、どの波長の光がどれだけ強く出るのか？
      </text>
    </svg>
  );
}

function WienShift() {
  const curve = (peak: number, h: number, w: number) => {
    let d = "";
    for (let x = 0; x <= 280; x += 5) {
      const y = 140 - h * Math.exp(-Math.pow((x - peak) / w, 2));
      d += (x === 0 ? "M" : "L") + (40 + x) + " " + y.toFixed(1) + " ";
    }
    return d;
  };
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        温度が上がると、いちばん強い放射の波長は短いほうへうつる（変位則）
      </title>
      <line x1="40" y1="140" x2="330" y2="140" stroke={INK} strokeWidth="1.3" />
      <line x1="40" y1="140" x2="40" y2="20" stroke={INK} strokeWidth="1.3" />
      <path d={curve(170, 30, 45)} fill="none" stroke={GRAY} strokeWidth="2" />
      <path
        d={curve(100, 100, 90)}
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <line
        x1="140"
        y1="40"
        x2="210"
        y2="110"
        stroke={BLUE}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text x="150" y="34" fontSize="10" fontWeight="900" fill={RED}>
        高い温度
      </text>
      <text x="225" y="84" fontSize="10" fill={GRAY}>
        低い温度
      </text>
      <text x="185" y="158" textAnchor="middle" fontSize="10" {...T}>
        波長（左ほど短い）
      </text>
      <text
        x="180"
        y="182"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        山のいちばん高い所が、短い波長のほうへうつる（1893年）
      </text>
    </svg>
  );
}

function WienPlanck() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        ヴィーンの式は短い波長で合い、長い波長では合わなかった。1900年にプランクの式
      </title>
      <rect
        x="20"
        y="30"
        width="150"
        height="56"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="95"
        y="54"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ヴィーンの式
      </text>
      <text x="95" y="74" textAnchor="middle" fontSize="10" {...T}>
        短い波長 ○ ／ 長い波長 ×
      </text>
      <rect
        x="190"
        y="30"
        width="150"
        height="56"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="265"
        y="54"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        プランクの式（1900年）
      </text>
      <text x="265" y="74" textAnchor="middle" fontSize="10" {...T}>
        長い波長でもよく合う
      </text>
      <text x="180" y="125" textAnchor="middle" fontSize="10.5" {...T}>
        ここから、量子の物理が始まった
      </text>
    </svg>
  );
}

function GrignardCarbon() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        かんたんな有機化合物から複雑なものをつくるには、炭素と炭素をつなぐ方法が必要
      </title>
      {[0, 1].map((i) => (
        <circle
          key={i}
          cx={50 + i * 34}
          cy="70"
          r="15"
          fill="#F1F2F7"
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      {[0, 1].map((i) => (
        <text
          key={i}
          x={50 + i * 34}
          y="75"
          textAnchor="middle"
          fontSize="12"
          fontWeight="900"
          {...T}
        >
          C
        </text>
      ))}
      <text x="160" y="75" textAnchor="middle" fontSize="22" fill={RED}>
        →
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={210 + i * 30}
          cy={70 + (i % 2) * 14}
          r="13"
          fill="#EAF0FF"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <text
          key={i}
          x={210 + i * 30}
          y={75 + (i % 2) * 14}
          textAnchor="middle"
          fontSize="11"
          fontWeight="900"
          fill={BLUE}
        >
          C
        </text>
      ))}
      <text x="67" y="112" textAnchor="middle" fontSize="10" {...T}>
        かんたん
      </text>
      <text x="270" y="122" textAnchor="middle" fontSize="10" {...T}>
        複雑
      </text>
      <text x="180" y="155" textAnchor="middle" fontSize="10.5" {...T}>
        炭素と炭素を、どうつなぐ？
      </text>
    </svg>
  );
}

function GrignardReagent() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        エーテルの中で、マグネシウムとハロゲンをふくむ有機化合物を反応させる
      </title>
      <path
        d="M110 30 L110 140 Q110 150 120 150 L240 150 Q250 150 250 140 L250 30"
        fill="#EAF7EE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="180" y="48" textAnchor="middle" fontSize="10.5" fill={GREEN}>
        エーテルの中
      </text>
      <rect x="130" y="100" width="40" height="30" rx="4" fill={GRAY} />
      <text
        x="150"
        y="120"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        Mg
      </text>
      <rect
        x="185"
        y="70"
        width="52"
        height="30"
        rx="6"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="211"
        y="90"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        R−X
      </text>
      <text x="300" y="70" textAnchor="middle" fontSize="10" {...T}>
        X は塩素・臭素・
      </text>
      <text x="300" y="86" textAnchor="middle" fontSize="10" {...T}>
        ヨウ素
      </text>
      <text
        x="180"
        y="172"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={BLUE}
      >
        エーテルにとけるマグネシウムの有機化合物ができる
      </text>
    </svg>
  );
}

function GrignardJoin() {
  const good = [
    "手順がかんたん",
    "材料が安い",
    "たくさんとれる",
    "使い道が広い",
  ];
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        グリニャール試薬で炭素と炭素をつなげる。スピーチがあげた4つのよいところ
      </title>
      <rect
        x="20"
        y="20"
        width="320"
        height="40"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="45"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="900"
        fill={BLUE}
      >
        炭素と炭素がつながる（1900年に発表）
      </text>
      {good.map((t, i) => (
        <g key={t}>
          <rect
            x={20 + (i % 2) * 165}
            y={76 + Math.floor(i / 2) * 44}
            width="155"
            height="34"
            rx="8"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.2"
          />
          <text
            x={97 + (i % 2) * 165}
            y={98 + Math.floor(i / 2) * 44}
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function OnnesCold() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>絶対零度の近くまで冷やすと、物質はどうなるのか</title>
      <rect
        x="160"
        y="20"
        width="40"
        height="130"
        rx="20"
        fill="#F1F2F7"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect x="168" y="110" width="24" height="34" rx="10" fill={BLUE} />
      <text x="214" y="40" fontSize="10" {...T}>
        ふつうの温度
      </text>
      <text x="214" y="132" fontSize="10" fontWeight="900" fill={BLUE}>
        絶対零度の近く
      </text>
      <text x="80" y="90" textAnchor="middle" fontSize="20" fill={RED}>
        ？
      </text>
      <text x="80" y="115" textAnchor="middle" fontSize="10.5" {...T}>
        物質はどうなる？
      </text>
      <text x="180" y="172" textAnchor="middle" fontSize="10" fill={GRAY}>
        まず、とても低い温度をつくる必要があった
      </text>
    </svg>
  );
}

function OnnesHelium() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1908年、ヘリウムを初めて液体にした。のちに約0.9Kまで冷やした
      </title>
      <rect
        x="20"
        y="40"
        width="110"
        height="60"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="75"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        ヘリウム
      </text>
      <text x="75" y="84" textAnchor="middle" fontSize="10" {...T}>
        （気体）
      </text>
      <line x1="130" y1="70" x2="220" y2="70" stroke={GRAY} strokeWidth="1.5" />
      <text
        x="175"
        y="60"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1908年
      </text>
      <path
        d="M230 40 L230 100 Q230 110 240 110 L320 110 Q330 110 330 100 L330 40"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect x="232" y="72" width="96" height="36" fill="#D8E6F3" />
      <text
        x="280"
        y="94"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        液体
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10.5" {...T}>
        のちに約0.9K（絶対零度のすぐ近く）まで冷やした
      </text>
    </svg>
  );
}

function OnnesSuper() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        1911年、水銀の電気抵抗が、絶対零度の数度上で完全になくなった（超伝導）
      </title>
      <line x1="50" y1="150" x2="330" y2="150" stroke={INK} strokeWidth="1.3" />
      <line x1="50" y1="150" x2="50" y2="20" stroke={INK} strokeWidth="1.3" />
      <path
        d="M330 40 L170 90 L150 96"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <line x1="150" y1="96" x2="150" y2="150" stroke={RED} strokeWidth="2.5" />
      <line x1="150" y1="150" x2="60" y2="150" stroke={RED} strokeWidth="3" />
      <text x="40" y="30" textAnchor="end" fontSize="9.5" {...T}>
        電気
      </text>
      <text x="40" y="43" textAnchor="end" fontSize="9.5" {...T}>
        抵抗
      </text>
      <text x="190" y="168" textAnchor="middle" fontSize="10" {...T}>
        温度（右ほど高い）
      </text>
      <text x="160" y="125" fontSize="10.5" fontWeight="900" fill={RED}>
        ここで0に
      </text>
      <text
        x="180"
        y="186"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={BLUE}
      >
        水銀（1911年）→「超伝導」とよばれる
      </text>
    </svg>
  );
}

function CarrelVessel() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>切れた血管の端と端を、どうぬい合わせるか</title>
      <rect
        x="20"
        y="55"
        width="120"
        height="40"
        rx="20"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <ellipse cx="140" cy="75" rx="8" ry="20" fill="#E4572E" />
      <rect
        x="220"
        y="55"
        width="120"
        height="40"
        rx="20"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <ellipse cx="220" cy="75" rx="8" ry="20" fill="#E4572E" />
      <text x="180" y="80" textAnchor="middle" fontSize="20" fill={GRAY}>
        ？
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10.5" {...T}>
        細くてやわらかい血管を、どうつなぐ？
      </text>
    </svg>
  );
}

function CarrelTriangle() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>3本の支えの糸で、丸い切り口を三角形に広げてぬう</title>
      <circle
        cx="90"
        cy="85"
        r="40"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="90" y="145" textAnchor="middle" fontSize="10" {...T}>
        丸い切り口
      </text>
      <text x="180" y="90" textAnchor="middle" fontSize="20" fill={GRAY}>
        →
      </text>
      <polygon
        points="270,40 315,120 225,120"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="2"
      />
      {[
        [270, 40],
        [315, 120],
        [225, 120],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill={BLUE} />
        </g>
      ))}
      <text x="270" y="145" textAnchor="middle" fontSize="10" {...T}>
        3本の糸で三角形に
      </text>
      <text
        x="180"
        y="172"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={BLUE}
      >
        細い絹糸で、端と端をぬい合わせる
      </text>
    </svg>
  );
}

function CarrelCold() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        1910年、冷やして保存した血管を、長い時間のあとでも移植に使えると示した
      </title>
      <rect
        x="30"
        y="30"
        width="110"
        height="90"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="85"
        y="56"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        冷やして保存
      </text>
      <rect
        x="55"
        y="74"
        width="60"
        height="18"
        rx="9"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="1.2"
      />
      <line x1="150" y1="75" x2="210" y2="75" stroke={GRAY} strokeWidth="1.5" />
      <text x="180" y="66" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        長い時間
      </text>
      <rect
        x="220"
        y="30"
        width="110"
        height="90"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="275"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        移植に使える
      </text>
      <text x="275" y="90" textAnchor="middle" fontSize="10" fill={RED}>
        （1910年）
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10.5" {...T}>
        血管の一部を取りかえたり、臓器を移植したりする研究へ
      </text>
    </svg>
  );
}

function RichetQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>同じものが2回入ると、体はいつも守られるのか</title>
      <rect
        x="20"
        y="40"
        width="130"
        height="60"
        rx="10"
        fill="#EAF7EE"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="85"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        1回目
      </text>
      <text x="85" y="86" textAnchor="middle" fontSize="10" {...T}>
        守る力（免疫）がつく？
      </text>
      <line x1="150" y1="70" x2="210" y2="70" stroke={GRAY} strokeWidth="1.5" />
      <rect
        x="210"
        y="40"
        width="130"
        height="60"
        rx="10"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="275"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        2回目
      </text>
      <text x="275" y="86" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10.5" {...T}>
        2回目も、体はいつも守られるのだろうか
      </text>
    </svg>
  );
}

function RichetSecond() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        1回目の少しの毒ではほとんど反応しないが、2〜3週間後の2回目ではげしい反応
      </title>
      <line x1="30" y1="130" x2="330" y2="130" stroke={INK} strokeWidth="1.3" />
      <circle cx="70" cy="130" r="6" fill={BLUE} />
      <text x="70" y="152" textAnchor="middle" fontSize="10" {...T}>
        1回目（少し）
      </text>
      <rect x="30" y="104" width="80" height="16" rx="4" fill="#EAF7EE" />
      <text x="70" y="116" textAnchor="middle" fontSize="9.5" fill={GREEN}>
        ほぼ反応なし
      </text>
      <text x="180" y="122" textAnchor="middle" fontSize="10" fill={GRAY}>
        2〜3週間
      </text>
      <circle cx="290" cy="130" r="6" fill={RED} />
      <text x="290" y="152" textAnchor="middle" fontSize="10" {...T}>
        2回目（少し）
      </text>
      <path
        d="M275 110 L285 60 L295 110 Z"
        fill="#F7C7BC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="290"
        y="50"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={RED}
      >
        はげしい反応
      </text>
      <text x="180" y="175" textAnchor="middle" fontSize="10" fill={GRAY}>
        2回を同時か数日以内にすると、反応は起きなかった
      </text>
    </svg>
  );
}

function RichetAllergy() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>守るプロフィラキシーの反対で、アナフィラキシーと名づけた</title>
      <rect
        x="20"
        y="30"
        width="140"
        height="56"
        rx="10"
        fill="#EAF7EE"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="54"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        プロフィラキシー
      </text>
      <text x="90" y="74" textAnchor="middle" fontSize="10" {...T}>
        体を守る
      </text>
      <text x="180" y="64" textAnchor="middle" fontSize="11" fill={GRAY}>
        ⇔
      </text>
      <rect
        x="200"
        y="30"
        width="140"
        height="56"
        rx="10"
        fill="#FFF0EC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="54"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        アナフィラキシー
      </text>
      <text x="270" y="74" textAnchor="middle" fontSize="10" {...T}>
        体が敏感になる
      </text>
      <text x="180" y="125" textAnchor="middle" fontSize="10.5" {...T}>
        アレルギーの理解に、大切な意味をもった
      </text>
    </svg>
  );
}

function WernerPuzzle() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>原子価は決まった手の数か、中心から一様にはたらく力か</title>
      <circle
        cx="90"
        cy="75"
        r="24"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2;
        return (
          <line
            key={i}
            x1={90 + 24 * Math.cos(a)}
            y1={75 + 24 * Math.sin(a)}
            x2={90 + 46 * Math.cos(a)}
            y2={75 + 46 * Math.sin(a)}
            stroke={GRAY}
            strokeWidth="3"
          />
        );
      })}
      <text x="90" y="145" textAnchor="middle" fontSize="10" {...T}>
        決まった数の「手」
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <circle
        cx="270"
        cy="75"
        r="24"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i * Math.PI) / 4;
        return (
          <line
            key={i}
            x1={270 + 28 * Math.cos(a)}
            y1={75 + 28 * Math.sin(a)}
            x2={270 + 44 * Math.cos(a)}
            y2={75 + 44 * Math.sin(a)}
            stroke={BLUE}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        );
      })}
      <text
        x="270"
        y="145"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        中心から一様にはたらく力
      </text>
    </svg>
  );
}

function WernerOctahedron() {
  const pts: [number, number][] = [
    [180, 25],
    [180, 145],
    [120, 85],
    [240, 85],
    [150, 105],
    [210, 65],
  ];
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>配位数6：中心の原子のまわりに6つが八面体の頂点にならぶ</title>
      {pts.map(([x, y], i) => (
        <line
          key={i}
          x1="180"
          y1="85"
          x2={x}
          y2={y}
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <polygon
        points="120,85 150,105 240,85 210,65"
        fill="none"
        stroke={BLUE}
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="10"
          fill="#EAF7EE"
          stroke={GREEN}
          strokeWidth="1.5"
        />
      ))}
      <circle
        cx="180"
        cy="85"
        r="14"
        fill="#FFF4D6"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="90"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        M
      </text>
      <text x="262" y="70" fontSize="10" {...T}>
        中心の金属
      </text>
      <text x="262" y="88" fontSize="10" {...T}>
        ＋まわりに6つ
      </text>
      <text
        x="180"
        y="180"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={BLUE}
      >
        配位数6 → 八面体の頂点にならぶ（1893年）
      </text>
    </svg>
  );
}

function WernerMirror() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>鏡にうつしたように左右が逆の2つの形を取り出した</title>
      <line
        x1="180"
        y1="20"
        x2="180"
        y2="120"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="180" y="138" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        鏡
      </text>
      <circle
        cx="100"
        cy="70"
        r="12"
        fill="#FFF4D6"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line x1="100" y1="70" x2="60" y2="40" stroke={INK} strokeWidth="1.5" />
      <line x1="100" y1="70" x2="130" y2="105" stroke={INK} strokeWidth="1.5" />
      <circle cx="60" cy="40" r="8" fill={BLUE} />
      <circle cx="130" cy="105" r="8" fill={GREEN} />
      <circle
        cx="260"
        cy="70"
        r="12"
        fill="#FFF4D6"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line x1="260" y1="70" x2="300" y2="40" stroke={INK} strokeWidth="1.5" />
      <line x1="260" y1="70" x2="230" y2="105" stroke={INK} strokeWidth="1.5" />
      <circle cx="300" cy="40" r="8" fill={BLUE} />
      <circle cx="230" cy="105" r="8" fill={GREEN} />
      <text x="180" y="160" textAnchor="middle" fontSize="10.5" {...T}>
        左右が逆の2つの形を、40以上の系列で取り出した
      </text>
    </svg>
  );
}

function LaueUnknown() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        X線の正体と、結晶の中の原子のならび方は、まだ確かめられていなかった
      </title>
      <rect
        x="20"
        y="40"
        width="140"
        height="60"
        rx="10"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.3"
      />
      <text
        x="90"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        X線の正体
      </text>
      <text x="90" y="86" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
      <rect
        x="200"
        y="40"
        width="140"
        height="60"
        rx="10"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.3"
      />
      <text
        x="270"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        結晶の原子のならび
      </text>
      <text x="270" y="86" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10.5" {...T}>
        どちらも、直接は確かめられていなかった
      </text>
    </svg>
  );
}

function LaueGrating() {
  const dots: [number, number][] = [];
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 4; c++) dots.push([170 + c * 18, 40 + r * 18]);
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        結晶の原子のならびを格子と考え、X線を当てれば回折するはずだと思いついた（1912年）
      </title>
      <rect
        x="20"
        y="88"
        width="60"
        height="24"
        rx="5"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.2"
      />
      <text
        x="50"
        y="104"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={BLUE}
      >
        X線
      </text>
      <path
        d="M80 100 q10 -8 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="1.8"
      />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={INK} />
      ))}
      <text x="197" y="150" textAnchor="middle" fontSize="10" {...T}>
        結晶の原子（格子）
      </text>
      {[-30, -15, 0, 15, 30].map((d) => (
        <line
          key={d}
          x1="240"
          y1="100"
          x2="330"
          y2={100 + d * 1.6}
          stroke={RED}
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
      ))}
      <text x="300" y="168" textAnchor="middle" fontSize="10" fill={RED}>
        回折するはず
      </text>
    </svg>
  );
}

function LauePattern() {
  const spots: [number, number][] = [
    [0, 0],
    [0, -40],
    [0, 40],
    [-40, 0],
    [40, 0],
    [-28, -28],
    [28, 28],
    [-28, 28],
    [28, -28],
    [0, -70],
    [0, 70],
    [-70, 0],
    [70, 0],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" className="block h-auto w-full">
      <title>
        X線は波（電磁波）で、結晶の原子は規則正しくならんでいるとわかった
      </title>
      <circle cx="110" cy="95" r="80" fill="#1A1C2E" />
      {spots.map(([x, y], i) => (
        <circle
          key={i}
          cx={110 + x}
          cy={95 + y}
          r={i === 0 ? 7 : 4}
          fill="#fff"
        />
      ))}
      <text x="110" y="192" textAnchor="middle" fontSize="9.5" fill={GRAY}>
        回折の模様（イメージ）
      </text>
      <text
        x="270"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        X線は波（電磁波）
      </text>
      <text
        x="270"
        y="100"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ＋
      </text>
      <text
        x="270"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        原子は規則正しくならぶ
      </text>
    </svg>
  );
}

function BraggQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>回折の模様から、原子のならびをどう読みとるか</title>
      <circle cx="80" cy="75" r="50" fill="#1A1C2E" />
      {[
        [0, 0],
        [0, -30],
        [0, 30],
        [-30, 0],
        [30, 0],
        [-21, -21],
        [21, 21],
      ].map(([x, y], i) => (
        <circle key={i} cx={80 + x} cy={75 + y} r="3.5" fill="#fff" />
      ))}
      <text x="80" y="145" textAnchor="middle" fontSize="10" {...T}>
        ラウエの回折の模様（1912年）
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="220"
        y="35"
        width="120"
        height="80"
        rx="10"
        fill="#F1F2F7"
        stroke={GRAY}
        strokeWidth="1.3"
      />
      <text
        x="280"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        原子のならび
      </text>
      <text x="280" y="95" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function BraggLayers() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        X線の波長・当たる角度・原子の層の間かくには、決まった関係がある
      </title>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <circle
              key={c}
              cx={60 + c * 32}
              cy={100 + r * 26}
              r="4"
              fill={INK}
            />
          ))}
        </g>
      ))}
      <line x1="40" y1="30" x2="156" y2="100" stroke={BLUE} strokeWidth="2" />
      <line x1="156" y1="100" x2="272" y2="30" stroke={BLUE} strokeWidth="2" />
      <line
        x1="40"
        y1="56"
        x2="170"
        y2="126"
        stroke={BLUE}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <line
        x1="170"
        y1="126"
        x2="300"
        y2="56"
        stroke={BLUE}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text x="40" y="22" fontSize="10" fill={BLUE}>
        X線
      </text>
      <line
        x1="330"
        y1="100"
        x2="330"
        y2="126"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="322" y="118" textAnchor="end" fontSize="9.5" fill={RED}>
        層の間かく
      </text>
      <text
        x="180"
        y="182"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        波長・当たる角度・層の間かくに、決まった関係
      </text>
    </svg>
  );
}

function BraggStructure() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        父と子の共同研究（1913〜1914年）が、X線で結晶を調べる新しい分野をつくった
      </title>
      <rect
        x="20"
        y="30"
        width="120"
        height="50"
        rx="10"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="80"
        y="60"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        父 ヘンリー
      </text>
      <rect
        x="220"
        y="30"
        width="120"
        height="50"
        rx="10"
        fill="#EAF7EE"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="280"
        y="60"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        子 ローレンス
      </text>
      <text x="180" y="60" textAnchor="middle" fontSize="16" {...T}>
        ＋
      </text>
      <rect
        x="70"
        y="100"
        width="220"
        height="40"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="180"
        y="125"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        X線で結晶のつくりを調べる分野
      </text>
    </svg>
  );
}

function RichardsScale() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子量は化学のものさし。ずれていると計算がすべてずれる</title>
      <line x1="180" y1="40" x2="180" y2="110" stroke={INK} strokeWidth="3" />
      <line x1="90" y1="50" x2="270" y2="50" stroke={INK} strokeWidth="3" />
      <path
        d="M70 80 L110 80 L90 50 Z"
        fill="#EAF0FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <path
        d="M250 80 L290 80 L270 50 Z"
        fill="#FFF4D6"
        stroke={RED}
        strokeWidth="1.5"
      />
      <rect x="150" y="110" width="60" height="12" rx="3" fill={GRAY} />
      <text x="90" y="100" textAnchor="middle" fontSize="10" {...T}>
        元素A
      </text>
      <text x="270" y="100" textAnchor="middle" fontSize="10" {...T}>
        元素B
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10.5" {...T}>
        原子量＝原子の重さをくらべる、化学のものさし
      </text>
    </svg>
  );
}

function RichardsWater() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>試料にふくまれる水分が、はかった重さをくるわせる</title>
      <rect
        x="40"
        y="40"
        width="110"
        height="70"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.3"
      />
      <text
        x="95"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        試料
      </text>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={70 + i * 25}
          cy="90"
          r="6"
          fill="#D8E6F3"
          stroke={BLUE}
          strokeWidth="1"
        />
      ))}
      <text x="95" y="128" textAnchor="middle" fontSize="9.5" fill={BLUE}>
        とじこめられた水分
      </text>
      <text x="200" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="230"
        y="40"
        width="110"
        height="70"
        rx="10"
        fill="#FFF0EC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="285"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        重さがくるう
      </text>
      <text x="285" y="92" textAnchor="middle" fontSize="10" {...T}>
        まちがいのもと
      </text>
      <text
        x="180"
        y="152"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={BLUE}
      >
        まちがいのもとを1つずつへらした
      </text>
    </svg>
  );
}

function RichardsElements() {
  const els = ["O", "Cu", "Ag", "Cl", "Na", "K", "Br", "N", "Ca", "S"];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>1912年までに、30をこえる大切な元素の原子量をはかり直した</title>
      {els.map((e, i) => (
        <g key={e}>
          <rect
            x={20 + (i % 5) * 66}
            y={20 + Math.floor(i / 5) * 54}
            width="56"
            height="44"
            rx="8"
            fill="#EAF0FF"
            stroke={BLUE}
            strokeWidth="1.2"
          />
          <text
            x={48 + (i % 5) * 66}
            y={48 + Math.floor(i / 5) * 54}
            textAnchor="middle"
            fontSize="13"
            fontWeight="900"
            fill={BLUE}
          >
            {e}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        {...T}
      >
        …など30をこえる元素（1912年まで）
      </text>
      <text x="180" y="166" textAnchor="middle" fontSize="9" fill={GRAY}>
        元素記号はイメージ（はかった元素の一覧ではありません）
      </text>
    </svg>
  );
}

function WillstatterLeaf() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>葉っぱを緑に見せる葉緑素は、どんな物質か</title>
      <path
        d="M60 120 Q40 60 110 30 Q150 90 60 120 Z"
        fill="#7CC48C"
        stroke={GREEN}
        strokeWidth="2"
      />
      <line
        x1="60"
        y1="120"
        x2="110"
        y2="30"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="90" y="145" textAnchor="middle" fontSize="10" {...T}>
        緑の葉
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="220"
        y="40"
        width="120"
        height="70"
        rx="10"
        fill="#EAF7EE"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="280"
        y="68"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        葉緑素
      </text>
      <text x="280" y="92" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function WillstatterTwo() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>葉緑素は2種類のまざりもの。それぞれを純粋な形で取り出した</title>
      <circle
        cx="80"
        cy="75"
        r="40"
        fill="#BFE3C8"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="80"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        葉緑素
      </text>
      <line x1="125" y1="65" x2="215" y2="45" stroke={GRAY} strokeWidth="1.5" />
      <line
        x1="125"
        y1="85"
        x2="215"
        y2="105"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <rect
        x="220"
        y="25"
        width="110"
        height="40"
        rx="8"
        fill="#7CC48C"
        stroke={GREEN}
        strokeWidth="1.3"
      />
      <text
        x="275"
        y="50"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        1種類め
      </text>
      <rect
        x="220"
        y="85"
        width="110"
        height="40"
        rx="8"
        fill="#D9EFA8"
        stroke={GREEN}
        strokeWidth="1.3"
      />
      <text
        x="275"
        y="110"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        2種類め
      </text>
      <text x="180" y="158" textAnchor="middle" fontSize="10.5" {...T}>
        どの植物でも同じ。2種類のまざりもの（1906〜1914年）
      </text>
    </svg>
  );
}

function WillstatterMg() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        葉緑素にはマグネシウムが欠かせない。ヘモグロビンとの関係も指摘した
      </title>
      <circle
        cx="100"
        cy="75"
        r="45"
        fill="#EAF7EE"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <circle
        cx="100"
        cy="75"
        r="18"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="100"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        Mg
      </text>
      <text
        x="100"
        y="140"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill={GREEN}
      >
        葉緑素
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="13" fill={GRAY}>
        ↔
      </text>
      <circle
        cx="260"
        cy="75"
        r="45"
        fill="#FFF0EC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="260"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ヘモグロビン
      </text>
      <text x="260" y="140" textAnchor="middle" fontSize="10.5" {...T}>
        血液の赤血球
      </text>
      <text x="180" y="165" textAnchor="middle" fontSize="10" fill={GRAY}>
        葉緑素にはマグネシウムが欠かせない
      </text>
    </svg>
  );
}

function BarklaSecondary() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>物にX線を当てると、物からもX線が出てくる。それは何か</title>
      <line x1="20" y1="80" x2="140" y2="80" stroke={BLUE} strokeWidth="3" />
      <polygon points="140,80 130,74 130,86" fill={BLUE} />
      <text x="70" y="70" textAnchor="middle" fontSize="10" {...T}>
        当てるX線
      </text>
      <rect
        x="145"
        y="50"
        width="50"
        height="60"
        rx="6"
        fill="#E8E9F2"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="170" y="125" textAnchor="middle" fontSize="10" {...T}>
        物
      </text>
      <line
        x1="200"
        y1="70"
        x2="280"
        y2="30"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <line
        x1="200"
        y1="80"
        x2="290"
        y2="80"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <line
        x1="200"
        y1="90"
        x2="280"
        y2="130"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="320" y="85" textAnchor="middle" fontSize="18" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function BarklaTwo() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        出てくるX線は2種類。そのまま散らばったものと、物によって決まったもの
      </title>
      <rect
        x="20"
        y="55"
        width="60"
        height="60"
        rx="6"
        fill="#E8E9F2"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="50" y="90" textAnchor="middle" fontSize="11" {...T}>
        物
      </text>
      <line x1="85" y1="70" x2="170" y2="40" stroke={BLUE} strokeWidth="2" />
      <line x1="85" y1="100" x2="170" y2="130" stroke={RED} strokeWidth="2" />
      <rect
        x="175"
        y="18"
        width="170"
        height="44"
        rx="8"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="260"
        y="37"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        ① 散らばったX線
      </text>
      <text x="260" y="53" textAnchor="middle" fontSize="9" {...T}>
        当てたX線がそのまま
      </text>
      <rect
        x="175"
        y="108"
        width="170"
        height="44"
        rx="8"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="260"
        y="127"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ② その物ならではのX線
      </text>
      <text x="260" y="143" textAnchor="middle" fontSize="9" {...T}>
        物によって決まっている
      </text>
    </svg>
  );
}

function BarklaElements() {
  const rows = [
    { name: "元素A", x: 120, c: RED },
    { name: "元素B", x: 190, c: YEL },
    { name: "元素C", x: 260, c: BLUE },
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>元素ごとに、出てくる特性X線はちがう</title>
      {rows.map((r, i) => (
        <g key={r.name}>
          <text x="20" y={40 + i * 45} fontSize="11" fontWeight="900" {...T}>
            {r.name}
          </text>
          <line
            x1="80"
            y1={36 + i * 45}
            x2="320"
            y2={36 + i * 45}
            stroke={GRAY}
            strokeWidth="1"
          />
          <rect x={r.x - 4} y={18 + i * 45} width="8" height="18" fill={r.c} />
        </g>
      ))}
      <text x="200" y="160" textAnchor="middle" fontSize="10" {...T}>
        X線の種類（元素ごとに決まった位置）
      </text>
    </svg>
  );
}

function BordetBlood() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>血液は細菌をこわす。でも、血液の中の何がこわしているのか</title>
      <rect
        x="20"
        y="30"
        width="150"
        height="100"
        rx="12"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="95" y="22" textAnchor="middle" fontSize="10" {...T}>
        血液
      </text>
      <circle cx="60" cy="70" r="10" fill={RED} opacity="0.5" />
      <circle cx="120" cy="95" r="10" fill={RED} opacity="0.5" />
      <circle cx="95" cy="60" r="10" fill={RED} opacity="0.5" />
      <rect
        x="230"
        y="62"
        width="60"
        height="22"
        rx="11"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="260" y="100" textAnchor="middle" fontSize="10" {...T}>
        細菌
      </text>
      <text x="200" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <text x="95" y="150" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function BordetTwo() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>細菌をこわすには、抗体と補体の2つの協力がいる</title>
      <rect
        x="20"
        y="20"
        width="110"
        height="44"
        rx="8"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="75"
        y="40"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        抗体
      </text>
      <text x="75" y="56" textAnchor="middle" fontSize="9" {...T}>
        その細菌用につくられる
      </text>
      <rect
        x="20"
        y="106"
        width="110"
        height="44"
        rx="8"
        fill="#FFF6DB"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text
        x="75"
        y="126"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={INK}
      >
        補体
      </text>
      <text x="75" y="142" textAnchor="middle" fontSize="9" {...T}>
        もともと血液にある
      </text>
      <line x1="135" y1="42" x2="215" y2="80" stroke={GRAY} strokeWidth="1.5" />
      <line
        x1="135"
        y1="128"
        x2="215"
        y2="90"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <rect
        x="220"
        y="70"
        width="60"
        height="22"
        rx="11"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text x="250" y="110" textAnchor="middle" fontSize="10" {...T}>
        細菌がこわれる
      </text>
      <text
        x="320"
        y="86"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        2つで
      </text>
    </svg>
  );
}

function BordetTest() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>抗体と補体がむすびつくことを、病気を見つける検査に使う</title>
      <circle
        cx="70"
        cy="70"
        r="16"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="70" y="74" textAnchor="middle" fontSize="9" fill={BLUE}>
        抗体
      </text>
      <circle
        cx="100"
        cy="70"
        r="16"
        fill="#FFF6DB"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="100" y="74" textAnchor="middle" fontSize="9" {...T}>
        補体
      </text>
      <text x="85" y="110" textAnchor="middle" fontSize="10" {...T}>
        むすびつく
      </text>
      <text x="170" y="75" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="210"
        y="40"
        width="130"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        病気を見つける検査
      </text>
      <text x="275" y="84" textAnchor="middle" fontSize="9" {...T}>
        （梅毒など）
      </text>
    </svg>
  );
}

function KroghMuscle() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        運動すると、筋肉にたくさんの酸素がいる。どうやってとどくのか
      </title>
      <rect
        x="30"
        y="40"
        width="140"
        height="70"
        rx="30"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="100"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        筋肉
      </text>
      <text x="100" y="130" textAnchor="middle" fontSize="10" {...T}>
        運動すると酸素がたくさんいる
      </text>
      <text x="215" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        ←
      </text>
      <circle
        cx="275"
        cy="76"
        r="22"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        O₂
      </text>
      <text x="275" y="125" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function KroghCapillary() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        考えられていたこと：流れが速くなる。クローグの考え：毛細血管が開いたり閉じたりする
      </title>
      <rect
        x="15"
        y="20"
        width="155"
        height="130"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="92"
        y="42"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        それまでの考え
      </text>
      <line x1="35" y1="85" x2="150" y2="85" stroke={GRAY} strokeWidth="4" />
      <polygon points="150,85 140,79 140,91" fill={GRAY} />
      <text x="92" y="120" textAnchor="middle" fontSize="9" {...T}>
        血液の流れが速くなる
      </text>
      <rect
        x="190"
        y="20"
        width="155"
        height="130"
        rx="10"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="267"
        y="42"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        クローグの考え
      </text>
      <line x1="210" y1="65" x2="325" y2="65" stroke={RED} strokeWidth="3" />
      <line
        x1="210"
        y1="85"
        x2="325"
        y2="85"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <line x1="210" y1="105" x2="325" y2="105" stroke={RED} strokeWidth="3" />
      <text x="267" y="132" textAnchor="middle" fontSize="9" {...T}>
        毛細血管が開いたり閉じたり
      </text>
    </svg>
  );
}

function KroghOpen() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        休んでいるときは開いている毛細血管が少なく、運動すると多くが開く
      </title>
      <text
        x="90"
        y="22"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        休んでいるとき
      </text>
      <text
        x="270"
        y="22"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        運動しているとき
      </text>
      <g transform="translate(-90,0)">
        <line
          x1="120"
          y1="40"
          x2="240"
          y2="40"
          stroke={GRAY}
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        <line
          x1="120"
          y1="58"
          x2="240"
          y2="58"
          stroke={GRAY}
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        <line x1="120" y1="76" x2="240" y2="76" stroke={RED} strokeWidth="4" />
        <line
          x1="120"
          y1="94"
          x2="240"
          y2="94"
          stroke={GRAY}
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        <line
          x1="120"
          y1="112"
          x2="240"
          y2="112"
          stroke={GRAY}
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
      </g>
      <g transform="translate(90,0)">
        <line x1="120" y1="40" x2="240" y2="40" stroke={RED} strokeWidth="4" />
        <line x1="120" y1="58" x2="240" y2="58" stroke={RED} strokeWidth="4" />
        <line x1="120" y1="76" x2="240" y2="76" stroke={RED} strokeWidth="4" />
        <line x1="120" y1="94" x2="240" y2="94" stroke={RED} strokeWidth="4" />
        <line
          x1="120"
          y1="112"
          x2="240"
          y2="112"
          stroke={RED}
          strokeWidth="4"
        />
      </g>
      <text x="90" y="150" textAnchor="middle" fontSize="9" {...T}>
        開いているのは少し
      </text>
      <text x="270" y="150" textAnchor="middle" fontSize="9" {...T}>
        閉じていたものも開く
      </text>
    </svg>
  );
}

function GuillaumeExpand() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ふつうの金属は、あたたまるとのびる</title>
      <text x="20" y="45" fontSize="10" {...T}>
        つめたい
      </text>
      <rect
        x="80"
        y="33"
        width="180"
        height="16"
        rx="3"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="20" y="105" fontSize="10" {...T}>
        あたたかい
      </text>
      <rect
        x="80"
        y="93"
        width="230"
        height="16"
        rx="3"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line
        x1="260"
        y1="60"
        x2="260"
        y2="125"
        stroke={GRAY}
        strokeDasharray="3 3"
      />
      <text
        x="285"
        y="135"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        のびる
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="9" {...T}>
        ものさしや時計のふりこがずれる
      </text>
    </svg>
  );
}

function GuillaumeSeries() {
  const bars = [
    { x: 50, h: 70 },
    { x: 100, h: 55 },
    { x: 150, h: 12 },
    { x: 200, h: 40 },
    { x: 250, h: 60 },
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>ニッケルの量を変えた合金を、次々に調べた</title>
      <line x1="30" y1="125" x2="330" y2="125" stroke={INK} strokeWidth="1.5" />
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={125 - b.h}
          width="30"
          height={b.h}
          fill={i === 2 ? RED : GRAY}
        />
      ))}
      <text x="20" y="30" fontSize="10" {...T}>
        のび方
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" {...T}>
        ニッケルの量を変える →
      </text>
      <text
        x="165"
        y="40"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        ほとんどのびない！
      </text>
    </svg>
  );
}

function GuillaumeInvar() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        インバーは、温度が変わっても長さがほとんど変わらない。精密な道具に使われた
      </title>
      <rect
        x="30"
        y="30"
        width="160"
        height="16"
        rx="3"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <rect
        x="30"
        y="60"
        width="161"
        height="16"
        rx="3"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="110"
        y="98"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        インバー
      </text>
      <text x="110" y="114" textAnchor="middle" fontSize="9" {...T}>
        つめたくても、あたたかくても同じ長さ
      </text>
      <line x1="270" y1="25" x2="270" y2="95" stroke={INK} strokeWidth="2" />
      <circle
        cx="270"
        cy="105"
        r="12"
        fill={YEL}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="270" y="140" textAnchor="middle" fontSize="10" {...T}>
        時計のふりこ など
      </text>
    </svg>
  );
}

function NernstEquilibrium() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>化学反応は、どこまで進んで止まるのか</title>
      <rect
        x="20"
        y="50"
        width="90"
        height="50"
        rx="8"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="65"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        もとの物質
      </text>
      <line x1="120" y1="68" x2="230" y2="68" stroke={INK} strokeWidth="1.5" />
      <polygon points="230,68 220,63 220,73" fill={INK} />
      <line x1="230" y1="84" x2="120" y2="84" stroke={INK} strokeWidth="1.5" />
      <polygon points="120,84 130,79 130,89" fill={INK} />
      <rect
        x="240"
        y="50"
        width="100"
        height="50"
        rx="8"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="290"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        できる物質
      </text>
      <text x="175" y="130" textAnchor="middle" fontSize="10" {...T}>
        どこでつりあう？ 計算で知りたい
      </text>
      <text x="175" y="45" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function NernstCold() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>絶対零度に近い、とても低い温度でのふるまいに注目した</title>
      <line x1="60" y1="20" x2="60" y2="150" stroke={INK} strokeWidth="2" />
      <rect
        x="52"
        y="20"
        width="16"
        height="130"
        rx="8"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect x="55" y="125" width="10" height="22" rx="4" fill={BLUE} />
      <text x="80" y="35" fontSize="9" {...T}>
        高い温度
      </text>
      <text x="80" y="145" fontSize="9" fontWeight="900" fill={BLUE}>
        絶対零度の近く
      </text>
      <rect
        x="170"
        y="55"
        width="170"
        height="60"
        rx="10"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="255"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        出入りする熱
      </text>
      <text x="255" y="100" textAnchor="middle" fontSize="9" {...T}>
        → 取り出せる仕事を計算
      </text>
    </svg>
  );
}

function NernstThird() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>熱定理で、たくさんの反応の平衡が計算でき、工業にも使われた</title>
      <rect
        x="20"
        y="45"
        width="120"
        height="60"
        rx="10"
        fill="#FFF6DB"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text
        x="80"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        熱定理
      </text>
      <text x="80" y="90" textAnchor="middle" fontSize="9" {...T}>
        （熱力学の第三法則）
      </text>
      <line x1="145" y1="75" x2="195" y2="75" stroke={GRAY} strokeWidth="2" />
      <polygon points="195,75 185,70 185,80" fill={GRAY} />
      <rect
        x="205"
        y="25"
        width="135"
        height="40"
        rx="8"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="272" y="50" textAnchor="middle" fontSize="10" {...T}>
        反応の平衡を計算
      </text>
      <rect
        x="205"
        y="85"
        width="135"
        height="40"
        rx="8"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.2"
      />
      <text x="272" y="110" textAnchor="middle" fontSize="10" {...T}>
        アンモニア合成など
      </text>
    </svg>
  );
}

function SoddyPuzzle() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        知られている元素とそっくりなのに、放射能がちがう物質がたくさん見つかった
      </title>
      <rect
        x="20"
        y="50"
        width="80"
        height="60"
        rx="8"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        元素X
      </text>
      <text x="140" y="85" textAnchor="middle" fontSize="16" {...T}>
        ≒
      </text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={180 + i * 58}
            y="50"
            width="50"
            height="60"
            rx="8"
            fill="#FDEDE8"
            stroke={RED}
            strokeWidth="1.5"
          />
          <text
            x={205 + i * 58}
            y="85"
            textAnchor="middle"
            fontSize="14"
            fill={RED}
          >
            ？
          </text>
        </g>
      ))}
      <text x="180" y="140" textAnchor="middle" fontSize="10" {...T}>
        化学的にはそっくり。でも放射能がちがう
      </text>
    </svg>
  );
}

function SoddyShift() {
  const cells = ["", "", "", "", ""];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        アルファ線を出すと、元素は周期表で2つ前の場所にうつる（変位則）
      </title>
      {cells.map((_, i) => (
        <rect
          key={i}
          x={40 + i * 56}
          y="60"
          width="50"
          height="40"
          rx="4"
          fill={i === 1 ? "#FFF6DB" : i === 3 ? "#EEF1FB" : "#F4F5FA"}
          stroke={i === 1 ? YEL : i === 3 ? BLUE : GRAY}
          strokeWidth="1.5"
        />
      ))}
      <text
        x="233"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        もと
      </text>
      <text
        x="121"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        あと
      </text>
      <path
        d="M233 55 Q177 15 121 55"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <polygon points="121,55 118,44 128,48" fill={RED} />
      <text
        x="177"
        y="28"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        アルファ線を出すと2つ前へ
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="10" {...T}>
        周期表のならび
      </text>
    </svg>
  );
}

function SoddyIsotope() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>同位体：化学的には同じで、重さがちがう原子</title>
      <rect
        x="20"
        y="20"
        width="320"
        height="110"
        rx="12"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        同じ元素（化学的な性質は同じ）
      </text>
      <circle
        cx="110"
        cy="85"
        r="20"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="110" y="89" textAnchor="middle" fontSize="10" fill={BLUE}>
        軽い
      </text>
      <circle
        cx="250"
        cy="85"
        r="28"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="250" y="89" textAnchor="middle" fontSize="10" fill={RED}>
        重い
      </text>
      <text
        x="180"
        y="155"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ＝ 同位体（1913年）
      </text>
    </svg>
  );
}

function AstonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>放射能を出さないふつうの元素にも、同位体はあるのか</title>
      <rect
        x="20"
        y="40"
        width="140"
        height="70"
        rx="10"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="68"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        放射能を出す元素
      </text>
      <text x="90" y="90" textAnchor="middle" fontSize="10" {...T}>
        同位体がある
      </text>
      <rect
        x="200"
        y="40"
        width="140"
        height="70"
        rx="10"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="68"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        ふつうの元素
      </text>
      <text x="270" y="92" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function AstonSpectrograph() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        原子のビームを電気と磁石の力で曲げると、軽いものほど大きく曲がる
      </title>
      <line x1="20" y1="85" x2="130" y2="85" stroke={INK} strokeWidth="3" />
      <text x="70" y="75" textAnchor="middle" fontSize="10" {...T}>
        原子のビーム
      </text>
      <rect
        x="130"
        y="45"
        width="70"
        height="80"
        rx="8"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="165" y="140" textAnchor="middle" fontSize="9" {...T}>
        電気と磁石の力
      </text>
      <path
        d="M200 85 Q260 85 320 30"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <path
        d="M200 85 Q270 85 330 65"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text x="300" y="22" fontSize="10" fontWeight="900" fill={RED}>
        軽い
      </text>
      <text x="300" y="85" fontSize="10" fontWeight="900" fill={BLUE}>
        重い
      </text>
    </svg>
  );
}

function AstonWhole() {
  const marks = [1, 2, 3, 4, 5, 6];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>同位体の重さは、ほとんど整数になる（整数則）</title>
      <line x1="30" y1="90" x2="330" y2="90" stroke={INK} strokeWidth="1.5" />
      {marks.map((m) => (
        <g key={m}>
          <line
            x1={30 + m * 45}
            y1="84"
            x2={30 + m * 45}
            y2="96"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x={30 + m * 45}
            y="112"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {m}
          </text>
          <circle
            cx={30 + m * 45}
            cy="70"
            r="7"
            fill={m % 2 ? BLUE : RED}
            opacity="0.8"
          />
        </g>
      ))}
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        重さは、ほとんど整数の目もりにのる
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="9" {...T}>
        （図はイメージ）
      </text>
    </svg>
  );
}

function EinthovenWeak() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>心臓が動くと、体の表面にとても弱い電気が流れる</title>
      <path
        d="M80 60 C60 30 20 50 40 85 L80 125 L120 85 C140 50 100 30 80 60 Z"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="80" y="145" textAnchor="middle" fontSize="10" {...T}>
        心臓
      </text>
      <path
        d="M150 80 q10 -10 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={YEL}
        strokeWidth="2"
      />
      <text x="190" y="60" textAnchor="middle" fontSize="10" {...T}>
        とても弱い電気
      </text>
      <rect
        x="250"
        y="55"
        width="90"
        height="50"
        rx="8"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="295" y="85" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
      <text x="295" y="125" textAnchor="middle" fontSize="9" {...T}>
        正確にはかれない
      </text>
    </svg>
  );
}

function EinthovenString() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>とても弱い電気を正確にはかる「弦線検流計」（1903年）</title>
      <path
        d="M30 80 q10 -10 20 0 t20 0 t20 0"
        fill="none"
        stroke={YEL}
        strokeWidth="2"
      />
      <text x="60" y="60" textAnchor="middle" fontSize="10" {...T}>
        弱い電気
      </text>
      <line x1="95" y1="80" x2="125" y2="80" stroke={GRAY} strokeWidth="2" />
      <polygon points="125,80 117,75 117,85" fill={GRAY} />
      <rect
        x="135"
        y="40"
        width="110"
        height="80"
        rx="10"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="190"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        弦線検流計
      </text>
      <text x="190" y="95" textAnchor="middle" fontSize="9" {...T}>
        1903年
      </text>
      <line x1="250" y1="80" x2="280" y2="80" stroke={GRAY} strokeWidth="2" />
      <polygon points="280,80 272,75 272,85" fill={GRAY} />
      <text
        x="315"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        正確に記録
      </text>
    </svg>
  );
}

function EinthovenEcg() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>心臓の電気の変化を記録したものが心電図</title>
      <rect
        x="15"
        y="20"
        width="330"
        height="90"
        rx="8"
        fill="#FDF7F5"
        stroke={RED}
        strokeWidth="1"
      />
      <path
        d="M25 75 L70 75 L80 68 L90 75 L105 75 L112 82 L120 35 L128 90 L135 75 L160 75 L172 62 L184 75 L230 75 L240 68 L250 75 L265 75 L272 82 L280 35 L288 90 L295 75 L320 75 L332 62 L340 75"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        心電図（図はイメージ）
      </text>
    </svg>
  );
}

function HillQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>それまでの考え：筋肉の動きと化学反応は同時に起こる</title>
      <text x="20" y="45" fontSize="10" fontWeight="900" {...T}>
        動き
      </text>
      <rect
        x="80"
        y="32"
        width="160"
        height="18"
        rx="4"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="20" y="95" fontSize="10" fontWeight="900" {...T}>
        化学反応
      </text>
      <rect
        x="80"
        y="82"
        width="160"
        height="18"
        rx="4"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="300" y="75" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
      <text x="160" y="135" textAnchor="middle" fontSize="10" {...T}>
        同時にならんで起こる？
      </text>
    </svg>
  );
}

function HillHeat() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>筋肉が動くときの、とてもわずかな熱（約0.003℃）をはかった</title>
      <rect
        x="30"
        y="55"
        width="130"
        height="40"
        rx="20"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="95"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        カエルの筋肉
      </text>
      <path
        d="M95 50 q-6 -10 0 -20 q6 -10 0 -20"
        fill="none"
        stroke={YEL}
        strokeWidth="2"
      />
      <line x1="170" y1="75" x2="210" y2="75" stroke={GRAY} strokeWidth="2" />
      <polygon points="210,75 202,70 202,80" fill={GRAY} />
      <rect
        x="220"
        y="45"
        width="120"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="280"
        y="70"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        約0.003℃
      </text>
      <text x="280" y="90" textAnchor="middle" fontSize="9" {...T}>
        100分の数秒で
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" {...T}>
        ほんのわずかな熱の変化
      </text>
    </svg>
  );
}

function HillPhases() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>筋肉の化学反応は、はたらく段階と回復する段階にわかれる</title>
      <line x1="20" y1="130" x2="340" y2="130" stroke={INK} strokeWidth="1.5" />
      <text x="330" y="150" textAnchor="end" fontSize="9" {...T}>
        時間 →
      </text>
      <rect
        x="30"
        y="50"
        width="120"
        height="70"
        rx="10"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        はたらく段階
      </text>
      <text x="90" y="100" textAnchor="middle" fontSize="9" {...T}>
        酸素はいらない
      </text>
      <rect
        x="170"
        y="50"
        width="160"
        height="70"
        rx="10"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="250"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        回復する段階
      </text>
      <text x="250" y="100" textAnchor="middle" fontSize="9" {...T}>
        酸素が必要
      </text>
    </svg>
  );
}

function MeyerhofQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>筋肉が動くとき、糖・乳酸・酸素はどうかかわるのか</title>
      <rect
        x="20"
        y="55"
        width="120"
        height="44"
        rx="22"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="80"
        y="82"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        筋肉
      </text>
      {["糖", "乳酸", "酸素"].map((w, i) => (
        <g key={w}>
          <circle
            cx={200 + i * 55}
            cy="77"
            r="22"
            fill="#F4F5FA"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <text
            x={200 + i * 55}
            y="81"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {w}
          </text>
        </g>
      ))}
      <text x="255" y="135" textAnchor="middle" fontSize="14" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function MeyerhofMeasure() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>カエルの筋肉で、出る熱とつかわれる酸素の量をはかった</title>
      <rect
        x="20"
        y="55"
        width="120"
        height="44"
        rx="22"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="80"
        y="82"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        カエルの筋肉
      </text>
      <line x1="145" y1="70" x2="205" y2="45" stroke={GRAY} strokeWidth="1.5" />
      <line
        x1="145"
        y1="84"
        x2="205"
        y2="110"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <rect
        x="210"
        y="25"
        width="130"
        height="40"
        rx="8"
        fill="#FFF6DB"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="275" y="50" textAnchor="middle" fontSize="10" {...T}>
        出る熱
      </text>
      <rect
        x="210"
        y="90"
        width="130"
        height="40"
        rx="8"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="275" y="115" textAnchor="middle" fontSize="10" {...T}>
        つかわれる酸素の量
      </text>
    </svg>
  );
}

function MeyerhofCycle() {
  return (
    <svg viewBox="0 0 360 180" role="img" className="block h-auto w-full">
      <title>
        はたらくと糖から乳酸ができ、回復するときに一部が燃やされ、残りは糖にもどる
      </title>
      <rect
        x="20"
        y="60"
        width="80"
        height="44"
        rx="10"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="87"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        糖
      </text>
      <rect
        x="250"
        y="60"
        width="90"
        height="44"
        rx="10"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="295"
        y="87"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        乳酸
      </text>
      <path d="M105 70 L245 70" stroke={INK} strokeWidth="1.5" />
      <polygon points="245,70 236,65 236,75" fill={INK} />
      <text x="175" y="60" textAnchor="middle" fontSize="10" {...T}>
        はたらく
      </text>
      <path d="M245 95 L105 95" stroke={GREEN} strokeWidth="1.5" />
      <polygon points="105,95 114,90 114,100" fill={GREEN} />
      <text x="175" y="115" textAnchor="middle" fontSize="10" {...T}>
        回復（酸素をつかう）
      </text>
      <text x="175" y="160" textAnchor="middle" fontSize="9" {...T}>
        乳酸の一部は燃やされ、残りは糖にもどる
      </text>
    </svg>
  );
}

function PreglLittle() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>調べたい物質が、ほんの少ししか手に入らない</title>
      <rect
        x="40"
        y="40"
        width="80"
        height="90"
        rx="6"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect x="42" y="118" width="76" height="10" fill={YEL} />
      <text x="80" y="150" textAnchor="middle" fontSize="10" {...T}>
        ほんの少し
      </text>
      <text x="200" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="240"
        y="45"
        width="100"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="290" y="72" textAnchor="middle" fontSize="10" {...T}>
        分析には
      </text>
      <text
        x="290"
        y="90"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        足りない
      </text>
    </svg>
  );
}

function PreglBalance() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>とても感度のよいてんびん（微量てんびん）などの器具を考えた</title>
      <line x1="180" y1="30" x2="180" y2="120" stroke={INK} strokeWidth="2" />
      <line x1="100" y1="50" x2="260" y2="50" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="50" x2="110" y2="85" stroke={GRAY} strokeWidth="1" />
      <line x1="250" y1="50" x2="250" y2="85" stroke={GRAY} strokeWidth="1" />
      <path
        d="M85 85 L135 85 L125 95 L95 95 Z"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <path
        d="M225 85 L275 85 L265 95 L235 95 Z"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <circle cx="110" cy="82" r="3" fill={RED} />
      <rect x="140" y="120" width="80" height="10" fill={GRAY} />
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        微量てんびん
      </text>
    </svg>
  );
}

function PreglMg() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1912年までに5〜13mg、のちには3〜5mgで分析できるようになった</title>
      <rect
        x="30"
        y="40"
        width="130"
        height="70"
        rx="10"
        fill="#FFF6DB"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="95" y="68" textAnchor="middle" fontSize="10" {...T}>
        1912年まで
      </text>
      <text
        x="95"
        y="92"
        textAnchor="middle"
        fontSize="14"
        fontWeight="900"
        {...T}
      >
        5〜13mg
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="200"
        y="40"
        width="130"
        height="70"
        rx="10"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="265" y="68" textAnchor="middle" fontSize="10" {...T}>
        のちには
      </text>
      <text
        x="265"
        y="92"
        textAnchor="middle"
        fontSize="14"
        fontWeight="900"
        fill={RED}
      >
        3〜5mg
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="9" {...T}>
        炭素・水素・窒素・硫黄などの量をはかる
      </text>
    </svg>
  );
}

function SiegbahnQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>元素ごとの特性X線の波長は、正確にはどれくらいか</title>
      <circle
        cx="70"
        cy="80"
        r="30"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="70"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        元素
      </text>
      <path
        d="M110 80 q8 -12 16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="150" y="55" textAnchor="middle" fontSize="10" {...T}>
        特性X線
      </text>
      <rect
        x="220"
        y="50"
        width="120"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="280" y="75" textAnchor="middle" fontSize="10" {...T}>
        波長は
      </text>
      <text x="280" y="96" textAnchor="middle" fontSize="14" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function SiegbahnSpectrograph() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>分光器でX線を分け、角度をとても細かく読みとる</title>
      <line x1="20" y1="85" x2="160" y2="85" stroke={RED} strokeWidth="2.5" />
      <text x="80" y="75" textAnchor="middle" fontSize="10" {...T}>
        X線
      </text>
      <rect
        x="160"
        y="55"
        width="16"
        height="60"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="168" y="135" textAnchor="middle" fontSize="9" {...T}>
        結晶
      </text>
      <line x1="176" y1="85" x2="320" y2="40" stroke={RED} strokeWidth="2" />
      <line x1="176" y1="85" x2="320" y2="70" stroke={YEL} strokeWidth="2" />
      <line x1="176" y1="85" x2="320" y2="100" stroke={BLUE} strokeWidth="2" />
      <path
        d="M220 85 A44 44 0 0 0 216 66"
        fill="none"
        stroke={INK}
        strokeWidth="1"
      />
      <text
        x="300"
        y="150"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        角度を細かく読む
      </text>
    </svg>
  );
}

function SiegbahnLevels() {
  const ys = [40, 70, 95, 115, 130];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>原子の中の電子のエネルギーのようすがわかった</title>
      {ys.map((y, i) => (
        <line
          key={i}
          x1="60"
          y1={y}
          x2="220"
          y2={y}
          stroke={i === 0 ? RED : BLUE}
          strokeWidth="2"
        />
      ))}
      <text x="40" y="45" textAnchor="end" fontSize="9" {...T}>
        高い
      </text>
      <text x="40" y="135" textAnchor="end" fontSize="9" {...T}>
        低い
      </text>
      <text x="140" y="160" textAnchor="middle" fontSize="10" {...T}>
        電子のエネルギーの段（図はイメージ）
      </text>
      <rect
        x="240"
        y="60"
        width="105"
        height="50"
        rx="8"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.2"
      />
      <text
        x="292"
        y="82"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        新しい系列を
      </text>
      <text
        x="292"
        y="98"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        たくさん発見
      </text>
    </svg>
  );
}

function ZsigmondyColloid() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コロイドのつぶは小さすぎて、ふつうの顕微鏡では見えない</title>
      <rect
        x="30"
        y="35"
        width="100"
        height="90"
        rx="8"
        fill="#FDF7F5"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="80" y="145" textAnchor="middle" fontSize="10" {...T}>
        コロイドの液
      </text>
      <text x="180" y="85" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <circle
        cx="270"
        cy="80"
        r="45"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="270" y="78" textAnchor="middle" fontSize="10" {...T}>
        ふつうの顕微鏡
      </text>
      <text
        x="270"
        y="98"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        見えない
      </text>
    </svg>
  );
}

function ZsigmondyUltra() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>見る向きと直角の方向から光を当てる（限外顕微鏡）</title>
      <rect
        x="140"
        y="70"
        width="80"
        height="50"
        rx="6"
        fill="#FDF7F5"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="180" y="140" textAnchor="middle" fontSize="9" {...T}>
        コロイドの液
      </text>
      <line x1="20" y1="95" x2="140" y2="95" stroke={YEL} strokeWidth="4" />
      <polygon points="140,95 130,89 130,101" fill={YEL} />
      <text x="70" y="85" textAnchor="middle" fontSize="10" {...T}>
        横から光
      </text>
      <line
        x1="180"
        y1="65"
        x2="180"
        y2="20"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle
        cx="180"
        cy="15"
        r="8"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="230" y="22" fontSize="10" fontWeight="900" fill={BLUE}>
        上から見る
      </text>
    </svg>
  );
}

function ZsigmondyParticles() {
  const pts = [
    [60, 60],
    [90, 90],
    [120, 55],
    [75, 115],
    [140, 100],
    [105, 75],
    [150, 65],
    [65, 90],
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コロイドの液の中に、光るつぶが見えた</title>
      <rect x="30" y="30" width="150" height="110" rx="8" fill={INK} />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={YEL} />
      ))}
      <rect
        x="210"
        y="50"
        width="130"
        height="60"
        rx="10"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        つぶがまざった
      </text>
      <text x="275" y="94" textAnchor="middle" fontSize="10" {...T}>
        不均一なもの
      </text>
    </svg>
  );
}

function FranckBohr() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子の中の電子は、決まったエネルギーしかもてないのか</title>
      <circle cx="90" cy="80" r="12" fill={RED} />
      <circle
        cx="90"
        cy="80"
        r="35"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.2"
      />
      <circle
        cx="90"
        cy="80"
        r="58"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.2"
      />
      <circle cx="125" cy="80" r="5" fill={BLUE} />
      <text x="90" y="155" textAnchor="middle" fontSize="9" {...T}>
        ボーアの原子のモデル
      </text>
      <rect
        x="200"
        y="50"
        width="140"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="270" y="75" textAnchor="middle" fontSize="10" {...T}>
        実験で
      </text>
      <text x="270" y="95" textAnchor="middle" fontSize="10" {...T}>
        たしかめられる？
      </text>
    </svg>
  );
}

function FranckTube() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>うすい気体の入った管で、電子を原子にぶつける</title>
      <rect
        x="30"
        y="45"
        width="300"
        height="70"
        rx="35"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[90, 150, 210, 270].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={x % 120 === 30 ? 65 : 95}
          r="9"
          fill="#FDEDE8"
          stroke={RED}
          strokeWidth="1.2"
        />
      ))}
      <line
        x1="50"
        y1="80"
        x2="300"
        y2="80"
        stroke={BLUE}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <polygon points="300,80 292,75 292,85" fill={BLUE} />
      <text x="70" y="140" fontSize="10" fontWeight="900" fill={BLUE}>
        電子
      </text>
      <text x="250" y="140" fontSize="10" fontWeight="900" fill={RED}>
        気体の原子
      </text>
    </svg>
  );
}

function FranckDrop() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>電流はある電圧までふえ、そこで急にへった</title>
      <line x1="40" y1="140" x2="330" y2="140" stroke={INK} strokeWidth="1.5" />
      <line x1="40" y1="140" x2="40" y2="20" stroke={INK} strokeWidth="1.5" />
      <text x="320" y="158" textAnchor="end" fontSize="9" {...T}>
        電圧 →
      </text>
      <text x="45" y="18" fontSize="9" {...T}>
        電流
      </text>
      <path
        d="M40 135 Q110 120 140 60 L160 115 Q210 100 240 40 L260 105 Q300 90 325 30"
        fill="none"
        stroke={RED}
        strokeWidth="2.2"
      />
      <text
        x="150"
        y="50"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        急にへる
      </text>
      <text x="185" y="165" textAnchor="middle" fontSize="9" {...T}>
        （図はイメージ）
      </text>
    </svg>
  );
}

function PerrinQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>物質は、目に見えない小さなつぶでできているのか</title>
      <rect
        x="30"
        y="40"
        width="100"
        height="80"
        rx="8"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="80" y="140" textAnchor="middle" fontSize="10" {...T}>
        水
      </text>
      <text x="180" y="85" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <circle
          key={i}
          cx={235 + (i % 3) * 30}
          cy={50 + Math.floor(i / 3) * 30}
          r="9"
          fill="#F4F5FA"
          stroke={GRAY}
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
      ))}
      <text
        x="265"
        y="150"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        本当にある？
      </text>
    </svg>
  );
}

function PerrinBrown() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        水の中のつぶは、水の分子がぶつかってふらふらゆれる（ブラウン運動）
      </title>
      <rect
        x="20"
        y="20"
        width="320"
        height="120"
        rx="10"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.2"
      />
      <path
        d="M120 80 L140 60 L160 90 L150 110 L180 95 L200 70 L215 95 L240 85"
        fill="none"
        stroke={RED}
        strokeWidth="1.5"
      />
      <circle cx="240" cy="85" r="10" fill={RED} />
      {[
        [60, 40],
        [90, 120],
        [270, 40],
        [300, 110],
        [200, 40],
        [110, 50],
        [260, 125],
        [50, 100],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={BLUE} />
      ))}
      <text x="180" y="160" textAnchor="middle" fontSize="10" {...T}>
        つぶ（赤）が、水の分子（青）にぶつかってゆれる
      </text>
    </svg>
  );
}

function PerrinSediment() {
  const rows = [6, 4, 3, 2, 1];
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        つぶは全部しずまず、高さによって決まったわりあいで分かれる（沈降平衡）
      </title>
      <rect
        x="40"
        y="15"
        width="130"
        height="140"
        rx="6"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      {rows.map((n, r) =>
        Array.from({ length: n }).map((_, k) => (
          <circle
            key={r + "-" + k}
            cx={55 + k * 20}
            cy={140 - r * 27}
            r="5"
            fill={YEL}
            stroke={INK}
            strokeWidth="0.8"
          />
        )),
      )}
      <text x="200" y="40" fontSize="10" {...T}>
        上ほど少ない
      </text>
      <text x="200" y="145" fontSize="10" {...T}>
        下ほど多い
      </text>
      <text
        x="270"
        y="95"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        沈降平衡
      </text>
    </svg>
  );
}

function SvedbergQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>大きな分子の重さや大きさは、どうはかるのか</title>
      <circle
        cx="90"
        cy="80"
        r="40"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="77"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        たんぱく質など
      </text>
      <text x="90" y="93" textAnchor="middle" fontSize="10" {...T}>
        大きな分子
      </text>
      <text x="180" y="85" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="220"
        y="50"
        width="120"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="280" y="75" textAnchor="middle" fontSize="10" {...T}>
        重さ・大きさは
      </text>
      <text x="280" y="96" textAnchor="middle" fontSize="14" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function SvedbergSpin() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>超遠心機でものすごい速さで回すと、重い分子ほど外がわへ</title>
      <circle
        cx="120"
        cy="85"
        r="60"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <circle cx="120" cy="85" r="6" fill={INK} />
      <line x1="120" y1="85" x2="175" y2="65" stroke={INK} strokeWidth="3" />
      <rect
        x="168"
        y="55"
        width="26"
        height="16"
        rx="3"
        fill="#EEF1FB"
        stroke={BLUE}
        strokeWidth="1.5"
        transform="rotate(-20 181 63)"
      />
      <path
        d="M60 40 A70 70 0 0 1 180 30"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <polygon points="180,30 170,26 172,37" fill={RED} />
      <text x="120" y="160" textAnchor="middle" fontSize="10" {...T}>
        ものすごい速さで回す
      </text>
      <text
        x="280"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        重い分子ほど
      </text>
      <text
        x="280"
        y="90"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        外がわへ
      </text>
    </svg>
  );
}

function SvedbergSediment() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>しずみ方から、分子の重さ・大きさ・形がわかる</title>
      <rect
        x="40"
        y="30"
        width="60"
        height="110"
        rx="6"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect x="42" y="100" width="56" height="38" fill="#FDEDE8" />
      <rect x="42" y="65" width="56" height="35" fill="#EEF1FB" />
      <text x="115" y="125" fontSize="9" {...T}>
        重い
      </text>
      <text x="115" y="85" fontSize="9" {...T}>
        軽い
      </text>
      <text x="170" y="85" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="200"
        y="45"
        width="140"
        height="70"
        rx="10"
        fill="#FFF6DB"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        分子の重さ・大きさ・形
      </text>
      <text x="270" y="94" textAnchor="middle" fontSize="9" {...T}>
        まじりものもわかる
      </text>
    </svg>
  );
}

function WielandBile() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>胆汁の中の胆汁酸は、どんなつくりの物質か</title>
      <path
        d="M60 40 Q110 20 130 70 Q140 120 90 130 Q40 120 50 80 Z"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="92"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        胆汁
      </text>
      <text x="180" y="85" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="220"
        y="50"
        width="120"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="280" y="75" textAnchor="middle" fontSize="10" {...T}>
        胆汁酸のつくりは
      </text>
      <text x="280" y="96" textAnchor="middle" fontSize="14" fill={RED}>
        ？
      </text>
    </svg>
  );
}

function WielandStudy() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子がどうつながっているかを、長い年月をかけて調べた</title>
      {[
        [60, 80],
        [100, 55],
        [140, 80],
        [140, 120],
        [100, 140],
        [60, 120],
      ].map(([x, y], i, a) => (
        <line
          key={"l" + i}
          x1={x}
          y1={y}
          x2={a[(i + 1) % a.length][0]}
          y2={a[(i + 1) % a.length][1]}
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      {[
        [60, 80],
        [100, 55],
        [140, 80],
        [140, 120],
        [100, 140],
        [60, 120],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="7"
          fill="#EEF1FB"
          stroke={BLUE}
          strokeWidth="1.2"
        />
      ))}
      <text
        x="250"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        原子のつながり方
      </text>
      <text x="250" y="95" textAnchor="middle" fontSize="10" {...T}>
        1912年ごろから
      </text>
      <text x="250" y="113" textAnchor="middle" fontSize="10" {...T}>
        長い年月をかけて調べる
      </text>
    </svg>
  );
}

function WielandSteroid() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>胆汁酸の研究が、ステロイドの炭素の骨組みの解明につながった</title>
      <rect
        x="20"
        y="50"
        width="120"
        height="60"
        rx="10"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="80"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        胆汁酸のつくり
      </text>
      <text x="80" y="95" textAnchor="middle" fontSize="9" {...T}>
        1920年代はじめ
      </text>
      <line x1="145" y1="80" x2="205" y2="80" stroke={GRAY} strokeWidth="2" />
      <polygon points="205,80 196,75 196,85" fill={GRAY} />
      <rect
        x="215"
        y="50"
        width="125"
        height="60"
        rx="10"
        fill="#FDEDE8"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="277"
        y="76"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        ステロイドの骨組み
      </text>
      <text x="277" y="95" textAnchor="middle" fontSize="9" {...T}>
        1932年
      </text>
    </svg>
  );
}

function ComptonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>光は波なのか、つぶなのか</title>
      <path
        d="M30 60 q10 -14 20 0 t20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="90" y="100" textAnchor="middle" fontSize="11" {...T}>
        波？
      </text>
      <circle cx="250" cy="60" r="7" fill={YEL} />
      <circle cx="280" cy="60" r="7" fill={YEL} />
      <circle cx="310" cy="60" r="7" fill={YEL} />
      <text x="280" y="100" textAnchor="middle" fontSize="11" {...T}>
        つぶ？
      </text>
      <text x="180" y="65" textAnchor="middle" fontSize="18" fill={RED}>
        ？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        X線（目に見えない光のなかま）
      </text>
    </svg>
  );
}

function ComptonHit() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>X線を電子にあてる</title>
      <path
        d="M20 80 q6 -10 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="70" y="60" textAnchor="middle" fontSize="10" {...T}>
        X線
      </text>
      <circle
        cx="160"
        cy="80"
        r="12"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="160" y="84" textAnchor="middle" fontSize="10" {...T}>
        e
      </text>
      <text x="160" y="115" textAnchor="middle" fontSize="10" {...T}>
        電子
      </text>
      <path
        d="M175 70 q10 -18 20 -10 t20 -10 t20 -10 t20 -10 t20 -10"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="300" y="30" textAnchor="middle" fontSize="10" fill={RED}>
        はねかえったX線
      </text>
      <line x1="172" y1="90" x2="250" y2="130" stroke={INK} strokeWidth="1.5" />
      <text x="290" y="135" textAnchor="middle" fontSize="10" {...T}>
        電子もとび出す
      </text>
    </svg>
  );
}

function ComptonWave() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>はねかえったX線は、波長が長くなる</title>
      <text x="20" y="45" fontSize="10" {...T}>
        あてる前
      </text>
      <path
        d="M90 40 q5 -10 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="20" y="105" fontSize="10" {...T}>
        はねかえり
      </text>
      <path
        d="M90 100 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        波長がのびた ＝ エネルギーの一部が電子にわたった
      </text>
    </svg>
  );
}

function CtrwilsonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電気をもった小さなつぶの通り道は、目に見えない</title>
      <rect
        x="40"
        y="30"
        width="280"
        height="90"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <line
        x1="60"
        y1="100"
        x2="300"
        y2="50"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
      <text x="180" y="82" textAnchor="middle" fontSize="18" fill={RED}>
        ？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" {...T}>
        つぶが通っても、何も見えない
      </text>
    </svg>
  );
}

function CtrwilsonDrop() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>空気をふくらませると、イオンのまわりに水のつぶができる</title>
      <circle
        cx="90"
        cy="70"
        r="6"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="90" y="73" textAnchor="middle" fontSize="8" {...T}>
        +
      </text>
      <text x="90" y="105" textAnchor="middle" fontSize="10" {...T}>
        イオン
      </text>
      <text x="180" y="75" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <circle
        cx="270"
        cy="70"
        r="18"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <circle
        cx="270"
        cy="70"
        r="6"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="270" y="110" textAnchor="middle" fontSize="10" fill={BLUE}>
        水のつぶがつく
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        空気と水蒸気をふくらませる（体積をふやす）
      </text>
    </svg>
  );
}

function CtrwilsonTrack() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>水のつぶがならんで、通り道が雲のすじとして見える</title>
      <rect
        x="40"
        y="30"
        width="280"
        height="90"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <circle key={i} cx={60 + i * 20} cy={100 - i * 4.2} r="3" fill={BLUE} />
      ))}
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        通り道が「雲のすじ」になって、写真にとれる
      </text>
    </svg>
  );
}

function WindausSterol() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>体の細胞にあるコレステロールは、どんなつくりか</title>
      <rect
        x="30"
        y="45"
        width="120"
        height="60"
        rx="10"
        fill="#FDF3D8"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        コレステロール
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="210"
        y="45"
        width="120"
        height="60"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="270" y="70" textAnchor="middle" fontSize="10" {...T}>
        つくりは
      </text>
      <text x="270" y="92" textAnchor="middle" fontSize="14" fill={RED}>
        ？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        体の細胞の大切な材料
      </text>
    </svg>
  );
}

function WindausFamily() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コレステロールと胆汁酸は、なかまの物質だった</title>
      <circle
        cx="90"
        cy="75"
        r="42"
        fill="#FDF3D8"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ステロール
      </text>
      <text x="90" y="88" textAnchor="middle" fontSize="8" {...T}>
        コレステロールなど
      </text>
      <text
        x="180"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        なかま
      </text>
      <circle
        cx="270"
        cy="75"
        r="42"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="80"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        胆汁酸
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        1919年、コレステロールを胆汁酸のなかまの物質にかえて示した
      </text>
    </svg>
  );
}

function WindausUv() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>エルゴステロールに紫外線があたると、ビタミンDができる</title>
      <rect
        x="20"
        y="60"
        width="100"
        height="44"
        rx="10"
        fill="#FDF3D8"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text
        x="70"
        y="86"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        エルゴステロール
      </text>
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={130 + i * 18}
          y1="20"
          x2={150 + i * 18}
          y2="55"
          stroke="#7B3FB8"
          strokeWidth="2"
        />
      ))}
      <text x="165" y="18" textAnchor="middle" fontSize="10" fill="#7B3FB8">
        紫外線
      </text>
      <text x="180" y="88" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="230"
        y="60"
        width="110"
        height="44"
        rx="10"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="285"
        y="86"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ビタミンD
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        ビタミンDが足りないと、骨が弱くなる病気（くる病）になる
      </text>
    </svg>
  );
}

function RichardsonGlow() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>熱くて光る金属線のまわりの空気は、電気をおびる</title>
      <line x1="80" y1="80" x2="280" y2="80" stroke={RED} strokeWidth="5" />
      <line x1="80" y1="80" x2="280" y2="80" stroke={YEL} strokeWidth="2" />
      <text x="180" y="60" textAnchor="middle" fontSize="10" {...T}>
        熱くなって光る金属の線
      </text>
      <text x="180" y="115" textAnchor="middle" fontSize="14" fill={RED}>
        まわりが電気をおびるのは、なぜ？
      </text>
    </svg>
  );
}

function RichardsonOut() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>熱で元気になった電子が、金属の外へ飛び出す</title>
      <rect
        x="40"
        y="95"
        width="280"
        height="30"
        rx="4"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="180" y="115" textAnchor="middle" fontSize="10" {...T}>
        熱い金属
      </text>
      {[80, 140, 200, 260].map((x, i) => (
        <g key={x}>
          <line
            x1={x}
            y1="92"
            x2={x + 10}
            y2={50 - (i % 2) * 15}
            stroke={BLUE}
            strokeWidth="1.5"
          />
          <circle
            cx={x + 10}
            cy={44 - (i % 2) * 15}
            r="6"
            fill="#DCE6FB"
            stroke={BLUE}
            strokeWidth="1.5"
          />
          <text
            x={x + 10}
            y={47 - (i % 2) * 15}
            textAnchor="middle"
            fontSize="8"
            {...T}
          >
            e
          </text>
        </g>
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        電子が飛び出して、空気が電気をおびる
      </text>
    </svg>
  );
}

function RichardsonLaw() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>温度が高いほど、飛び出す電子はぐんとふえる</title>
      <line x1="50" y1="130" x2="320" y2="130" stroke={INK} strokeWidth="1.5" />
      <line x1="50" y1="130" x2="50" y2="20" stroke={INK} strokeWidth="1.5" />
      <path
        d="M50 128 C180 126 250 110 310 25"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="300" y="148" textAnchor="end" fontSize="10" {...T}>
        温度 →
      </text>
      <text x="58" y="22" fontSize="10" {...T}>
        飛び出す電子の量
      </text>
      <text
        x="200"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        リチャードソンの法則
      </text>
    </svg>
  );
}

function NicolleQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>発疹チフスは、何によってうつるのか</title>
      <circle
        cx="90"
        cy="70"
        r="26"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="90" y="74" textAnchor="middle" fontSize="10" {...T}>
        病人
      </text>
      <text x="180" y="62" textAnchor="middle" fontSize="18" fill={RED}>
        ？
      </text>
      <text x="180" y="82" textAnchor="middle" fontSize="16" fill={GRAY}>
        →
      </text>
      <circle
        cx="270"
        cy="70"
        r="26"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="270" y="74" textAnchor="middle" fontSize="10" {...T}>
        ほかの人
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10" fill={GRAY}>
        昆虫がうつす病気もある。発疹チフスも？
      </text>
    </svg>
  );
}

function NicolleClean() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>体を清潔にできた病人は、ほかの人にうつさなくなった</title>
      <circle
        cx="90"
        cy="70"
        r="26"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="90" y="74" textAnchor="middle" fontSize="10" {...T}>
        病人
      </text>
      <text x="90" y="120" textAnchor="middle" fontSize="10" fill={BLUE}>
        体を清潔にする
      </text>
      <line x1="130" y1="70" x2="230" y2="70" stroke={GRAY} strokeWidth="2" />
      <line x1="170" y1="55" x2="190" y2="85" stroke={RED} strokeWidth="3" />
      <line x1="190" y1="55" x2="170" y2="85" stroke={RED} strokeWidth="3" />
      <circle
        cx="270"
        cy="70"
        r="26"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="270" y="74" textAnchor="middle" fontSize="10" {...T}>
        うつらない
      </text>
    </svg>
  );
}

function NicolleLouse() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コロモジラミが、かむことで発疹チフスをうつす</title>
      <rect
        x="30"
        y="50"
        width="90"
        height="44"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="75" y="76" textAnchor="middle" fontSize="10" {...T}>
        感染したサル
      </text>
      <ellipse cx="180" cy="72" rx="16" ry="10" fill={INK} />
      <text
        x="180"
        y="110"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        コロモジラミ
      </text>
      <line x1="122" y1="72" x2="160" y2="72" stroke={GRAY} strokeWidth="1.5" />
      <line x1="198" y1="72" x2="224" y2="72" stroke={GRAY} strokeWidth="1.5" />
      <rect
        x="226"
        y="50"
        width="112"
        height="44"
        rx="10"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="282" y="76" textAnchor="middle" fontSize="9" {...T}>
        感染していないサル
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        1909年、シラミがかむとうつることを示した
      </text>
    </svg>
  );
}

function BroglieQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>光は波でもつぶでもある。では電子は？</title>
      <text
        x="90"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        光
      </text>
      <path
        d="M40 60 q8 -12 16 0 t16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <circle cx="70" cy="95" r="6" fill={YEL} />
      <circle cx="95" cy="95" r="6" fill={YEL} />
      <circle cx="120" cy="95" r="6" fill={YEL} />
      <text x="90" y="125" textAnchor="middle" fontSize="10" {...T}>
        波でも、つぶでもある
      </text>
      <text
        x="270"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        電子
      </text>
      <circle
        cx="270"
        cy="78"
        r="12"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="270" y="82" textAnchor="middle" fontSize="10" {...T}>
        e
      </text>
      <text x="270" y="125" textAnchor="middle" fontSize="10" fill={RED}>
        つぶ。でも波でもある？
      </text>
    </svg>
  );
}

function BroglieWave() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子のようなつぶも、波としてあらわせる</title>
      <circle
        cx="60"
        cy="80"
        r="12"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="60" y="84" textAnchor="middle" fontSize="10" {...T}>
        e
      </text>
      <text x="110" y="85" textAnchor="middle" fontSize="16" fill={GRAY}>
        ＝
      </text>
      <path
        d="M140 80 q10 -20 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1924年、電子も「波」としてあらわせると考えた
      </text>
    </svg>
  );
}

function BroglieCrystal() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子を結晶にあてると、波のように広がった</title>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={150 + c * 16}
            cy={50 + r * 16}
            r="4"
            fill={GRAY}
          />
        )),
      )}
      <text x="174" y="135" textAnchor="middle" fontSize="10" {...T}>
        結晶
      </text>
      <line x1="30" y1="74" x2="140" y2="74" stroke={BLUE} strokeWidth="2" />
      <text x="70" y="64" textAnchor="middle" fontSize="10" {...T}>
        電子の流れ
      </text>
      <line x1="210" y1="74" x2="320" y2="30" stroke={RED} strokeWidth="2" />
      <line x1="210" y1="74" x2="320" y2="74" stroke={RED} strokeWidth="2" />
      <line x1="210" y1="74" x2="320" y2="118" stroke={RED} strokeWidth="2" />
      <text x="290" y="150" textAnchor="middle" fontSize="10" fill={RED}>
        波のように広がる（1927年）
      </text>
    </svg>
  );
}

function EijkmanQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>脚気の原因は何か</title>
      <circle
        cx="120"
        cy="70"
        r="44"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="120"
        y="68"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        脚気
      </text>
      <text x="120" y="84" textAnchor="middle" fontSize="9" {...T}>
        筋肉がやせ、まひ
      </text>
      <text x="230" y="78" textAnchor="middle" fontSize="22" fill={RED}>
        原因は？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        アジアのオランダ領で、原因を調べる仕事をまかされた
      </text>
    </svg>
  );
}

function EijkmanHen() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>精米した米を食べたニワトリに、脚気ににた症状が出た</title>
      <ellipse
        cx="90"
        cy="75"
        rx="40"
        ry="18"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="90" y="79" textAnchor="middle" fontSize="10" {...T}>
        精米した米
      </text>
      <text x="170" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <circle
        cx="260"
        cy="72"
        r="44"
        fill="#FDF3D8"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="260" y="70" textAnchor="middle" fontSize="10" {...T}>
        ニワトリ
      </text>
      <text x="260" y="86" textAnchor="middle" fontSize="9" fill={RED}>
        脚気ににた症状
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        たまたま気づいたことが、手がかりになった
      </text>
    </svg>
  );
}

function EijkmanHusk() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>米の外がわに、病気をふせぐ物質があった</title>
      <ellipse
        cx="110"
        cy="72"
        rx="50"
        ry="26"
        fill="#E9D9B0"
        stroke="#A8823A"
        strokeWidth="3"
      />
      <ellipse
        cx="110"
        cy="72"
        rx="40"
        ry="18"
        fill="#FFFFFF"
        stroke={GRAY}
        strokeWidth="1"
      />
      <text x="110" y="76" textAnchor="middle" fontSize="9" {...T}>
        米の中身
      </text>
      <line x1="160" y1="60" x2="200" y2="45" stroke={INK} strokeWidth="1" />
      <text x="205" y="42" fontSize="10" fontWeight="900" fill={RED}>
        外がわに大切な物質
      </text>
      <text x="205" y="62" fontSize="10" {...T}>
        ＝ のちの「ビタミンB1」
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        1897年、米の外がわに病気をふせぐ物質があると考えた
      </text>
    </svg>
  );
}

function HopkinsQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>炭水化物・たんぱく質・脂肪だけで、体はそだつのか</title>
      {["炭水化物", "たんぱく質", "脂肪"].map((t, i) => (
        <g key={t}>
          <rect
            x={30 + i * 90}
            y="50"
            width="80"
            height="36"
            rx="8"
            fill="#F4F5FA"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <text x={70 + i * 90} y="73" textAnchor="middle" fontSize="10" {...T}>
            {t}
          </text>
        </g>
      ))}
      <text x="315" y="75" textAnchor="middle" fontSize="20" fill={RED}>
        ？
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="10" fill={GRAY}>
        ほかにも必要な物質があるのでは？
      </text>
    </svg>
  );
}

function HopkinsRats() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>純粋な栄養素だけをあたえた若いネズミは、そだたなくなった</title>
      <rect
        x="30"
        y="50"
        width="110"
        height="40"
        rx="8"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="85" y="74" textAnchor="middle" fontSize="10" {...T}>
        純粋な栄養素だけ
      </text>
      <text x="175" y="76" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <ellipse
        cx="260"
        cy="70"
        rx="34"
        ry="20"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="260" y="74" textAnchor="middle" fontSize="10" {...T}>
        若いネズミ
      </text>
      <text
        x="260"
        y="115"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        成長が止まる
      </text>
    </svg>
  );
}

function HopkinsMilk() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>少しの牛乳をくわえると、また成長した</title>
      <rect
        x="30"
        y="50"
        width="110"
        height="40"
        rx="8"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="85" y="68" textAnchor="middle" fontSize="10" {...T}>
        純粋な栄養素
      </text>
      <text
        x="85"
        y="83"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        ＋ 少しの牛乳
      </text>
      <text x="175" y="76" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <ellipse
        cx="260"
        cy="70"
        rx="40"
        ry="24"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="260" y="74" textAnchor="middle" fontSize="10" {...T}>
        若いネズミ
      </text>
      <text
        x="260"
        y="118"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        また成長する
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10" fill={GRAY}>
        少しで足りる、ふしぎな物質 ＝ ビタミン
      </text>
    </svg>
  );
}

function HardenQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵母は、どうやって砂糖をアルコールにかえるのか</title>
      <rect
        x="30"
        y="55"
        width="80"
        height="36"
        rx="8"
        fill="#FFFFFF"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="70" y="78" textAnchor="middle" fontSize="11" {...T}>
        砂糖
      </text>
      <circle
        cx="180"
        cy="73"
        r="22"
        fill="#FDF3D8"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="180" y="77" textAnchor="middle" fontSize="10" {...T}>
        酵母
      </text>
      <text x="180" y="40" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
      <rect
        x="250"
        y="55"
        width="90"
        height="36"
        rx="8"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="295" y="78" textAnchor="middle" fontSize="11" {...T}>
        アルコール
      </text>
      <line x1="112" y1="73" x2="156" y2="73" stroke={GRAY} strokeWidth="1.5" />
      <line x1="204" y1="73" x2="248" y2="73" stroke={GRAY} strokeWidth="1.5" />
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        パンやビール、ワインのもとになるしくみ
      </text>
    </svg>
  );
}

function HardenFilter() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵母のしぼり汁をこすと、2つの物質に分かれた</title>
      <rect
        x="30"
        y="40"
        width="90"
        height="50"
        rx="8"
        fill="#FDF3D8"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="75" y="70" textAnchor="middle" fontSize="10" {...T}>
        酵母のしぼり汁
      </text>
      <path
        d="M140 45 L180 45 L165 85 L155 85 Z"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="160" y="105" textAnchor="middle" fontSize="9" {...T}>
        こまかいフィルター
      </text>
      <rect
        x="215"
        y="25"
        width="120"
        height="36"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="275" y="48" textAnchor="middle" fontSize="10" {...T}>
        本当の酵素
      </text>
      <rect
        x="215"
        y="75"
        width="120"
        height="36"
        rx="8"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="275" y="98" textAnchor="middle" fontSize="10" {...T}>
        補酵素
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        どちらも発酵に欠かせない
      </text>
    </svg>
  );
}

function HardenPhosphate() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>発酵には、リン酸も大切なはたらきをしていた</title>
      <rect
        x="20"
        y="55"
        width="90"
        height="36"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="65" y="78" textAnchor="middle" fontSize="10" {...T}>
        酵素
      </text>
      <text x="125" y="78" textAnchor="middle" fontSize="14" {...T}>
        ＋
      </text>
      <rect
        x="140"
        y="55"
        width="80"
        height="36"
        rx="8"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="180" y="78" textAnchor="middle" fontSize="10" {...T}>
        補酵素
      </text>
      <text x="235" y="78" textAnchor="middle" fontSize="14" {...T}>
        ＋
      </text>
      <rect
        x="250"
        y="55"
        width="90"
        height="36"
        rx="8"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="295"
        y="78"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        リン酸
      </text>
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        いくつもの物質がはたらいて、発酵が進む
      </text>
    </svg>
  );
}

function HfischerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>血の赤い色素と、葉の緑の色素は、どんなつくりか</title>
      <circle
        cx="100"
        cy="70"
        r="36"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="100"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ヘミン
      </text>
      <text x="100" y="82" textAnchor="middle" fontSize="9" {...T}>
        血の色素
      </text>
      <circle
        cx="260"
        cy="70"
        r="36"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="260"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        葉緑素
      </text>
      <text x="260" y="82" textAnchor="middle" fontSize="9" {...T}>
        葉の色素
      </text>
      <text x="180" y="76" textAnchor="middle" fontSize="18" fill={RED}>
        ？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        どちらも生き物に欠かせない色素
      </text>
    </svg>
  );
}

function HfischerMap() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ピロールという物質の化学を調べ、色素のつくりを明らかにした</title>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <polygon
            points={`${110 + (i % 2) * 70},${30 + Math.floor(i / 2) * 60} ${140 + (i % 2) * 70},${40 + Math.floor(i / 2) * 60} ${135 + (i % 2) * 70},${70 + Math.floor(i / 2) * 60} ${105 + (i % 2) * 70},${70 + Math.floor(i / 2) * 60} ${100 + (i % 2) * 70},${40 + Math.floor(i / 2) * 60}`}
            fill="#F4F5FA"
            stroke={INK}
            strokeWidth="1.5"
          />
        </g>
      ))}
      <text x="290" y="70" fontSize="10" {...T}>
        小さな輪
      </text>
      <text x="290" y="86" fontSize="10" {...T}>
        （ピロール）
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        ピロールの化学から、天然の色素のつくりにせまった
      </text>
    </svg>
  );
}

function HfischerSynth() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1929年、ヘミンを人の手で合成した</title>
      <rect
        x="30"
        y="55"
        width="100"
        height="40"
        rx="8"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="80" y="79" textAnchor="middle" fontSize="10" {...T}>
        小さな材料
      </text>
      <text x="165" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <circle
        cx="260"
        cy="75"
        r="34"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="260"
        y="79"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ヘミン
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1929年、人の手でつくることに成功
      </text>
    </svg>
  );
}

function BoschQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>実験室の方法を、大きな工場でつかえるか</title>
      <rect
        x="40"
        y="60"
        width="60"
        height="40"
        rx="6"
        fill="#F4F5FA"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="70" y="84" textAnchor="middle" fontSize="9" {...T}>
        実験室
      </text>
      <text x="70" y="125" textAnchor="middle" fontSize="9" {...T}>
        ハーバーの方法
      </text>
      <text x="160" y="85" textAnchor="middle" fontSize="18" fill={RED}>
        → ？
      </text>
      <rect
        x="220"
        y="30"
        width="110"
        height="80"
        rx="6"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        大きな工場
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        窒素と水素からアンモニア（肥料のもと）をつくる
      </text>
    </svg>
  );
}

function BoschPressure() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>高い圧力と高い温度にたえる装置をつくる</title>
      <rect
        x="140"
        y="20"
        width="80"
        height="110"
        rx="12"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="3"
      />
      <text x="180" y="70" textAnchor="middle" fontSize="10" {...T}>
        窒素 ＋ 水素
      </text>
      <text x="180" y="88" textAnchor="middle" fontSize="9" {...T}>
        （鉄の触媒）
      </text>
      {[0, 1, 2].map((i) => (
        <line
          key={`l${i}`}
          x1="100"
          y1={40 + i * 35}
          x2="135"
          y2={40 + i * 35}
          stroke={GRAY}
          strokeWidth="2"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <line
          key={`r${i}`}
          x1="225"
          y1={40 + i * 35}
          x2="260"
          y2={40 + i * 35}
          stroke={GRAY}
          strokeWidth="2"
        />
      ))}
      <text x="60" y="80" textAnchor="middle" fontSize="10" fill={RED}>
        高い圧力
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="10" fill={RED}>
        高い温度
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        性質のちがう何種類もの鋼をつかい分けた
      </text>
    </svg>
  );
}

function BoschFactory() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1913年、アンモニアの工場が動き出した</title>
      <rect
        x="40"
        y="70"
        width="140"
        height="50"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="60"
        y="35"
        width="20"
        height="35"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x="110"
        y="45"
        width="20"
        height="25"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="110" y="100" textAnchor="middle" fontSize="10" {...T}>
        オッパウの工場
      </text>
      <text x="215" y="100" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <rect
        x="250"
        y="75"
        width="80"
        height="40"
        rx="8"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="290"
        y="99"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        肥料
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1913年、大きな工場でアンモニアをつくり始めた
      </text>
    </svg>
  );
}

function BergiusQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>かたい石炭から、液体の油をつくれるか</title>
      <polygon
        points="50,100 80,55 120,60 140,100"
        fill="#3A3A3A"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="95" y="125" textAnchor="middle" fontSize="10" {...T}>
        褐炭（石炭）
      </text>
      <text x="180" y="85" textAnchor="middle" fontSize="18" fill={RED}>
        → ？
      </text>
      <path
        d="M250 50 q20 30 0 55 q-20 -25 0 -55 Z"
        fill="#F2B705"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="255" y="125" textAnchor="middle" fontSize="10" {...T}>
        液体の油
      </text>
    </svg>
  );
}

function BergiusHydrogen() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>石炭に、高い圧力で水素をくわえる</title>
      <rect
        x="130"
        y="25"
        width="100"
        height="100"
        rx="12"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="3"
      />
      <text x="180" y="70" textAnchor="middle" fontSize="10" {...T}>
        石炭 ＋ 水素
      </text>
      <text x="180" y="90" textAnchor="middle" fontSize="9" fill={RED}>
        高い圧力
      </text>
      <text x="70" y="78" textAnchor="middle" fontSize="11" fill={BLUE}>
        水素 →
      </text>
      <text x="290" y="78" textAnchor="middle" fontSize="11" {...T}>
        → 炭化水素
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        1913年、褐炭を液体の油にかえる方法を開発
      </text>
    </svg>
  );
}

function BergiusFuel() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>できた油は、おもに車の燃料に使われた</title>
      <rect
        x="60"
        y="70"
        width="150"
        height="40"
        rx="12"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <circle cx="95" cy="115" r="12" fill={INK} />
      <circle cx="175" cy="115" r="12" fill={INK} />
      <rect
        x="90"
        y="50"
        width="80"
        height="25"
        rx="6"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <path
        d="M270 55 q16 25 0 45 q-16 -20 0 -45 Z"
        fill="#F2B705"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="270" y="125" textAnchor="middle" fontSize="10" {...T}>
        燃料
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        おもに車の燃料をつくるのに使われた
      </text>
    </svg>
  );
}

function WarburgQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細胞の呼吸を進めているのは、どんな酵素か</title>
      <circle
        cx="180"
        cy="75"
        r="60"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="180" y="60" textAnchor="middle" fontSize="10" {...T}>
        細胞
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="10" {...T}>
        栄養 → エネルギー
      </text>
      <text x="180" y="100" textAnchor="middle" fontSize="16" fill={RED}>
        ？
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10" fill={GRAY}>
        呼吸には酵素が必要。どんな酵素だろう
      </text>
    </svg>
  );
}

function WarburgOxygen() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>生きた細胞が使う酸素の量をはかる</title>
      <rect
        x="120"
        y="35"
        width="120"
        height="80"
        rx="10"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={145 + i * 18}
          cy="85"
          r="6"
          fill="#E9F5EC"
          stroke={GREEN}
          strokeWidth="1"
        />
      ))}
      <text x="180" y="60" textAnchor="middle" fontSize="10" {...T}>
        生きた細胞
      </text>
      <text x="70" y="78" textAnchor="middle" fontSize="11" fill={BLUE}>
        酸素 →
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        どれだけ酸素を使うかをはかって、はたらく酵素をさがした
      </text>
    </svg>
  );
}

function WarburgIron() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>呼吸酵素は、血の色素ににた赤い鉄の色素だった</title>
      <circle
        cx="110"
        cy="75"
        r="36"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="110"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        Fe
      </text>
      <text x="110" y="88" textAnchor="middle" fontSize="9" {...T}>
        呼吸酵素
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="14" {...T}>
        ≒
      </text>
      <circle
        cx="250"
        cy="75"
        r="36"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="250" y="72" textAnchor="middle" fontSize="10" {...T}>
        ヘモグロビン
      </text>
      <text x="250" y="88" textAnchor="middle" fontSize="9" {...T}>
        血の色素
      </text>
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1928年、鉄をふくむ赤い色素だとつきとめた
      </text>
    </svg>
  );
}

function HeisenbergQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子は、本当に決まった軌道を回っているのか</title>
      <circle cx="180" cy="75" r="10" fill={RED} />
      <ellipse
        cx="180"
        cy="75"
        rx="70"
        ry="40"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
      <circle cx="250" cy="75" r="6" fill={BLUE} />
      <text x="290" y="45" fontSize="18" fill={RED}>
        ？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        ボーアの原子：電子は惑星のような軌道を回る？
      </text>
    </svg>
  );
}

function HeisenbergMatrix() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>見える量だけで、行列を使って原子をあらわす</title>
      <text x="80" y="60" textAnchor="middle" fontSize="10" {...T}>
        原子が出す光
      </text>
      <text x="80" y="78" textAnchor="middle" fontSize="10" {...T}>
        （観測できる量）
      </text>
      <text x="160" y="72" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <text x="200" y="80" fontSize="40" {...T}>
        [
      </text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <text
            key={`${r}-${c}`}
            x={222 + c * 22}
            y={52 + r * 20}
            fontSize="12"
            fill={BLUE}
          >
            ■
          </text>
        )),
      )}
      <text x="290" y="80" fontSize="40" {...T}>
        ]
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1925年、行列を使う量子力学
      </text>
    </svg>
  );
}

function HeisenbergUncertainty() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>位置と速さを、同時にいくらでも正確に決めることはできない</title>
      <rect
        x="40"
        y="40"
        width="120"
        height="60"
        rx="10"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="100" y="75" textAnchor="middle" fontSize="11" {...T}>
        位置
      </text>
      <text x="180" y="78" textAnchor="middle" fontSize="16" {...T}>
        と
      </text>
      <rect
        x="200"
        y="40"
        width="120"
        height="60"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="260" y="75" textAnchor="middle" fontSize="11" {...T}>
        速さ（運動量）
      </text>
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        両方を同時に、かぎりなく正確には決められない
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="9" fill={GRAY}>
        1927年 不確定性関係
      </text>
    </svg>
  );
}

function LangmuirQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>化学反応は、なぜ物の表面でおこりやすいのか</title>
      <rect
        x="40"
        y="90"
        width="280"
        height="30"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text x="180" y="110" textAnchor="middle" fontSize="10" {...T}>
        固体の表面
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={80 + i * 50}
          cy={50 + (i % 2) * 15}
          r="7"
          fill="#DCE6FB"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      <text x="300" y="40" fontSize="10" fill={BLUE}>
        気体
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        表面では反応がおこりやすい。なぜ？
      </text>
    </svg>
  );
}

function LangmuirLayer() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>表面に、原子1つ分の厚さの層ができる</title>
      <rect
        x="40"
        y="90"
        width="280"
        height="30"
        fill="#F4F5FA"
        stroke={INK}
        strokeWidth="1.5"
      />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle
          key={i}
          cx={50 + i * 20}
          cy="82"
          r="7"
          fill="#FBE3DA"
          stroke={RED}
          strokeWidth="1.5"
        />
      ))}
      <text
        x="180"
        y="50"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        原子1つ分の厚さの層
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        電球の中や、水の上の油の膜で調べた
      </text>
    </svg>
  );
}

function LangmuirChess() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>表面はチェス盤のよう。1マスに1つだけ入る</title>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={110 + c * 24}
            y={25 + r * 24}
            width="24"
            height="24"
            fill={(r + c) % 2 === 0 ? "#F4F5FA" : "#E3E6F0"}
            stroke={GRAY}
            strokeWidth="0.5"
          />
        )),
      )}
      {[
        [0, 0],
        [1, 2],
        [2, 1],
        [3, 4],
        [0, 5],
        [2, 3],
      ].map(([r, c]) => (
        <circle
          key={`a${r}-${c}`}
          cx={122 + c * 24}
          cy={37 + r * 24}
          r="7"
          fill={BLUE}
        />
      ))}
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1917年、表面は「チェス盤」のようだと考えた
      </text>
    </svg>
  );
}

function SherringtonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>考えなくても体が動く「反射」は、どうおこるのか</title>
      <circle
        cx="90"
        cy="75"
        r="28"
        fill="#FDF3D8"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="90" y="79" textAnchor="middle" fontSize="10" {...T}>
        しげき
      </text>
      <text x="155" y="80" textAnchor="middle" fontSize="18" fill={GRAY}>
        →
      </text>
      <circle
        cx="230"
        cy="75"
        r="34"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="230" y="72" textAnchor="middle" fontSize="10" {...T}>
        筋肉が
      </text>
      <text x="230" y="88" textAnchor="middle" fontSize="10" {...T}>
        かってに動く
      </text>
      <text x="300" y="50" fontSize="18" fill={RED}>
        ？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        意識しないで動く「反射」のしくみは？
      </text>
    </svg>
  );
}

function SherringtonPair() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>片方の筋肉がちぢむと、反対がわの筋肉はゆるむ</title>
      <rect
        x="40"
        y="40"
        width="120"
        height="44"
        rx="20"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="100"
        y="67"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ちぢむ
      </text>
      <rect
        x="200"
        y="45"
        width="120"
        height="34"
        rx="16"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="260" y="67" textAnchor="middle" fontSize="11" {...T}>
        ゆるむ
      </text>
      <text x="180" y="67" textAnchor="middle" fontSize="14" {...T}>
        ⇔
      </text>
      <text
        x="180"
        y="125"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ゆるめる合図（抑制）も、反射の大切な役目
      </text>
    </svg>
  );
}

function SherringtonIntegrate() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>脳とせきずいが、たくさんの反射をまとめてはたらかせる</title>
      <ellipse
        cx="180"
        cy="40"
        rx="50"
        ry="22"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="180" y="44" textAnchor="middle" fontSize="10" {...T}>
        脳
      </text>
      <rect
        x="170"
        y="62"
        width="20"
        height="60"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text x="215" y="95" fontSize="10" {...T}>
        せきずい
      </text>
      {[0, 1, 2].map((i) => (
        <line
          key={`l${i}`}
          x1="170"
          y1={75 + i * 18}
          x2="100"
          y2={70 + i * 25}
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <line
          key={`r${i}`}
          x1="190"
          y1={75 + i * 18}
          x2="280"
          y2={110 + i * 10}
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        1906年『神経系の統合作用』にまとめた
      </text>
    </svg>
  );
}

function AdrianQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>強いしげきのとき、神経の信号はどう変わる？</title>
      <line x1="40" y1="80" x2="320" y2="80" stroke={GRAY} strokeWidth="3" />
      <text x="40" y="60" fontSize="11" fontWeight="900" {...T}>
        しげき
      </text>
      <text
        x="320"
        y="60"
        textAnchor="end"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        脳へ
      </text>
      <text x="180" y="72" textAnchor="middle" fontSize="16" fill={RED}>
        ⚡
      </text>
      <text x="180" y="115" textAnchor="middle" fontSize="11" {...T}>
        1本の神経の信号は、とても小さい
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        強いしげきでは、どう変わる？
      </text>
    </svg>
  );
}

function AdrianAmp() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>小さな信号を5,000倍に大きくして、1本の神経せんいを調べる</title>
      <path d="M30 80 l10 -4 l10 4" fill="none" stroke={BLUE} strokeWidth="2" />
      <text x="40" y="110" textAnchor="middle" fontSize="10" {...T}>
        小さな信号
      </text>
      <rect
        x="120"
        y="55"
        width="120"
        height="50"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        5,000倍に
      </text>
      <text x="180" y="95" textAnchor="middle" fontSize="10" {...T}>
        大きくする装置
      </text>
      <line x1="65" y1="80" x2="115" y2="80" stroke={GRAY} strokeWidth="1.5" />
      <line x1="245" y1="80" x2="270" y2="80" stroke={GRAY} strokeWidth="1.5" />
      <path
        d="M275 80 l15 -40 l15 40"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="290" y="110" textAnchor="middle" fontSize="10" {...T}>
        はかれる大きさ
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        1本の神経せんいの信号を調べた
      </text>
    </svg>
  );
}

function AdrianCount() {
  const weak = [0, 1, 2];
  const strong = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>信号の大きさは同じ。強いしげきでは回数がふえる</title>
      <text x="20" y="45" fontSize="11" fontWeight="900" {...T}>
        弱い
      </text>
      <line x1="70" y1="50" x2="340" y2="50" stroke={GRAY} strokeWidth="1" />
      {weak.map((i) => (
        <line
          key={`w${i}`}
          x1={100 + i * 90}
          y1="50"
          x2={100 + i * 90}
          y2="22"
          stroke={BLUE}
          strokeWidth="3"
        />
      ))}
      <text x="20" y="105" fontSize="11" fontWeight="900" {...T}>
        強い
      </text>
      <line x1="70" y1="110" x2="340" y2="110" stroke={GRAY} strokeWidth="1" />
      {strong.map((i) => (
        <line
          key={`s${i}`}
          x1={90 + i * 33}
          y1="110"
          x2={90 + i * 33}
          y2="82"
          stroke={RED}
          strokeWidth="3"
        />
      ))}
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        高さは同じ。強いと、回数がふえる（1928年）
      </text>
    </svg>
  );
}

function SchrodingerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>水素はうまく説明できたが、複雑な原子には広げられなかった</title>
      <circle cx="90" cy="70" r="8" fill={RED} />
      <circle
        cx="90"
        cy="70"
        r="32"
        fill="none"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <circle cx="122" cy="70" r="4" fill={BLUE} />
      <text x="90" y="128" textAnchor="middle" fontSize="11" {...T}>
        水素：説明できた
      </text>
      <circle cx="270" cy="70" r="10" fill={RED} />
      {[24, 36, 48].map((r) => (
        <circle
          key={r}
          cx="270"
          cy="70"
          r={r}
          fill="none"
          stroke={GRAY}
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      ))}
      <text
        x="330"
        y="40"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="270" y="140" textAnchor="middle" fontSize="11" {...T}>
        複雑な原子：広げられない
      </text>
    </svg>
  );
}

function SchrodingerWave() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子を、つぶとしても波としても考える</title>
      <circle cx="70" cy="70" r="12" fill={BLUE} />
      <text x="70" y="115" textAnchor="middle" fontSize="11" {...T}>
        つぶ
      </text>
      <text x="140" y="75" textAnchor="middle" fontSize="16" {...T}>
        ＝
      </text>
      <path
        d="M180 70 q15 -30 30 0 t30 0 t30 0 t30 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text x="240" y="115" textAnchor="middle" fontSize="11" {...T}>
        波
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        電子を波として考えて、計算する
      </text>
    </svg>
  );
}

function SchrodingerLevels() {
  const ys = [120, 80, 55, 40];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>波動方程式で、電子のエネルギーの段を計算できた</title>
      {ys.map((y, i) => (
        <line
          key={y}
          x1="80"
          y1={y}
          x2="220"
          y2={y}
          stroke={i === 0 ? RED : BLUE}
          strokeWidth="2.5"
        />
      ))}
      <text x="230" y="124" fontSize="10" {...T}>
        いちばん低い段
      </text>
      <text x="230" y="44" fontSize="10" {...T}>
        高い段
      </text>
      <text x="40" y="85" textAnchor="middle" fontSize="10" fill={GRAY}>
        エネルギー
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1926年 波動方程式で、段を正しく計算できた
      </text>
    </svg>
  );
}

function DiracQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>量子論の式を、相対性理論に合うように作りかえたい</title>
      <rect
        x="30"
        y="50"
        width="120"
        height="44"
        rx="10"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="77"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        量子論の式
      </text>
      <rect
        x="210"
        y="50"
        width="120"
        height="44"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="77"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        相対性理論
      </text>
      <text
        x="180"
        y="78"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        2つは、まだ合っていなかった
      </text>
    </svg>
  );
}

function DiracMerge() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1928年、2つを1つにまとめた式をつくった</title>
      <text x="80" y="40" textAnchor="middle" fontSize="11" {...T}>
        量子論
      </text>
      <text x="280" y="40" textAnchor="middle" fontSize="11" {...T}>
        相対性理論
      </text>
      <line x1="80" y1="48" x2="170" y2="88" stroke={BLUE} strokeWidth="2" />
      <line x1="280" y1="48" x2="190" y2="88" stroke={RED} strokeWidth="2" />
      <rect
        x="110"
        y="90"
        width="140"
        height="40"
        rx="10"
        fill="#F3E9FB"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="115"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ディラックの式（1928年）
      </text>
    </svg>
  );
}

function DiracPositron() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子と同じで電気がプラスのつぶ「陽電子」</title>
      <circle
        cx="100"
        cy="70"
        r="26"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="100"
        y="76"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={BLUE}
      >
        −
      </text>
      <text x="100" y="118" textAnchor="middle" fontSize="11" {...T}>
        電子
      </text>
      <circle
        cx="260"
        cy="70"
        r="26"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="260"
        y="77"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ＋
      </text>
      <text x="260" y="118" textAnchor="middle" fontSize="11" {...T}>
        陽電子
      </text>
      <text x="180" y="75" textAnchor="middle" fontSize="11" fill={GRAY}>
        電気だけ反対
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1932年 アンダーソンが実験で見つけた
      </text>
    </svg>
  );
}

function UreyQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>水素にも、重い仲間（同位体）はあるのだろうか</title>
      <circle
        cx="110"
        cy="70"
        r="22"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="110"
        y="75"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        H
      </text>
      <text x="110" y="118" textAnchor="middle" fontSize="11" {...T}>
        ふつうの水素
      </text>
      <circle
        cx="250"
        cy="70"
        r="30"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <text
        x="250"
        y="78"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="250" y="122" textAnchor="middle" fontSize="11" {...T}>
        重い仲間はある？
      </text>
    </svg>
  );
}

function UreyDistill() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>液体の水素を少しずつ蒸発させて、重い水素を濃くする</title>
      <rect
        x="120"
        y="60"
        width="120"
        height="70"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="100"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        液体の水素
      </text>
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={150 + i * 30}
          y1="55"
          x2={150 + i * 30}
          y2="25"
          stroke={GRAY}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      ))}
      <text x="270" y="40" fontSize="10" fill={GRAY}>
        蒸発させる
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        少しずつ分けて、重い水素を濃くする（1931年）
      </text>
    </svg>
  );
}

function UreyDeuterium() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ふつうの水素の2倍の重さの「重水素」</title>
      <rect
        x="60"
        y="80"
        width="50"
        height="20"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="85" y="125" textAnchor="middle" fontSize="11" {...T}>
        水素（1）
      </text>
      <rect
        x="230"
        y="60"
        width="50"
        height="40"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="255"
        y="125"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        重水素（2倍）
      </text>
      <line x1="30" y1="100" x2="330" y2="100" stroke={GRAY} strokeWidth="1" />
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1932年 重水素をとり出した
      </text>
    </svg>
  );
}

function WhippleQuestion() {
  const normal = [0, 1, 2, 3, 4, 5, 6, 7];
  const low = [0, 1, 2];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>貧血は、血液の中の赤血球が少なすぎること</title>
      <rect
        x="20"
        y="30"
        width="140"
        height="80"
        rx="10"
        fill="#FFF5F2"
        stroke={GRAY}
        strokeWidth="1"
      />
      {normal.map((i) => (
        <circle
          key={`n${i}`}
          cx={40 + (i % 4) * 32}
          cy={i < 4 ? 55 : 85}
          r="10"
          fill={RED}
        />
      ))}
      <text x="90" y="130" textAnchor="middle" fontSize="11" {...T}>
        ふつう
      </text>
      <rect
        x="200"
        y="30"
        width="140"
        height="80"
        rx="10"
        fill="#FFF5F2"
        stroke={GRAY}
        strokeWidth="1"
      />
      {low.map((i) => (
        <circle key={`l${i}`} cx={230 + i * 40} cy="70" r="10" fill={RED} />
      ))}
      <text
        x="270"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        貧血（赤血球が少ない）
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="10" fill={GRAY}>
        赤い丸＝赤血球
      </text>
    </svg>
  );
}

function WhippleFood() {
  const foods = ["肝臓", "腎臓", "肉", "杏"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>肝臓、腎臓、肉、杏の多い食事で赤血球がよく作られた</title>
      {foods.map((f, i) => (
        <g key={f}>
          <rect
            x={20 + i * 85}
            y="40"
            width="70"
            height="40"
            rx="10"
            fill="#FBE3DA"
            stroke={RED}
            strokeWidth="1.5"
          />
          <text
            x={55 + i * 85}
            y="65"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            {...T}
          >
            {f}
          </text>
        </g>
      ))}
      <text x="180" y="115" textAnchor="middle" fontSize="14" {...T}>
        ↓
      </text>
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        赤血球がよく作られた（1920年代のはじめ）
      </text>
    </svg>
  );
}

function WhippleLiver() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>生の肝臓がいちばん効いた。重い貧血の治療へ</title>
      <rect
        x="40"
        y="45"
        width="110"
        height="50"
        rx="12"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="95"
        y="75"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        生の肝臓
      </text>
      <text x="180" y="76" textAnchor="middle" fontSize="16" {...T}>
        →
      </text>
      <rect
        x="210"
        y="45"
        width="120"
        height="50"
        rx="12"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="2"
      />
      <text
        x="270"
        y="68"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        重い貧血の
      </text>
      <text
        x="270"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        治療へ
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10" fill={GRAY}>
        毎日たくさんの肝臓を食べてもらう治療
      </text>
    </svg>
  );
}

function ChadwickQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ベリリウムにアルファ粒子をあてると、正体のわからない放射線が出た
      </title>
      <circle cx="40" cy="70" r="10" fill={RED} />
      <text x="40" y="105" textAnchor="middle" fontSize="10" {...T}>
        アルファ粒子
      </text>
      <line x1="55" y1="70" x2="120" y2="70" stroke={RED} strokeWidth="2" />
      <rect
        x="125"
        y="40"
        width="60"
        height="60"
        rx="6"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="155"
        y="75"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ベリリウム
      </text>
      <line
        x1="190"
        y1="70"
        x2="270"
        y2="70"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text
        x="305"
        y="78"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        物を通りぬける力の強い放射線（1930年）
      </text>
    </svg>
  );
}

function ChadwickIdea() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電磁波か、電気をもたないつぶか</title>
      <rect
        x="20"
        y="40"
        width="140"
        height="60"
        rx="10"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        考え1
      </text>
      <text x="90" y="85" textAnchor="middle" fontSize="10" {...T}>
        エネルギーの大きい電磁波
      </text>
      <rect
        x="200"
        y="40"
        width="140"
        height="60"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="66"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        考え2（ラザフォード）
      </text>
      <text x="270" y="85" textAnchor="middle" fontSize="10" {...T}>
        電気をもたないつぶ
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        どちらだろう？
      </text>
    </svg>
  );
}

function ChadwickNeutron() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>陽子とほぼ同じ重さで、電気をもたない「中性子」</title>
      <circle
        cx="110"
        cy="70"
        r="26"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="110"
        y="77"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ＋
      </text>
      <text x="110" y="118" textAnchor="middle" fontSize="11" {...T}>
        陽子
      </text>
      <circle
        cx="250"
        cy="70"
        r="26"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="2"
      />
      <text
        x="250"
        y="76"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        0
      </text>
      <text
        x="250"
        y="118"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        中性子
      </text>
      <text x="180" y="74" textAnchor="middle" fontSize="10" fill={GRAY}>
        重さはほぼ同じ
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1932年 電気をもたないつぶを証明
      </text>
    </svg>
  );
}

function JoliotcurieQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>放射性元素を、人の手で作れるか</title>
      <rect
        x="30"
        y="45"
        width="120"
        height="50"
        rx="10"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        自然の放射性元素
      </text>
      <rect
        x="210"
        y="45"
        width="120"
        height="50"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <text
        x="270"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        人が作る？
      </text>
      <text x="180" y="76" textAnchor="middle" fontSize="16" {...T}>
        →
      </text>
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        人の手で作ることはできるか
      </text>
    </svg>
  );
}

function JoliotcurieAlpha() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>アルミニウムのうすい板にアルファ粒子をあてる</title>
      <circle cx="50" cy="70" r="10" fill={RED} />
      <text x="50" y="105" textAnchor="middle" fontSize="10" {...T}>
        アルファ粒子
      </text>
      <line x1="65" y1="70" x2="150" y2="70" stroke={RED} strokeWidth="2" />
      <rect
        x="155"
        y="30"
        width="14"
        height="80"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="162"
        y="128"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        アルミニウム
      </text>
      <path
        d="M180 70 q20 -20 40 -10 t40 -5 t40 5"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text x="260" y="105" textAnchor="middle" fontSize="10" {...T}>
        新しい放射線のあと
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1934年 霧箱の中に見えた
      </text>
    </svg>
  );
}

function JoliotcuriePhosphorus() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>アルミニウムが、放射線を出すリンに変わった</title>
      <rect
        x="40"
        y="45"
        width="110"
        height="50"
        rx="10"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="95"
        y="75"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        アルミニウム
      </text>
      <text x="180" y="76" textAnchor="middle" fontSize="16" {...T}>
        →
      </text>
      <rect
        x="210"
        y="45"
        width="110"
        height="50"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="265"
        y="68"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        放射線を出す
      </text>
      <text
        x="265"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        リン
      </text>
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        はじめて人工的に作られた放射性元素
      </text>
    </svg>
  );
}

function SpemannQuestion() {
  const steps = [1, 2, 4, 8];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1つの細胞が分裂して胚になる。体の部分の場所はどう決まる？</title>
      {steps.map((n, i) => (
        <g key={n}>
          <circle
            cx={45 + i * 75}
            cy="65"
            r="26"
            fill="#FFF5E6"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          {Array.from({ length: n }).map((_, j) => (
            <circle
              key={j}
              cx={45 + i * 75 + (n === 1 ? 0 : ((j % 4) - 1.5) * 11)}
              cy={65 + (n === 1 ? 0 : n <= 4 ? 0 : j < 4 ? -8 : 8)}
              r={n === 1 ? 12 : 5}
              fill={GREEN}
            />
          ))}
        </g>
      ))}
      <text x="180" y="118" textAnchor="middle" fontSize="11" {...T}>
        1つの細胞 → 分裂 → 胚
      </text>
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        脳や口や骨は、どこにできる？
      </text>
    </svg>
  );
}

function SpemannTools() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細いガラス管や髪の毛の輪で、胚の部分を動かして調べた</title>
      <circle
        cx="180"
        cy="75"
        r="40"
        fill="#FFF5E6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        胚
      </text>
      <line x1="40" y1="40" x2="140" y2="65" stroke={BLUE} strokeWidth="3" />
      <text x="60" y="30" fontSize="10" {...T}>
        細いガラス管
      </text>
      <path
        d="M320 40 Q260 50 232 70"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <circle
        cx="228"
        cy="72"
        r="6"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="300" y="30" textAnchor="middle" fontSize="10" {...T}>
        髪の毛の輪
      </text>
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1920年ごろ 胚の部分を動かして調べた
      </text>
    </svg>
  );
}

function SpemannOrganizer() {
  const around = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>まわりの細胞をまとめる場所「形成体」</title>
      {around.map((i) => {
        const a = (i / 6) * Math.PI * 2;
        const x = 180 + Math.cos(a) * 55;
        const y = 70 + Math.sin(a) * 40;
        return (
          <g key={i}>
            <line
              x1="180"
              y1="70"
              x2={x}
              y2={y}
              stroke={RED}
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={x}
              cy={y}
              r="10"
              fill="#E9F5EC"
              stroke={GREEN}
              strokeWidth="1.5"
            />
          </g>
        );
      })}
      <circle
        cx="180"
        cy="70"
        r="18"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="74"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        形成体
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1924年 まわりをまとめる場所を発見
      </text>
    </svg>
  );
}

function DebyeQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>目に見えない分子の形を、どう調べる？</title>
      <circle
        cx="150"
        cy="70"
        r="20"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <circle
        cx="195"
        cy="55"
        r="13"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <circle
        cx="195"
        cy="90"
        r="13"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line x1="168" y1="62" x2="183" y2="57" stroke={GRAY} strokeWidth="2" />
      <line x1="168" y1="78" x2="183" y2="86" stroke={GRAY} strokeWidth="2" />
      <text
        x="260"
        y="78"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        分子の形は、どうなっている？
      </text>
    </svg>
  );
}

function DebyeDipole() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>分子の中の電気のかたより（双極子モーメント）</title>
      <ellipse
        cx="180"
        cy="70"
        rx="90"
        ry="34"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="125"
        y="78"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ＋
      </text>
      <text
        x="235"
        y="78"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={BLUE}
      >
        −
      </text>
      <line x1="145" y1="70" x2="210" y2="70" stroke={GRAY} strokeWidth="1.5" />
      <path d="M210 70 l-8 -5 v10 z" fill={GRAY} />
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        電気のかたより＝双極子モーメント（1912年）
      </text>
    </svg>
  );
}

function DebyeDiffraction() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>X線や電子線を気体の分子にあて、広がり方から形を調べる</title>
      <line x1="20" y1="70" x2="130" y2="70" stroke={RED} strokeWidth="2.5" />
      <text x="70" y="58" textAnchor="middle" fontSize="10" {...T}>
        X線・電子線
      </text>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={145 + i * 12}
          cy={62 + (i % 2) * 14}
          r="6"
          fill="#DCE6FB"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      {[-30, -15, 0, 15, 30].map((d) => (
        <line
          key={d}
          x1="180"
          y1="70"
          x2="300"
          y2={70 + d * 1.6}
          stroke={GRAY}
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
      ))}
      <text x="160" y="105" textAnchor="middle" fontSize="10" {...T}>
        気体の分子
      </text>
      <text x="310" y="20" textAnchor="end" fontSize="10" {...T}>
        広がり方（回折）
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        広がり方から、分子の形がわかる
      </text>
    </svg>
  );
}

function HessQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>空の高いところでは、空気のイオンの量はどうなっている？</title>
      <rect x="20" y="120" width="320" height="16" fill="#E9F5EC" />
      <text x="40" y="132" fontSize="10" {...T}>
        地面
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={70 + i * 50}
          cy={105 - (i % 2) * 8}
          r="5"
          fill={BLUE}
        />
      ))}
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="300" y="60" textAnchor="end" fontSize="10" {...T}>
        空の高いところ
      </text>
      <text x="330" y="153" textAnchor="end" fontSize="10" fill={GRAY}>
        ● イオン
      </text>
    </svg>
  );
}

function HessBalloon() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>高さとイオンの量：はじめへり、高くなると多くなった</title>
      <line x1="60" y1="140" x2="60" y2="15" stroke={GRAY} strokeWidth="1.5" />
      <line
        x1="60"
        y1="140"
        x2="330"
        y2="140"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="40" y="20" fontSize="10" {...T}>
        高さ
      </text>
      <text x="300" y="155" fontSize="10" {...T}>
        イオンの量
      </text>
      <path
        d="M160 135 Q100 105 130 75 T260 20"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <ellipse
        cx="275"
        cy="40"
        rx="14"
        ry="18"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line x1="275" y1="58" x2="275" y2="70" stroke={GRAY} strokeWidth="1" />
      <rect x="269" y="70" width="12" height="8" fill={GRAY} />
      <text x="200" y="110" fontSize="10" fill={GRAY}>
        はじめはへる
      </text>
      <text x="170" y="35" fontSize="10" fontWeight="900" fill={RED}>
        高いと多くなる
      </text>
    </svg>
  );
}

function HessCosmic() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>宇宙からやってくる放射線「宇宙線」</title>
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={60 + i * 70}
          y1="10"
          x2={90 + i * 70}
          y2="95"
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
      ))}
      <text
        x="180"
        y="25"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        宇宙から
      </text>
      <path
        d="M20 110 Q180 85 340 110"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="180" y="125" textAnchor="middle" fontSize="10" {...T}>
        空気（上の方）
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        夜や日食のときも同じ → 太陽からではない
      </text>
    </svg>
  );
}

function CandersonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>すべての物質には、鏡にうつしたような相手がある？</title>
      <line
        x1="180"
        y1="20"
        x2="180"
        y2="120"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="180" y="138" textAnchor="middle" fontSize="10" fill={GRAY}>
        かがみ
      </text>
      <circle
        cx="100"
        cy="70"
        r="24"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="100"
        y="77"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={BLUE}
      >
        −
      </text>
      <text x="100" y="112" textAnchor="middle" fontSize="11" {...T}>
        電子
      </text>
      <circle
        cx="260"
        cy="70"
        r="24"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text
        x="260"
        y="78"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="260" y="112" textAnchor="middle" fontSize="11" {...T}>
        鏡の相手は？
      </text>
      <text x="180" y="156" textAnchor="middle" fontSize="10" fill={GRAY}>
        ディラックの予言
      </text>
    </svg>
  );
}

function CandersonChamber() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>霧箱で、宇宙線のつぶが通ったあとが「すじ」になって見える</title>
      <rect
        x="80"
        y="20"
        width="200"
        height="110"
        rx="8"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <path
        d="M110 25 Q150 80 140 125"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <path
        d="M200 25 Q230 70 260 120"
        fill="none"
        stroke={GRAY}
        strokeWidth="2"
      />
      <path
        d="M240 25 Q200 80 210 125"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        霧箱の中のすじ（1930年から研究）
      </text>
    </svg>
  );
}

function CandersonPositron() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子と同じ重さで、電気がプラスのつぶ「陽電子」</title>
      <path
        d="M60 20 Q110 70 90 130"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text x="60" y="150" textAnchor="middle" fontSize="11" {...T}>
        電子（−）
      </text>
      <path
        d="M300 20 Q250 70 270 130"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text
        x="300"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        陽電子（＋）
      </text>
      <text
        x="180"
        y="95"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1932年 実験で見つかった、はじめての反粒子
      </text>
    </svg>
  );
}

function DaleQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>神経の信号は電気で伝わる。化学物質でも伝わる？</title>
      <line x1="30" y1="60" x2="170" y2="60" stroke={GRAY} strokeWidth="4" />
      <path
        d="M60 60 l10 -14 l6 14 l10 -14"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="100" y="95" textAnchor="middle" fontSize="11" {...T}>
        電気の信号
      </text>
      <line x1="190" y1="60" x2="330" y2="60" stroke={GRAY} strokeWidth="4" />
      <text
        x="260"
        y="52"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="260" y="95" textAnchor="middle" fontSize="11" {...T}>
        化学物質でも？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        20世紀のはじめの問い
      </text>
    </svg>
  );
}

function DaleAch() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        アセチルコリンが副交感神経ではたらき、心臓のはたらきなどをおさえる
      </title>
      <rect
        x="30"
        y="45"
        width="120"
        height="44"
        rx="10"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="90"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        副交感神経
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={175 + i * 14} cy={67} r="5" fill={RED} />
      ))}
      <text x="195" y="100" textAnchor="middle" fontSize="10" {...T}>
        アセチルコリン
      </text>
      <rect
        x="240"
        y="45"
        width="90"
        height="44"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="285"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        心臓など
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1914年 はたらきをおさえる刺激を生み出す
      </text>
    </svg>
  );
}

function DaleMessenger() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>神経と器官のあいだで、化学物質が「伝令」としてはたらく</title>
      <rect
        x="30"
        y="50"
        width="110"
        height="36"
        rx="18"
        fill="#E9F5EC"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      <text
        x="85"
        y="73"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        神経
      </text>
      <rect
        x="220"
        y="45"
        width="110"
        height="46"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="73"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        器官
      </text>
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={155 + i * 16}
          cy={60 + (i % 2) * 14}
          r="5"
          fill={RED}
        />
      ))}
      <text x="180" y="120" textAnchor="middle" fontSize="11" {...T}>
        化学物質（アセチルコリン）が伝令
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fill={GRAY}>
        レーヴィが示し、デールたちがくわしく調べた
      </text>
    </svg>
  );
}

function DavissonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子は、つぶだけでなく波としてもふるまう？</title>
      <circle
        cx="80"
        cy="70"
        r="14"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="80"
        y="75"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={BLUE}
      >
        −
      </text>
      <text x="80" y="112" textAnchor="middle" fontSize="11" {...T}>
        電子（つぶ）
      </text>
      <path
        d="M180 70 q15 -25 30 0 t30 0 t30 0 t30 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="240" y="112" textAnchor="middle" fontSize="11" {...T}>
        波としても？
      </text>
      <text
        x="140"
        y="76"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
    </svg>
  );
}

function DavissonBeam() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子の流れをニッケルの結晶にあてる</title>
      <rect
        x="20"
        y="55"
        width="60"
        height="30"
        rx="4"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="50" y="75" textAnchor="middle" fontSize="9" {...T}>
        電子を出す
      </text>
      <line
        x1="80"
        y1="70"
        x2="190"
        y2="70"
        stroke={BLUE}
        strokeWidth="2.5"
        strokeDasharray="6 4"
      />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={205 + c * 14}
            cy={49 + r * 14}
            r="4"
            fill={GRAY}
          />
        )),
      )}
      <text
        x="226"
        y="122"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ニッケルの結晶
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        1919年から研究、1924年からジャーマーと
      </text>
    </svg>
  );
}

function DavissonPattern() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>結晶から、波のような回折のもようがあらわれた</title>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={60 + c * 14}
            cy={49 + r * 14}
            r="4"
            fill={GRAY}
          />
        )),
      )}
      {[20, 35, 50].map((rr) => (
        <path
          key={rr}
          d={`M120 70 m0 ${-rr} a${rr} ${rr} 0 0 1 0 ${rr * 2}`}
          fill="none"
          stroke={RED}
          strokeWidth="1.5"
        />
      ))}
      <rect
        x="250"
        y="25"
        width="16"
        height="90"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1"
      />
      {[35, 55, 75, 95].map((y, i) => (
        <rect
          key={y}
          x="250"
          y={y}
          width="16"
          height="6"
          fill={i % 2 ? "#FBE3DA" : RED}
        />
      ))}
      <text x="258" y="135" textAnchor="middle" fontSize="10" {...T}>
        もよう
      </text>
      <text
        x="160"
        y="152"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1927年 電子が波のように回折した
      </text>
    </svg>
  );
}

function SzentgyorgyiQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>体の中で食べ物を少しずつ「燃やして」エネルギーをとり出す</title>
      <rect
        x="30"
        y="50"
        width="90"
        height="40"
        rx="10"
        fill="#FFF5E6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text
        x="75"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        食べ物
      </text>
      {[0, 1, 2].map((i) => (
        <text
          key={i}
          x={150 + i * 35}
          y="76"
          textAnchor="middle"
          fontSize="14"
          fill={RED}
        >
          →
        </text>
      ))}
      <rect
        x="250"
        y="50"
        width="90"
        height="40"
        rx="10"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text
        x="295"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        エネルギー
      </text>
      <text x="185" y="125" textAnchor="middle" fontSize="11" {...T}>
        少しずつ酸化する。そのしくみは？
      </text>
    </svg>
  );
}

function SzentgyorgyiCatalyst() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>自分は変わらずに反応を助ける「触媒」</title>
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={50 + i * 85}
          cy="60"
          r="16"
          fill="#DCE6FB"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <text
          key={i}
          x={92 + i * 85}
          y="65"
          textAnchor="middle"
          fontSize="14"
          {...T}
        >
          →
        </text>
      ))}
      <circle
        cx="180"
        cy="110"
        r="14"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="114"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        触媒
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        反応の順番を助ける（フマル酸など）
      </text>
    </svg>
  );
}

function SzentgyorgyiPaprika() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ビタミンCをとり出し、パプリカに多いことを見つけた</title>
      <ellipse cx="110" cy="75" rx="34" ry="40" fill="#E4572E" />
      <rect x="104" y="28" width="12" height="12" rx="3" fill={GREEN} />
      <text
        x="110"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        パプリカ
      </text>
      <text x="180" y="80" textAnchor="middle" fontSize="16" {...T}>
        →
      </text>
      <rect
        x="215"
        y="50"
        width="110"
        height="50"
        rx="12"
        fill="#FFF5E6"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="270"
        y="73"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ビタミンC
      </text>
      <text x="270" y="90" textAnchor="middle" fontSize="9" {...T}>
        （アスコルビン酸）
      </text>
      <text x="270" y="140" textAnchor="middle" fontSize="10" fill={GRAY}>
        壊血病をふせぐ
      </text>
    </svg>
  );
}

function GpthomsonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子は、つぶなのに波のようにふるまう？</title>
      <circle
        cx="80"
        cy="70"
        r="14"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="80"
        y="75"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={BLUE}
      >
        −
      </text>
      <text x="80" y="112" textAnchor="middle" fontSize="11" {...T}>
        電子（つぶ）
      </text>
      <text
        x="140"
        y="76"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={GRAY}
      >
        ？
      </text>
      <path
        d="M180 70 q15 -25 30 0 t30 0 t30 0 t30 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="240" y="112" textAnchor="middle" fontSize="11" {...T}>
        波のようにも？
      </text>
    </svg>
  );
}

function GpthomsonFilm() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子の流れを、とてもうすい金属の膜に通す</title>
      <rect
        x="20"
        y="55"
        width="60"
        height="30"
        rx="4"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="50" y="75" textAnchor="middle" fontSize="9" {...T}>
        電子を出す
      </text>
      <line
        x1="80"
        y1="70"
        x2="178"
        y2="70"
        stroke={BLUE}
        strokeWidth="2.5"
        strokeDasharray="6 4"
      />
      <rect
        x="180"
        y="25"
        width="5"
        height="90"
        fill="#D1D5DB"
        stroke={GRAY}
        strokeWidth="1"
      />
      <text x="182" y="132" textAnchor="middle" fontSize="11" {...T}>
        うすい金属の膜
      </text>
      <line
        x1="185"
        y1="70"
        x2="290"
        y2="70"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <line
        x1="185"
        y1="70"
        x2="290"
        y2="40"
        stroke={BLUE}
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <line
        x1="185"
        y1="70"
        x2="290"
        y2="100"
        stroke={BLUE}
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <rect
        x="292"
        y="25"
        width="10"
        height="90"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1"
      />
      <text x="297" y="18" textAnchor="middle" fontSize="10" {...T}>
        もようを見る
      </text>
    </svg>
  );
}

function GpthomsonRings() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>膜を通った電子が、回折のもようを作った</title>
      <rect
        x="110"
        y="10"
        width="140"
        height="120"
        rx="6"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1"
      />
      {[12, 26, 40, 54].map((r) => (
        <circle
          key={r}
          cx="180"
          cy="70"
          r={r}
          fill="none"
          stroke={RED}
          strokeWidth="2"
        />
      ))}
      <circle cx="180" cy="70" r="3" fill={BLUE} />
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        波として説明できるもよう（回折）
      </text>
    </svg>
  );
}

function HaworthQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>炭水化物やビタミンCは、どんな分子の形？</title>
      {[
        ["砂糖", 60],
        ["でんぷん", 140],
        ["セルロース", 220],
        ["ビタミンC", 300],
      ].map(([t, x]) => (
        <g key={t as string}>
          <rect
            x={(x as number) - 34}
            y="45"
            width="68"
            height="40"
            rx="8"
            fill="#F3F4F6"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <text x={x as number} y="70" textAnchor="middle" fontSize="11" {...T}>
            {t}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="120"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        分子の形は？
      </text>
    </svg>
  );
}

function HaworthRing() {
  const hex = (cx: number) =>
    [0, 1, 2, 3, 4, 5]
      .map((i) => {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        return `${(cx + 26 * Math.cos(a)).toFixed(1)},${(70 + 26 * Math.sin(a)).toFixed(1)}`;
      })
      .join(" ");
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>糖は、環（わ）の形の分子がつながってできている</title>
      {[90, 160, 230].map((cx, i) => (
        <g key={cx}>
          <polygon
            points={hex(cx)}
            fill="#DCE6FB"
            stroke={BLUE}
            strokeWidth="2"
          />
          {i < 2 && (
            <line
              x1={cx + 23}
              y1="70"
              x2={cx + 47}
              y2="70"
              stroke={BLUE}
              strokeWidth="2"
            />
          )}
        </g>
      ))}
      <text x="290" y="75" fontSize="16" fontWeight="900" fill={GRAY}>
        …
      </text>
      <text x="170" y="130" textAnchor="middle" fontSize="11" {...T}>
        糖の環がつながって、でんぷんやセルロースに
      </text>
    </svg>
  );
}

function HaworthVitaminc() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ビタミンCの形がわかり、人の手で作れるように</title>
      <rect
        x="30"
        y="45"
        width="110"
        height="50"
        rx="8"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="85" y="66" textAnchor="middle" fontSize="11" {...T}>
        ビタミンCの
      </text>
      <text x="85" y="82" textAnchor="middle" fontSize="11" {...T}>
        形がわかる（1933年）
      </text>
      <line x1="145" y1="70" x2="205" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="205,64 217,70 205,76" fill={GRAY} />
      <rect
        x="220"
        y="45"
        width="110"
        height="50"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="275" y="66" textAnchor="middle" fontSize="11" {...T}>
        人の手で
      </text>
      <text x="275" y="82" textAnchor="middle" fontSize="11" {...T}>
        作れるように
      </text>
    </svg>
  );
}

function KarrerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ビタミンは、どんな分子の形？</title>
      {[
        ["A", 90],
        ["B2", 180],
        ["C", 270],
      ].map(([t, x]) => (
        <g key={t as string}>
          <circle
            cx={x as number}
            cy="65"
            r="30"
            fill="#FEF3C7"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <text
            x={x as number}
            y="71"
            textAnchor="middle"
            fontSize="16"
            fontWeight="900"
            fill={GRAY}
          >
            {t}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        ビタミンの形は、まだ一つもわからない
      </text>
    </svg>
  );
}

function KarrerCarotene() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>植物の黄色い色素カロテノイドが、体の中でビタミンAに変わる</title>
      <rect
        x="25"
        y="45"
        width="120"
        height="50"
        rx="8"
        fill="#FDE68A"
        stroke="#D97706"
        strokeWidth="1.5"
      />
      <text x="85" y="66" textAnchor="middle" fontSize="11" {...T}>
        植物の黄色い色素
      </text>
      <text x="85" y="82" textAnchor="middle" fontSize="11" {...T}>
        （カロテノイド）
      </text>
      <line x1="150" y1="70" x2="205" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="205,64 217,70 205,76" fill={GRAY} />
      <text x="182" y="58" textAnchor="middle" fontSize="10" {...T}>
        体の中で
      </text>
      <rect
        x="222"
        y="45"
        width="110"
        height="50"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="277" y="75" textAnchor="middle" fontSize="12" {...T}>
        ビタミンA
      </text>
    </svg>
  );
}

function KarrerVitamins() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ビタミンAとB2の構造を決めた</title>
      <rect
        x="30"
        y="35"
        width="130"
        height="70"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="95" y="62" textAnchor="middle" fontSize="12" {...T}>
        ビタミンA
      </text>
      <text x="95" y="82" textAnchor="middle" fontSize="10" {...T}>
        1931年・タラの肝油から
      </text>
      <rect
        x="200"
        y="35"
        width="130"
        height="70"
        rx="8"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="265" y="62" textAnchor="middle" fontSize="12" {...T}>
        ビタミンB2
      </text>
      <text x="265" y="82" textAnchor="middle" fontSize="10" {...T}>
        1933年・構造を決める
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        構造がわかり、人の手で作る道が開けた
      </text>
    </svg>
  );
}

function KuhnQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>カロテンには、いくつかの種類があるらしい</title>
      <rect
        x="30"
        y="45"
        width="110"
        height="50"
        rx="8"
        fill="#FDE68A"
        stroke="#D97706"
        strokeWidth="1.5"
      />
      <text x="85" y="75" textAnchor="middle" fontSize="12" {...T}>
        カロテン
      </text>
      <line x1="145" y1="70" x2="195" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="195,64 207,70 195,76" fill={GRAY} />
      <rect
        x="212"
        y="45"
        width="110"
        height="50"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="267" y="75" textAnchor="middle" fontSize="12" {...T}>
        ビタミンAのもと
      </text>
      <text
        x="85"
        y="125"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        何種類ある？
      </text>
    </svg>
  );
}

function KuhnChromatography() {
  const bands = [
    ["#F59E0B", 40],
    ["#EF4444", 70],
    ["#FBBF24", 100],
  ] as const;
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>まざった物質を、分けてとり出す（クロマトグラフィー）</title>
      <circle
        cx="70"
        cy="70"
        r="28"
        fill="#FDBA74"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="70" y="118" textAnchor="middle" fontSize="11" {...T}>
        まざった物質
      </text>
      <line x1="105" y1="70" x2="170" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="170,64 182,70 170,76" fill={GRAY} />
      <rect
        x="200"
        y="25"
        width="40"
        height="100"
        rx="4"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      {bands.map(([c, y]) => (
        <rect key={y} x="202" y={y} width="36" height="10" fill={c} />
      ))}
      <text x="300" y="75" textAnchor="middle" fontSize="11" {...T}>
        分かれて出てくる
      </text>
    </svg>
  );
}

function KuhnCarotenes() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>3種類めのカロテンと、8種類の新しいカロテノイド</title>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={60 + i * 45}
          cy="60"
          r="18"
          fill={i === 2 ? "#EF4444" : "#FDE68A"}
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <text x="105" y="105" textAnchor="middle" fontSize="11" {...T}>
        3種類めのカロテン（1933年）
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle
          key={i}
          cx={225 + (i % 4) * 28}
          cy={45 + Math.floor(i / 4) * 30}
          r="10"
          fill="#FDBA74"
          stroke={GRAY}
          strokeWidth="1"
        />
      ))}
      <text x="267" y="105" textAnchor="middle" fontSize="11" {...T}>
        新しいカロテノイド8種類
      </text>
    </svg>
  );
}

function LawrenceQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>つぶを速くするには、とても高い電圧が必要だった</title>
      <circle cx="50" cy="70" r="8" fill={BLUE} />
      <line
        x1="62"
        y1="70"
        x2="250"
        y2="70"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <polygon points="250,64 262,70 250,76" fill={BLUE} />
      <circle
        cx="290"
        cy="70"
        r="22"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="290" y="110" textAnchor="middle" fontSize="11" {...T}>
        原子核
      </text>
      <text x="150" y="50" textAnchor="middle" fontSize="11" {...T}>
        速いつぶほど入りこみやすい
      </text>
      <text
        x="150"
        y="130"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        でも、とても高い電圧が必要
      </text>
    </svg>
  );
}

function LawrenceSpiral() {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const a = i * 0.3;
    const r = 4 + i * 0.75;
    pts.push(
      `${(180 + r * Math.cos(a)).toFixed(1)},${(75 + r * Math.sin(a)).toFixed(1)}`,
    );
  }
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電気と磁石の力で、渦まきのように回しながら速くする</title>
      <circle
        cx="180"
        cy="75"
        r="66"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <line
        x1="180"
        y1="9"
        x2="180"
        y2="141"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke={BLUE}
        strokeWidth="1.8"
      />
      <text x="60" y="40" textAnchor="middle" fontSize="11" {...T}>
        磁石の力で
      </text>
      <text x="60" y="56" textAnchor="middle" fontSize="11" {...T}>
        回る
      </text>
      <text x="300" y="40" textAnchor="middle" fontSize="11" {...T}>
        電気の力で
      </text>
      <text x="300" y="56" textAnchor="middle" fontSize="11" {...T}>
        速くなる
      </text>
    </svg>
  );
}

function LawrenceIsotopes() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>速いつぶを原子にぶつけて、放射性同位体が見つかった</title>
      <circle cx="50" cy="70" r="8" fill={BLUE} />
      <line x1="62" y1="70" x2="130" y2="70" stroke={BLUE} strokeWidth="2.5" />
      <polygon points="130,63 144,70 130,77" fill={BLUE} />
      <circle
        cx="170"
        cy="70"
        r="20"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="2"
      />
      <text x="170" y="110" textAnchor="middle" fontSize="11" {...T}>
        原子
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={240 + (i % 3) * 30}
          cy={50 + Math.floor(i / 3) * 34}
          r="11"
          fill="#FBE3DA"
          stroke={RED}
          strokeWidth="1.5"
        />
      ))}
      <text x="270" y="120" textAnchor="middle" fontSize="11" {...T}>
        放射性同位体が数百種類
      </text>
    </svg>
  );
}

function RuzickaQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ゴム、テレビン油、コレステロール。テルペンのなかまは何でできている？
      </title>
      {[
        ["ゴム", 70],
        ["テレビン油", 180],
        ["コレステロール", 290],
      ].map(([t, x]) => (
        <g key={t as string}>
          <rect
            x={(x as number) - 48}
            y="40"
            width="96"
            height="40"
            rx="8"
            fill="#F3F4F6"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <text x={x as number} y="65" textAnchor="middle" fontSize="11" {...T}>
            {t}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="120"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        どんな部品でできている？
      </text>
    </svg>
  );
}

function RuzickaIsoprene() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>同じ部品「イソプレン」がつながってできている</title>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect
            x={40 + i * 58}
            y="50"
            width="44"
            height="34"
            rx="6"
            fill="#DCE6FB"
            stroke={BLUE}
            strokeWidth="1.5"
          />
          {i < 4 && (
            <line
              x1={84 + i * 58}
              y1="67"
              x2={98 + i * 58}
              y2="67"
              stroke={BLUE}
              strokeWidth="2"
            />
          )}
        </g>
      ))}
      <text x="180" y="115" textAnchor="middle" fontSize="11" {...T}>
        部品「イソプレン」がつながる
      </text>
    </svg>
  );
}

function RuzickaRing() {
  const ring = (cx: number, n: number, r: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (2 * Math.PI * i) / n;
      return (
        <circle
          key={i}
          cx={cx + r * Math.cos(a)}
          cy={70 + r * Math.sin(a)}
          r="4"
          fill={GRAY}
        />
      );
    });
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>炭素が9個から30個以上つながった大きな環</title>
      {ring(90, 9, 26)}
      <text x="90" y="125" textAnchor="middle" fontSize="11" {...T}>
        炭素9個の環
      </text>
      {ring(250, 30, 48)}
      <text x="250" y="140" textAnchor="middle" fontSize="11" {...T}>
        30個以上の大きな環も
      </text>
    </svg>
  );
}

function ButenandtQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ホルモンは、体の中で信号を伝える物質</title>
      <rect
        x="30"
        y="50"
        width="80"
        height="40"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="70" y="75" textAnchor="middle" fontSize="11" {...T}>
        器官
      </text>
      <rect
        x="250"
        y="50"
        width="80"
        height="40"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="290" y="75" textAnchor="middle" fontSize="11" {...T}>
        細胞
      </text>
      {[140, 170, 200].map((x) => (
        <circle key={x} cx={x} cy="70" r="6" fill={RED} />
      ))}
      <text x="180" y="45" textAnchor="middle" fontSize="11" {...T}>
        ホルモン（信号）
      </text>
      <text
        x="180"
        y="125"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        どんな物質？
      </text>
    </svg>
  );
}

function ButenandtCrystal() {
  const crystal = (x: number) =>
    `${x},40 ${x + 18},55 ${x + 18},85 ${x},100 ${x - 18},85 ${x - 18},55`;
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ホルモンを純粋な結晶としてとり出す</title>
      <polygon
        points={crystal(110)}
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="110" y="125" textAnchor="middle" fontSize="11" {...T}>
        エストロン（1929年）
      </text>
      <polygon
        points={crystal(250)}
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="250" y="125" textAnchor="middle" fontSize="11" {...T}>
        アンドロステロン（1931年）
      </text>
    </svg>
  );
}

function ButenandtHormones() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>アンドロステロンからテストステロンを作る</title>
      <rect
        x="25"
        y="50"
        width="120"
        height="40"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="85" y="75" textAnchor="middle" fontSize="11" {...T}>
        アンドロステロン
      </text>
      <line x1="150" y1="70" x2="200" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="200,64 212,70 200,76" fill={GRAY} />
      <rect
        x="217"
        y="50"
        width="120"
        height="40"
        rx="8"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="277" y="75" textAnchor="middle" fontSize="11" {...T}>
        テストステロン
      </text>
      <text x="180" y="120" textAnchor="middle" fontSize="11" {...T}>
        1939年、ルジチカも別に同じことをなしとげた
      </text>
    </svg>
  );
}

function HeymansQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>呼吸中枢は、体の状態をどうやって知る？</title>
      <ellipse
        cx="90"
        cy="70"
        rx="55"
        ry="40"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="90" y="66" textAnchor="middle" fontSize="11" {...T}>
        延髄の
      </text>
      <text x="90" y="82" textAnchor="middle" fontSize="11" {...T}>
        呼吸中枢
      </text>
      <line x1="150" y1="70" x2="220" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="220,64 232,70 220,76" fill={GRAY} />
      <rect
        x="240"
        y="50"
        width="90"
        height="40"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="285" y="75" textAnchor="middle" fontSize="11" {...T}>
        呼吸の筋肉
      </text>
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        体の状態をどう知る？
      </text>
    </svg>
  );
}

function HeymansSensor() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>首の頸動脈洞と、心臓の近くの大動脈に注目</title>
      <path
        d="M180 140 L180 90 Q180 70 160 60 L130 20"
        fill="none"
        stroke={RED}
        strokeWidth="6"
      />
      <path
        d="M180 90 Q180 70 200 60 L230 20"
        fill="none"
        stroke={RED}
        strokeWidth="6"
      />
      <circle
        cx="180"
        cy="88"
        r="9"
        fill="#FDE68A"
        stroke="#D97706"
        strokeWidth="2"
      />
      <text x="235" y="92" fontSize="11" {...T}>
        頸動脈洞のあたり
      </text>
      <path
        d="M100 150 Q100 120 140 118 L180 118"
        fill="none"
        stroke={RED}
        strokeWidth="6"
      />
      <circle
        cx="115"
        cy="124"
        r="9"
        fill="#FDE68A"
        stroke="#D97706"
        strokeWidth="2"
      />
      <text x="20" y="150" fontSize="11" {...T}>
        大動脈のあたり
      </text>
    </svg>
  );
}

function HeymansReflex() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>化学受容器が血液の成分をはかり、呼吸中枢へ知らせる</title>
      <rect
        x="20"
        y="50"
        width="100"
        height="40"
        rx="8"
        fill="#FDE68A"
        stroke="#D97706"
        strokeWidth="1.5"
      />
      <text x="70" y="75" textAnchor="middle" fontSize="11" {...T}>
        化学受容器
      </text>
      <line
        x1="125"
        y1="70"
        x2="185"
        y2="70"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <polygon points="185,64 197,70 185,76" fill={BLUE} />
      <rect
        x="200"
        y="50"
        width="70"
        height="40"
        rx="8"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="235" y="75" textAnchor="middle" fontSize="11" {...T}>
        呼吸中枢
      </text>
      <line x1="275" y1="70" x2="300" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="300,64 312,70 300,76" fill={GRAY} />
      <text x="335" y="75" textAnchor="middle" fontSize="11" {...T}>
        呼吸
      </text>
      <text x="70" y="115" textAnchor="middle" fontSize="10" {...T}>
        血液の成分をはかる
      </text>
    </svg>
  );
}

function DomagkQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>体の中の細菌をおさえる薬は作れる？</title>
      {[
        [60, 50],
        [90, 80],
        [120, 55],
        [75, 105],
        [110, 100],
      ].map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="10"
          ry="6"
          fill="#BBF7D0"
          stroke="#16A34A"
          strokeWidth="1.5"
        />
      ))}
      <text x="90" y="140" textAnchor="middle" fontSize="11" {...T}>
        病気を起こす細菌
      </text>
      <text
        x="260"
        y="75"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        おさえる薬は？
      </text>
    </svg>
  );
}

function DomagkDye() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>赤い染料プロントジルが細菌をおさえた</title>
      <rect
        x="40"
        y="35"
        width="40"
        height="70"
        rx="6"
        fill="#FECACA"
        stroke={RED}
        strokeWidth="2"
      />
      <rect x="40" y="65" width="40" height="40" rx="0" fill="#EF4444" />
      <text x="60" y="130" textAnchor="middle" fontSize="11" {...T}>
        赤い染料
      </text>
      <text x="60" y="146" textAnchor="middle" fontSize="11" {...T}>
        プロントジル
      </text>
      <line x1="95" y1="70" x2="170" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="170,64 182,70 170,76" fill={GRAY} />
      {[
        [220, 55],
        [250, 80],
        [280, 60],
        [240, 105],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse
            cx={x}
            cy={y}
            rx="10"
            ry="6"
            fill="#E5E7EB"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <line
            x1={x - 10}
            y1={y - 8}
            x2={x + 10}
            y2={y + 8}
            stroke={RED}
            strokeWidth="2"
          />
        </g>
      ))}
      <text x="250" y="140" textAnchor="middle" fontSize="11" {...T}>
        細菌をおさえる（1932年）
      </text>
    </svg>
  );
}

function DomagkSulfa() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>プロントジルからサルファ剤のなかまへ</title>
      <rect
        x="130"
        y="20"
        width="100"
        height="36"
        rx="8"
        fill="#FECACA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="180" y="43" textAnchor="middle" fontSize="11" {...T}>
        プロントジル
      </text>
      {[60, 180, 300].map((x) => (
        <g key={x}>
          <line
            x1="180"
            y1="56"
            x2={x}
            y2="95"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <rect
            x={x - 40}
            y="95"
            width="80"
            height="32"
            rx="8"
            fill="#DCE6FB"
            stroke={BLUE}
            strokeWidth="1.5"
          />
          <text x={x} y="116" textAnchor="middle" fontSize="11" {...T}>
            サルファ剤
          </text>
        </g>
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        多くのサルファ剤の土台になった
      </text>
    </svg>
  );
}

function SternQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子はとびとびの状態しかとれない？</title>
      {[40, 70, 100, 130].map((y) => (
        <line
          key={y}
          x1="60"
          y1={y}
          x2="160"
          y2={y}
          stroke={BLUE}
          strokeWidth="2"
        />
      ))}
      <text x="110" y="150" textAnchor="middle" fontSize="11" {...T}>
        とびとびの状態
      </text>
      <text
        x="270"
        y="80"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        実験で確かめられる？
      </text>
    </svg>
  );
}

function SternBeam() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子を細い流れ（分子線）にして飛ばす</title>
      <rect
        x="20"
        y="50"
        width="60"
        height="40"
        rx="6"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="50" y="75" textAnchor="middle" fontSize="10" {...T}>
        原子を出す
      </text>
      <rect x="110" y="40" width="6" height="25" fill={GRAY} />
      <rect x="110" y="75" width="6" height="25" fill={GRAY} />
      <text x="113" y="120" textAnchor="middle" fontSize="10" {...T}>
        細いすき間
      </text>
      {[130, 160, 190, 220, 250, 280].map((x) => (
        <circle key={x} cx={x} cy="70" r="4" fill={BLUE} />
      ))}
      <text x="230" y="50" textAnchor="middle" fontSize="11" {...T}>
        細い流れ（分子線）
      </text>
    </svg>
  );
}

function SternSplit() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>銀の原子の流れが、磁場の中で2本に分かれた</title>
      <line
        x1="20"
        y1="80"
        x2="120"
        y2="80"
        stroke={BLUE}
        strokeWidth="2.5"
        strokeDasharray="6 4"
      />
      <polygon
        points="130,40 190,40 175,70 145,70"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <rect
        x="135"
        y="95"
        width="50"
        height="25"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="160" y="140" textAnchor="middle" fontSize="10" {...T}>
        磁石
      </text>
      <line
        x1="120"
        y1="80"
        x2="300"
        y2="50"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <line
        x1="120"
        y1="80"
        x2="300"
        y2="110"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <rect
        x="300"
        y="30"
        width="12"
        height="100"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1"
      />
      <rect x="300" y="45" width="12" height="10" fill={RED} />
      <rect x="300" y="105" width="12" height="10" fill={RED} />
      <text x="240" y="150" textAnchor="middle" fontSize="11" {...T}>
        2本に分かれた（1922年）
      </text>
    </svg>
  );
}

function DamQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>出血がなかなか止まらない。何が足りない？</title>
      <path
        d="M90 30 C70 60 60 80 60 95 a30 30 0 0 0 60 0 C120 80 110 60 90 30 Z"
        fill="#FECACA"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="90" y="140" textAnchor="middle" fontSize="11" {...T}>
        血がなかなか止まらない
      </text>
      <text
        x="260"
        y="80"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        何が足りない？
      </text>
    </svg>
  );
}

function DamSeed() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>麻の実に、血が固まるのに必要な物質がある</title>
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx={50 + (i % 3) * 22}
          cy={60 + Math.floor(i / 3) * 22}
          rx="9"
          ry="6"
          fill="#D6C29A"
          stroke="#92400E"
          strokeWidth="1.2"
        />
      ))}
      <text x="72" y="125" textAnchor="middle" fontSize="11" {...T}>
        麻の実
      </text>
      <line x1="130" y1="70" x2="190" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="190,64 202,70 190,76" fill={GRAY} />
      <rect
        x="210"
        y="45"
        width="120"
        height="50"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="270" y="66" textAnchor="middle" fontSize="12" {...T}>
        ビタミンK
      </text>
      <text x="270" y="84" textAnchor="middle" fontSize="10" {...T}>
        血が固まるのに必要
      </text>
    </svg>
  );
}

function DamClot() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ビタミンKがあると、血が固まって出血が止まる</title>
      <rect
        x="40"
        y="60"
        width="110"
        height="20"
        rx="10"
        fill="#FECACA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="95" y="110" textAnchor="middle" fontSize="11" {...T}>
        ビタミンKが足りない
      </text>
      <circle cx="150" cy="70" r="6" fill={RED} />
      <circle cx="160" cy="82" r="5" fill={RED} />
      <rect
        x="210"
        y="60"
        width="110"
        height="20"
        rx="10"
        fill="#FECACA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <rect x="312" y="58" width="16" height="24" rx="4" fill="#7F1D1D" />
      <text x="265" y="110" textAnchor="middle" fontSize="11" {...T}>
        ビタミンKがある（固まる）
      </text>
    </svg>
  );
}

function DoisyQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ビタミンKは、どんな化学物質？</title>
      <rect
        x="40"
        y="45"
        width="120"
        height="50"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="100" y="75" textAnchor="middle" fontSize="12" {...T}>
        ビタミンK
      </text>
      <text
        x="260"
        y="75"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        どんな形？
      </text>
    </svg>
  );
}

function DoisyK1k2() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>アルファルファのK1と、魚粉のK2</title>
      <rect
        x="30"
        y="40"
        width="130"
        height="60"
        rx="8"
        fill="#DCFCE7"
        stroke="#16A34A"
        strokeWidth="1.5"
      />
      <text x="95" y="65" textAnchor="middle" fontSize="12" {...T}>
        K1
      </text>
      <text x="95" y="85" textAnchor="middle" fontSize="10" {...T}>
        アルファルファから
      </text>
      <rect
        x="200"
        y="40"
        width="130"
        height="60"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="265" y="65" textAnchor="middle" fontSize="12" {...T}>
        K2
      </text>
      <text x="265" y="85" textAnchor="middle" fontSize="10" {...T}>
        魚粉から
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        同じようにはたらくが、構造が少しちがう
      </text>
    </svg>
  );
}

function DoisySynthesis() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>構造がわかり、人の手で作れるように</title>
      <rect
        x="30"
        y="45"
        width="120"
        height="50"
        rx="8"
        fill="#FBE3DA"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="90" y="66" textAnchor="middle" fontSize="11" {...T}>
        純粋にとり出して
      </text>
      <text x="90" y="82" textAnchor="middle" fontSize="11" {...T}>
        構造を決める
      </text>
      <line x1="155" y1="70" x2="200" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="200,64 212,70 200,76" fill={GRAY} />
      <rect
        x="217"
        y="45"
        width="120"
        height="50"
        rx="8"
        fill="#DCE6FB"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="277" y="66" textAnchor="middle" fontSize="11" {...T}>
        人の手で
      </text>
      <text x="277" y="82" textAnchor="middle" fontSize="11" {...T}>
        作れるように
      </text>
    </svg>
  );
}

function HevesyQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>元素は体や植物の中をどう動く？</title>
      <path d="M90 140 L90 60" stroke="#16A34A" strokeWidth="4" />
      <ellipse
        cx="70"
        cy="60"
        rx="22"
        ry="10"
        fill="#BBF7D0"
        stroke="#16A34A"
        strokeWidth="1.5"
      />
      <ellipse
        cx="112"
        cy="45"
        rx="22"
        ry="10"
        fill="#BBF7D0"
        stroke="#16A34A"
        strokeWidth="1.5"
      />
      {[130, 110, 90].map((y) => (
        <circle key={y} cx="90" cy={y} r="4" fill={GRAY} />
      ))}
      <text
        x="240"
        y="80"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        どう動く？
      </text>
    </svg>
  );
}

function HevesyMark() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>放射線を出す同位体で、目じるしをつける</title>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={50 + (i % 3) * 30}
          cy={55 + Math.floor(i / 3) * 30}
          r="10"
          fill="#E5E7EB"
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <text x="80" y="125" textAnchor="middle" fontSize="11" {...T}>
        ふつうの鉛
      </text>
      <line x1="150" y1="70" x2="200" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="200,64 212,70 200,76" fill={GRAY} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={240 + (i % 3) * 30}
          cy={55 + Math.floor(i / 3) * 30}
          r="10"
          fill={i === 1 || i === 3 ? "#FDE68A" : "#E5E7EB"}
          stroke={i === 1 || i === 3 ? "#D97706" : GRAY}
          strokeWidth="1.5"
        />
      ))}
      <text x="270" y="125" textAnchor="middle" fontSize="11" {...T}>
        目じるしの入った鉛
      </text>
    </svg>
  );
}

function HevesyTrace() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>目じるしを追って、物質の動きがわかる</title>
      <path d="M60 140 L60 40" stroke="#16A34A" strokeWidth="4" />
      <ellipse
        cx="40"
        cy="45"
        rx="20"
        ry="9"
        fill="#BBF7D0"
        stroke="#16A34A"
        strokeWidth="1.5"
      />
      <ellipse
        cx="80"
        cy="35"
        rx="20"
        ry="9"
        fill="#BBF7D0"
        stroke="#16A34A"
        strokeWidth="1.5"
      />
      {[130, 105, 80, 55].map((y) => (
        <circle
          key={y}
          cx="60"
          cy={y}
          r="5"
          fill="#FDE68A"
          stroke="#D97706"
          strokeWidth="1.5"
        />
      ))}
      <text x="230" y="70" textAnchor="middle" fontSize="11" {...T}>
        目じるしを追いかけると
      </text>
      <text x="230" y="90" textAnchor="middle" fontSize="11" {...T}>
        物質の動きがわかる（1923年〜）
      </text>
    </svg>
  );
}

function ErlangerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>神経は細い線維のたば。1本1本は同じ？</title>
      <ellipse
        cx="100"
        cy="75"
        rx="60"
        ry="45"
        fill="#FEF3C7"
        stroke="#D97706"
        strokeWidth="1.5"
      />
      {[
        [80, 60, 8],
        [110, 55, 5],
        [95, 85, 10],
        [125, 85, 4],
        [70, 90, 3],
        [120, 70, 6],
      ].map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="#FDE68A"
          stroke="#D97706"
          strokeWidth="1"
        />
      ))}
      <text x="100" y="140" textAnchor="middle" fontSize="11" {...T}>
        神経の線維のたば（断面）
      </text>
      <text
        x="260"
        y="80"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        みな同じ？
      </text>
    </svg>
  );
}

function ErlangerScope() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>オシログラフで神経の電気の信号を見る</title>
      <rect
        x="180"
        y="25"
        width="150"
        height="100"
        rx="8"
        fill="#111827"
        stroke={GRAY}
        strokeWidth="2"
      />
      <polyline
        points="190,85 220,85 230,45 240,105 250,85 320,85"
        fill="none"
        stroke="#34D399"
        strokeWidth="2"
      />
      <text x="255" y="145" textAnchor="middle" fontSize="11" {...T}>
        オシログラフの画面
      </text>
      <line x1="30" y1="75" x2="150" y2="75" stroke="#D97706" strokeWidth="4" />
      <text x="90" y="105" textAnchor="middle" fontSize="11" {...T}>
        神経
      </text>
      <line
        x1="150"
        y1="75"
        x2="180"
        y2="75"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

function ErlangerSpeed() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>太い線維ほど信号を速く伝える</title>
      <line
        x1="30"
        y1="50"
        x2="300"
        y2="50"
        stroke="#D97706"
        strokeWidth="10"
      />
      <circle cx="260" cy="50" r="8" fill={RED} />
      <text x="320" y="55" fontSize="11" {...T}>
        速い
      </text>
      <line
        x1="30"
        y1="105"
        x2="300"
        y2="105"
        stroke="#D97706"
        strokeWidth="3"
      />
      <circle cx="120" cy="105" r="8" fill={RED} />
      <text x="320" y="110" fontSize="11" {...T}>
        おそい
      </text>
      <text x="30" y="35" fontSize="11" {...T}>
        太い線維
      </text>
      <text x="30" y="90" fontSize="11" {...T}>
        細い線維
      </text>
    </svg>
  );
}

function GasserQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>神経の電気の記録は、なぜ複雑な形になる？</title>
      <rect
        x="30"
        y="30"
        width="170"
        height="90"
        rx="8"
        fill="#111827"
        stroke={GRAY}
        strokeWidth="2"
      />
      <polyline
        points="40,95 60,95 70,50 80,80 95,60 110,85 125,70 140,90 160,80 190,95"
        fill="none"
        stroke="#34D399"
        strokeWidth="2"
      />
      <text x="115" y="140" textAnchor="middle" fontSize="11" {...T}>
        神経の電気の記録
      </text>
      <text
        x="280"
        y="80"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        なぜ複雑？
      </text>
    </svg>
  );
}

function GasserGroups() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>太さのちがう線維のグループ</title>
      {[
        [25, 10],
        [55, 6],
        [85, 3],
      ].map(([y, w]) => (
        <line
          key={y}
          x1="30"
          y1={y + 10}
          x2="330"
          y2={y + 10}
          stroke="#D97706"
          strokeWidth={w}
        />
      ))}
      <text x="30" y="135" fontSize="11" {...T}>
        太い・中くらい・細い線維が、いっしょにたばになっている
      </text>
    </svg>
  );
}

function GasserArrive() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>グループごとに信号のとどく時間がずれる</title>
      <line
        x1="30"
        y1="110"
        x2="330"
        y2="110"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="330" y="128" textAnchor="end" fontSize="10" {...T}>
        時間 →
      </text>
      <path
        d="M50 110 Q70 40 90 110"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="70" y="35" textAnchor="middle" fontSize="10" {...T}>
        太い（速い）
      </text>
      <path
        d="M130 110 Q155 60 180 110"
        fill="none"
        stroke="#D97706"
        strokeWidth="2"
      />
      <text x="155" y="55" textAnchor="middle" fontSize="10" {...T}>
        中くらい
      </text>
      <path
        d="M230 110 Q265 80 300 110"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="265" y="75" textAnchor="middle" fontSize="10" {...T}>
        細い（おそい）
      </text>
    </svg>
  );
}

function PauliQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>たくさんの電子は、どう軌道に入っている？</title>
      <circle cx="100" cy="80" r="8" fill={RED} />
      {[25, 45, 65].map((r) => (
        <circle
          key={r}
          cx="100"
          cy="80"
          r={r}
          fill="none"
          stroke={GRAY}
          strokeWidth="1.2"
        />
      ))}
      {[
        [125, 80],
        [100, 35],
        [55, 95],
        [150, 60],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={BLUE} />
      ))}
      <text
        x="260"
        y="85"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        どう入っている？
      </text>
    </svg>
  );
}

function PauliSeats() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>同じ状態（同じ組の量子数）に、2つの電子は入れない</title>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={40 + i * 100}
            y="50"
            width="70"
            height="40"
            rx="6"
            fill="#F3F4F6"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <circle cx={75 + i * 100} cy="70" r="8" fill={BLUE} />
        </g>
      ))}
      <circle
        cx="95"
        cy="70"
        r="8"
        fill="#FECACA"
        stroke={RED}
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <line x1="88" y1="63" x2="102" y2="77" stroke={RED} strokeWidth="2" />
      <text x="180" y="125" textAnchor="middle" fontSize="11" {...T}>
        1つの状態に入れる電子は1つだけ（排他原理）
      </text>
    </svg>
  );
}

function PauliNucleus() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>陽子や中性子にもあてはまる</title>
      {[
        [160, 65, RED],
        [180, 60, GRAY],
        [170, 80, RED],
        [190, 78, GRAY],
        [178, 95, RED],
        [198, 92, GRAY],
      ].map(([x, y, c], i) => (
        <circle
          key={i}
          cx={x as number}
          cy={y as number}
          r="10"
          fill={c as string}
          opacity="0.8"
        />
      ))}
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        原子核の中の陽子・中性子にもあてはまる
      </text>
    </svg>
  );
}

function VirtanenQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>夏の牧草の栄養を、冬までどう守る？</title>
      <rect
        x="30"
        y="40"
        width="110"
        height="80"
        rx="8"
        fill="#ECFDF5"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      {[50, 70, 90, 110, 130].map((x) => (
        <path
          key={x}
          d={`M${x - 10} 110 Q${x - 6} 80 ${x - 12} 60`}
          fill="none"
          stroke={GREEN}
          strokeWidth="3"
        />
      ))}
      <text x="85" y="140" textAnchor="middle" fontSize="12" {...T}>
        夏の牧草
      </text>
      <rect
        x="220"
        y="40"
        width="110"
        height="80"
        rx="8"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      {[
        [245, 60],
        [290, 55],
        [265, 90],
        [310, 95],
      ].map(([x, y], i) => (
        <text key={i} x={x} y={y} fontSize="16" fill={BLUE}>
          ＊
        </text>
      ))}
      <text x="275" y="140" textAnchor="middle" fontSize="12" {...T}>
        冬
      </text>
      <line
        x1="150"
        y1="80"
        x2="208"
        y2="80"
        stroke={GRAY}
        strokeWidth="2"
        markerEnd="url(#varr)"
      />
      <defs>
        <marker
          id="varr"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0 0 L8 4 L0 8 z" fill={GRAY} />
        </marker>
      </defs>
      <text
        x="180"
        y="30"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        栄養は守れる？
      </text>
    </svg>
  );
}

function VirtanenAcid() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酸を加えて、牧草の中の変化をおさえる</title>
      <rect
        x="120"
        y="45"
        width="120"
        height="85"
        rx="6"
        fill="#ECFDF5"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      {[145, 170, 195, 220].map((x) => (
        <path
          key={x}
          d={`M${x - 8} 122 Q${x - 4} 95 ${x - 10} 70`}
          fill="none"
          stroke={GREEN}
          strokeWidth="3"
        />
      ))}
      <path
        d="M60 40 L80 40 L80 70 L95 95 L45 95 L60 70 Z"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="70" y="115" textAnchor="middle" fontSize="11" {...T}>
        塩酸・硫酸
      </text>
      <line x1="98" y1="80" x2="115" y2="80" stroke={GRAY} strokeWidth="2" />
      <text x="300" y="75" textAnchor="middle" fontSize="11" {...T}>
        タンパク質
      </text>
      <text x="300" y="95" textAnchor="middle" fontSize="11" {...T}>
        ビタミン
      </text>
      <text
        x="300"
        y="115"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        のこる
      </text>
      <text
        x="180"
        y="25"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        AIV法（1932年）
      </text>
    </svg>
  );
}

function VirtanenMilk() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>保存した牧草で、一年じゅう栄養のある牛乳</title>
      {["春", "夏", "秋", "冬"].map((m, i) => (
        <g key={m}>
          <rect
            x={30 + i * 80}
            y="50"
            width="60"
            height="60"
            rx="8"
            fill="#F3F4F6"
            stroke={GRAY}
            strokeWidth="1.2"
          />
          <path
            d={`M${50 + i * 80} 62 L${70 + i * 80} 62 L${72 + i * 80} 100 L${48 + i * 80} 100 Z`}
            fill="#FFFFFF"
            stroke={BLUE}
            strokeWidth="1.5"
          />
          <text
            x={60 + i * 80}
            y="130"
            textAnchor="middle"
            fontSize="12"
            {...T}
          >
            {m}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="30"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        冬でも栄養のある牛乳
      </text>
    </svg>
  );
}

function ChainQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ペニシリンはこわれやすく、純粋にとり出せなかった</title>
      <path
        d="M150 40 L210 40 L210 70 L235 120 L125 120 L150 70 Z"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      {[
        [160, 105],
        [185, 95],
        [200, 110],
        [172, 85],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? GRAY : YEL} />
      ))}
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        ほかの物質とまざったまま
      </text>
      <text
        x="180"
        y="25"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        こわれやすい
      </text>
    </svg>
  );
}

function ChainPurify() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>まざった液から、ペニシリンだけをとり出す</title>
      <path
        d="M40 50 L80 50 L80 70 L95 110 L25 110 L40 70 Z"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      {[
        [50, 100],
        [65, 95],
        [72, 103],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={i ? GRAY : YEL} />
      ))}
      <line
        x1="105"
        y1="80"
        x2="245"
        y2="80"
        stroke={GRAY}
        strokeWidth="2"
        markerEnd="url(#carr)"
      />
      <defs>
        <marker
          id="carr"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0 0 L8 4 L0 8 z" fill={GRAY} />
        </marker>
      </defs>
      <text x="175" y="70" textAnchor="middle" fontSize="11" {...T}>
        調べなおす（1939年〜）
      </text>
      <path
        d="M270 50 L310 50 L310 70 L325 110 L255 110 L270 70 Z"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <circle cx="290" cy="100" r="5" fill={BLUE} />
      <text
        x="290"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        純粋なペニシリン
      </text>
    </svg>
  );
}

function ChainMedicine() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>くすりとして、多くの量をつくれるように</title>
      <circle
        cx="70"
        cy="80"
        r="22"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="70"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        少し
      </text>
      <line x1="105" y1="80" x2="165" y2="80" stroke={GRAY} strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={190 + (i % 3) * 45}
          y={50 + Math.floor(i / 3) * 40}
          width="32"
          height="30"
          rx="5"
          fill="#EFF6FF"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      <text x="250" y="145" textAnchor="middle" fontSize="11" {...T}>
        多くの量をつくれるように
      </text>
      <text
        x="180"
        y="30"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={GREEN}
      >
        感染症をなおすはたらき
      </text>
    </svg>
  );
}

function FloreyQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ペニシリンは本当にくすりになる？</title>
      <circle
        cx="110"
        cy="85"
        r="40"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="110" y="90" textAnchor="middle" fontSize="12" {...T}>
        ペニシリン
      </text>
      <text
        x="200"
        y="95"
        textAnchor="middle"
        fontSize="28"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <rect
        x="235"
        y="60"
        width="80"
        height="50"
        rx="10"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="275" y="90" textAnchor="middle" fontSize="12" {...T}>
        くすり
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        こわれやすく、純粋につくるのがむずかしい
      </text>
    </svg>
  );
}

function FloreyTeam() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>フローリーとチェインが、科学者のチームをひきいる</title>
      {[0, 1].map((i) => (
        <g key={i}>
          <circle cx={140 + i * 80} cy="50" r="14" fill={i ? GREEN : BLUE} />
          <rect
            x={126 + i * 80}
            y="66"
            width="28"
            height="22"
            rx="6"
            fill={i ? GREEN : BLUE}
          />
        </g>
      ))}
      <text x="140" y="105" textAnchor="middle" fontSize="11" {...T}>
        フローリー
      </text>
      <text x="220" y="105" textAnchor="middle" fontSize="11" {...T}>
        チェイン
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={100 + i * 40} cy="130" r="9" fill={GRAY} />
      ))}
      <text
        x="180"
        y="22"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1939年 チームをひきいる
      </text>
    </svg>
  );
}

function FloreyMedicine() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ペニシリンが、体の中で細菌をたおす</title>
      <rect
        x="60"
        y="35"
        width="240"
        height="95"
        rx="40"
        fill="#FFF7ED"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      {[
        [110, 70],
        [140, 100],
        [200, 65],
        [240, 95],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse
            cx={x}
            cy={y}
            rx="10"
            ry="6"
            fill={i < 2 ? "#FECACA" : RED}
          />
          {i < 2 && (
            <line
              x1={x - 10}
              y1={y - 8}
              x2={x + 10}
              y2={y + 8}
              stroke={RED}
              strokeWidth="2"
            />
          )}
        </g>
      ))}
      <circle cx="170" cy="85" r="8" fill={YEL} />
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        1940年の報告：体の中で細菌をたおすくすり
      </text>
    </svg>
  );
}

function BridgmanQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>高い圧力をかけると、装置がこわれてしまう</title>
      <rect
        x="130"
        y="40"
        width="100"
        height="80"
        rx="8"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      <path
        d="M180 40 L172 60 L186 75 L176 95"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      {[
        [110, 80, -1],
        [250, 80, 1],
      ].map(([x, y, d], i) => (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={x + d * 30}
          y2={y}
          stroke={RED}
          strokeWidth="2"
        />
      ))}
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        すき間から、もれる・こわれる
      </text>
      <text
        x="180"
        y="25"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        どうすれば高い圧力に？
      </text>
    </svg>
  );
}

function BridgmanSeal() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>すき間をふさぐしかけと、外からのささえ</title>
      <rect
        x="120"
        y="35"
        width="120"
        height="90"
        rx="6"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <rect x="150" y="20" width="60" height="22" rx="4" fill={YEL} />
      <text x="180" y="35" textAnchor="middle" fontSize="10" {...T}>
        ふた
      </text>
      <rect x="146" y="42" width="68" height="6" fill={GREEN} />
      <text
        x="290"
        y="48"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        すき間をふさぐ
      </text>
      <rect x="108" y="30" width="8" height="100" fill={GRAY} />
      <rect x="244" y="30" width="8" height="100" fill={GRAY} />
      <text x="60" y="85" textAnchor="middle" fontSize="11" {...T}>
        外からささえる
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        もれをなくして、もっと高い圧力へ
      </text>
    </svg>
  );
}

function BridgmanPressure() {
  const bars = [
    { label: "大気", h: 6 },
    { label: "10万気圧", h: 100 },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>大気の10万倍までの圧力で、100をこえる物質を調べた</title>
      {bars.map((b, i) => (
        <g key={b.label}>
          <rect
            x={70 + i * 90}
            y={130 - b.h}
            width="50"
            height={b.h}
            fill={i ? BLUE : GRAY}
          />
          <text
            x={95 + i * 90}
            y="148"
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {b.label}
          </text>
        </g>
      ))}
      <text
        x="290"
        y="70"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        100をこえる
      </text>
      <text
        x="290"
        y="90"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        物質を調べた
      </text>
      <text x="150" y="22" textAnchor="middle" fontSize="10" {...T}>
        （棒の長さは目安）
      </text>
    </svg>
  );
}

function SumnerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵素だけを、純粋にとり出せるか？</title>
      <circle
        cx="110"
        cy="85"
        r="50"
        fill="#ECFDF5"
        stroke={GREEN}
        strokeWidth="1.5"
      />
      {[
        [90, 70],
        [120, 60],
        [100, 105],
        [135, 95],
        [80, 92],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={i === 2 ? RED : GRAY} />
      ))}
      <text x="110" y="150" textAnchor="middle" fontSize="11" {...T}>
        細胞の中（赤が酵素）
      </text>
      <text
        x="260"
        y="80"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        酵素だけを
      </text>
      <text
        x="260"
        y="100"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        とり出せる？
      </text>
    </svg>
  );
}

function SumnerUrease() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ウレアーゼは、尿素をアンモニアと二酸化炭素に分ける</title>
      <rect
        x="20"
        y="60"
        width="80"
        height="40"
        rx="8"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="60" y="85" textAnchor="middle" fontSize="12" {...T}>
        尿素
      </text>
      <line x1="105" y1="80" x2="185" y2="80" stroke={GRAY} strokeWidth="2" />
      <circle cx="145" cy="80" r="16" fill={RED} />
      <text
        x="145"
        y="118"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ウレアーゼ
      </text>
      <rect
        x="200"
        y="35"
        width="130"
        height="34"
        rx="8"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="265" y="57" textAnchor="middle" fontSize="12" {...T}>
        アンモニア
      </text>
      <rect
        x="200"
        y="92"
        width="130"
        height="34"
        rx="8"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="265" y="114" textAnchor="middle" fontSize="12" {...T}>
        二酸化炭素
      </text>
    </svg>
  );
}

function SumnerCrystal() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>豆から酵素の結晶をとり出した（1926年）</title>
      <ellipse
        cx="80"
        cy="85"
        rx="40"
        ry="26"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="80" y="130" textAnchor="middle" fontSize="11" {...T}>
        ある種類の豆
      </text>
      <line x1="130" y1="85" x2="200" y2="85" stroke={GRAY} strokeWidth="2" />
      {[
        [240, 70],
        [270, 95],
        [300, 65],
      ].map(([x, y], i) => (
        <polygon
          key={i}
          points={`${x},${y - 18} ${x + 14},${y} ${x},${y + 18} ${x - 14},${y}`}
          fill="#EFF6FF"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      <text
        x="270"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        結晶＝タンパク質
      </text>
      <text
        x="180"
        y="25"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1926年
      </text>
    </svg>
  );
}

function NorthropQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ウレアーゼのほかの酵素も、結晶にできる？</title>
      <polygon
        points="80,50 100,80 80,110 60,80"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="80" y="135" textAnchor="middle" fontSize="11" {...T}>
        ウレアーゼ（サムナー）
      </text>
      {[200, 250, 300].map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy="80"
            r="18"
            fill="#F3F4F6"
            stroke={GRAY}
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text
            x={x}
            y="86"
            textAnchor="middle"
            fontSize="16"
            fontWeight="900"
            fill={RED}
          >
            ？
          </text>
        </g>
      ))}
      <text x="250" y="135" textAnchor="middle" fontSize="11" {...T}>
        ほかの酵素は？
      </text>
    </svg>
  );
}

function NorthropPepsin() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>消化の酵素ペプシンを結晶にした（1929年）</title>
      <path
        d="M60 50 L100 50 L100 75 L115 115 L45 115 L60 75 Z"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="80" y="138" textAnchor="middle" fontSize="11" {...T}>
        とり出す前
      </text>
      <line x1="130" y1="85" x2="200" y2="85" stroke={GRAY} strokeWidth="2" />
      <polygon
        points="260,55 285,85 260,115 235,85"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="260"
        y="138"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        ペプシンの結晶
      </text>
      <text
        x="180"
        y="28"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1929年
      </text>
    </svg>
  );
}

function NorthropEnzymes() {
  const names = ["ペプシン", "トリプシン", "キモトリプシン"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>同じ方法で、ほかの消化の酵素も結晶に。どれもタンパク質</title>
      {names.map((n, i) => (
        <g key={n}>
          <polygon
            points={`${70 + i * 110},45 ${92 + i * 110},75 ${70 + i * 110},105 ${48 + i * 110},75`}
            fill="#EFF6FF"
            stroke={BLUE}
            strokeWidth="1.5"
          />
          <text
            x={70 + i * 110}
            y="125"
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {n}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={GREEN}
      >
        どれもタンパク質
      </text>
    </svg>
  );
}

function StanleyQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ウイルスは、けんび鏡でも見えないほど小さい</title>
      <circle
        cx="110"
        cy="80"
        r="50"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      <text x="110" y="85" textAnchor="middle" fontSize="11" {...T}>
        見えない…
      </text>
      <line x1="145" y1="115" x2="175" y2="145" stroke={GRAY} strokeWidth="6" />
      <text
        x="260"
        y="75"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        ウイルスは
      </text>
      <text
        x="260"
        y="95"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        何でできている？
      </text>
    </svg>
  );
}

function StanleyLeaves() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>病気になったタバコの葉をたくさん集める</title>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse
            cx={60 + i * 60}
            cy="80"
            rx="24"
            ry="40"
            fill="#ECFDF5"
            stroke={GREEN}
            strokeWidth="1.5"
          />
          {[
            [-8, -15],
            [6, 0],
            [-4, 18],
          ].map(([dx, dy], j) => (
            <circle
              key={j}
              cx={60 + i * 60 + dx}
              cy={80 + dy}
              r="5"
              fill={YEL}
              opacity="0.8"
            />
          ))}
        </g>
      ))}
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        病気になったタバコの葉
      </text>
    </svg>
  );
}

function StanleyCrystal() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ウイルスを結晶にした。中身はタンパク質とRNA</title>
      {[
        [80, 60],
        [110, 90],
        [60, 100],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x - 6}
          y={y - 22}
          width="12"
          height="44"
          rx="2"
          fill="#EFF6FF"
          stroke={BLUE}
          strokeWidth="1.5"
          transform={`rotate(${i * 25 - 20} ${x} ${y})`}
        />
      ))}
      <text
        x="85"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        結晶（1935年）
      </text>
      <line x1="150" y1="80" x2="200" y2="80" stroke={GRAY} strokeWidth="2" />
      <rect
        x="215"
        y="45"
        width="120"
        height="30"
        rx="6"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="275" y="65" textAnchor="middle" fontSize="12" {...T}>
        タンパク質
      </text>
      <rect
        x="215"
        y="88"
        width="120"
        height="30"
        rx="6"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="275" y="108" textAnchor="middle" fontSize="12" {...T}>
        RNA
      </text>
    </svg>
  );
}

function MullerFly({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx="12" ry="7" fill={c} />
      <ellipse cx={x - 4} cy={y - 8} rx="7" ry="4" fill="#E5E7EB" />
      <ellipse cx={x + 4} cy={y - 8} rx="7" ry="4" fill="#E5E7EB" />
      <circle cx={x + 12} cy={y} r="4" fill={RED} />
    </g>
  );
}

function MullerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>突然変異は、何によって起こる？</title>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <MullerFly
          key={i}
          x={50 + (i % 3) * 60}
          y={60 + Math.floor(i / 3) * 50}
          c={i === 4 ? YEL : GRAY}
        />
      ))}
      <text x="110" y="150" textAnchor="middle" fontSize="11" {...T}>
        黄色が突然変異
      </text>
      <text
        x="280"
        y="85"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        何で起こる？
      </text>
    </svg>
  );
}

function MullerXray() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ショウジョウバエにX線をあてる</title>
      <rect
        x="30"
        y="55"
        width="70"
        height="50"
        rx="6"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="65"
        y="85"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        X線
      </text>
      {[65, 80, 95].map((y) => (
        <line
          key={y}
          x1="105"
          y1={y}
          x2="215"
          y2={y}
          stroke={BLUE}
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
      ))}
      <MullerFly x={260} y={80} c={GRAY} />
      <text x="260" y="125" textAnchor="middle" fontSize="11" {...T}>
        ショウジョウバエ
      </text>
    </svg>
  );
}

function MullerDose() {
  const bars = [
    { label: "少ない", h: 25 },
    { label: "中くらい", h: 55 },
    { label: "多い", h: 95 },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>X線の量が多いほど、突然変異も多い</title>
      {bars.map((b, i) => (
        <g key={b.label}>
          <rect
            x={70 + i * 80}
            y={125 - b.h}
            width="45"
            height={b.h}
            fill={YEL}
          />
          <text
            x={92 + i * 80}
            y="143"
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {b.label}
          </text>
        </g>
      ))}
      <text x="180" y="20" textAnchor="middle" fontSize="11" {...T}>
        X線の量と、突然変異の数（棒の長さは目安）
      </text>
    </svg>
  );
}

function AppletonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電波が、地球の丸みにそって遠くまで届く？</title>
      <path
        d="M20 150 Q180 90 340 150"
        fill="#ECFDF5"
        stroke={GREEN}
        strokeWidth="2"
      />
      <rect x="40" y="110" width="8" height="25" fill={GRAY} />
      <rect x="312" y="110" width="8" height="25" fill={GRAY} />
      <path
        d="M44 110 Q180 20 316 110"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={RED}
      >
        なぜ届く？
      </text>
      <text x="44" y="100" textAnchor="middle" fontSize="10" {...T}>
        送る
      </text>
      <text x="316" y="100" textAnchor="middle" fontSize="10" {...T}>
        受ける
      </text>
    </svg>
  );
}

function AppletonReflect() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>空の高いところの層で、電波がはね返る</title>
      <rect x="20" y="25" width="320" height="22" fill="#FEF3C7" />
      <text x="180" y="41" textAnchor="middle" fontSize="11" {...T}>
        電子がはなれた層（電離層）
      </text>
      <line x1="20" y1="140" x2="340" y2="140" stroke={GREEN} strokeWidth="3" />
      <polyline
        points="60,140 180,47 300,140"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <line
        x1="60"
        y1="140"
        x2="300"
        y2="140"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="180" y="132" textAnchor="middle" fontSize="10" fill={RED}>
        地面ぞいの電波
      </text>
      <text x="180" y="100" textAnchor="middle" fontSize="10" fill={BLUE}>
        空ではね返る電波
      </text>
    </svg>
  );
}

function AppletonLayers() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2つの層の高さ（60マイルと150マイル）</title>
      <line x1="60" y1="145" x2="300" y2="145" stroke={GREEN} strokeWidth="3" />
      <text x="320" y="149" fontSize="10" {...T}>
        地上
      </text>
      <rect x="60" y="95" width="240" height="12" fill="#FEF3C7" />
      <text x="180" y="91" textAnchor="middle" fontSize="11" {...T}>
        電離層 約97km（1924年）
      </text>
      <rect x="60" y="30" width="240" height="12" fill="#DBEAFE" />
      <text
        x="180"
        y="26"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        アップルトン層 約241km
      </text>
    </svg>
  );
}

function RobinsonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>植物は、どうやってアルカロイドをつくる？</title>
      <line x1="90" y1="140" x2="90" y2="60" stroke={GREEN} strokeWidth="4" />
      <ellipse cx="70" cy="80" rx="20" ry="10" fill={GREEN} />
      <ellipse cx="110" cy="65" rx="20" ry="10" fill={GREEN} />
      <circle cx="90" cy="50" r="12" fill="#FBCFE8" />
      <text x="90" y="155" textAnchor="middle" fontSize="11" {...T}>
        植物
      </text>
      <line x1="130" y1="90" x2="190" y2="90" stroke={GRAY} strokeWidth="2" />
      <rect
        x="200"
        y="70"
        width="120"
        height="40"
        rx="8"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="260" y="95" textAnchor="middle" fontSize="12" {...T}>
        アルカロイド
      </text>
      <text
        x="160"
        y="80"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
    </svg>
  );
}

function RobinsonAmino() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>アミノ酸が、アルカロイドづくりに大切な役わり</title>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={60 + i * 35}
          cy="80"
          r="14"
          fill="#FEF3C7"
          stroke={YEL}
          strokeWidth="1.5"
        />
      ))}
      <text x="95" y="120" textAnchor="middle" fontSize="11" {...T}>
        アミノ酸
      </text>
      <line x1="150" y1="80" x2="210" y2="80" stroke={GRAY} strokeWidth="2" />
      <rect
        x="220"
        y="60"
        width="110"
        height="40"
        rx="8"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="275" y="85" textAnchor="middle" fontSize="12" {...T}>
        アルカロイド
      </text>
      <text
        x="180"
        y="30"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={GREEN}
      >
        植物の中で
      </text>
    </svg>
  );
}

function RobinsonSynthesis() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>3つのかんたんな分子から、アルカロイドを組み立てる（1917年）</title>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x="30"
          y={30 + i * 38}
          width="70"
          height="28"
          rx="6"
          fill="#F3F4F6"
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <text x="65" y="150" textAnchor="middle" fontSize="11" {...T}>
        かんたんな分子 3つ
      </text>
      <line x1="110" y1="80" x2="200" y2="80" stroke={GRAY} strokeWidth="2" />
      <polygon
        points="260,40 300,60 300,100 260,120 220,100 220,60"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="260"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        アルカロイド
      </text>
      <text
        x="155"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        1917年
      </text>
    </svg>
  );
}

function CcoriQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>糖を使う？たくわえる？</title>
      <circle
        cx="180"
        cy="80"
        r="26"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="180" y="85" textAnchor="middle" fontSize="12" {...T}>
        糖
      </text>
      <line x1="150" y1="75" x2="90" y2="50" stroke={GRAY} strokeWidth="2" />
      <line x1="210" y1="75" x2="270" y2="50" stroke={GRAY} strokeWidth="2" />
      <text
        x="70"
        y="45"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        使う
      </text>
      <text
        x="290"
        y="45"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        たくわえる
      </text>
      <text x="290" y="62" textAnchor="middle" fontSize="10" {...T}>
        （グリコーゲン）
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        どんな道すじ？
      </text>
    </svg>
  );
}

function CcoriCycle() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コリ回路：筋肉と肝臓のあいだを糖がめぐる</title>
      <rect
        x="20"
        y="50"
        width="90"
        height="60"
        rx="10"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="65" y="85" textAnchor="middle" fontSize="12" {...T}>
        筋肉
      </text>
      <rect
        x="250"
        y="50"
        width="90"
        height="60"
        rx="10"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="295" y="78" textAnchor="middle" fontSize="12" {...T}>
        肝臓
      </text>
      <text x="295" y="95" textAnchor="middle" fontSize="9" {...T}>
        （グリコーゲン）
      </text>
      <path
        d="M110 65 Q180 20 250 65"
        fill="none"
        stroke={GRAY}
        strokeWidth="2"
        markerEnd="url(#cori-a)"
      />
      <path
        d="M250 95 Q180 140 110 95"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
        markerEnd="url(#cori-a)"
      />
      <defs>
        <marker
          id="cori-a"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0 0 L8 4 L0 8 z" fill={GRAY} />
        </marker>
      </defs>
      <text x="180" y="30" textAnchor="middle" fontSize="11" {...T}>
        乳酸
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        ブドウ糖
      </text>
    </svg>
  );
}

function CcoriTesttube() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>試験管の中でグリコーゲンをつくる（1938〜1939年）</title>
      <rect
        x="160"
        y="20"
        width="40"
        height="110"
        rx="20"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={172 + (i % 2) * 16}
          cy={85 + Math.floor(i / 2) * 18}
          r="6"
          fill={YEL}
        />
      ))}
      <text x="90" y="80" textAnchor="middle" fontSize="11" {...T}>
        酵素
      </text>
      <line x1="110" y1="76" x2="155" y2="76" stroke={GRAY} strokeWidth="2" />
      <text
        x="275"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        グリコーゲン
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        1938〜1939年
      </text>
    </svg>
  );
}

function HoussayQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>下垂体も、糖の使われ方にかかわる？</title>
      <ellipse
        cx="90"
        cy="70"
        rx="60"
        ry="45"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="90" y="60" textAnchor="middle" fontSize="11" {...T}>
        脳
      </text>
      <circle cx="95" cy="118" r="9" fill={RED} />
      <text
        x="95"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        下垂体
      </text>
      <rect
        x="230"
        y="60"
        width="100"
        height="40"
        rx="8"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="1.5"
      />
      <text x="280" y="85" textAnchor="middle" fontSize="12" {...T}>
        糖を使う
      </text>
      <text
        x="170"
        y="95"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
    </svg>
  );
}

function HoussayPituitary() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>下垂体の前の部分（前葉）からホルモンが出る</title>
      <ellipse
        cx="180"
        cy="70"
        rx="45"
        ry="30"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line
        x1="180"
        y1="40"
        x2="180"
        y2="100"
        stroke={RED}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text
        x="155"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        前葉
      </text>
      <text x="205" y="75" textAnchor="middle" fontSize="11" {...T}>
        後葉
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={120 - i * 25} cy={110 + i * 10} r="5" fill={BLUE} />
      ))}
      <text
        x="70"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        ホルモン
      </text>
    </svg>
  );
}

function HoussayBalance() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>下垂体のホルモンとインスリンが、つりあいをとる</title>
      <line x1="80" y1="70" x2="280" y2="70" stroke={INK} strokeWidth="3" />
      <polygon points="180,70 165,110 195,110" fill={GRAY} />
      <rect
        x="60"
        y="35"
        width="80"
        height="30"
        rx="6"
        fill="#DBEAFE"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text x="100" y="55" textAnchor="middle" fontSize="11" {...T}>
        インスリン
      </text>
      <rect
        x="220"
        y="35"
        width="100"
        height="30"
        rx="6"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="1.5"
      />
      <text x="270" y="55" textAnchor="middle" fontSize="11" {...T}>
        前葉のホルモン
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={GREEN}
      >
        つりあいで糖を調節
      </text>
    </svg>
  );
}

function TiseliusQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電気をかけると、電気をおびた粒が動きだす</title>
      <rect
        x="40"
        y="60"
        width="280"
        height="50"
        rx="6"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <text
        x="25"
        y="90"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={RED}
      >
        −
      </text>
      <text
        x="335"
        y="90"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={BLUE}
      >
        ＋
      </text>
      {[
        [90, 80],
        [110, 95],
        [130, 78],
        [100, 70],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={i % 2 ? YEL : RED} />
      ))}
      <line x1="150" y1="85" x2="220" y2="85" stroke={GRAY} strokeWidth="2" />
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        分けられる？
      </text>
    </svg>
  );
}

function TiseliusMove() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電気の強さによって、動く速さがちがう</title>
      <line x1="40" y1="50" x2="320" y2="50" stroke={GRAY} strokeWidth="1" />
      <line x1="40" y1="100" x2="320" y2="100" stroke={GRAY} strokeWidth="1" />
      <circle cx="280" cy="50" r="9" fill={RED} />
      <circle cx="160" cy="100" r="9" fill={YEL} />
      <text x="280" y="30" textAnchor="middle" fontSize="11" {...T}>
        速い
      </text>
      <text x="160" y="130" textAnchor="middle" fontSize="11" {...T}>
        おそい
      </text>
      <text x="45" y="148" fontSize="11" fontWeight="900" fill={BLUE}>
        電気泳動（1930年代）
      </text>
    </svg>
  );
}

function TiseliusSerum() {
  const names = ["A", "B", "C", "D"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>血清のタンパク質は、いくつもの種類に分かれた</title>
      <rect
        x="30"
        y="60"
        width="300"
        height="40"
        rx="6"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      {names.map((n, i) => (
        <g key={n}>
          <rect
            x={60 + i * 70}
            y="64"
            width="22"
            height="32"
            rx="3"
            fill={[RED, YEL, BLUE, GREEN][i]}
            opacity="0.8"
          />
        </g>
      ))}
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        血清のタンパク質はいくつもの種類
      </text>
      <text x="180" y="40" textAnchor="middle" fontSize="10" {...T}>
        （色の帯は種類のちがいの目安）
      </text>
    </svg>
  );
}

function BlackettQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>宇宙線はいつ霧箱を通るかわからない</title>
      <rect
        x="110"
        y="50"
        width="140"
        height="90"
        rx="6"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        霧箱
      </text>
      <line
        x1="150"
        y1="10"
        x2="200"
        y2="120"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text x="80" y="30" textAnchor="middle" fontSize="11" {...T}>
        宇宙線
      </text>
      <text
        x="300"
        y="95"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        いつ？
      </text>
    </svg>
  );
}

function BlackettCounter() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2本の計数管が同時に反応したときだけ写真をとる</title>
      <rect x="120" y="20" width="120" height="14" rx="4" fill={YEL} />
      <rect x="120" y="126" width="120" height="14" rx="4" fill={YEL} />
      <rect
        x="120"
        y="45"
        width="120"
        height="70"
        rx="6"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <line x1="170" y1="5" x2="195" y2="155" stroke={BLUE} strokeWidth="2" />
      <text x="60" y="31" textAnchor="middle" fontSize="11" {...T}>
        計数管
      </text>
      <text x="60" y="137" textAnchor="middle" fontSize="11" {...T}>
        計数管
      </text>
      <text x="60" y="84" textAnchor="middle" fontSize="11" {...T}>
        霧箱
      </text>
      <text
        x="300"
        y="84"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        パシャ！
      </text>
    </svg>
  );
}

function BlackettPair() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>光から電子と陽電子のペアが生まれる</title>
      <path
        d="M30 80 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={YEL}
        strokeWidth="3"
      />
      <text x="80" y="60" textAnchor="middle" fontSize="11" {...T}>
        ガンマ線（光）
      </text>
      <circle cx="140" cy="80" r="4" fill={INK} />
      <path
        d="M140 80 Q230 70 320 30"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <path
        d="M140 80 Q230 90 320 130"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text
        x="320"
        y="22"
        textAnchor="end"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        陽電子（＋）
      </text>
      <text
        x="320"
        y="150"
        textAnchor="end"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        電子（−）
      </text>
    </svg>
  );
}

function PmullerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>虫が病気を広める</title>
      <rect
        x="20"
        y="40"
        width="110"
        height="34"
        rx="6"
        fill="#F3F4F6"
        stroke={GRAY}
      />
      <text x="75" y="62" textAnchor="middle" fontSize="12" {...T}>
        蚊
      </text>
      <rect
        x="20"
        y="95"
        width="110"
        height="34"
        rx="6"
        fill="#F3F4F6"
        stroke={GRAY}
      />
      <text x="75" y="117" textAnchor="middle" fontSize="12" {...T}>
        シラミ
      </text>
      <line x1="135" y1="57" x2="215" y2="57" stroke={RED} strokeWidth="2" />
      <line x1="135" y1="112" x2="215" y2="112" stroke={RED} strokeWidth="2" />
      <text
        x="275"
        y="62"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        マラリア
      </text>
      <text
        x="275"
        y="117"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        発疹チフス
      </text>
      <text x="180" y="22" textAnchor="middle" fontSize="11" {...T}>
        虫がうつす病気
      </text>
    </svg>
  );
}

function PmullerSearch() {
  const ys = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>4年間ためして DDT にたどりついた</title>
      {ys.map((i) => (
        <g key={i}>
          <rect
            x={30 + i * 55}
            y="60"
            width="36"
            height="50"
            rx="5"
            fill={i === 3 ? YEL : "#F3F4F6"}
            stroke={GRAY}
          />
        </g>
      ))}
      <line x1="250" y1="85" x2="280" y2="85" stroke={BLUE} strokeWidth="2" />
      <text
        x="315"
        y="90"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={BLUE}
      >
        DDT
      </text>
      <text x="180" y="35" textAnchor="middle" fontSize="11" {...T}>
        虫にふれるだけできく薬をさがす
      </text>
      <text x="125" y="135" textAnchor="middle" fontSize="11" {...T}>
        4年間の研究（1935年〜）
      </text>
    </svg>
  );
}

function PmullerEffect() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>虫によくきいたが、のちに食物連鎖で濃くなる問題もわかった</title>
      <text
        x="90"
        y="30"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={GREEN}
      >
        よくきいた
      </text>
      <text x="90" y="60" textAnchor="middle" fontSize="11" {...T}>
        ハエ・シラミ・蚊
      </text>
      <text x="90" y="85" textAnchor="middle" fontSize="11" {...T}>
        マラリアをおさえる
      </text>
      <line
        x1="180"
        y1="20"
        x2="180"
        y2="140"
        stroke={GRAY}
        strokeDasharray="4 3"
      />
      <text
        x="270"
        y="30"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        のちの問題
      </text>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={225 + i * 45}
          cy="85"
          r={6 + i * 5}
          fill={RED}
          opacity={0.3 + i * 0.25}
        />
      ))}
      <text x="270" y="135" textAnchor="middle" fontSize="11" {...T}>
        食物連鎖で濃くなる
      </text>
    </svg>
  );
}

function GiauqueQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>絶対温度0度で、完全な結晶のエントロピーは0になる？</title>
      <rect x="40" y="40" width="80" height="80" fill="#F3F4F6" stroke={GRAY} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={55 + c * 17}
            cy={55 + r * 17}
            r="5"
            fill={BLUE}
          />
        )),
      )}
      <text x="80" y="140" textAnchor="middle" fontSize="11" {...T}>
        完全な結晶
      </text>
      <line x1="140" y1="80" x2="200" y2="80" stroke={GRAY} strokeWidth="2" />
      <text
        x="275"
        y="70"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        0度で
      </text>
      <text
        x="275"
        y="95"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        ばらばらさ＝0？
      </text>
    </svg>
  );
}

function GiauqueMagnet() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>磁場をかけてから外すと、温度が下がる</title>
      <rect x="30" y="50" width="20" height="60" fill={RED} />
      <rect x="130" y="50" width="20" height="60" fill={BLUE} />
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1="65"
          y1={62 + i * 18}
          x2="115"
          y2={62 + i * 18}
          stroke={INK}
          strokeWidth="2"
        />
      ))}
      <text x="90" y="135" textAnchor="middle" fontSize="11" {...T}>
        磁場で向きをそろえる
      </text>
      <line x1="165" y1="80" x2="205" y2="80" stroke={GRAY} strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={235 + i * 10}
          y1={55 + i * 20}
          x2={265 - i * 5}
          y2={75 + i * 15}
          stroke={INK}
          strokeWidth="2"
        />
      ))}
      <text x="270" y="135" textAnchor="middle" fontSize="11" {...T}>
        磁場を外すと温度が下がる
      </text>
    </svg>
  );
}

function GiauqueCold() {
  const marks = [
    { t: "氷がとける（約273度）", y: 30 },
    { t: "1度", y: 105 },
    { t: "1度よりかなり低い", y: 135 },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>絶対温度1度よりかなり低い温度をつくれた</title>
      <rect
        x="60"
        y="20"
        width="16"
        height="125"
        rx="8"
        fill="#F3F4F6"
        stroke={GRAY}
      />
      <rect x="62" y="128" width="12" height="15" rx="6" fill={BLUE} />
      {marks.map((m) => (
        <g key={m.t}>
          <line x1="80" y1={m.y} x2="110" y2={m.y} stroke={GRAY} />
          <text x="118" y={m.y + 4} fontSize="11" {...T}>
            {m.t}
          </text>
        </g>
      ))}
      <text
        x="300"
        y="60"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        絶対温度
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="10" {...T}>
        （目もりは目安）
      </text>
    </svg>
  );
}

function WhessQuestion() {
  const organs = ["心臓", "胃", "肺"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>内臓のはたらきは、脳のどこで調整されている？</title>
      <ellipse
        cx="80"
        cy="80"
        rx="55"
        ry="45"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <text x="80" y="85" textAnchor="middle" fontSize="12" {...T}>
        脳
      </text>
      {organs.map((o, i) => (
        <g key={o}>
          <line
            x1="140"
            y1="80"
            x2="230"
            y2={40 + i * 40}
            stroke={GRAY}
            strokeDasharray="4 3"
          />
          <rect
            x="235"
            y={27 + i * 40}
            width="70"
            height="26"
            rx="5"
            fill="#FEF2F2"
            stroke={RED}
          />
          <text
            x="270"
            y={45 + i * 40}
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {o}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        どこでまとめている？
      </text>
    </svg>
  );
}

function WhessBrain() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>脳の奥にある間脳</title>
      <ellipse
        cx="180"
        cy="75"
        rx="120"
        ry="60"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <ellipse cx="185" cy="95" rx="32" ry="20" fill={YEL} />
      <text
        x="185"
        y="100"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={INK}
      >
        間脳
      </text>
      <text x="180" y="45" textAnchor="middle" fontSize="11" {...T}>
        脳の奥
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="11" {...T}>
        （位置は目安）
      </text>
    </svg>
  );
}

function WhessMap() {
  const rows = [
    { p: "場所A", r: "身を守る動き" },
    { p: "場所B", r: "丸くなって眠る" },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>刺激する場所によって、起きる行動がちがう</title>
      {rows.map((x, i) => (
        <g key={x.p}>
          <rect
            x="40"
            y={35 + i * 55}
            width="80"
            height="32"
            rx="6"
            fill={YEL}
          />
          <text x="80" y={56 + i * 55} textAnchor="middle" fontSize="11" {...T}>
            {x.p}
          </text>
          <line
            x1="125"
            y1={51 + i * 55}
            x2="185"
            y2={51 + i * 55}
            stroke={BLUE}
            strokeWidth="2"
          />
          <text
            x="195"
            y={56 + i * 55}
            fontSize="12"
            fontWeight="900"
            fill={BLUE}
          >
            {x.r}
          </text>
        </g>
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        間脳の場所ごとにちがう行動
      </text>
    </svg>
  );
}

function PowellQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>陽子と中性子を結びつける力を伝える粒はある？</title>
      <circle cx="120" cy="80" r="22" fill={RED} />
      <text
        x="120"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        陽子
      </text>
      <circle cx="240" cy="80" r="22" fill={GRAY} />
      <text
        x="240"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill="#fff"
      >
        中性子
      </text>
      <circle cx="180" cy="80" r="7" fill={YEL} />
      <text
        x="180"
        y="125"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        中間子は本当にある？
      </text>
      <text x="180" y="30" textAnchor="middle" fontSize="11" {...T}>
        湯川の予言
      </text>
    </svg>
  );
}

function PowellEmulsion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>乳剤の中を通った粒が、すじを残す</title>
      <rect
        x="40"
        y="40"
        width="280"
        height="80"
        rx="4"
        fill="#F3F4F6"
        stroke={GRAY}
      />
      <path
        d="M60 60 L140 75 L230 70 L300 100"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="180" y="30" textAnchor="middle" fontSize="11" {...T}>
        写真の乳剤
      </text>
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        すじの長さ＝粒が進んだ道のり
      </text>
    </svg>
  );
}

function PowellPion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>宇宙線が原子核にぶつかって、パイ中間子ができる</title>
      <line
        x1="30"
        y1="30"
        x2="150"
        y2="80"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <text x="40" y="22" fontSize="11" {...T}>
        宇宙線
      </text>
      <circle cx="160" cy="84" r="12" fill={GRAY} />
      <text x="160" y="115" textAnchor="middle" fontSize="10" {...T}>
        原子核
      </text>
      <path
        d="M172 80 L240 55 L300 60"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text
        x="300"
        y="45"
        textAnchor="end"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        パイ中間子（1947年）
      </text>
    </svg>
  );
}

function KendallQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>腎臓の上にある副腎</title>
      {[110, 250].map((x) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy="100"
            rx="30"
            ry="42"
            fill="#FEE2E2"
            stroke={RED}
          />
          <path
            d={`M${x - 22} 62 Q${x} 35 ${x + 22} 62 Z`}
            fill={YEL}
            stroke={INK}
            strokeWidth="1"
          />
        </g>
      ))}
      <text
        x="180"
        y="50"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={INK}
      >
        副腎
      </text>
      <text x="180" y="110" textAnchor="middle" fontSize="11" {...T}>
        腎臓
      </text>
      <text
        x="180"
        y="152"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        何を出している？
      </text>
    </svg>
  );
}

function KendallIsolate() {
  const places = [
    { x: 90, t: "ロチェスター", n: "ケンダル" },
    { x: 270, t: "チューリッヒ", n: "ライヒシュタイン" },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2つの場所で、別々に同じ研究</title>
      {places.map((p) => (
        <g key={p.t}>
          <rect
            x={p.x - 65}
            y="45"
            width="130"
            height="60"
            rx="8"
            fill="#EFF6FF"
            stroke={BLUE}
          />
          <text
            x={p.x}
            y="70"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            fill={BLUE}
          >
            {p.n}
          </text>
          <text x={p.x} y="92" textAnchor="middle" fontSize="10" {...T}>
            {p.t}
          </text>
        </g>
      ))}
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        副腎皮質のホルモンをとり出す（1930年代の半ば）
      </text>
    </svg>
  );
}

function KendallCortisone() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コルチゾンが炎症の治療に使われた</title>
      <rect x="30" y="55" width="100" height="40" rx="20" fill={YEL} />
      <text
        x="80"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={INK}
      >
        コルチゾン
      </text>
      <line x1="140" y1="75" x2="200" y2="75" stroke={GRAY} strokeWidth="2" />
      <text
        x="275"
        y="70"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={GREEN}
      >
        炎症をおさえる
      </text>
      <text x="275" y="92" textAnchor="middle" fontSize="10" {...T}>
        関節リウマチなど
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        1940年代の終わり（ヘンチとともに）
      </text>
    </svg>
  );
}

function DielsQuestion() {
  const xs = [40, 90, 140, 190];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>二重結合を2つもつジエン</title>
      {xs.map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 95 : 65} r="9" fill={INK} />
      ))}
      <line x1="40" y1="65" x2="90" y2="95" stroke={INK} strokeWidth="2" />
      <line x1="46" y1="60" x2="96" y2="90" stroke={INK} strokeWidth="2" />
      <line x1="90" y1="95" x2="140" y2="65" stroke={INK} strokeWidth="2" />
      <line x1="140" y1="65" x2="190" y2="95" stroke={INK} strokeWidth="2" />
      <line x1="146" y1="60" x2="196" y2="90" stroke={INK} strokeWidth="2" />
      <text x="115" y="135" textAnchor="middle" fontSize="11" {...T}>
        ジエン（二重結合が2つ）
      </text>
      <text
        x="285"
        y="85"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        輪にできる？
      </text>
    </svg>
  );
}

function DielsRing() {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [250 + 40 * Math.cos(a), 80 + 40 * Math.sin(a)];
  });
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ジエンともう1つの物質から、炭素6つの輪ができる</title>
      <rect
        x="30"
        y="50"
        width="70"
        height="30"
        rx="6"
        fill="#EFF6FF"
        stroke={BLUE}
      />
      <text x="65" y="70" textAnchor="middle" fontSize="11" {...T}>
        ジエン
      </text>
      <text
        x="65"
        y="100"
        textAnchor="middle"
        fontSize="14"
        fontWeight="900"
        fill={INK}
      >
        ＋
      </text>
      <rect
        x="30"
        y="110"
        width="70"
        height="30"
        rx="6"
        fill="#FEF9C3"
        stroke={YEL}
      />
      <text x="65" y="130" textAnchor="middle" fontSize="10" {...T}>
        もう1つの物質
      </text>
      <line x1="115" y1="95" x2="185" y2="85" stroke={GRAY} strokeWidth="2" />
      <polygon
        points={pts.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="6" fill={INK} />
      ))}
      <text
        x="250"
        y="150"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        炭素6つの輪（1928年）
      </text>
    </svg>
  );
}

function DielsIndustry() {
  const items = ["プラスチック", "合成ゴム", "自然の複雑な物質"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ジエン合成が使われたもの</title>
      <rect x="20" y="60" width="100" height="40" rx="20" fill={YEL} />
      <text
        x="70"
        y="85"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={INK}
      >
        ジエン合成
      </text>
      {items.map((t, i) => (
        <g key={t}>
          <line x1="125" y1="80" x2="190" y2={35 + i * 45} stroke={GRAY} />
          <rect
            x="195"
            y={20 + i * 45}
            width="140"
            height="30"
            rx="6"
            fill="#ECFDF5"
            stroke={GREEN}
          />
          <text
            x="265"
            y={40 + i * 45}
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function CockcroftQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>アルファ粒子では、起こせる反応が少なかった</title>
      <circle cx="60" cy="80" r="12" fill={YEL} />
      <text x="60" y="115" textAnchor="middle" fontSize="10" {...T}>
        アルファ粒子
      </text>
      <line
        x1="75"
        y1="80"
        x2="200"
        y2="80"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <circle
        cx="240"
        cy="80"
        r="28"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      <text x="240" y="84" textAnchor="middle" fontSize="11" {...T}>
        原子核
      </text>
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        起こせる反応はわずか
      </text>
    </svg>
  );
}

function CockcroftAccel() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>強い電気で陽子を速くする加速器</title>
      <rect
        x="40"
        y="55"
        width="220"
        height="40"
        rx="6"
        fill="#EFF6FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={70 + i * 55} cy="75" r={5 + i} fill={RED} />
      ))}
      <line x1="265" y1="75" x2="320" y2="75" stroke={RED} strokeWidth="3" />
      <text x="150" y="40" textAnchor="middle" fontSize="11" {...T}>
        強い電気の力
      </text>
      <text
        x="150"
        y="125"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        加速器で陽子をどんどん速く
      </text>
    </svg>
  );
}

function CockcroftSplit() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>リチウムの原子核が、2つのアルファ粒子に分かれた</title>
      <circle cx="40" cy="80" r="7" fill={RED} />
      <text x="40" y="105" textAnchor="middle" fontSize="10" {...T}>
        陽子
      </text>
      <line x1="50" y1="80" x2="120" y2="80" stroke={RED} strokeWidth="2.5" />
      <circle cx="150" cy="80" r="24" fill={GRAY} />
      <text
        x="150"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill="#fff"
      >
        リチウム
      </text>
      <line x1="178" y1="70" x2="250" y2="35" stroke={INK} strokeWidth="2" />
      <line x1="178" y1="90" x2="250" y2="125" stroke={INK} strokeWidth="2" />
      <circle cx="265" cy="30" r="13" fill={YEL} />
      <circle cx="265" cy="130" r="13" fill={YEL} />
      <text
        x="310"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={INK}
      >
        アルファ粒子×2
      </text>
    </svg>
  );
}

function TheilerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>黄熱の原因は何？</title>
      <circle
        cx="90"
        cy="75"
        r="40"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="90"
        y="80"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={INK}
      >
        黄熱
      </text>
      <text
        x="230"
        y="60"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        原因は何？
      </text>
      <text x="230" y="90" textAnchor="middle" fontSize="11" {...T}>
        どう防ぐ？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" {...T}>
        熱帯で多くの命をうばってきた
      </text>
    </svg>
  );
}

function TheilerVirus() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原因は細菌ではなく、とても小さなウイルス</title>
      <rect
        x="30"
        y="50"
        width="120"
        height="50"
        rx="8"
        fill="#F3F4F6"
        stroke={GRAY}
      />
      <text x="90" y="80" textAnchor="middle" fontSize="12" {...T}>
        細菌？
      </text>
      <line x1="40" y1="55" x2="140" y2="95" stroke={RED} strokeWidth="2" />
      <rect
        x="200"
        y="50"
        width="130"
        height="50"
        rx="8"
        fill="#EFF6FF"
        stroke={BLUE}
      />
      <text
        x="265"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        ウイルス
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        1927年までにわかった
      </text>
    </svg>
  );
}

function TheilerVaccine() {
  const steps = ["ウイルス", "弱いウイルス", "17D（もっと弱い）"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ウイルスを弱くして、ワクチン17Dに</title>
      {steps.map((s, i) => (
        <g key={s}>
          <rect
            x={15 + i * 115}
            y="55"
            width="100"
            height="40"
            rx="8"
            fill={i === 2 ? "#ECFDF5" : "#F3F4F6"}
            stroke={i === 2 ? GREEN : GRAY}
          />
          <text
            x={65 + i * 115}
            y="80"
            textAnchor="middle"
            fontSize="11"
            fontWeight={i === 2 ? 900 : 400}
            fill={INK}
          >
            {s}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        1937年、人のワクチンへ
      </text>
    </svg>
  );
}

function BlochQuestion() {
  const xs = [70, 130, 190, 250, 310];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子核は小さな磁石。磁場の中で向きがそろう</title>
      {xs.map((x) => (
        <g key={x}>
          <circle cx={x} cy="80" r="14" fill="#EFF6FF" stroke={BLUE} />
          <line x1={x} y1="95" x2={x} y2="62" stroke={RED} strokeWidth="2.5" />
          <polygon points={`${x - 5},66 ${x + 5},66 ${x},58`} fill={RED} />
        </g>
      ))}
      <text x="180" y="30" textAnchor="middle" fontSize="11" {...T}>
        磁場の中
      </text>
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        小さな磁石の向きがそろう
      </text>
    </svg>
  );
}

function BlochRadio() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電波で向きを変え、もどるときに出る電波をとらえる</title>
      <path
        d="M20 80 q10 -15 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={YEL}
        strokeWidth="3"
      />
      <text x="60" y="55" textAnchor="middle" fontSize="10" {...T}>
        電波をあてる
      </text>
      <circle cx="180" cy="80" r="20" fill="#EFF6FF" stroke={BLUE} />
      <line x1="170" y1="92" x2="192" y2="66" stroke={RED} strokeWidth="2.5" />
      <path
        d="M220 80 q10 -15 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={GREEN}
        strokeWidth="3"
      />
      <text x="290" y="55" textAnchor="middle" fontSize="10" {...T}>
        もどるとき電波が出る
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        元素ごとに決まった周波数
      </text>
    </svg>
  );
}

function BlochMeasure() {
  const st = ["固体", "液体", "気体"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>固体・液体・気体の中の原子核を調べられる</title>
      {st.map((t, i) => (
        <g key={t}>
          <rect
            x={30 + i * 105}
            y="50"
            width="90"
            height="45"
            rx="8"
            fill="#F3F4F6"
            stroke={GRAY}
          />
          <text
            x={75 + i * 105}
            y="78"
            textAnchor="middle"
            fontSize="12"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        1946年、原子核の磁気を正確に測る方法
      </text>
    </svg>
  );
}

function AmartinQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>紙にしずくを落とすと、物質ごとに広がり方がちがう</title>
      <rect
        x="40"
        y="25"
        width="280"
        height="110"
        rx="4"
        fill="#FFFBEB"
        stroke={GRAY}
      />
      <circle cx="180" cy="80" r="14" fill={INK} opacity="0.7" />
      <circle
        cx="180"
        cy="80"
        r="32"
        fill="none"
        stroke={BLUE}
        strokeWidth="4"
        opacity="0.6"
      />
      <circle
        cx="180"
        cy="80"
        r="48"
        fill="none"
        stroke={RED}
        strokeWidth="4"
        opacity="0.5"
      />
      <text x="180" y="152" textAnchor="middle" fontSize="11" {...T}>
        しずくの模様（色は目安）
      </text>
    </svg>
  );
}

function AmartinSeparate() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>進む速さのちがいで、まざった物質が分かれる</title>
      <line x1="30" y1="120" x2="330" y2="120" stroke={GRAY} strokeWidth="2" />
      <circle cx="60" cy="100" r="10" fill={INK} />
      <text x="60" y="140" textAnchor="middle" fontSize="10" {...T}>
        はじめ
      </text>
      <circle cx="160" cy="100" r="9" fill={RED} />
      <circle cx="230" cy="100" r="9" fill={BLUE} />
      <circle cx="300" cy="100" r="9" fill={YEL} />
      <line x1="80" y1="70" x2="300" y2="70" stroke={GRAY} strokeWidth="2" />
      <polygon points="300,64 312,70 300,76" fill={GRAY} />
      <text x="190" y="55" textAnchor="middle" fontSize="11" {...T}>
        進む向き
      </text>
    </svg>
  );
}

function AmartinGas() {
  const items = ["紙や液体で分ける", "気体を使って分ける"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>クロマトグラフィーは、気体を使う方法にも広がった</title>
      {items.map((t, i) => (
        <g key={t}>
          <rect
            x={30 + i * 170}
            y="55"
            width="140"
            height="45"
            rx="8"
            fill={i ? "#ECFDF5" : "#EFF6FF"}
            stroke={i ? GREEN : BLUE}
          />
          <text
            x={100 + i * 170}
            y="82"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            fill={INK}
          >
            {t}
          </text>
        </g>
      ))}
      <line x1="172" y1="77" x2="198" y2="77" stroke={GRAY} strokeWidth="2" />
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        1940年代 → のちに気体の方法も
      </text>
    </svg>
  );
}

function WaksmanQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>土の中の微生物に、結核菌をおさえるものはいる？</title>
      <rect
        x="20"
        y="90"
        width="320"
        height="55"
        fill="#FDE68A"
        opacity="0.5"
      />
      {[50, 90, 140, 200, 250, 300].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={110 + (i % 2) * 15}
          r="5"
          fill={i % 3 ? GREEN : BLUE}
        />
      ))}
      <text x="180" y="80" textAnchor="middle" fontSize="11" {...T}>
        土の中の微生物
      </text>
      <text
        x="180"
        y="35"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        結核菌をおさえるものは？
      </text>
    </svg>
  );
}

function WaksmanSoil() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ストレプトマイセスが、結核菌がふえるのをおさえた</title>
      <ellipse
        cx="95"
        cy="80"
        rx="58"
        ry="30"
        fill="#ECFDF5"
        stroke={GREEN}
        strokeWidth="2"
      />
      <text
        x="95"
        y="84"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        fill={INK}
      >
        ストレプトマイセス
      </text>
      <line x1="135" y1="80" x2="205" y2="80" stroke={GRAY} strokeWidth="2" />
      <circle
        cx="250"
        cy="80"
        r="30"
        fill="#FEF2F2"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="250"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={INK}
      >
        結核菌
      </text>
      <line x1="228" y1="58" x2="272" y2="102" stroke={RED} strokeWidth="3" />
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        1939年から、土の微生物を順に調べた
      </text>
    </svg>
  );
}

function WaksmanMedicine() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ストレプトマイシンが結核のくすりに</title>
      <rect x="110" y="50" width="140" height="45" rx="22" fill={YEL} />
      <text
        x="180"
        y="78"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={INK}
      >
        ストレプトマイシン
      </text>
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={GREEN}
      >
        1943年、結核にきく最初の抗生物質
      </text>
    </svg>
  );
}

function ZernikeQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>すき通ったものを通ると、光の波が少しずれる</title>
      <path
        d="M20 60 q15 -20 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <path
        d="M20 110 q15 -20 30 0 t30 0 t30 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <ellipse
        cx="160"
        cy="110"
        rx="30"
        ry="22"
        fill="#EFF6FF"
        stroke={GRAY}
        strokeDasharray="4 3"
      />
      <path
        d="M190 104 q15 -20 30 0 t30 0 t30 0 t30 0 t30 0"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="160" y="148" textAnchor="middle" fontSize="11" {...T}>
        すき通ったもの
      </text>
      <text
        x="300"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        波がずれる
      </text>
    </svg>
  );
}

function ZernikePhase() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2つの光を重ねると、強めあったり打ち消しあったりする</title>
      <path
        d="M30 50 q12 -16 24 0 t24 0 t24 0 t24 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <path
        d="M30 100 q12 -16 24 0 t24 0 t24 0 t24 0"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="80" y="140" textAnchor="middle" fontSize="10" {...T}>
        2つの光を重ねる
      </text>
      <line x1="140" y1="75" x2="190" y2="75" stroke={GRAY} strokeWidth="2" />
      <rect x="205" y="45" width="60" height="60" rx="6" fill="#F3F4F6" />
      <rect x="275" y="45" width="60" height="60" rx="6" fill={INK} />
      <text x="235" y="125" textAnchor="middle" fontSize="10" {...T}>
        明るく
      </text>
      <text x="305" y="125" textAnchor="middle" fontSize="10" {...T}>
        暗く
      </text>
    </svg>
  );
}

function ZernikeCell() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>すき通った細胞が、くっきり見える</title>
      <circle
        cx="90"
        cy="75"
        r="45"
        fill="#FFFFFF"
        stroke="#E5E7EB"
        strokeWidth="2"
      />
      <text x="90" y="140" textAnchor="middle" fontSize="11" {...T}>
        ふつうの顕微鏡
      </text>
      <line x1="150" y1="75" x2="200" y2="75" stroke={GRAY} strokeWidth="2" />
      <circle
        cx="270"
        cy="75"
        r="45"
        fill="#F3F4F6"
        stroke={INK}
        strokeWidth="3"
      />
      <circle cx="270" cy="75" r="12" fill={INK} opacity="0.6" />
      <text
        x="270"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        位相差顕微鏡
      </text>
    </svg>
  );
}

function StaudingerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>分子はどこまで大きくなれる？</title>
      <circle cx="70" cy="80" r="10" fill={BLUE} />
      <circle cx="140" cy="80" r="18" fill={BLUE} opacity="0.8" />
      <circle cx="230" cy="80" r="30" fill={BLUE} opacity="0.6" />
      <text
        x="310"
        y="88"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        分子はどこまで大きくなれる？
      </text>
    </svg>
  );
}

function StaudingerChain() {
  const xs = Array.from({ length: 12 }, (_, i) => 30 + i * 27);
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>小さな分子が長い鎖のようにつながる</title>
      {xs.map((x, i) => (
        <g key={x}>
          {i > 0 ? (
            <line
              x1={x - 27}
              y1={80 + (i % 2 ? -8 : 8)}
              x2={x}
              y2={80 + (i % 2 ? 8 : -8)}
              stroke={GRAY}
              strokeWidth="3"
            />
          ) : null}
          <circle
            cx={x}
            cy={80 + (i % 2 ? 8 : -8)}
            r="9"
            fill={i % 3 ? BLUE : GREEN}
          />
        </g>
      ))}
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        長い鎖＝高分子（ポリマー）
      </text>
    </svg>
  );
}

function StaudingerPlastic() {
  const items = ["プラスチック", "ゴム", "セルロース"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>高分子の考えが、合成素材の土台になった</title>
      {items.map((t, i) => (
        <g key={t}>
          <rect
            x={25 + i * 110}
            y="55"
            width="95"
            height="45"
            rx="8"
            fill={i === 0 ? "#FEF9C3" : "#F3F4F6"}
            stroke={i === 0 ? YEL : GRAY}
          />
          <text
            x={72 + i * 110}
            y="82"
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        どれも高分子の研究につながる
      </text>
    </svg>
  );
}

function KrebsQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>栄養は細胞の中で、どうやってエネルギーになる？</title>
      <rect
        x="30"
        y="55"
        width="80"
        height="40"
        rx="8"
        fill="#FEF9C3"
        stroke={YEL}
      />
      <text x="70" y="80" textAnchor="middle" fontSize="12" {...T}>
        栄養
      </text>
      <line x1="115" y1="75" x2="155" y2="75" stroke={GRAY} strokeWidth="2" />
      <rect
        x="160"
        y="45"
        width="60"
        height="60"
        rx="30"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeDasharray="4 3"
      />
      <text
        x="190"
        y="82"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <line x1="225" y1="75" x2="265" y2="75" stroke={GRAY} strokeWidth="2" />
      <text
        x="305"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={GREEN}
      >
        エネルギー
      </text>
    </svg>
  );
}

function KrebsCycle() {
  const n = 8;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n - Math.PI / 2;
    return [180 + 55 * Math.cos(a), 80 + 55 * Math.sin(a)];
  });
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>いくつもの段階をへて、ぐるっと回る回路</title>
      <circle
        cx="180"
        cy="80"
        r="55"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="7" fill={i === 0 ? YEL : BLUE} />
      ))}
      <text
        x="180"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        クエン酸回路
      </text>
    </svg>
  );
}

function KrebsAtp() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>回路でできた物質は、最後にATPになる</title>
      <circle
        cx="80"
        cy="75"
        r="35"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text x="80" y="80" textAnchor="middle" fontSize="10" {...T}>
        回路
      </text>
      <line x1="120" y1="75" x2="200" y2="75" stroke={GRAY} strokeWidth="2" />
      <rect x="210" y="50" width="110" height="50" rx="25" fill={YEL} />
      <text
        x="265"
        y="81"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={INK}
      >
        ATP
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        細胞の中のエネルギーのもと（1937年）
      </text>
    </svg>
  );
}

function LipmannQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>回路の大切な一歩を進める物質が、まだ見つかっていない</title>
      <circle
        cx="180"
        cy="80"
        r="55"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text
        x="180"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        クエン酸回路
      </text>
      <circle
        cx="180"
        cy="25"
        r="16"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeDasharray="4 3"
      />
      <text
        x="180"
        y="31"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="260" y="30" fontSize="11" {...T}>
        足りない物質
      </text>
    </svg>
  );
}

function LipmannCoa() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>補酵素Aとタンパク質がいっしょになって、酵素としてはたらく</title>
      <rect
        x="20"
        y="55"
        width="90"
        height="44"
        rx="10"
        fill="#FEF9C3"
        stroke={YEL}
      />
      <text
        x="65"
        y="82"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        補酵素A
      </text>
      <text
        x="128"
        y="84"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={GRAY}
      >
        ＋
      </text>
      <rect
        x="146"
        y="55"
        width="90"
        height="44"
        rx="10"
        fill="#F3F4F6"
        stroke={GRAY}
      />
      <text x="191" y="82" textAnchor="middle" fontSize="12" {...T}>
        タンパク質
      </text>
      <line x1="242" y1="77" x2="262" y2="77" stroke={GRAY} strokeWidth="2" />
      <rect x="266" y="55" width="80" height="44" rx="22" fill={BLUE} />
      <text
        x="306"
        y="82"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill="#fff"
      >
        酵素
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        反応の大切な一歩を進める
      </text>
    </svg>
  );
}

function BornQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>水素の原子は説明できたが、複雑な原子はまだ説明できない</title>
      <circle
        cx="90"
        cy="75"
        r="40"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <circle cx="90" cy="75" r="7" fill={RED} />
      <circle cx="130" cy="75" r="5" fill={BLUE} />
      <text x="90" y="140" textAnchor="middle" fontSize="11" {...T}>
        水素：説明できた
      </text>
      <circle
        cx="270"
        cy="75"
        r="22"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <circle
        cx="270"
        cy="75"
        r="38"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
      />
      <circle
        cx="270"
        cy="75"
        r="52"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <circle cx="270" cy="75" r="9" fill={RED} />
      <text
        x="270"
        y="80"
        textAnchor="middle"
        fontSize="14"
        fontWeight="900"
        fill="#fff"
      >
        ？
      </text>
      <text x="270" y="145" textAnchor="middle" fontSize="11" {...T}>
        複雑な原子：まだ
      </text>
    </svg>
  );
}

function BornMatrix() {
  const cells = [0, 1, 2];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>数をたてと横にならべた「行列」で、原子の中のようすを表す</title>
      <path
        d="M110 30 h-10 v100 h10"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M250 30 h10 v100 h-10"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      {cells.map((r) =>
        cells.map((c) => (
          <rect
            key={`${r}-${c}`}
            x={120 + c * 42}
            y={38 + r * 30}
            width="32"
            height="22"
            rx="4"
            fill={r === c ? YEL : "#E8ECFB"}
          />
        )),
      )}
      <text x="180" y="152" textAnchor="middle" fontSize="11" {...T}>
        行列力学（ハイゼンベルク・ボルン・ヨルダン）
      </text>
    </svg>
  );
}

const BORN_DOTS = (() => {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: 90 }, () => {
    const a = rnd() * 2 * Math.PI;
    const r = 52 * Math.pow(rnd(), 1.8);
    return [110 + r * Math.cos(a), 75 + r * Math.sin(a) * 0.9];
  });
})();

function BornProbability() {
  const dots = BORN_DOTS;
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子がどこにいるかは、確率（見こみ）で予測する</title>
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d[0]}
          cy={d[1]}
          r="2.2"
          fill={BLUE}
          opacity="0.55"
        />
      ))}
      <circle cx="110" cy="75" r="6" fill={RED} />
      <text x="190" y="62" fontSize="12" fontWeight="900" fill={BLUE}>
        点が多いところ
      </text>
      <text x="190" y="80" fontSize="11" {...T}>
        ＝見つかる確率が高い
      </text>
      <text x="190" y="104" fontSize="11" {...T}>
        「確実に」ではなく
      </text>
      <text x="190" y="120" fontSize="11" {...T}>
        「確率で」予測する
      </text>
    </svg>
  );
}

function BotheTube({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="90"
        height="26"
        rx="13"
        fill={on ? "#FEF9C3" : "#F3F4F6"}
        stroke={on ? YEL : GRAY}
        strokeWidth="2"
      />
      <line x1={x + 10} y1={y + 13} x2={x + 80} y2={y + 13} stroke={GRAY} />
    </g>
  );
}

function BotheCounter() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>計数管は、粒子が通ると電気の信号を出す</title>
      <BotheTube x={60} y={65} on />
      <line
        x1="105"
        y1="15"
        x2="105"
        y2="145"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <circle cx="105" cy="30" r="5" fill={RED} />
      <path
        d="M200 90 h20 l8 -30 l8 50 l8 -20 h40"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text x="248" y="135" textAnchor="middle" fontSize="11" {...T}>
        パルス（信号）
      </text>
      <text x="115" y="140" fontSize="11" {...T}>
        粒子
      </text>
    </svg>
  );
}

function BotheCoincidence() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2本の計数管が同時に反応したときだけ記録する</title>
      <BotheTube x={40} y={30} on />
      <BotheTube x={40} y={100} on />
      <line
        x1="85"
        y1="5"
        x2="85"
        y2="150"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <line x1="135" y1="43" x2="200" y2="75" stroke={GRAY} strokeWidth="2" />
      <line x1="135" y1="113" x2="200" y2="85" stroke={GRAY} strokeWidth="2" />
      <rect x="200" y="58" width="60" height="44" rx="8" fill={BLUE} />
      <text
        x="230"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        同時？
      </text>
      <line x1="262" y1="80" x2="285" y2="80" stroke={GRAY} strokeWidth="2" />
      <text
        x="320"
        y="85"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        1つ記録
      </text>
    </svg>
  );
}

function BotheCosmic() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>計数管をならべると、決まった向きに進む粒子だけを数えられる</title>
      <BotheTube x={60} y={20} on />
      <BotheTube x={60} y={67} on />
      <BotheTube x={60} y={114} on />
      <line x1="105" y1="0" x2="105" y2="160" stroke={RED} strokeWidth="2" />
      <line
        x1="120"
        y1="5"
        x2="190"
        y2="95"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text x="200" y="60" fontSize="11" fontWeight="900" fill={RED}>
        まっすぐ通った粒子
      </text>
      <text x="200" y="76" fontSize="11" {...T}>
        → 3本とも同時に反応
      </text>
      <text x="200" y="104" fontSize="11" fill={GRAY}>
        ななめの粒子
      </text>
      <text x="200" y="120" fontSize="11" fill={GRAY}>
        → 数えない
      </text>
    </svg>
  );
}

function PaulingQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子どうしは、どうやって結びついて分子になる？</title>
      <circle
        cx="90"
        cy="80"
        r="30"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="90" y="85" textAnchor="middle" fontSize="12" {...T}>
        原子
      </text>
      <circle
        cx="270"
        cy="80"
        r="30"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="270" y="85" textAnchor="middle" fontSize="12" {...T}>
        原子
      </text>
      <line
        x1="125"
        y1="80"
        x2="235"
        y2="80"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text
        x="180"
        y="72"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        どうやって結びつく？
      </text>
    </svg>
  );
}

function PaulingBond() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2つの原子が電子を2個分けあって結びつく</title>
      <circle
        cx="140"
        cy="75"
        r="45"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
        opacity="0.9"
      />
      <circle
        cx="220"
        cy="75"
        r="45"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
        opacity="0.9"
      />
      <circle cx="140" cy="75" r="8" fill={BLUE} />
      <circle cx="220" cy="75" r="8" fill={BLUE} />
      <circle cx="180" cy="62" r="6" fill={YEL} stroke={INK} />
      <circle cx="180" cy="88" r="6" fill={YEL} stroke={INK} />
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        電子2個を分けあう（化学結合）
      </text>
    </svg>
  );
}

function PaulingHelix() {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const x = 40 + i * 7;
    const y = 75 + 35 * Math.sin(i * 0.6);
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>タンパク質の基本の部品「αヘリックス（らせん）」</title>
      <polyline points={pts} fill="none" stroke={RED} strokeWidth="3" />
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        αヘリックス（らせん）・1951年に発表
      </text>
    </svg>
  );
}

function EndersVirus({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return (
    <circle cx={x} cy={y} r={r} fill={RED} stroke="#fff" strokeWidth="1.5" />
  );
}

function EndersQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ウイルスは生きた細胞の中でしかふえない。実験室でふやせる？</title>
      <EndersVirus x={70} y={80} r={10} />
      <text x="70" y="120" textAnchor="middle" fontSize="11" {...T}>
        ウイルス
      </text>
      <line x1="90" y1="80" x2="140" y2="80" stroke={GRAY} strokeWidth="2" />
      <rect
        x="150"
        y="45"
        width="90"
        height="70"
        rx="10"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeDasharray="4 3"
      />
      <text x="195" y="85" textAnchor="middle" fontSize="11" {...T}>
        実験室
      </text>
      <text
        x="290"
        y="88"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="11" {...T}>
        ふやせないと考えられていた
      </text>
    </svg>
  );
}

function EndersCulture() {
  const cells = [
    [130, 85],
    [160, 78],
    [190, 86],
    [220, 80],
    [145, 100],
    [175, 102],
    [205, 100],
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>人の組織を育てた培養の中で、ウイルスをふやす</title>
      <ellipse
        cx="180"
        cy="95"
        rx="120"
        ry="38"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      {cells.map((c, i) => (
        <circle
          key={i}
          cx={c[0]}
          cy={c[1]}
          r="13"
          fill="#FEF9C3"
          stroke={YEL}
        />
      ))}
      <EndersVirus x={160} y={78} r={4} />
      <EndersVirus x={190} y={86} r={4} />
      <EndersVirus x={175} y={102} r={4} />
      <text x="180" y="30" textAnchor="middle" fontSize="11" {...T}>
        組織の培養（細胞）の中でふえる
      </text>
    </svg>
  );
}

function EndersVaccine() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1949年の成功が、ポリオのワクチンへの一歩になった</title>
      <rect x="30" y="55" width="110" height="44" rx="10" fill={BLUE} />
      <text
        x="85"
        y="82"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        1949年 培養に成功
      </text>
      <line x1="145" y1="77" x2="205" y2="77" stroke={GRAY} strokeWidth="2.5" />
      <path
        d="M200 70 l10 7 l-10 7"
        fill="none"
        stroke={GRAY}
        strokeWidth="2.5"
      />
      <rect
        x="215"
        y="55"
        width="115"
        height="44"
        rx="10"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="272"
        y="82"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ポリオのワクチンへ
      </text>
    </svg>
  );
}

function LambQuestion() {
  const xs = [60, 130, 200, 270];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>スペクトルの線をよく見ると、何本かに分かれていた</title>
      <rect x="30" y="30" width="300" height="60" rx="6" fill="#15172B" />
      {xs.map((x) => (
        <line
          key={x}
          x1={x}
          y1="34"
          x2={x}
          y2="86"
          stroke={YEL}
          strokeWidth="2"
        />
      ))}
      <line x1="200" y1="34" x2="200" y2="86" stroke={YEL} strokeWidth="2" />
      <line x1="205" y1="34" x2="205" y2="86" stroke={YEL} strokeWidth="2" />
      <circle
        cx="203"
        cy="60"
        r="18"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="180" y="125" textAnchor="middle" fontSize="11" {...T}>
        1本に見える線が、近くの何本かに分かれている
      </text>
    </svg>
  );
}

function LambLevels() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ディラックの理論では、2つの段はぴったり同じ高さ</title>
      <line x1="60" y1="130" x2="300" y2="130" stroke={GRAY} strokeWidth="2" />
      <line x1="60" y1="60" x2="300" y2="60" stroke={BLUE} strokeWidth="4" />
      <text
        x="180"
        y="50"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        2つの段が同じ高さ（1つに見える）
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fill={GRAY}>
        ディラックの理論
      </text>
    </svg>
  );
}

function LambShift() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>測ってみると、2つの段はほんの少しずれていた（ラムシフト）</title>
      <line x1="60" y1="62" x2="170" y2="62" stroke={BLUE} strokeWidth="4" />
      <line x1="190" y1="72" x2="300" y2="72" stroke={RED} strokeWidth="4" />
      <line x1="315" y1="62" x2="315" y2="72" stroke={INK} strokeWidth="1.5" />
      <text x="322" y="71" fontSize="10" {...T}>
        ずれ
      </text>
      <text
        x="180"
        y="115"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={RED}
      >
        ラムシフト（1947年）
      </text>
      <text x="180" y="138" textAnchor="middle" fontSize="11" {...T}>
        1つのはずの段が、ほんの少しちがう2つだった
      </text>
    </svg>
  );
}

function VigneaudQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>硫黄（S）は、生き物の体の物質の中で大切な役わりをしている</title>
      <circle
        cx="180"
        cy="70"
        r="34"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="3"
      />
      <text
        x="180"
        y="80"
        textAnchor="middle"
        fontSize="28"
        fontWeight="900"
        {...T}
      >
        S
      </text>
      <text x="180" y="132" textAnchor="middle" fontSize="11" {...T}>
        硫黄：体をつくる物質や、体の中の変化に大切
      </text>
    </svg>
  );
}

function VigneaudChain() {
  const xs = [50, 85, 120, 155, 190, 225, 260, 295];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ホルモンは、アミノ酸がつながった鎖。どんな順にならんでいる？
      </title>
      {xs.slice(0, -1).map((x, i) => (
        <line
          key={i}
          x1={x}
          y1="70"
          x2={xs[i + 1]}
          y2="70"
          stroke={GRAY}
          strokeWidth="2"
        />
      ))}
      {xs.map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy="70"
          r="13"
          fill={i === 0 || i === 5 ? "#FEF9C3" : "#E8ECFB"}
          stroke={i === 0 || i === 5 ? YEL : BLUE}
          strokeWidth="2"
        />
      ))}
      <text x="180" y="120" textAnchor="middle" fontSize="11" {...T}>
        アミノ酸の鎖（黄色は硫黄をふくむもの・イメージ）
      </text>
    </svg>
  );
}

function VigneaudSynth() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ならび方を明らかにして、人工でつくることに成功した</title>
      <rect x="25" y="50" width="130" height="50" rx="10" fill={BLUE} />
      <text
        x="90"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        1953年
      </text>
      <text x="90" y="88" textAnchor="middle" fontSize="11" fill="#fff">
        ならび方がわかる
      </text>
      <line x1="160" y1="75" x2="195" y2="75" stroke={GRAY} strokeWidth="2.5" />
      <path
        d="M190 68 l10 7 l-10 7"
        fill="none"
        stroke={GRAY}
        strokeWidth="2.5"
      />
      <rect
        x="205"
        y="50"
        width="130"
        height="50"
        rx="10"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="270"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        人工でつくる
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        オキシトシン
      </text>
    </svg>
  );
}

function TheorellQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵素は反応を速める。酸化を助ける酵素のつくりは？</title>
      <rect
        x="40"
        y="55"
        width="70"
        height="40"
        rx="8"
        fill="#E8ECFB"
        stroke={BLUE}
      />
      <text x="75" y="80" textAnchor="middle" fontSize="11" {...T}>
        物質
      </text>
      <line x1="115" y1="75" x2="245" y2="75" stroke={GRAY} strokeWidth="2" />
      <path
        d="M240 68 l10 7 l-10 7"
        fill="none"
        stroke={GRAY}
        strokeWidth="2"
      />
      <circle
        cx="180"
        cy="75"
        r="22"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="180"
        y="82"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="120" textAnchor="middle" fontSize="11" {...T}>
        酵素（反応を速める）
      </text>
      <rect
        x="255"
        y="55"
        width="70"
        height="40"
        rx="8"
        fill="#E8ECFB"
        stroke={BLUE}
      />
      <text x="290" y="80" textAnchor="middle" fontSize="11" {...T}>
        酸化
      </text>
    </svg>
  );
}

function TheorellSplit() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        黄色い酵素を、補酵素とタンパク質の2つに分け、また元にもどせた
      </title>
      <circle
        cx="70"
        cy="75"
        r="32"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="70"
        y="80"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        黄色い酵素
      </text>
      <text x="150" y="70" textAnchor="middle" fontSize="16" fill={GRAY}>
        ⇄
      </text>
      <circle
        cx="225"
        cy="75"
        r="18"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      <text x="225" y="120" textAnchor="middle" fontSize="10" {...T}>
        補酵素
      </text>
      <rect
        x="260"
        y="50"
        width="70"
        height="50"
        rx="14"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      <text x="295" y="120" textAnchor="middle" fontSize="10" {...T}>
        色のないタンパク質
      </text>
    </svg>
  );
}

function TheorellIron() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵素の中の鉄の原子が、電子を運ぶ</title>
      <circle
        cx="180"
        cy="75"
        r="45"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <circle cx="180" cy="75" r="14" fill={RED} />
      <text
        x="180"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        Fe
      </text>
      <circle cx="80" cy="75" r="6" fill={YEL} stroke={INK} />
      <line
        x1="90"
        y1="75"
        x2="160"
        y2="75"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <line
        x1="200"
        y1="75"
        x2="270"
        y2="75"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle cx="280" cy="75" r="6" fill={YEL} stroke={INK} />
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        鉄（Fe）が電子を受けわたす
      </text>
    </svg>
  );
}

function ShockleyQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        小さな信号を大きくする（増幅）。真空管のかわりに半導体は使える？
      </title>
      <path
        d="M30 80 q10 -10 20 0 t20 0 t20 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <rect
        x="120"
        y="50"
        width="120"
        height="60"
        rx="10"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      <text x="180" y="76" textAnchor="middle" fontSize="11" {...T}>
        増幅する部品
      </text>
      <text
        x="180"
        y="96"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        真空管 → 半導体？
      </text>
      <path
        d="M255 80 q12 -35 24 0 t24 0 t24 0"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="60" y="125" textAnchor="middle" fontSize="10" {...T}>
        小さな信号
      </text>
      <text x="295" y="135" textAnchor="middle" fontSize="10" {...T}>
        大きな信号
      </text>
    </svg>
  );
}

function ShockleySemi() {
  const rows = [
    { y: 40, label: "電気を通す（導体）", w: 230, c: BLUE },
    { y: 75, label: "中間（半導体）", w: 130, c: YEL },
    { y: 110, label: "通さない（絶縁体）", w: 30, c: GRAY },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>半導体は、電気を通す物質と通さない物質の中間の性質をもつ</title>
      {rows.map((r) => (
        <g key={r.y}>
          <text x="20" y={r.y + 14} fontSize="11" {...T}>
            {r.label}
          </text>
          <rect x="130" y={r.y} width={r.w} height="20" rx="4" fill={r.c} />
        </g>
      ))}
    </svg>
  );
}

function ShockleyTransistor() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1947年、半導体の増幅器ができ、トランジスタと名づけられた</title>
      <rect
        x="140"
        y="45"
        width="80"
        height="60"
        rx="6"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <line
        x1="160"
        y1="105"
        x2="160"
        y2="135"
        stroke={INK}
        strokeWidth="2.5"
      />
      <line
        x1="180"
        y1="105"
        x2="180"
        y2="135"
        stroke={INK}
        strokeWidth="2.5"
      />
      <line
        x1="200"
        y1="105"
        x2="200"
        y2="135"
        stroke={INK}
        strokeWidth="2.5"
      />
      <text
        x="180"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        トランジスタ
      </text>
      <text x="180" y="30" textAnchor="middle" fontSize="11" {...T}>
        1947年・半導体の増幅器
      </text>
    </svg>
  );
}

function HinshelwoodQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        化学反応では、原子や分子が組みかわって新しい組み合わせができる
      </title>
      <circle cx="60" cy="75" r="16" fill={BLUE} />
      <circle cx="86" cy="75" r="16" fill={BLUE} />
      <circle cx="130" cy="75" r="16" fill={RED} />
      <circle cx="156" cy="75" r="16" fill={RED} />
      <line x1="185" y1="75" x2="225" y2="75" stroke={GRAY} strokeWidth="2.5" />
      <path
        d="M220 68 l10 7 l-10 7"
        fill="none"
        stroke={GRAY}
        strokeWidth="2.5"
      />
      <circle cx="255" cy="60" r="16" fill={BLUE} />
      <circle cx="281" cy="60" r="16" fill={RED} />
      <circle cx="255" cy="95" r="16" fill={BLUE} />
      <circle cx="281" cy="95" r="16" fill={RED} />
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        組みかわって、新しい分子ができる
      </text>
    </svg>
  );
}

function HinshelwoodChain() {
  const xs = [40, 110, 180, 250, 320];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        反応でできた分子が次の反応を起こし、つぎつぎにつながる（連鎖反応）
      </title>
      {xs.map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy="70"
            r="18"
            fill={i === 0 ? RED : "#FEF9C3"}
            stroke={YEL}
            strokeWidth="2"
          />
          {i < xs.length - 1 && (
            <>
              <line
                x1={x + 20}
                y1="70"
                x2={xs[i + 1] - 24}
                y2="70"
                stroke={GRAY}
                strokeWidth="2"
              />
              <path
                d={`M${xs[i + 1] - 28} 64 l8 6 l-8 6`}
                fill="none"
                stroke={GRAY}
                strokeWidth="2"
              />
            </>
          )}
        </g>
      ))}
      <text x="180" y="125" textAnchor="middle" fontSize="11" {...T}>
        連鎖反応：反応がつぎつぎにつながる
      </text>
    </svg>
  );
}

function HinshelwoodH2o() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>理論の結果が、水素と酸素の反応の観察と合っていた</title>
      <rect x="30" y="45" width="120" height="50" rx="10" fill={BLUE} />
      <text
        x="90"
        y="75"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill="#fff"
      >
        理論
      </text>
      <text
        x="180"
        y="78"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ＝
      </text>
      <rect
        x="210"
        y="45"
        width="120"
        height="50"
        rx="10"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="270"
        y="75"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        観察
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        水素と酸素の反応
      </text>
    </svg>
  );
}

function CournandHeart({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x} ${y + 40} C ${x - 45} ${y + 10}, ${x - 35} ${y - 30}, ${x} ${y - 8} C ${x + 35} ${y - 30}, ${x + 45} ${y + 10}, ${x} ${y + 40} Z`}
        fill="#FDE2E2"
        stroke={RED}
        strokeWidth="2"
      />
    </g>
  );
}

function CournandQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>心臓の中を、体の外から直接測ることはできなかった</title>
      <CournandHeart x={180} y={65} />
      <text
        x="180"
        y="72"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        心臓の中の圧力や酸素の量は？
      </text>
    </svg>
  );
}

function CournandCatheter() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細い管（カテーテル）を血管から心臓まで入れる</title>
      <CournandHeart x={260} y={65} />
      <path
        d="M30 120 C 100 120, 150 100, 200 85 S 245 70, 255 70"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <circle cx="255" cy="70" r="4" fill={BLUE} />
      <text x="90" y="145" textAnchor="middle" fontSize="11" {...T}>
        カテーテル（細い管）
      </text>
    </svg>
  );
}

function CournandMeasure() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>心臓から肺へ向かう血の、圧力と酸素の量を測る</title>
      <CournandHeart x={90} y={65} />
      <line x1="135" y1="70" x2="225" y2="70" stroke={RED} strokeWidth="3" />
      <path d="M220 63 l10 7 l-10 7" fill="none" stroke={RED} strokeWidth="3" />
      <ellipse
        cx="285"
        cy="70"
        rx="45"
        ry="35"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="285"
        y="75"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        肺
      </text>
      <text x="180" y="125" textAnchor="middle" fontSize="11" {...T}>
        とちゅうで、血の圧力・酸素の量を測る
      </text>
    </svg>
  );
}

function YangSpin({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  const d = flip ? -1 : 1;
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx="28"
        ry="10"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <path
        d={`M${x + 22 * d} ${y - 8} l${8 * d} 4 l${-8 * d} 4`}
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <line x1={x} y1={y} x2={x} y2={y - 40} stroke={RED} strokeWidth="2.5" />
      <path
        d={`M${x - 6} ${y - 32} l6 -10 l6 10`}
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
    </g>
  );
}

function YangMirror() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>右と左を入れかえた「鏡の世界」でも、同じ法則が成り立つ？</title>
      <YangSpin x={100} y={95} />
      <line x1="180" y1="20" x2="180" y2="140" stroke={GRAY} strokeWidth="3" />
      <text x="180" y="155" textAnchor="middle" fontSize="10" fill={GRAY}>
        鏡
      </text>
      <YangSpin x={260} y={95} flip />
      <text x="100" y="140" textAnchor="middle" fontSize="11" {...T}>
        ほんとうの世界
      </text>
      <text x="260" y="140" textAnchor="middle" fontSize="11" {...T}>
        鏡の世界
      </text>
    </svg>
  );
}

function YangWeak() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>弱い力（弱い相互作用）では、右と左の対称性がやぶられている</title>
      <rect
        x="40"
        y="45"
        width="120"
        height="50"
        rx="10"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="100" y="75" textAnchor="middle" fontSize="11" {...T}>
        これまでの考え：同じ
      </text>
      <rect
        x="200"
        y="45"
        width="120"
        height="50"
        rx="10"
        fill="#FDE2E2"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="260"
        y="75"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        弱い力：ちがう
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        1956年・楊振寧と李政道の理論
      </text>
    </svg>
  );
}

function YangCobalt() {
  const rays = [
    [-1, -1],
    [-0.6, -1.2],
    [0.2, -1.3],
    [-1.2, -0.4],
    [0.9, -0.9],
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コバルトのベータ崩壊で、電子の飛ぶ向きを測って確かめた</title>
      {rays.map((v, i) => (
        <line
          key={i}
          x1="120"
          y1="90"
          x2={120 + v[0] * 55}
          y2={90 + v[1] * 50}
          stroke={BLUE}
          strokeWidth="2"
        />
      ))}
      <line
        x1="120"
        y1="90"
        x2="150"
        y2="130"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <circle
        cx="120"
        cy="90"
        r="20"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="120"
        y="95"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        Co
      </text>
      <text x="200" y="70" fontSize="11" {...T}>
        電子は、ある向きに
      </text>
      <text x="200" y="88" fontSize="11" {...T}>
        多く飛んだ
      </text>
    </svg>
  );
}

function ToddNucleotide({
  x,
  y,
  sep = 0,
}: {
  x: number;
  y: number;
  sep?: number;
}) {
  return (
    <g>
      <circle
        cx={x - 22 - sep}
        cy={y}
        r="14"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x={x - 22 - sep}
        y={y + 4}
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        リン酸
      </text>
      <polygon
        points={`${x + 22},${y - 14} ${x + 40},${y - 4} ${x + 34},${y + 14} ${x + 10},${y + 14} ${x + 4},${y - 4}`}
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x={x + 22}
        y={y + 5}
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        fill={BLUE}
      >
        糖
      </text>
      <rect
        x={x + 48 + sep}
        y={y - 14}
        width="34"
        height="28"
        rx="4"
        fill="#FDE2E2"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x={x + 65 + sep}
        y={y + 4}
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        fill={RED}
      >
        塩基
      </text>
      {sep === 0 && (
        <>
          <line
            x1={x - 8}
            y1={y}
            x2={x + 4}
            y2={y}
            stroke={INK}
            strokeWidth="2"
          />
          <line
            x1={x + 40}
            y1={y}
            x2={x + 48}
            y2={y}
            stroke={INK}
            strokeWidth="2"
          />
        </>
      )}
    </g>
  );
}

function ToddQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ヌクレオチドは、リン酸・糖・塩基からできている</title>
      <ToddNucleotide x={130} y={70} />
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        DNA・RNA の部品（ヌクレオチド）
      </text>
    </svg>
  );
}

function ToddSplit() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>化学の方法で、ヌクレオチドをばらばらに分けて調べる</title>
      <ToddNucleotide x={140} y={70} sep={30} />
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        化学の方法で分ける（1940年ごろから）
      </text>
    </svg>
  );
}

function ToddCompare() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>分けた部分を、組み立て方がわかっている物質とくらべる</title>
      <rect
        x="30"
        y="45"
        width="120"
        height="50"
        rx="10"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="90" y="75" textAnchor="middle" fontSize="11" {...T}>
        分けた部分
      </text>
      <text
        x="180"
        y="78"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={RED}
      >
        ⇔
      </text>
      <rect
        x="210"
        y="45"
        width="120"
        height="50"
        rx="10"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text x="270" y="68" textAnchor="middle" fontSize="10" {...T}>
        つくり方がわかって
      </text>
      <text x="270" y="83" textAnchor="middle" fontSize="10" {...T}>
        いる物質
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        くらべて、つくりを明らかにする
      </text>
    </svg>
  );
}

function BovetReceptor({
  x,
  y,
  blocked,
}: {
  x: number;
  y: number;
  blocked?: boolean;
}) {
  return (
    <g>
      <path
        d={`M${x - 30} ${y} h20 v-14 h20 v14 h20`}
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      {blocked && (
        <rect
          x={x - 9}
          y={y - 13}
          width="18"
          height="13"
          fill={YEL}
          stroke={INK}
        />
      )}
    </g>
  );
}

function BovetQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ヒスタミンが受け手にとりつくと、アレルギーの反応が起こる</title>
      <BovetReceptor x={180} y={100} />
      <circle cx="180" cy="55" r="11" fill={RED} />
      <text x="205" y="58" fontSize="11" fill={RED} fontWeight="900">
        ヒスタミン
      </text>
      <line x1="180" y1="68" x2="180" y2="82" stroke={RED} strokeWidth="2" />
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        とりつくと、アレルギーの反応
      </text>
    </svg>
  );
}

function BovetBlock() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>抗ヒスタミン薬が受け手をふさぎ、ヒスタミンがとりつけない</title>
      <BovetReceptor x={180} y={100} blocked />
      <circle cx="140" cy="50" r="11" fill={RED} />
      <line
        x1="150"
        y1="58"
        x2="166"
        y2="76"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <text x="200" y="60" fontSize="11" fontWeight="900" {...T}>
        抗ヒスタミン薬がふさぐ
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        1937年・はじめての抗ヒスタミン薬
      </text>
    </svg>
  );
}

function BovetMore() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ほかにも、信号を伝える物質のはたらきをふさぐ物質をつくった</title>
      <BovetReceptor x={90} y={90} blocked />
      <BovetReceptor x={180} y={90} blocked />
      <BovetReceptor x={270} y={90} blocked />
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        いろいろな信号の物質をふさぐ
      </text>
    </svg>
  );
}

function CherenkovQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>水の中では、光は真空の中よりおそく進む</title>
      <text x="30" y="50" fontSize="11" {...T}>
        真空
      </text>
      <line x1="80" y1="45" x2="320" y2="45" stroke={YEL} strokeWidth="4" />
      <path d="M315 38 l10 7 l-10 7" fill={YEL} />
      <rect x="20" y="75" width="320" height="50" rx="6" fill="#E8ECFB" />
      <text x="30" y="105" fontSize="11" {...T}>
        水
      </text>
      <line x1="80" y1="100" x2="240" y2="100" stroke={YEL} strokeWidth="4" />
      <path d="M235 93 l10 7 l-10 7" fill={YEL} />
      <text x="180" y="148" textAnchor="middle" fontSize="11" {...T}>
        水の中の光はおそい
      </text>
    </svg>
  );
}

function CherenkovBlue() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>水の中の放射線を出す物質のまわりに、青い光が見えた</title>
      <rect
        x="120"
        y="30"
        width="120"
        height="110"
        rx="8"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <circle cx="180" cy="90" r="30" fill="#60A5FA" opacity="0.5" />
      <circle cx="180" cy="90" r="8" fill={INK} />
      <text x="260" y="80" fontSize="11" {...T}>
        青っぽい光
      </text>
      <text x="260" y="96" fontSize="11" {...T}>
        （1934年）
      </text>
    </svg>
  );
}

function CherenkovWave() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>光より速い粒子のあとに、引き波のような光ができる</title>
      <rect x="20" y="20" width="320" height="120" rx="6" fill="#E8ECFB" />
      <line
        x1="40"
        y1="80"
        x2="280"
        y2="80"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle cx="280" cy="80" r="6" fill={RED} />
      <line
        x1="280"
        y1="80"
        x2="160"
        y2="30"
        stroke="#2563EB"
        strokeWidth="3"
      />
      <line
        x1="280"
        y1="80"
        x2="160"
        y2="130"
        stroke="#2563EB"
        strokeWidth="3"
      />
      <text x="290" y="70" fontSize="11" fontWeight="900" fill={RED}>
        粒子
      </text>
      <text x="60" y="60" fontSize="11" {...T}>
        引き波のような光
      </text>
    </svg>
  );
}

function SangerChain({
  y,
  n,
  x0 = 40,
  c = BLUE,
}: {
  y: number;
  n: number;
  x0?: number;
  c?: string;
}) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          {i > 0 && (
            <line
              x1={x0 + (i - 1) * 26 + 9}
              y1={y}
              x2={x0 + i * 26 - 9}
              y2={y}
              stroke={GRAY}
              strokeWidth="2"
            />
          )}
          <circle
            cx={x0 + i * 26}
            cy={y}
            r="9"
            fill="#E8ECFB"
            stroke={c}
            strokeWidth="2"
          />
        </g>
      ))}
    </g>
  );
}

function SangerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>タンパク質はアミノ酸のくさり。どんな順番でならんでいる？</title>
      <SangerChain y={70} n={11} x0={50} />
      <text x="180" y="125" textAnchor="middle" fontSize="11" {...T}>
        アミノ酸がどんな順番でならんでいる？
      </text>
    </svg>
  );
}

function SangerCut() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酸で小さな部分に切り、より分けて調べる</title>
      <SangerChain y={60} n={3} x0={50} />
      <SangerChain y={60} n={3} x0={150} />
      <SangerChain y={60} n={3} x0={250} />
      <text x="180" y="115" textAnchor="middle" fontSize="11" {...T}>
        酸で切って、電気泳動・クロマトグラフィーでより分ける
      </text>
    </svg>
  );
}

function SangerChains() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>インスリンの2本のくさりのならび方と、つながり方がわかった</title>
      <SangerChain y={50} n={9} x0={60} c={BLUE} />
      <SangerChain y={100} n={11} x0={40} c={RED} />
      <line x1="112" y1="59" x2="118" y2="91" stroke={YEL} strokeWidth="3" />
      <line x1="216" y1="59" x2="222" y2="91" stroke={YEL} strokeWidth="3" />
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        2本のくさりと、そのつながり（1955年）・イメージ
      </text>
    </svg>
  );
}

function BeadleQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>遺伝子と酵素は、どうかかわっている？</title>
      <rect
        x="40"
        y="55"
        width="100"
        height="44"
        rx="10"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="90"
        y="82"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        遺伝子
      </text>
      <text
        x="180"
        y="84"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <rect
        x="220"
        y="55"
        width="100"
        height="44"
        rx="22"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="270"
        y="82"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        酵素
      </text>
    </svg>
  );
}

function BeadleXray() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>カビに X 線を当てて、遺伝子に変化を起こす</title>
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={40 + i * 20}
          y1="30"
          x2={150 + i * 10}
          y2="80"
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="5 3"
        />
      ))}
      <text x="40" y="22" fontSize="11" fontWeight="900" fill={RED}>
        X 線
      </text>
      <ellipse
        cx="220"
        cy="90"
        rx="70"
        ry="30"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={175 + i * 22}
          cy={88 + (i % 2) * 6}
          r="6"
          fill="#F9A8D4"
        />
      ))}
      <text x="220" y="140" textAnchor="middle" fontSize="11" {...T}>
        カビ（ニューロスポラ）
      </text>
    </svg>
  );
}

function BeadleEnzyme() {
  const rows = [0, 1, 2];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>それぞれの酵素は、それぞれ決まった遺伝子に対応する</title>
      {rows.map((i) => (
        <g key={i}>
          <rect
            x="60"
            y={25 + i * 40}
            width="80"
            height="26"
            rx="6"
            fill="#E8ECFB"
            stroke={BLUE}
            strokeWidth="2"
          />
          <text
            x="100"
            y={43 + i * 40}
            textAnchor="middle"
            fontSize="11"
            fill={BLUE}
          >
            遺伝子{["A", "B", "C"][i]}
          </text>
          <line
            x1="145"
            y1={38 + i * 40}
            x2="205"
            y2={38 + i * 40}
            stroke={GRAY}
            strokeWidth="2"
          />
          <path
            d={`M200 ${32 + i * 40} l8 6 l-8 6`}
            fill="none"
            stroke={GRAY}
            strokeWidth="2"
          />
          <rect
            x="215"
            y={25 + i * 40}
            width="80"
            height="26"
            rx="13"
            fill="#FEF9C3"
            stroke={YEL}
            strokeWidth="2"
          />
          <text
            x="255"
            y={43 + i * 40}
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            酵素{["A", "B", "C"][i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function HeyrovskyQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>液の中に、どんな物質がどれだけとけている？</title>
      <path
        d="M110 30 L110 135 Q110 145 120 145 L240 145 Q250 145 250 135 L250 30"
        fill="none"
        stroke={GRAY}
        strokeWidth="2"
      />
      <rect x="112" y="60" width="136" height="83" fill="#DBEAFE" />
      {[
        [135, 85, BLUE],
        [170, 110, RED],
        [205, 80, YEL],
        [225, 120, BLUE],
        [150, 125, YEL],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill={c as string} />
      ))}
      <text
        x="300"
        y="95"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="22" textAnchor="middle" fontSize="11" {...T}>
        何が、どれだけ入っている？
      </text>
    </svg>
  );
}

function HeyrovskyMercury() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2つの電極の1つに、水銀がしたたる電極を使う</title>
      <path
        d="M90 50 L90 140 Q90 150 100 150 L260 150 Q270 150 270 140 L270 50"
        fill="none"
        stroke={GRAY}
        strokeWidth="2"
      />
      <rect x="92" y="75" width="176" height="73" fill="#DBEAFE" />
      <rect
        x="140"
        y="10"
        width="10"
        height="80"
        fill="#E5E7EB"
        stroke={GRAY}
      />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="145" cy={98 + i * 16} r="5" fill="#9CA3AF" />
      ))}
      <rect x="215" y="20" width="10" height="110" fill={GRAY} />
      <text x="135" y="25" textAnchor="end" fontSize="10" {...T}>
        水銀がしたたる電極
      </text>
      <text x="232" y="35" fontSize="10" {...T}>
        もう1つの電極
      </text>
    </svg>
  );
}

function HeyrovskyCurve() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>決まった電圧で電流が急にふえ、ふえる高さが量を示す</title>
      <line x1="50" y1="135" x2="330" y2="135" stroke={GRAY} strokeWidth="2" />
      <line x1="50" y1="135" x2="50" y2="20" stroke={GRAY} strokeWidth="2" />
      <path
        d="M50 125 L140 122 Q160 120 170 90 Q180 62 200 60 L320 57"
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
      <line
        x1="170"
        y1="135"
        x2="170"
        y2="90"
        stroke={BLUE}
        strokeDasharray="4 3"
      />
      <line x1="300" y1="122" x2="300" y2="58" stroke={BLUE} strokeWidth="2" />
      <text x="170" y="150" textAnchor="middle" fontSize="10" fill={BLUE}>
        物質ごとに決まった電圧
      </text>
      <text x="296" y="95" textAnchor="end" fontSize="10" fill={BLUE}>
        高さ＝量
      </text>
      <text x="330" y="150" textAnchor="end" fontSize="10" {...T}>
        電圧
      </text>
      <text x="56" y="28" fontSize="10" {...T}>
        電流
      </text>
    </svg>
  );
}

function OchoaQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>DNA と RNA は、どうやってつくられる？</title>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={60 + i * 26}
          cy="80"
          r="10"
          fill={i % 2 ? "#F9A8D4" : "#93C5FD"}
        />
      ))}
      <text x="125" y="120" textAnchor="middle" fontSize="11" {...T}>
        DNA・RNA
      </text>
      <text
        x="270"
        y="88"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="270" y="120" textAnchor="middle" fontSize="11" {...T}>
        どの酵素がつくる？
      </text>
    </svg>
  );
}

function OchoaBacteria() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細菌を調べる</title>
      {[
        [110, 70],
        [180, 55],
        [250, 75],
        [150, 105],
        [220, 110],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x - 22}
          y={y - 10}
          width="44"
          height="20"
          rx="10"
          fill="#BBF7D0"
          stroke="#16A34A"
          strokeWidth="2"
        />
      ))}
      <text x="180" y="148" textAnchor="middle" fontSize="11" {...T}>
        細菌を調べた
      </text>
    </svg>
  );
}

function OchoaEnzyme() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>部品（ヌクレオチド）をつなげる酵素</title>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={40 + i * 30}
          cy={50 + (i % 2) * 30}
          r="10"
          fill="#93C5FD"
        />
      ))}
      <rect
        x="140"
        y="50"
        width="80"
        height="40"
        rx="20"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="180"
        y="75"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        酵素
      </text>
      <line x1="225" y1="70" x2="240" y2="70" stroke={GRAY} strokeWidth="2" />
      <line x1="255" y1="70" x2="325" y2="70" stroke={BLUE} strokeWidth="3" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={255 + i * 35} cy="70" r="10" fill="#93C5FD" />
      ))}
      <text x="70" y="130" textAnchor="middle" fontSize="10" {...T}>
        ばらばらの部品
      </text>
      <text x="290" y="130" textAnchor="middle" fontSize="10" {...T}>
        つながった部品
      </text>
    </svg>
  );
}

function KornbergQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>DNA は、どの酵素がつくる？</title>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <circle cx={50 + i * 28} cy="65" r="10" fill="#93C5FD" />
          <circle cx={50 + i * 28} cy="95" r="10" fill="#F9A8D4" />
        </g>
      ))}
      <text x="120" y="130" textAnchor="middle" fontSize="11" {...T}>
        DNA
      </text>
      <text
        x="290"
        y="88"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="290" y="120" textAnchor="middle" fontSize="11" {...T}>
        どの酵素がつくる？
      </text>
    </svg>
  );
}

function KornbergBacteria() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細菌を調べて、酵素を取り出す</title>
      {[
        [80, 60],
        [130, 90],
        [70, 110],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x - 22}
          y={y - 10}
          width="44"
          height="20"
          rx="10"
          fill="#BBF7D0"
          stroke="#16A34A"
          strokeWidth="2"
        />
      ))}
      <line x1="170" y1="85" x2="215" y2="85" stroke={GRAY} strokeWidth="2" />
      <path d="M215 79 L225 85 L215 91 Z" fill={GRAY} />
      <rect
        x="228"
        y="65"
        width="118"
        height="40"
        rx="20"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="287"
        y="89"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        DNAポリメラーゼ
      </text>
      <text x="100" y="148" textAnchor="middle" fontSize="11" {...T}>
        細菌
      </text>
    </svg>
  );
}

function KornbergCopy() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>もとの DNA を手本に、部品から写しをつくる</title>
      <line x1="40" y1="55" x2="320" y2="55" stroke={BLUE} strokeWidth="3" />
      <line x1="50" y1="95" x2="158" y2="95" stroke={RED} strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={50 + i * 36} cy="55" r="10" fill="#93C5FD" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={50 + i * 36} cy="95" r="10" fill="#F9A8D4" />
      ))}
      {[0, 1].map((i) => (
        <circle
          key={i}
          cx={250 + i * 40}
          cy={120 + i * 8}
          r="10"
          fill="#F9A8D4"
        />
      ))}
      <rect
        x="168"
        y="80"
        width="56"
        height="30"
        rx="15"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="196"
        y="99"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        酵素
      </text>
      <text x="40" y="30" fontSize="10" {...T}>
        手本の DNA
      </text>
      <text x="40" y="140" fontSize="10" {...T}>
        できていく写し
      </text>
      <text x="270" y="152" textAnchor="middle" fontSize="10" {...T}>
        部品（ヌクレオチド）
      </text>
    </svg>
  );
}

function GlaserCloud() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>霧箱では、粒子の通り道が見える</title>
      <rect
        x="60"
        y="30"
        width="240"
        height="100"
        rx="10"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      <path
        d="M70 110 Q150 90 290 50"
        fill="none"
        stroke={GRAY}
        strokeWidth="3"
        strokeDasharray="2 4"
      />
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        ウィルソンの霧箱（粒子の通り道が見える）
      </text>
    </svg>
  );
}

function GlaserLiquid() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ふっとう寸前の液体の中を、電気をもった粒子が通る</title>
      <rect
        x="60"
        y="30"
        width="240"
        height="100"
        rx="10"
        fill="#DBEAFE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <line
        x1="40"
        y1="110"
        x2="320"
        y2="50"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        ふっとう寸前の液体
      </text>
      <text x="320" y="20" textAnchor="end" fontSize="10" fill={RED}>
        電気をもった粒子
      </text>
    </svg>
  );
}

function GlaserBubbles() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>圧力を下げると、通り道にそって泡ができる</title>
      <rect
        x="60"
        y="30"
        width="240"
        height="100"
        rx="10"
        fill="#DBEAFE"
        stroke={BLUE}
        strokeWidth="2"
      />
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={72 + i * 20}
          cy={108 - i * 4.4}
          r="4"
          fill="#FFFFFF"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        圧力を下げると泡ができ、写真にとる
      </text>
    </svg>
  );
}

function BurnetQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>体は「自分」と「自分でないもの」をどう見分ける？</title>
      <circle
        cx="110"
        cy="75"
        r="40"
        fill="#DBEAFE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="110"
        y="80"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        自分
      </text>
      <rect
        x="210"
        y="40"
        width="80"
        height="70"
        rx="8"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="250"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        自分でない
      </text>
      <text
        x="180"
        y="82"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        生まれつき？ それとも、あとから身につける？
      </text>
    </svg>
  );
}

function BurnetFetus() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>見分ける力は、おなかの中にいるあいだに身につく</title>
      <line x1="40" y1="90" x2="320" y2="90" stroke={GRAY} strokeWidth="2" />
      <rect
        x="40"
        y="70"
        width="140"
        height="40"
        rx="6"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="110"
        y="95"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        おなかの中（胎児）
      </text>
      <line
        x1="180"
        y1="55"
        x2="180"
        y2="125"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text x="180" y="45" textAnchor="middle" fontSize="10" fill={RED}>
        生まれる
      </text>
      <text x="250" y="78" textAnchor="middle" fontSize="11" {...T}>
        生まれたあと
      </text>
      <text x="110" y="140" textAnchor="middle" fontSize="10" {...T}>
        ここで「自分」を覚える
      </text>
    </svg>
  );
}

function BurnetTransplant() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>考えはメダワーの実験で確かめられ、移植の研究につながった</title>
      <rect
        x="30"
        y="50"
        width="120"
        height="50"
        rx="10"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="90"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        バーネットの考え
      </text>
      <text x="90" y="90" textAnchor="middle" fontSize="10" {...T}>
        （1949年）
      </text>
      <line x1="155" y1="75" x2="200" y2="75" stroke={GRAY} strokeWidth="2" />
      <path d="M200 69 L210 75 L200 81 Z" fill={GRAY} />
      <rect
        x="215"
        y="50"
        width="120"
        height="50"
        rx="10"
        fill="#DCFCE7"
        stroke="#16A34A"
        strokeWidth="2"
      />
      <text
        x="275"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        メダワーが確かめる
      </text>
      <text x="275" y="90" textAnchor="middle" fontSize="10" {...T}>
        胎児どうしの移植
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="11" {...T}>
        → 臓器移植にとって大切な結果
      </text>
    </svg>
  );
}

function HofstadterQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子核の中は、どうなっている？</title>
      <circle
        cx="180"
        cy="75"
        r="55"
        fill="none"
        stroke={GRAY}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle cx="235" cy="75" r="6" fill="#93C5FD" />
      <circle cx="125" cy="75" r="6" fill="#93C5FD" />
      <circle
        cx="180"
        cy="75"
        r="18"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="180"
        y="81"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        まんなかの原子核の中のようすは？
      </text>
    </svg>
  );
}

function HofstadterBeam() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>加速器から電子をぶつけ、はね返り方を調べる</title>
      <rect
        x="20"
        y="62"
        width="90"
        height="26"
        rx="6"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="65"
        y="80"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        加速器
      </text>
      <line
        x1="112"
        y1="75"
        x2="215"
        y2="75"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 3"
      />
      <circle
        cx="230"
        cy="75"
        r="14"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      {[
        [300, 30],
        [320, 80],
        [295, 125],
      ].map(([x, y], i) => (
        <line
          key={i}
          x1="244"
          y1="75"
          x2={x}
          y2={y}
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="5 3"
        />
      ))}
      <text x="165" y="65" textAnchor="middle" fontSize="10" {...T}>
        電子
      </text>
      <text x="230" y="112" textAnchor="middle" fontSize="10" {...T}>
        原子核
      </text>
      <text x="330" y="150" textAnchor="end" fontSize="10" fill={RED}>
        はね返り方を調べる
      </text>
    </svg>
  );
}

function HofstadterInside() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子核や陽子・中性子の中にも、つくりがあった</title>
      <circle
        cx="110"
        cy="75"
        r="40"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      <text x="110" y="140" textAnchor="middle" fontSize="10" {...T}>
        どこも同じ？
      </text>
      <circle
        cx="250"
        cy="75"
        r="40"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="2"
      />
      <circle cx="250" cy="75" r="26" fill="#FCD34D" />
      <circle cx="250" cy="75" r="12" fill="#F59E0B" />
      <text x="250" y="140" textAnchor="middle" fontSize="10" {...T}>
        中につくりがある
      </text>
    </svg>
  );
}

function MossbauerLevels() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        原子核のエネルギーは決まった段にしかなく、段を移るときにガンマ線が出入りする
      </title>
      {[40, 75, 110].map((y, i) => (
        <line
          key={i}
          x1="60"
          y1={y}
          x2="160"
          y2={y}
          stroke={GRAY}
          strokeWidth="3"
        />
      ))}
      <line x1="110" y1="45" x2="110" y2="105" stroke={BLUE} strokeWidth="2" />
      <path d="M104 98 L110 108 L116 98 Z" fill={BLUE} />
      <path
        d="M120 75 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="110" y="140" textAnchor="middle" fontSize="10" {...T}>
        原子核のエネルギーの段
      </text>
      <text x="290" y="65" textAnchor="end" fontSize="10" fill={RED}>
        ガンマ線
      </text>
    </svg>
  );
}

function MossbauerRecoil() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>気体では、ガンマ線を出すと原子が反動ではね返る</title>
      <circle
        cx="160"
        cy="75"
        r="16"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      <path
        d="M180 75 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <line x1="140" y1="75" x2="90" y2="75" stroke={BLUE} strokeWidth="2" />
      <path d="M96 69 L86 75 L96 81 Z" fill={BLUE} />
      <text x="110" y="100" textAnchor="middle" fontSize="10" fill={BLUE}>
        反動
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="11" {...T}>
        気体の中の原子
      </text>
    </svg>
  );
}

function MossbauerCrystal() {
  const pts = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 5; c++) pts.push([90 + c * 30, 45 + r * 30]);
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>結晶の中にうめこむと、反動がなくなる</title>
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="8"
          fill={i === 7 ? "#FDE68A" : "#E5E7EB"}
          stroke={i === 7 ? YEL : GRAY}
          strokeWidth="1.5"
        />
      ))}
      <path
        d="M158 75 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="150" y="145" textAnchor="middle" fontSize="11" {...T}>
        結晶の中の原子（反動なし）
      </text>
    </svg>
  );
}

function CalvinQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>植物は光のエネルギーで、水と二酸化炭素から炭水化物をつくる</title>
      <circle
        cx="60"
        cy="40"
        r="18"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      <text x="60" y="75" textAnchor="middle" fontSize="10" {...T}>
        光
      </text>
      <text
        x="60"
        y="110"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        水 ＋ 二酸化炭素
      </text>
      <line x1="120" y1="106" x2="215" y2="106" stroke={GRAY} strokeWidth="2" />
      <path d="M215 100 L225 106 L215 112 Z" fill={GRAY} />
      <text
        x="170"
        y="96"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text
        x="285"
        y="110"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#16A34A"
      >
        炭水化物
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" {...T}>
        炭素は、どんな道すじを通る？
      </text>
    </svg>
  );
}

function CalvinTracer() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>放射性の炭素を目じるしにして、緑の藻の中を追いかける</title>
      {[
        [80, 70],
        [115, 95],
        [70, 110],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="14"
          fill="#BBF7D0"
          stroke="#16A34A"
          strokeWidth="2"
        />
      ))}
      <circle cx="115" cy="95" r="4" fill={RED} />
      <text x="90" y="145" textAnchor="middle" fontSize="10" {...T}>
        1つの細胞の緑の藻
      </text>
      <line x1="150" y1="90" x2="195" y2="90" stroke={GRAY} strokeWidth="2" />
      <path d="M195 84 L205 90 L195 96 Z" fill={GRAY} />
      <rect
        x="215"
        y="40"
        width="110"
        height="90"
        rx="6"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      {[60, 80, 100, 115].map((y, i) => (
        <rect
          key={i}
          x="245"
          y={y}
          width="50"
          height="8"
          rx="4"
          fill={i === 1 ? RED : "#93C5FD"}
        />
      ))}
      <text x="270" y="145" textAnchor="middle" fontSize="10" {...T}>
        クロマトグラフィーで分ける
      </text>
      <text x="130" y="30" textAnchor="middle" fontSize="10" fill={RED}>
        ● 放射性の炭素（目じるし）
      </text>
    </svg>
  );
}

function CalvinPhosphorus() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        炭水化物ができるとちゅうで、リンをふくむ物質が大切なはたらきをする
      </title>
      {["二酸化炭素", "リンをふくむ物質", "炭水化物"].map((t, i) => (
        <g key={i}>
          <rect
            x={20 + i * 115}
            y="55"
            width="95"
            height="40"
            rx="10"
            fill={i === 1 ? "#FEF9C3" : "#E8ECFB"}
            stroke={i === 1 ? YEL : BLUE}
            strokeWidth="2"
          />
          <text
            x={67 + i * 115}
            y="80"
            textAnchor="middle"
            fontSize="10"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      {[0, 1].map((i) => (
        <path
          key={i}
          d={`M${118 + i * 115} 75 L${132 + i * 115} 75`}
          stroke={GRAY}
          strokeWidth="2"
        />
      ))}
      <text x="180" y="130" textAnchor="middle" fontSize="10" {...T}>
        とちゅうの道すじがわかった
      </text>
    </svg>
  );
}

function BekesyEar() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>音は耳の中で振動になり、電気の信号になって脳へ伝わる</title>
      {["音の波", "膜と骨の振動", "電気の信号", "脳"].map((t, i) => (
        <g key={i}>
          <rect
            x={10 + i * 88}
            y="55"
            width="78"
            height="40"
            rx="10"
            fill={i === 1 ? "#FEF9C3" : "#E8ECFB"}
            stroke={i === 1 ? YEL : BLUE}
            strokeWidth="2"
          />
          <text
            x={49 + i * 88}
            y="80"
            textAnchor="middle"
            fontSize="10"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="130" textAnchor="middle" fontSize="10" {...T}>
        まんなかの「振動」のしくみは？
      </text>
    </svg>
  );
}

function BekesyMicroscope() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>けんび鏡と、続けてとった写真で、膜の振動を調べる</title>
      <rect
        x="60"
        y="30"
        width="20"
        height="70"
        rx="4"
        fill="#E5E7EB"
        stroke={GRAY}
        strokeWidth="2"
      />
      <rect x="45" y="100" width="50" height="10" rx="3" fill={GRAY} />
      <text x="70" y="135" textAnchor="middle" fontSize="10" {...T}>
        けんび鏡
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={140 + i * 50}
            y="45"
            width="42"
            height="50"
            rx="4"
            fill="#FFFFFF"
            stroke={GRAY}
            strokeWidth="1.5"
          />
          <path
            d={`M${144 + i * 50} 70 q10 ${-12 + i * 8} 17 0 t17 0`}
            fill="none"
            stroke={RED}
            strokeWidth="2"
          />
        </g>
      ))}
      <text x="240" y="125" textAnchor="middle" fontSize="10" {...T}>
        続けてとった写真
      </text>
    </svg>
  );
}

function BekesyCochlea() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>うずまき管の中のはたらきを明らかにした</title>
      <path
        d="M180 80 m0 -8 a8 8 0 1 1 -8 8 a16 16 0 1 1 16 16 a26 26 0 1 1 -26 -26 a38 38 0 1 1 38 38"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        耳のおくの「うずまき管」
      </text>
    </svg>
  );
}

function LandauCold() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>とても冷やすと、ヘリウムはまさつなく流れる「超流動」になる</title>
      <rect
        x="40"
        y="30"
        width="16"
        height="90"
        rx="8"
        fill="#FFFFFF"
        stroke={GRAY}
        strokeWidth="2"
      />
      <rect x="43" y="100" width="10" height="17" rx="5" fill={BLUE} />
      <text x="14" y="140" fontSize="10" {...T}>
        絶対零度の少し上
      </text>
      <path
        d="M120 60 Q180 40 240 60 T340 60"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <path
        d="M120 85 Q180 65 240 85 T340 85"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <text
        x="230"
        y="120"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        まさつなく流れる（超流動）
      </text>
    </svg>
  );
}

function LandauQuasi() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>音の振動やうずを「準粒子」として考える</title>
      <path
        d="M40 70 q12 -18 24 0 t24 0 t24 0 t24 0"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="88" y="110" textAnchor="middle" fontSize="10" {...T}>
        音の振動
      </text>
      <path
        d="M260 70 m0 -6 a6 6 0 1 1 -6 6 a14 14 0 1 1 14 14 a24 24 0 1 1 -24 -24"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
      />
      <text x="255" y="120" textAnchor="middle" fontSize="10" {...T}>
        うず
      </text>
      <text
        x="180"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        どちらも「準粒子」と考える
      </text>
    </svg>
  );
}

function LandauLiquids() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2種類の量子液体の理論をつくった</title>
      {[
        ["ボース型", "ヘリウム4", "1941〜1947年"],
        ["フェルミ型", "ヘリウム3", "1956〜1958年"],
      ].map(([a, b, c], i) => (
        <g key={i}>
          <rect
            x={30 + i * 160}
            y="35"
            width="140"
            height="80"
            rx="12"
            fill={i ? "#FEF9C3" : "#DBEAFE"}
            stroke={i ? YEL : BLUE}
            strokeWidth="2"
          />
          <text
            x={100 + i * 160}
            y="62"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            {...T}
          >
            {a}の量子液体
          </text>
          <text
            x={100 + i * 160}
            y="84"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {b}
          </text>
          <text
            x={100 + i * 160}
            y="104"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {c}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PerutzQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酸素を運ぶタンパク質、ヘモグロビンの形は？</title>
      <circle
        cx="110"
        cy="75"
        r="40"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="110"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ヘモグロビン
      </text>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={180 + i * 22}
          cy={60 + (i % 2) * 20}
          r="7"
          fill="#93C5FD"
        />
      ))}
      <text x="202" y="115" textAnchor="middle" fontSize="10" fill={BLUE}>
        酸素
      </text>
      <text
        x="300"
        y="82"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10" {...T}>
        どんな形をしている？
      </text>
    </svg>
  );
}

function PerutzXray() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>結晶に X 線を当て、できた模様を写真にとる</title>
      <line
        x1="20"
        y1="80"
        x2="140"
        y2="80"
        stroke={RED}
        strokeWidth="3"
        strokeDasharray="6 3"
      />
      <text x="60" y="68" textAnchor="middle" fontSize="10" fill={RED}>
        X 線
      </text>
      <polygon
        points="150,55 185,55 200,80 185,105 150,105 135,80"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text x="168" y="125" textAnchor="middle" fontSize="10" {...T}>
        結晶
      </text>
      {[-30, -15, 0, 15, 30].map((d, i) => (
        <line
          key={i}
          x1="200"
          y1="80"
          x2="300"
          y2={80 + d * 1.5}
          stroke={RED}
          strokeWidth="1"
          opacity="0.6"
        />
      ))}
      <rect
        x="300"
        y="25"
        width="40"
        height="110"
        rx="4"
        fill="#F3F4F6"
        stroke={GRAY}
        strokeWidth="2"
      />
      {[35, 57, 80, 102, 125].map((y, i) => (
        <circle key={i} cx="320" cy={y} r="3" fill={GRAY} />
      ))}
      <text x="320" y="150" textAnchor="middle" fontSize="10" {...T}>
        写真の模様
      </text>
    </svg>
  );
}

function PerutzMap() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>模様から、ヘモグロビンの形の地図をえがいた</title>
      <path
        d="M110 60 q30 -40 70 -10 q40 30 70 0 q20 30 -10 60 q-40 30 -70 10 q-40 20 -60 -20 q-20 -20 0 -40 Z"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="180" y="150" textAnchor="middle" fontSize="11" {...T}>
        ヘモグロビンの形（1959年）
      </text>
    </svg>
  );
}

function KendrewQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>筋肉の細胞で酸素をたくわえるタンパク質、ミオグロビン</title>
      <rect
        x="30"
        y="40"
        width="160"
        height="70"
        rx="35"
        fill="#FEE2E2"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="110" y="70" textAnchor="middle" fontSize="11" {...T}>
        筋肉の細胞
      </text>
      <circle
        cx="110"
        cy="90"
        r="10"
        fill="#FCA5A5"
        stroke={RED}
        strokeWidth="1.5"
      />
      {[0, 1].map((i) => (
        <circle key={i} cx={95 + i * 30} cy="90" r="5" fill="#93C5FD" />
      ))}
      <text
        x="270"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ミオグロビン
      </text>
      <text x="270" y="92" textAnchor="middle" fontSize="10" {...T}>
        酸素をたくわえる
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" {...T}>
        原子はどうならんでいる？
      </text>
    </svg>
  );
}

function KendrewSteps() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1957年に立体の模型、1960年にほぼ全体の構造</title>
      {[
        ["1957年", "立体の模型"],
        ["1960年", "ほぼ全体の構造"],
      ].map(([y, t], i) => (
        <g key={i}>
          <rect
            x={30 + i * 170}
            y="45"
            width="130"
            height="60"
            rx="12"
            fill={i ? "#FEF9C3" : "#E8ECFB"}
            stroke={i ? YEL : BLUE}
            strokeWidth="2"
          />
          <text
            x={95 + i * 170}
            y="70"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text
            x={95 + i * 170}
            y="92"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <path d="M165 75 L195 75" stroke={GRAY} strokeWidth="2" />
      <path d="M193 69 L203 75 L193 81 Z" fill={GRAY} />
    </svg>
  );
}

function KendrewFirst() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>タンパク質の原子のならびを、はじめて明らかにした</title>
      {Array.from({ length: 14 }, (_, i) => (
        <circle
          key={i}
          cx={70 + (i % 7) * 36}
          cy={60 + Math.floor(i / 7) * 36 + (i % 2) * 8}
          r="8"
          fill={i % 3 ? "#93C5FD" : "#FCA5A5"}
        />
      ))}
      <text x="180" y="145" textAnchor="middle" fontSize="11" {...T}>
        タンパク質の原子のならびが、はじめてわかった
      </text>
    </svg>
  );
}

function MonodQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細胞の中の化学のはたらきは、DNA の遺伝子が決めている</title>
      <rect
        x="30"
        y="50"
        width="110"
        height="50"
        rx="10"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="85"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        DNA の遺伝子
      </text>
      <line x1="145" y1="75" x2="205" y2="75" stroke={GRAY} strokeWidth="2" />
      <text
        x="175"
        y="66"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill={RED}
      >
        ？
      </text>
      <rect
        x="215"
        y="50"
        width="110"
        height="50"
        rx="25"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="270"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        タンパク質
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10" {...T}>
        情報は、どうやって伝わる？
      </text>
    </svg>
  );
}

function MonodMessenger() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>情報は「使い（メッセンジャー）」が運ぶ。それが RNA だった</title>
      {["DNA", "使い（RNA）", "タンパク質"].map((t, i) => (
        <g key={i}>
          <rect
            x={20 + i * 115}
            y="55"
            width="95"
            height="40"
            rx="10"
            fill={i === 1 ? "#FEE2E2" : "#E8ECFB"}
            stroke={i === 1 ? RED : BLUE}
            strokeWidth="2"
          />
          <text
            x={67 + i * 115}
            y="80"
            textAnchor="middle"
            fontSize="10"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      {[0, 1].map((i) => (
        <path
          key={i}
          d={`M${118 + i * 115} 75 L${132 + i * 115} 75`}
          stroke={GRAY}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

function MonodSwitch() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>遺伝子がはたらくか止まるかも、遺伝子が自分で調節している</title>
      {[
        ["ON", "はたらく", "#DCFCE7", "#16A34A"],
        ["OFF", "止まる", "#F3F4F6", GRAY],
      ].map(([a, b, f, s], i) => (
        <g key={i}>
          <rect
            x={60 + i * 140}
            y="45"
            width="100"
            height="60"
            rx="12"
            fill={f}
            stroke={s}
            strokeWidth="2"
          />
          <text
            x={110 + i * 140}
            y="72"
            textAnchor="middle"
            fontSize="14"
            fontWeight="900"
            {...T}
          >
            {a}
          </text>
          <text
            x={110 + i * 140}
            y="93"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="135" textAnchor="middle" fontSize="10" {...T}>
        遺伝子のスイッチ（1960年代のはじめ）
      </text>
    </svg>
  );
}

function DHodgkinQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>体に大切な物質の、原子のならびは？</title>
      {["ペニシリン", "ビタミンB12"].map((t, i) => (
        <g key={i}>
          <rect
            x={40 + i * 150}
            y="45"
            width="130"
            height="50"
            rx="12"
            fill={i ? "#FEF9C3" : "#DCFCE7"}
            stroke={i ? YEL : "#16A34A"}
            strokeWidth="2"
          />
          <text
            x={105 + i * 150}
            y="76"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        原子はどうならんでいる？
      </text>
    </svg>
  );
}

function DHodgkinXray() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>たくさんの X 線写真と計算で、形をつきとめる</title>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={30 + i * 18}
          y={40 + i * 10}
          width="70"
          height="70"
          rx="4"
          fill="#FFFFFF"
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={105 + (i % 3) * 14}
          cy={95 + Math.floor(i / 3) * 14}
          r="2.5"
          fill={GRAY}
        />
      ))}
      <text x="90" y="150" textAnchor="middle" fontSize="10" {...T}>
        たくさんの X 線写真
      </text>
      <text
        x="200"
        y="85"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={GRAY}
      >
        ＋
      </text>
      <rect
        x="230"
        y="50"
        width="100"
        height="60"
        rx="8"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="280"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        計算と分析
      </text>
    </svg>
  );
}

function DHodgkinResults() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1946年にペニシリン、1956年にビタミンB12の構造を明らかにした</title>
      <line x1="40" y1="90" x2="320" y2="90" stroke={GRAY} strokeWidth="2" />
      {[
        [90, "1946年", "ペニシリン"],
        [260, "1956年", "ビタミンB12"],
      ].map(([x, y, t], i) => (
        <g key={i}>
          <circle cx={x as number} cy="90" r="8" fill={i ? YEL : "#16A34A"} />
          <text
            x={x as number}
            y="70"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            {...T}
          >
            {y}
          </text>
          <text
            x={x as number}
            y="118"
            textAnchor="middle"
            fontSize="11"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TownesStimulated() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        光のつぶが原子に当たると、同じエネルギーのつぶがもう1つ出る（誘導放出）
      </title>
      <line x1="150" y1="40" x2="230" y2="40" stroke={GRAY} strokeWidth="3" />
      <line x1="150" y1="110" x2="230" y2="110" stroke={GRAY} strokeWidth="3" />
      <circle cx="190" cy="40" r="7" fill={BLUE} />
      <path
        d="M190 50 L190 100"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <path
        d="M20 75 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <path
        d="M240 65 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <path
        d="M240 90 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="60" y="105" textAnchor="middle" fontSize="10" fill={RED}>
        光のつぶ1つ
      </text>
      <text x="290" y="125" textAnchor="middle" fontSize="10" fill={RED}>
        同じつぶが2つに
      </text>
      <text x="190" y="140" textAnchor="middle" fontSize="10" {...T}>
        原子のエネルギーの段
      </text>
    </svg>
  );
}

function TownesMaser() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>アンモニアの気体でマイクロ波を強める「メーザー」（1954年）</title>
      <rect
        x="80"
        y="45"
        width="200"
        height="60"
        rx="30"
        fill="#E8ECFB"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="180"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={BLUE}
      >
        アンモニアの気体
      </text>
      <text x="180" y="92" textAnchor="middle" fontSize="10" {...T}>
        マイクロ波が強くなる
      </text>
      <text
        x="180"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        メーザー（1954年）
      </text>
    </svg>
  );
}

function TownesLaser() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>同じしくみで、光でも強められると示した（レーザー、1958年）</title>
      <rect
        x="40"
        y="55"
        width="120"
        height="40"
        rx="8"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <line x1="165" y1="75" x2="330" y2="75" stroke={RED} strokeWidth="5" />
      <text
        x="100"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        光で同じことを
      </text>
      <text
        x="245"
        y="60"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        そろった強い光
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="11" {...T}>
        レーザー（1958年に理論で示す）
      </text>
    </svg>
  );
}

function JensenElectron() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子は、決まった数の入る「殻」に分かれている</title>
      {[25, 45, 65].map((r, i) => (
        <circle
          key={i}
          cx="180"
          cy="80"
          r={r}
          fill="none"
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <circle
        cx="180"
        cy="80"
        r="8"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      {[
        [205, 80],
        [155, 80],
        [180, 35],
        [225, 80],
        [135, 80],
        [180, 145],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={BLUE} />
      ))}
      <text x="300" y="85" textAnchor="middle" fontSize="10" {...T}>
        電子の殻
      </text>
    </svg>
  );
}

function JensenStable() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ある数の核子をもつ原子核は、とくに安定</title>
      <circle
        cx="180"
        cy="75"
        r="40"
        fill="#FDE68A"
        stroke={YEL}
        strokeWidth="2"
      />
      {Array.from({ length: 10 }, (_, i) => (
        <circle
          key={i}
          cx={180 + 22 * Math.cos((i * Math.PI) / 5)}
          cy={75 + 22 * Math.sin((i * Math.PI) / 5)}
          r="6"
          fill={i % 2 ? "#93C5FD" : "#FCA5A5"}
        />
      ))}
      <text x="180" y="140" textAnchor="middle" fontSize="10" {...T}>
        核子（陽子と中性子）の数によって、とくに安定な原子核がある
      </text>
    </svg>
  );
}

function JensenShells() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子核の中の核子も、エネルギーのちがう殻に分かれている</title>
      {[30, 60, 90, 120].map((y, i) => (
        <g key={i}>
          <line x1="110" y1={y} x2="250" y2={y} stroke={GRAY} strokeWidth="2" />
          {Array.from({ length: i + 1 }, (_, j) => (
            <circle
              key={j}
              cx={130 + j * 25}
              cy={y - 7}
              r="5"
              fill={j % 2 ? "#93C5FD" : "#FCA5A5"}
            />
          ))}
        </g>
      ))}
      <text x="256" y="35" fontSize="10" {...T}>
        エネルギー高い
      </text>
      <text x="256" y="125" fontSize="10" {...T}>
        低い
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" {...T}>
        原子核の殻のモデル（1949年）
      </text>
    </svg>
  );
}

function NattaChain() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>プラスチックは、小さな分子が長くつながったもの</title>
      <line x1="30" y1="80" x2="330" y2="80" stroke={GRAY} strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => (
        <circle
          key={i}
          cx={30 + i * 30}
          cy="80"
          r="9"
          fill="#93C5FD"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      <text x="180" y="125" textAnchor="middle" fontSize="11" {...T}>
        小さな分子が長いくさりのようにつながる
      </text>
    </svg>
  );
}

function NattaCatalyst() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>触媒を使って、くさりをつくる</title>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={40 + i * 28}
          cy={60 + (i % 2) * 30}
          r="9"
          fill="#93C5FD"
        />
      ))}
      <rect
        x="130"
        y="55"
        width="100"
        height="40"
        rx="20"
        fill="#FEF9C3"
        stroke={YEL}
        strokeWidth="2"
      />
      <text
        x="180"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        触媒
      </text>
      <line x1="245" y1="75" x2="335" y2="75" stroke={BLUE} strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={250 + i * 27} cy="75" r="8" fill="#93C5FD" />
      ))}
      <text x="180" y="130" textAnchor="middle" fontSize="10" {...T}>
        チーグラーの方法を、ナッタがさらに発展させた
      </text>
    </svg>
  );
}

function NattaOrder() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>くさりの部品の向きがそろうと、ゴムや布のような材料ができる</title>
      <line x1="40" y1="70" x2="320" y2="70" stroke={GRAY} strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <circle cx={50 + i * 38} cy="70" r="8" fill="#93C5FD" />
          <line
            x1={50 + i * 38}
            y1="62"
            x2={50 + i * 38}
            y2="40"
            stroke={RED}
            strokeWidth="2"
          />
          <circle cx={50 + i * 38} cy="38" r="5" fill="#FCA5A5" />
        </g>
      ))}
      <text
        x="180"
        y="110"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        部品の向きがそろったくさり
      </text>
      <text x="180" y="132" textAnchor="middle" fontSize="10" {...T}>
        → ゴムや布のような材料に
      </text>
    </svg>
  );
}

function WignerNucleus() {
  const pts = [
    [160, 70, "p"],
    [180, 62, "n"],
    [198, 74, "p"],
    [170, 88, "n"],
    [190, 92, "p"],
    [208, 90, "n"],
  ] as const;
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子核は陽子と中性子（核子）でできている</title>
      <circle
        cx="184"
        cy="78"
        r="44"
        fill="none"
        stroke={GRAY}
        strokeDasharray="4 4"
      />
      {pts.map(([x, y, k], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill={k === "p" ? RED : BLUE} />
          <text
            x={x}
            y={y + 4}
            textAnchor="middle"
            fontSize="10"
            fontWeight="900"
            fill="#fff"
          >
            {k === "p" ? "＋" : ""}
          </text>
        </g>
      ))}
      <circle cx="40" cy="136" r="7" fill={RED} />
      <text x="52" y="140" fontSize="10" {...T}>
        陽子
      </text>
      <circle cx="100" cy="136" r="7" fill={BLUE} />
      <text x="112" y="140" fontSize="10" {...T}>
        中性子
      </text>
      <text
        x="300"
        y="82"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        まとめる力？
      </text>
    </svg>
  );
}

function WignerRange() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>核子をまとめる力は、近いととても強く、はなれるととても弱い</title>
      <circle cx="40" cy="50" r="10" fill={RED} />
      <circle cx="62" cy="50" r="10" fill={BLUE} />
      <line x1="40" y1="50" x2="62" y2="50" stroke={INK} strokeWidth="6" />
      <text x="140" y="54" fontSize="11" fontWeight="900" {...T}>
        近い → とても強い
      </text>
      <circle cx="40" cy="112" r="10" fill={RED} />
      <circle cx="110" cy="112" r="10" fill={BLUE} />
      <line
        x1="50"
        y1="112"
        x2="100"
        y2="112"
        stroke={GRAY}
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <text x="140" y="116" fontSize="11" fontWeight="900" {...T}>
        はなれる → とても弱い
      </text>
    </svg>
  );
}

function WignerSame() {
  const rows = [
    [RED, RED, "陽子と陽子"],
    [BLUE, BLUE, "中性子と中性子"],
    [RED, BLUE, "陽子と中性子"],
  ] as const;
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>核子どうしの力は、陽子でも中性子でも同じ</title>
      {rows.map(([a, b, l], i) => (
        <g key={i}>
          <circle cx="40" cy={34 + i * 42} r="10" fill={a} />
          <circle cx="62" cy={34 + i * 42} r="10" fill={b} />
          <line
            x1="40"
            y1={34 + i * 42}
            x2="62"
            y2={34 + i * 42}
            stroke={INK}
            strokeWidth="5"
          />
          <text x="90" y={38 + i * 42} fontSize="11" {...T}>
            {l}
          </text>
        </g>
      ))}
      <text
        x="290"
        y="82"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill={YEL}
      >
        ＝ 同じ力
      </text>
    </svg>
  );
}

function EcclesCells() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>神経細胞から神経細胞へ、信号はどう伝わるのか</title>
      <circle cx="70" cy="80" r="26" fill="#93C5FD" />
      <line x1="96" y1="80" x2="170" y2="80" stroke={BLUE} strokeWidth="4" />
      <circle cx="176" cy="80" r="6" fill={BLUE} />
      <circle cx="270" cy="80" r="26" fill="#FCA5A5" />
      <line x1="188" y1="80" x2="244" y2="80" stroke={RED} strokeWidth="4" />
      <text
        x="182"
        y="58"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fill={YEL}
      >
        ？
      </text>
      <text x="70" y="130" textAnchor="middle" fontSize="10" {...T}>
        神経細胞
      </text>
      <text x="270" y="130" textAnchor="middle" fontSize="10" {...T}>
        つぎの神経細胞
      </text>
      <text
        x="182"
        y="130"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        つなぎ目（シナプス）
      </text>
    </svg>
  );
}

function EcclesElectrode() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        とても細い電極を神経細胞に入れて、電気の小さな変化を記録する
      </title>
      <circle cx="120" cy="96" r="34" fill="#93C5FD" />
      <line x1="200" y1="20" x2="128" y2="92" stroke={INK} strokeWidth="2" />
      <rect
        x="230"
        y="24"
        width="100"
        height="56"
        rx="6"
        fill="none"
        stroke={GRAY}
      />
      <polyline
        points="236,60 256,60 262,44 268,70 274,60 324,60"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <line
        x1="200"
        y1="20"
        x2="230"
        y2="40"
        stroke={GRAY}
        strokeDasharray="3 3"
      />
      <text x="280" y="102" textAnchor="middle" fontSize="10" {...T}>
        小さな電気の変化
      </text>
      <text x="120" y="148" textAnchor="middle" fontSize="10" {...T}>
        神経細胞に細い電極
      </text>
    </svg>
  );
}

function EcclesBalance() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        興奮させるシナプスとおさえるシナプスの、どちらが多いかで決まる
      </title>
      <circle cx="250" cy="80" r="30" fill="#E5E7EB" />
      {[30, 60, 90].map((y) => (
        <g key={y}>
          <line
            x1="70"
            y1={y}
            x2="222"
            y2={80 + (y - 60) / 3}
            stroke={RED}
            strokeWidth="3"
          />
          <text
            x="40"
            y={y + 4}
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            fill={RED}
          >
            ＋
          </text>
        </g>
      ))}
      <line x1="70" y1="125" x2="222" y2="92" stroke={BLUE} strokeWidth="3" />
      <text
        x="40"
        y="129"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
      >
        −
      </text>
      <text
        x="250"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ＋が多い
      </text>
      <text x="250" y="136" textAnchor="middle" fontSize="10" {...T}>
        → 興奮する
      </text>
    </svg>
  );
}

function ZieglerCatalyst() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>触媒は反応をはやめるが、できあがったものの一部にはならない</title>
      <circle cx="60" cy="70" r="22" fill={GRAY} />
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        Al
      </text>
      <text x="60" y="114" textAnchor="middle" fontSize="10" {...T}>
        アルミニウムの触媒
      </text>
      <line x1="96" y1="70" x2="150" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="150,64 160,70 150,76" fill={INK} />
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={i} cx={180 + i * 24} cy="70" r="9" fill="#93C5FD" />
      ))}
      <line x1="180" y1="70" x2="300" y2="70" stroke={BLUE} strokeWidth="2" />
      <text x="240" y="114" textAnchor="middle" fontSize="10" {...T}>
        できたくさり（触媒は入らない）
      </text>
    </svg>
  );
}

function ZieglerStep() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        分子がくさりとアルミニウムのあいだに入りこみ、くさりが1つずつのびる
      </title>
      <circle cx="300" cy="70" r="20" fill={GRAY} />
      <text
        x="300"
        y="74"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#fff"
      >
        Al
      </text>
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={60 + i * 34} cy="70" r="10" fill="#93C5FD" />
      ))}
      <line x1="60" y1="70" x2="196" y2="70" stroke={BLUE} strokeWidth="2" />
      <circle cx="240" cy="30" r="10" fill={RED} />
      <path
        d="M240 42 Q240 64 232 70"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <text
        x="180"
        y="124"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        あたらしい分子が入りこむ → くさりが1つのびる
      </text>
    </svg>
  );
}

function LynenCell() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コレステロールは、体の細胞の大事な材料</title>
      <ellipse
        cx="150"
        cy="80"
        rx="90"
        ry="56"
        fill="#FEF3C7"
        stroke={YEL}
        strokeWidth="6"
      />
      <circle cx="150" cy="80" r="18" fill="#FCA5A5" />
      <text
        x="290"
        y="60"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        細胞の膜
      </text>
      <line x1="262" y1="64" x2="236" y2="72" stroke={GRAY} />
      <text x="290" y="110" textAnchor="middle" fontSize="10" {...T}>
        コレステロールは
      </text>
      <text x="290" y="126" textAnchor="middle" fontSize="10" {...T}>
        細胞の材料の1つ
      </text>
    </svg>
  );
}

function LynenAcetic() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酢酸が、コレステロールや脂肪酸の材料になる</title>
      <circle cx="60" cy="80" r="20" fill={RED} />
      <text
        x="60"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill="#fff"
      >
        酢酸
      </text>
      <line x1="84" y1="70" x2="220" y2="44" stroke={INK} strokeWidth="2" />
      <line x1="84" y1="90" x2="220" y2="116" stroke={INK} strokeWidth="2" />
      <rect x="224" y="28" width="110" height="32" rx="8" fill="#FEF3C7" />
      <text
        x="279"
        y="48"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        コレステロール
      </text>
      <rect x="224" y="100" width="110" height="32" rx="8" fill="#DBEAFE" />
      <text
        x="279"
        y="120"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        脂肪酸
      </text>
    </svg>
  );
}

function LynenSteps() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>コレステロールは、たくさんの段階の反応をへてつくられる</title>
      <circle cx="36" cy="80" r="14" fill={RED} />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <line
            x1={52 + i * 42}
            y1="80"
            x2={80 + i * 42}
            y2="80"
            stroke={INK}
            strokeWidth="2"
          />
          <polygon
            points={`${80 + i * 42},75 ${88 + i * 42},80 ${80 + i * 42},85`}
            fill={INK}
          />
        </g>
      ))}
      <rect x="298" y="64" width="60" height="32" rx="8" fill="#FEF3C7" />
      <text
        x="328"
        y="84"
        textAnchor="middle"
        fontSize="8"
        fontWeight="900"
        {...T}
      >
        コレステロール
      </text>
      <text x="36" y="118" textAnchor="middle" fontSize="10" {...T}>
        酢酸
      </text>
      <text
        x="170"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        たくさんの段階の反応
      </text>
    </svg>
  );
}

function BasovAmmonia() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        アンモニアの分子の流れを使って、そろったマイクロ波を出す分子発振器
      </title>
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={i} cx={30 + i * 22} cy="70" r="6" fill={BLUE} />
      ))}
      <line
        x1="20"
        y1="70"
        x2="170"
        y2="70"
        stroke={GRAY}
        strokeDasharray="3 4"
      />
      <rect
        x="180"
        y="40"
        width="80"
        height="60"
        rx="8"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="220"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        発振器
      </text>
      <path
        d="M268 70 q8 -12 16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="90" y="110" textAnchor="middle" fontSize="10" {...T}>
        アンモニアの分子の流れ
      </text>
      <text x="300" y="110" textAnchor="middle" fontSize="10" {...T}>
        そろったマイクロ波
      </text>
    </svg>
  );
}

function BasovSemiconductor() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ガリウムヒ素の結晶に電流を流して、光を出す半導体のレーザー</title>
      <rect
        x="70"
        y="56"
        width="110"
        height="36"
        fill="#DBEAFE"
        stroke={BLUE}
      />
      <text
        x="125"
        y="78"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ガリウムヒ素
      </text>
      <line x1="125" y1="20" x2="125" y2="56" stroke={YEL} strokeWidth="3" />
      <text x="140" y="34" fontSize="10" {...T}>
        電流
      </text>
      <line x1="180" y1="74" x2="320" y2="74" stroke={RED} strokeWidth="4" />
      <text x="250" y="110" textAnchor="middle" fontSize="10" {...T}>
        そろった光（レーザー）
      </text>
    </svg>
  );
}

function ProkhorovRuby() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ルビーの性質を調べ、レーザーの材料にすることを考えた</title>
      <polygon
        points="120,40 160,40 180,80 140,120 100,80"
        fill="#FCA5A5"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="140" y="140" textAnchor="middle" fontSize="10" {...T}>
        ルビー
      </text>
      <line x1="190" y1="80" x2="320" y2="80" stroke={RED} strokeWidth="4" />
      <text
        x="255"
        y="66"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        レーザーの材料に（1957年）
      </text>
    </svg>
  );
}

function ProkhorovCavity() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1958年に考えた、開いた形の空洞</title>
      <rect x="70" y="40" width="8" height="80" fill={BLUE} />
      <rect x="282" y="40" width="8" height="80" fill={BLUE} />
      <path
        d="M80 80 q12 -12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        まわりが閉じていない「開いた形の空洞」
      </text>
      <text x="180" y="28" textAnchor="middle" fontSize="10" {...T}>
        遠赤外線のレーザーのために（1958年）
      </text>
    </svg>
  );
}

function FeynmanFields() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電気をもつ粒子と電磁場のやりとり</title>
      <circle cx="110" cy="80" r="14" fill={RED} />
      <text
        x="110"
        y="85"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        fill="#fff"
      >
        ＋
      </text>
      {[26, 40, 54].map((r) => (
        <circle
          key={r}
          cx="110"
          cy="80"
          r={r}
          fill="none"
          stroke={BLUE}
          strokeDasharray="4 4"
        />
      ))}
      <text x="110" y="150" textAnchor="middle" fontSize="10" {...T}>
        電気をもつ粒子と電磁場
      </text>
      <text
        x="270"
        y="74"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        はじめの理論
      </text>
      <text
        x="270"
        y="94"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        → つくりなおしが必要
      </text>
    </svg>
  );
}

function FeynmanDiagram() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>粒子どうしのやりとりを絵で表すファインマン図</title>
      <line x1="60" y1="20" x2="130" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="130" y1="60" x2="60" y2="100" stroke={INK} strokeWidth="2" />
      <line x1="300" y1="20" x2="230" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="230" y1="60" x2="300" y2="100" stroke={INK} strokeWidth="2" />
      <path
        d="M130 60 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        線と波線で、粒子のやりとりを絵にする
      </text>
    </svg>
  );
}

function FeynmanProbability() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>図を使うと、やりとりが起こる確率を計算しやすくなる</title>
      <rect x="40" y="50" width="90" height="56" rx="8" fill="#DBEAFE" />
      <text
        x="85"
        y="82"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ファインマン図
      </text>
      <line x1="140" y1="78" x2="214" y2="78" stroke={INK} strokeWidth="2" />
      <polygon points="214,72 224,78 214,84" fill={INK} />
      <rect x="230" y="50" width="100" height="56" rx="8" fill="#FEF3C7" />
      <text
        x="280"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        確率の計算
      </text>
      <text x="280" y="94" textAnchor="middle" fontSize="10" {...T}>
        がしやすく
      </text>
    </svg>
  );
}

function SchwingerMagnet() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子の磁気モーメントが、理論で考えたより少し大きかった</title>
      <circle cx="80" cy="80" r="18" fill={BLUE} />
      <text x="80" y="124" textAnchor="middle" fontSize="10" {...T}>
        電子
      </text>
      <rect x="170" y="56" width="60" height="14" fill="#E5E7EB" />
      <text x="160" y="67" textAnchor="end" fontSize="10" {...T}>
        理論
      </text>
      <rect x="170" y="90" width="70" height="14" fill={RED} />
      <text x="160" y="101" textAnchor="end" fontSize="10" {...T}>
        実験
      </text>
      <text
        x="300"
        y="86"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        少し大きい
      </text>
    </svg>
  );
}

function SchwingerRenorm() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1948年、くりこみという方法で問題を解いた</title>
      <rect x="30" y="54" width="100" height="44" rx="8" fill="#E5E7EB" />
      <text
        x="80"
        y="81"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        はじめの理論
      </text>
      <line x1="140" y1="76" x2="214" y2="76" stroke={INK} strokeWidth="2" />
      <polygon points="214,70 224,76 214,82" fill={INK} />
      <text
        x="180"
        y="62"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        くりこみ
      </text>
      <rect x="230" y="54" width="110" height="44" rx="8" fill="#DBEAFE" />
      <text
        x="285"
        y="81"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        新しい量子電磁力学
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="10" {...T}>
        1948年
      </text>
    </svg>
  );
}

function WoodwardCarbon() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>自然の中には、炭素をふくむ有機物がたくさんある</title>
      <polygon
        points="180,30 220,53 220,99 180,122 140,99 140,53"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      {[
        [180, 30],
        [220, 53],
        [220, 99],
        [180, 122],
        [140, 99],
        [140, 53],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill={GRAY} />
          <text
            x={x}
            y={y + 4}
            textAnchor="middle"
            fontSize="9"
            fontWeight="900"
            fill="#fff"
          >
            C
          </text>
        </g>
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="10" {...T}>
        炭素（C）をふくむ有機物
      </text>
    </svg>
  );
}

function WoodwardSteps() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>合成には、こみいったいくつもの段階が必要</title>
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <rect
            x={20 + i * 68}
            y={110 - i * 18}
            width="52"
            height="22"
            rx="4"
            fill="#DBEAFE"
          />
          <text
            x={46 + i * 68}
            y={125 - i * 18}
            textAnchor="middle"
            fontSize="10"
            fontWeight="900"
            {...T}
          >
            {i + 1}
          </text>
        </g>
      ))}
      <text
        x="300"
        y="30"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        めざす物質
      </text>
      <text x="100" y="150" textAnchor="middle" fontSize="10" {...T}>
        いくつもの段階
      </text>
    </svg>
  );
}

function WoodwardList() {
  const items = [
    "キニーネ",
    "コレステロール",
    "コルチゾン",
    "抗生物質",
    "クロロフィル",
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1950〜1960年代に合成した物質</title>
      {items.map((t, i) => (
        <g key={t}>
          <rect
            x={20 + (i % 3) * 110}
            y={30 + Math.floor(i / 3) * 50}
            width="100"
            height="34"
            rx="8"
            fill={t === "クロロフィル" ? "#BBF7D0" : "#FEF3C7"}
          />
          <text
            x={70 + (i % 3) * 110}
            y={52 + Math.floor(i / 3) * 50}
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="148" textAnchor="middle" fontSize="10" {...T}>
        1950〜1960年代に合成した物質の例
      </text>
    </svg>
  );
}

function LwoffPhage() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>バクテリオファージは細菌にとりつき、遺伝子を中に入れる</title>
      <rect
        x="150"
        y="70"
        width="180"
        height="70"
        rx="35"
        fill="#BBF7D0"
        stroke={GRAY}
      />
      <text x="240" y="112" textAnchor="middle" fontSize="10" {...T}>
        細菌
      </text>
      <polygon
        points="80,20 100,32 100,54 80,66 60,54 60,32"
        fill="#DDD6FE"
        stroke={INK}
      />
      <line x1="80" y1="66" x2="140" y2="96" stroke={INK} strokeWidth="2" />
      <path
        d="M150 96 q10 -8 20 0 t20 0"
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
      <text x="80" y="86" textAnchor="middle" fontSize="10" {...T}>
        ファージ
      </text>
      <text
        x="200"
        y="60"
        textAnchor="middle"
        fontSize="10"
        fill={RED}
        fontWeight="900"
      >
        遺伝子
      </text>
    </svg>
  );
}

function LwoffLatent() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ファージの遺伝子が細菌の遺伝子に入りこみ、ねむったままになる
      </title>
      <rect
        x="40"
        y="40"
        width="280"
        height="80"
        rx="40"
        fill="#BBF7D0"
        stroke={GRAY}
      />
      <line x1="80" y1="80" x2="150" y2="80" stroke={BLUE} strokeWidth="4" />
      <line x1="150" y1="80" x2="200" y2="80" stroke={RED} strokeWidth="4" />
      <line x1="200" y1="80" x2="280" y2="80" stroke={BLUE} strokeWidth="4" />
      <text
        x="175"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        zzz
      </text>
      <text x="180" y="146" textAnchor="middle" fontSize="10" {...T}>
        細菌の遺伝子（青）の中で、ファージの遺伝子（赤）がねむる
      </text>
    </svg>
  );
}

function LwoffUv() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>紫外線がきっかけになって、新しいファージがつくられる</title>
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={40 + i * 20}
          y1="20"
          x2={100 + i * 20}
          y2="70"
          stroke="#A855F7"
          strokeWidth="2"
        />
      ))}
      <text x="60" y="16" fontSize="10" fontWeight="900" fill="#A855F7">
        紫外線
      </text>
      <rect
        x="110"
        y="70"
        width="140"
        height="64"
        rx="32"
        fill="#BBF7D0"
        stroke={GRAY}
      />
      {[0, 1, 2].map((i) => (
        <polygon
          key={i}
          points={`${280 + i * 24},${60 + i * 20} ${290 + i * 24},${66 + i * 20} ${290 + i * 24},${78 + i * 20} ${280 + i * 24},${84 + i * 20} ${270 + i * 24},${78 + i * 20} ${270 + i * 24},${66 + i * 20}`}
          fill="#DDD6FE"
          stroke={INK}
        />
      ))}
      <text x="180" y="150" textAnchor="middle" fontSize="10" {...T}>
        目をさまし、新しいファージがつくられる
      </text>
    </svg>
  );
}

function KastlerLevels() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        電子は決まったエネルギーの段にいて、段をうつるとき光を出したりすいこんだりする
      </title>
      {[40, 80, 120].map((y) => (
        <line
          key={y}
          x1="100"
          y1={y}
          x2="220"
          y2={y}
          stroke={GRAY}
          strokeWidth="3"
        />
      ))}
      <circle cx="160" cy="80" r="7" fill={BLUE} />
      <line
        x1="160"
        y1="88"
        x2="160"
        y2="112"
        stroke={BLUE}
        strokeDasharray="3 3"
      />
      <path
        d="M232 100 q8 -8 16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="300" y="104" fontSize="10" {...T}>
        光
      </text>
      <text x="60" y="84" textAnchor="middle" fontSize="10" {...T}>
        決まった段
      </text>
    </svg>
  );
}

function KastlerPump() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>光で電子を高い段へくみ上げる（光ポンピング）</title>
      {[30, 120].map((y) => (
        <line
          key={y}
          x1="140"
          y1={y}
          x2="260"
          y2={y}
          stroke={GRAY}
          strokeWidth="3"
        />
      ))}
      <circle cx="200" cy="30" r="7" fill={BLUE} />
      <line x1="200" y1="112" x2="200" y2="42" stroke={BLUE} strokeWidth="2" />
      <polygon points="194,46 200,36 206,46" fill={BLUE} />
      <path
        d="M40 80 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="80"
        y="66"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        光を当てる
      </text>
      <text x="300" y="34" fontSize="10" {...T}>
        高い段
      </text>
      <text x="300" y="124" fontSize="10" {...T}>
        低い段
      </text>
    </svg>
  );
}

function KastlerPrecise() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        エネルギーの段を正確にはかれるようになり、レーザーの発展にも大切になった
      </title>
      <rect x="30" y="50" width="130" height="50" rx="8" fill="#DBEAFE" />
      <text
        x="95"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        段を正確にはかる
      </text>
      <line x1="170" y1="75" x2="214" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="214,69 224,75 214,81" fill={INK} />
      <rect x="230" y="50" width="110" height="50" rx="8" fill="#FEF3C7" />
      <text
        x="285"
        y="80"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        レーザーの発展
      </text>
    </svg>
  );
}

function MullikenShells() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ボーアのモデルでは、電子は原子核のまわりの殻を回る</title>
      <circle cx="180" cy="80" r="10" fill={RED} />
      {[30, 55].map((r) => (
        <circle key={r} cx="180" cy="80" r={r} fill="none" stroke={GRAY} />
      ))}
      {[
        [210, 80],
        [150, 80],
        [180, 25],
        [235, 80],
        [180, 135],
        [125, 80],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={BLUE} />
      ))}
      <text x="300" y="84" textAnchor="middle" fontSize="10" {...T}>
        決まった数が入る殻
      </text>
    </svg>
  );
}

function MullikenShare() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子どうしが電子を分け合って結びつく</title>
      <circle cx="140" cy="80" r="40" fill="none" stroke={GRAY} />
      <circle cx="220" cy="80" r="40" fill="none" stroke={GRAY} />
      <circle cx="140" cy="80" r="8" fill={RED} />
      <circle cx="220" cy="80" r="8" fill={RED} />
      <circle cx="180" cy="72" r="5" fill={BLUE} />
      <circle cx="180" cy="88" r="5" fill={BLUE} />
      <text x="180" y="148" textAnchor="middle" fontSize="10" {...T}>
        まん中の電子を分け合う
      </text>
    </svg>
  );
}

function MullikenOrbital() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>量子力学で、分子の中の電子の動きを表す分子軌道</title>
      <ellipse cx="180" cy="76" rx="110" ry="44" fill="#DBEAFE" />
      <circle cx="140" cy="76" r="8" fill={RED} />
      <circle cx="220" cy="76" r="8" fill={RED} />
      <circle cx="110" cy="60" r="4" fill={BLUE} />
      <circle cx="250" cy="92" r="4" fill={BLUE} />
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        分子の中の電子の動きを表す「分子軌道」
      </text>
    </svg>
  );
}

function RousCell() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>がんでは、細胞がふつうの決まりをこえてふえていく</title>
      {[0, 1].map((i) => (
        <circle
          key={i}
          cx={60 + i * 34}
          cy="80"
          r="14"
          fill="#DBEAFE"
          stroke={BLUE}
        />
      ))}
      <text x="77" y="124" textAnchor="middle" fontSize="10" {...T}>
        ふつうの細胞
      </text>
      {Array.from({ length: 9 }, (_, i) => (
        <circle
          key={i}
          cx={220 + (i % 3) * 30}
          cy={50 + Math.floor(i / 3) * 30}
          r="13"
          fill="#FECACA"
          stroke={RED}
        />
      ))}
      <text x="250" y="148" textAnchor="middle" fontSize="10" {...T}>
        決まりをこえてふえる
      </text>
    </svg>
  );
}

function RousVirus() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>しゅようの細胞の中に、がんをうつすウイルスがあると考えた</title>
      <circle cx="120" cy="80" r="44" fill="#FECACA" stroke={RED} />
      {[
        [104, 66],
        [136, 72],
        [116, 98],
      ].map(([x, y], i) => (
        <polygon
          key={i}
          points={`${x},${y - 7} ${x + 6},${y - 3} ${x + 6},${y + 3} ${x},${y + 7} ${x - 6},${y + 3} ${x - 6},${y - 3}`}
          fill="#DDD6FE"
          stroke={INK}
        />
      ))}
      <text x="120" y="146" textAnchor="middle" fontSize="10" {...T}>
        しゅようの細胞
      </text>
      <text
        x="270"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        中にウイルス
      </text>
      <text x="270" y="96" textAnchor="middle" fontSize="10" {...T}>
        （1910年）
      </text>
    </svg>
  );
}

function RousGene() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ウイルスが細胞の遺伝子にはたらきかけるとわかり、発見がふたたび注目された
      </title>
      <polygon
        points="70,60 82,67 82,81 70,88 58,81 58,67"
        fill="#DDD6FE"
        stroke={INK}
      />
      <line x1="90" y1="74" x2="150" y2="74" stroke={INK} strokeWidth="2" />
      <polygon points="150,68 160,74 150,80" fill={INK} />
      <path
        d="M180 50 q10 12 0 24 t0 24"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <path
        d="M200 50 q-10 12 0 24 t0 24"
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
      <text x="190" y="130" textAnchor="middle" fontSize="10" {...T}>
        細胞の遺伝子
      </text>
      <text
        x="300"
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ふたたび注目
      </text>
    </svg>
  );
}

function HugginsHormone() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>病気の進み方が、ホルモンによって変わる</title>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={60 + i * 26}
          cy={60 + (i % 2) * 20}
          r="8"
          fill={YEL}
        />
      ))}
      <text x="86" y="120" textAnchor="middle" fontSize="10" {...T}>
        ホルモン
      </text>
      <line x1="140" y1="74" x2="196" y2="74" stroke={INK} strokeWidth="2" />
      <polygon points="196,68 206,74 196,80" fill={INK} />
      <circle cx="260" cy="74" r="34" fill="#FECACA" stroke={RED} />
      <text
        x="260"
        y="78"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        進み方が変わる
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" {...T}>
        1940年ごろ
      </text>
    </svg>
  );
}

function HugginsBalance() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        男性ホルモンをおさえたり、女性ホルモンを加えたりすると、がんの進み方をおさえられた
      </title>
      <rect x="20" y="30" width="140" height="40" rx="8" fill="#DBEAFE" />
      <text
        x="90"
        y="55"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        男性ホルモンをおさえる
      </text>
      <rect x="20" y="90" width="140" height="40" rx="8" fill="#FCE7F3" />
      <text
        x="90"
        y="115"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        女性ホルモンを加える
      </text>
      <line x1="170" y1="80" x2="214" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="214,74 224,80 214,86" fill={INK} />
      <rect x="230" y="58" width="110" height="44" rx="8" fill="#FEF3C7" />
      <text
        x="285"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        進み方をおさえる
      </text>
    </svg>
  );
}

function BetheFusion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>軽い原子核どうしがくっつく核融合でも、エネルギーが出る</title>
      <circle cx="60" cy="80" r="14" fill={RED} />
      <circle cx="120" cy="80" r="14" fill={RED} />
      <text
        x="90"
        y="85"
        textAnchor="middle"
        fontSize="14"
        fontWeight="900"
        {...T}
      >
        ＋
      </text>
      <line x1="146" y1="80" x2="196" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="196,74 206,80 196,86" fill={INK} />
      <circle cx="240" cy="80" r="22" fill={RED} />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={270}
          y1={60 + i * 13}
          x2={320}
          y2={50 + i * 20}
          stroke={YEL}
          strokeWidth="3"
        />
      ))}
      <text x="300" y="140" textAnchor="middle" fontSize="10" {...T}>
        エネルギー
      </text>
      <text x="90" y="124" textAnchor="middle" fontSize="10" {...T}>
        軽い原子核
      </text>
    </svg>
  );
}

function BetheStar() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>星がかがやく大きなエネルギーは、どこから来るのか</title>
      <circle cx="180" cy="80" r="40" fill={YEL} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <line
            key={i}
            x1={180 + Math.cos(a) * 48}
            y1={80 + Math.sin(a) * 48}
            x2={180 + Math.cos(a) * 64}
            y2={80 + Math.sin(a) * 64}
            stroke={YEL}
            strokeWidth="3"
          />
        );
      })}
      <text
        x="180"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        中で核融合
      </text>
    </svg>
  );
}

function BetheCycle() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        明るい星では炭素・窒素サイクル、太陽ではおもに陽子・陽子反応
      </title>
      <circle cx="90" cy="70" r="40" fill="#BFDBFE" />
      <text
        x="90"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        明るい星
      </text>
      <text x="90" y="134" textAnchor="middle" fontSize="10" {...T}>
        炭素・窒素サイクル
      </text>
      <circle cx="270" cy="70" r="28" fill={YEL} />
      <text
        x="270"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        太陽
      </text>
      <text x="270" y="134" textAnchor="middle" fontSize="10" {...T}>
        陽子・陽子反応
      </text>
    </svg>
  );
}

function EigenFast() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        化学反応では、原子や分子が組みかわる。その動きはとても速いことがある
      </title>
      <circle cx="60" cy="70" r="12" fill={RED} />
      <circle cx="84" cy="70" r="12" fill={BLUE} />
      <circle cx="60" cy="104" r="12" fill={YEL} />
      <circle cx="84" cy="104" r="12" fill={GRAY} />
      <line x1="110" y1="87" x2="200" y2="87" stroke={INK} strokeWidth="2" />
      <polygon points="200,81 210,87 200,93" fill={INK} />
      <text
        x="155"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        とても速い
      </text>
      <circle cx="240" cy="70" r="12" fill={RED} />
      <circle cx="240" cy="104" r="12" fill={BLUE} />
      <circle cx="270" cy="70" r="12" fill={YEL} />
      <circle cx="270" cy="104" r="12" fill={GRAY} />
      <text x="180" y="148" textAnchor="middle" fontSize="10" {...T}>
        組みかわる動きを、どうはかる？
      </text>
    </svg>
  );
}

function EigenSound() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>高い振動数の音の波で、速い反応を起こしてはかる</title>
      <path
        d="M20 80 q6 -20 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="68"
        y="40"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={BLUE}
      >
        音の波
      </text>
      <rect
        x="150"
        y="40"
        width="110"
        height="80"
        rx="6"
        fill="#E0F2FE"
        stroke={GRAY}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={170 + i * 18}
          cy={70 + (i % 2) * 20}
          r="5"
          fill={RED}
        />
      ))}
      <text x="205" y="138" textAnchor="middle" fontSize="10" {...T}>
        水にとける塩
      </text>
      <text
        x="310"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        速さを計算
      </text>
    </svg>
  );
}

function EigenScale() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1秒から1ナノ秒（10億分の1秒）まで、とても速い反応をはかる</title>
      <line x1="44" y1="80" x2="316" y2="80" stroke={INK} strokeWidth="2" />
      {[
        [44, "1秒"],
        [130, "1000分の1秒"],
        [230, "100万分の1秒"],
        [316, "1ナノ秒"],
      ].map(([x, t]) => (
        <g key={String(t)}>
          <line x1={x} y1="72" x2={x} y2="88" stroke={INK} strokeWidth="2" />
          <text x={x} y="110" textAnchor="middle" fontSize="9" {...T}>
            {t}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="50"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ここまではかれるようになった（1953〜1963年）
      </text>
    </svg>
  );
}

function GranitEye() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>光は網膜の細胞でとらえられ、信号に変わって、ものが見える</title>
      <circle
        cx="150"
        cy="80"
        r="56"
        fill="#F8FAFC"
        stroke={GRAY}
        strokeWidth="2"
      />
      <path
        d="M190 40 A56 56 0 0 1 190 120"
        fill="none"
        stroke={RED}
        strokeWidth="6"
      />
      <ellipse cx="96" cy="80" rx="8" ry="22" fill="#BFDBFE" />
      {[60, 80, 100].map((y) => (
        <line
          key={y}
          x1="20"
          y1={y}
          x2="96"
          y2={80}
          stroke={YEL}
          strokeWidth="2"
        />
      ))}
      <line
        x1="206"
        y1="80"
        x2="300"
        y2="80"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="214" y="36" fontSize="10" fontWeight="900" fill={RED}>
        網膜
      </text>
      <text x="300" y="104" textAnchor="middle" fontSize="10" {...T}>
        信号 → 見える
      </text>
    </svg>
  );
}

function GranitElectrode() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細かい電極で、網膜の細胞から出る電気の信号を調べる</title>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={60 + i * 22}
          y="70"
          width="14"
          height="50"
          rx="7"
          fill="#FECACA"
        />
      ))}
      <line x1="200" y1="20" x2="112" y2="70" stroke={INK} strokeWidth="2" />
      <rect
        x="220"
        y="30"
        width="110"
        height="56"
        rx="6"
        fill="none"
        stroke={GRAY}
      />
      <polyline
        points="226,64 246,64 252,44 258,74 264,64 324,64"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="110" y="140" textAnchor="middle" fontSize="10" {...T}>
        網膜の細胞
      </text>
      <text x="275" y="104" textAnchor="middle" fontSize="10" {...T}>
        電気の信号
      </text>
    </svg>
  );
}

function GranitCones() {
  const cones = [
    ["#3B82F6", "短い波長"],
    ["#22C55E", "中くらい"],
    ["#EF4444", "長い波長"],
  ] as const;
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>色を感じる細胞（錐体）は、3つのちがう波長の光に反応する</title>
      {cones.map(([c, t], i) => (
        <g key={t}>
          <polygon
            points={`${70 + i * 100},40 ${90 + i * 100},110 ${50 + i * 100},110`}
            fill={c}
          />
          <text
            x={70 + i * 100}
            y="134"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text
        x="170"
        y="24"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        3種類の錐体
      </text>
    </svg>
  );
}

function NorrishFlash() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>とても短い光を出す強いランプで、分子の反応を起こす</title>
      <rect x="30" y="56" width="70" height="40" rx="8" fill={YEL} />
      <text
        x="65"
        y="80"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ランプ
      </text>
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1="104"
          y1={64 + i * 12}
          x2="170"
          y2={64 + i * 12}
          stroke={YEL}
          strokeWidth="4"
        />
      ))}
      <text
        x="137"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
      >
        一瞬の光
      </text>
      <circle cx="210" cy="76" r="12" fill={BLUE} />
      <circle cx="232" cy="76" r="12" fill={RED} />
      <line x1="250" y1="76" x2="276" y2="76" stroke={INK} strokeWidth="2" />
      <polygon points="276,70 286,76 276,82" fill={INK} />
      <circle cx="304" cy="60" r="10" fill={BLUE} />
      <circle cx="324" cy="96" r="10" fill={RED} />
      <text x="270" y="136" textAnchor="middle" fontSize="10" {...T}>
        分子が分かれて反応しやすくなる
      </text>
    </svg>
  );
}

function NorrishSpectrum() {
  const bands = [40, 70, 95, 140, 180, 230, 265];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        物質ごとに決まった光のスペクトルを記録して、反応の進み方を追う
      </title>
      <rect x="30" y="40" width="300" height="40" fill="#111827" />
      {bands.map((x, i) => (
        <rect
          key={i}
          x={30 + x}
          y="40"
          width="4"
          height="40"
          fill={["#3B82F6", "#22C55E", "#EAB308", "#EF4444"][i % 4]}
        />
      ))}
      <text x="180" y="104" textAnchor="middle" fontSize="10" {...T}>
        物質ごとに決まった光の線（スペクトル）
      </text>
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        → 反応の進み方を追う
      </text>
    </svg>
  );
}

function HartlineNetwork() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>目の細胞の信号は、神経細胞のあみの中で処理される</title>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect
            x={50 + i * 60}
            y="30"
            width="20"
            height="40"
            rx="10"
            fill="#FECACA"
          />
          <line
            x1={60 + i * 60}
            y1="70"
            x2={60 + i * 60}
            y2="120"
            stroke={BLUE}
            strokeWidth="2"
          />
          {i < 4 && (
            <line
              x1={60 + i * 60}
              y1="95"
              x2={120 + i * 60}
              y2="95"
              stroke={GRAY}
              strokeDasharray="3 3"
            />
          )}
        </g>
      ))}
      <text x="180" y="146" textAnchor="middle" fontSize="10" {...T}>
        細胞どうしが横でつながる「あみ」
      </text>
    </svg>
  );
}

function HartlineContrast() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1つの細胞が強く反応すると、まわりの細胞の信号がおさえられる</title>
      {[0, 1, 2, 3, 4].map((i) => {
        const strong = i === 2;
        return (
          <g key={i}>
            <rect
              x={50 + i * 60}
              y="40"
              width="20"
              height="40"
              rx="10"
              fill={strong ? RED : "#FECACA"}
            />
            <rect
              x={52 + i * 60}
              y={strong ? 92 : 112}
              width="16"
              height={strong ? 40 : 20}
              fill={strong ? RED : GRAY}
            />
          </g>
        );
      })}
      <line x1="190" y1="60" x2="130" y2="60" stroke={BLUE} strokeWidth="2" />
      <line x1="190" y1="60" x2="250" y2="60" stroke={BLUE} strokeWidth="2" />
      <text
        x="180"
        y="26"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        まん中が光で強く反応 → まわりの信号がおさえられる
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="10" {...T}>
        明るさのちがいがはっきりする
      </text>
    </svg>
  );
}

function WaldVitamin() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>網膜で光を感じる物質ロドプシンには、ビタミンAが入っている</title>
      <rect
        x="40"
        y="50"
        width="200"
        height="60"
        rx="30"
        fill="#FBCFE8"
        stroke="#DB2777"
      />
      <text
        x="110"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ロドプシン
      </text>
      <circle cx="200" cy="80" r="20" fill={YEL} />
      <text
        x="200"
        y="84"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        ビタミンA
      </text>
      <text x="300" y="84" textAnchor="middle" fontSize="10" {...T}>
        大切な材料
      </text>
    </svg>
  );
}

function WaldChange() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>光がロドプシンの形を変え、それが神経の信号のもとになる</title>
      <path
        d="M20 40 q8 -8 16 0 t16 0 t16 0"
        fill="none"
        stroke={YEL}
        strokeWidth="3"
      />
      <text
        x="44"
        y="26"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={YEL}
      >
        光
      </text>
      <polyline
        points="80,90 100,70 120,90 140,70"
        fill="none"
        stroke="#DB2777"
        strokeWidth="4"
      />
      <line x1="160" y1="80" x2="196" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="196,74 206,80 196,86" fill={INK} />
      <line
        x1="220"
        y1="80"
        x2="280"
        y2="80"
        stroke="#DB2777"
        strokeWidth="4"
      />
      <line
        x1="290"
        y1="80"
        x2="340"
        y2="80"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <text x="110" y="124" textAnchor="middle" fontSize="10" {...T}>
        光で形が変わる
      </text>
      <text x="300" y="124" textAnchor="middle" fontSize="10" {...T}>
        → 神経の信号へ
      </text>
    </svg>
  );
}

function NirenbergFlow() {
  const boxes = [
    ["DNA", "#DBEAFE"],
    ["RNA", "#FEF3C7"],
    ["タンパク質", "#DCFCE7"],
  ] as const;
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>遺伝の情報は DNA から RNA、タンパク質へと伝わる</title>
      {boxes.map(([t, c], i) => (
        <g key={t}>
          <rect
            x={20 + i * 120}
            y="54"
            width="90"
            height="44"
            rx="8"
            fill={c}
          />
          <text
            x={65 + i * 120}
            y="81"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
          {i < 2 && (
            <polygon
              points={`${116 + i * 120},70 ${132 + i * 120},76 ${116 + i * 120},82`}
              fill={INK}
            />
          )}
        </g>
      ))}
      <text x="180" y="130" textAnchor="middle" fontSize="10" {...T}>
        1950年代にわかった、情報の流れ
      </text>
    </svg>
  );
}

function NirenbergTriplet() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>3つのヌクレオチドのならびが、1つのアミノ酸に対応する</title>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={40 + i * 30}
          y="40"
          width="26"
          height="26"
          rx="4"
          fill={i < 3 ? "#93C5FD" : "#FCD34D"}
        />
      ))}
      <path d="M40 74 L126 74" stroke={BLUE} strokeWidth="2" />
      <path d="M130 74 L216 74" stroke="#D97706" strokeWidth="2" />
      <circle cx="83" cy="110" r="14" fill="#93C5FD" />
      <circle cx="173" cy="110" r="14" fill="#FCD34D" />
      <line x1="83" y1="78" x2="83" y2="94" stroke={GRAY} />
      <line x1="173" y1="78" x2="173" y2="94" stroke={GRAY} />
      <text x="290" y="58" textAnchor="middle" fontSize="10" {...T}>
        3つのヌクレオチド
      </text>
      <text x="290" y="114" textAnchor="middle" fontSize="10" {...T}>
        → 1つのアミノ酸
      </text>
    </svg>
  );
}

function NirenbergSingle() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        1種類のヌクレオチドの RNA から、1種類のアミノ酸のくさりができた
      </title>
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={i}
          x={30 + i * 20}
          y="40"
          width="16"
          height="20"
          rx="3"
          fill="#93C5FD"
        />
      ))}
      <text x="120" y="80" textAnchor="middle" fontSize="10" {...T}>
        1種類だけの RNA
      </text>
      <line x1="220" y1="50" x2="250" y2="50" stroke={INK} strokeWidth="2" />
      <polygon points="250,44 260,50 250,56" fill={INK} />
      {Array.from({ length: 4 }, (_, i) => (
        <circle key={i} cx={278 + i * 20} cy="50" r="8" fill="#F97316" />
      ))}
      <text x="306" y="80" textAnchor="middle" fontSize="10" {...T}>
        1種類だけのくさり
      </text>
      <text
        x="180"
        y="130"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        遺伝暗号の最初のピース
      </text>
    </svg>
  );
}

function AlvarezHydrogen() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>液体の水素を使った大きな泡箱から、たくさんの写真がとられた</title>
      <rect
        x="30"
        y="40"
        width="160"
        height="80"
        rx="10"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="110"
        y="34"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        液体の水素
      </text>
      <path
        d="M40 100 Q90 60 180 70"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="2 4"
      />
      <path
        d="M40 60 Q100 90 180 110"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="2 4"
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={230 + i * 10}
          y={50 + i * 10}
          width="70"
          height="50"
          rx="4"
          fill="#fff"
          stroke={GRAY}
        />
      ))}
      <text x="285" y="138" textAnchor="middle" fontSize="10" {...T}>
        何百万枚もの写真
      </text>
    </svg>
  );
}

function AlvarezAnalysis() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>写真をコンピューターで調べ、新しい粒子を見つけた</title>
      <rect
        x="30"
        y="50"
        width="90"
        height="60"
        rx="6"
        fill="#fff"
        stroke={GRAY}
      />
      <text x="75" y="84" textAnchor="middle" fontSize="10" {...T}>
        写真
      </text>
      <line x1="126" y1="80" x2="160" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="160,74 170,80 160,86" fill={INK} />
      <rect x="176" y="50" width="80" height="60" rx="6" fill="#1F2937" />
      <text x="216" y="84" textAnchor="middle" fontSize="10" fill="#fff">
        コンピューター
      </text>
      <line x1="262" y1="80" x2="286" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="286,74 296,80 286,86" fill={INK} />
      <circle cx="320" cy="80" r="16" fill={YEL} />
      <text
        x="320"
        y="84"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ?
      </text>
      <text x="290" y="130" textAnchor="middle" fontSize="10" {...T}>
        新しい粒子（共鳴状態）
      </text>
    </svg>
  );
}

function OnsagerHeat() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        熱力学は、熱がほかのエネルギーに変わることを、原子や分子の動きで表す
      </title>
      <rect x="30" y="40" width="120" height="80" rx="8" fill="#FEE2E2" />
      {[
        [55, 60],
        [90, 75],
        [125, 58],
        [70, 100],
        [115, 100],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={RED} />
      ))}
      <text x="90" y="140" textAnchor="middle" fontSize="10" {...T}>
        熱（分子の動き）
      </text>
      <line x1="160" y1="80" x2="206" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="206,74 216,80 206,86" fill={INK} />
      <rect x="226" y="50" width="104" height="60" rx="8" fill="#DBEAFE" />
      <text
        x="278"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ほかのエネルギー
      </text>
    </svg>
  );
}

function OnsagerOneway() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>一方向にしか進まない変化（不可逆過程）</title>
      <line x1="60" y1="70" x2="280" y2="70" stroke={INK} strokeWidth="3" />
      <polygon points="280,62 296,70 280,78" fill={INK} />
      <text
        x="180"
        y="56"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        進む
      </text>
      <line
        x1="280"
        y1="110"
        x2="80"
        y2="110"
        stroke={GRAY}
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <text
        x="180"
        y="132"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        ✕ もとにはもどらない
      </text>
    </svg>
  );
}

function OnsagerRelations() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>不可逆過程の式のあいだのつながりを、相反定理としてまとめた</title>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x="30"
          y={30 + i * 36}
          width="110"
          height="26"
          rx="6"
          fill="#F1F5F9"
          stroke={GRAY}
        />
      ))}
      <text x="85" y="22" textAnchor="middle" fontSize="10" {...T}>
        いろいろな式
      </text>
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1="144"
          y1={43 + i * 36}
          x2="206"
          y2="80"
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      <rect x="210" y="56" width="120" height="48" rx="8" fill="#FEF3C7" />
      <text
        x="270"
        y="78"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        相反定理
      </text>
      <text x="270" y="96" textAnchor="middle" fontSize="9" {...T}>
        （1931年）
      </text>
    </svg>
  );
}

function HolleyTrna() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>tRNA がアミノ酸をリボソームへ運ぶ</title>
      <path
        d="M60 110 L60 60 L80 40 L100 60 L100 110"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="4"
      />
      <circle cx="80" cy="30" r="10" fill="#F97316" />
      <text x="80" y="134" textAnchor="middle" fontSize="10" {...T}>
        tRNA と アミノ酸
      </text>
      <line x1="120" y1="70" x2="200" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="200,64 210,70 200,76" fill={INK} />
      <ellipse cx="270" cy="70" rx="60" ry="34" fill="#E5E7EB" />
      <text
        x="270"
        y="74"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        リボソーム
      </text>
      <text x="270" y="124" textAnchor="middle" fontSize="10" {...T}>
        タンパク質をつくる場所
      </text>
    </svg>
  );
}

function HolleySequence() {
  const cs = ["#93C5FD", "#FCD34D", "#86EFAC", "#FCA5A5"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>10年かけて、tRNA のヌクレオチドのならびをすべて決めた</title>
      {Array.from({ length: 16 }, (_, i) => (
        <rect
          key={i}
          x={20 + i * 20}
          y="56"
          width="16"
          height="24"
          rx="3"
          fill={cs[(i * 7) % 4]}
        />
      ))}
      <text
        x="180"
        y="40"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ヌクレオチドのならびをすべて決めた
      </text>
      <text
        x="180"
        y="112"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        10年かけて、1964年の終わりに完成
      </text>
    </svg>
  );
}

function KhoranaEnzyme() {
  const cs = ["#93C5FD", "#FCD34D", "#86EFAC"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵素の助けをかりて、いろいろな RNA のくさりをつくる</title>
      <ellipse cx="70" cy="80" rx="40" ry="28" fill="#DDD6FE" />
      <text
        x="70"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        酵素
      </text>
      <line x1="114" y1="80" x2="150" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="150,74 160,80 150,86" fill={INK} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x={172 + i * 20}
              y={40 + r * 30}
              width="16"
              height="20"
              rx="3"
              fill={cs[(i + r) % 3]}
            />
          ))}
        </g>
      ))}
      <text x="250" y="148" textAnchor="middle" fontSize="10" {...T}>
        いろいろな RNA のくさり
      </text>
    </svg>
  );
}

function KhoranaProtein() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        つくったタンパク質のアミノ酸のならびから、のこりの暗号を解く
      </title>
      {Array.from({ length: 6 }, (_, i) => (
        <rect
          key={i}
          x={20 + i * 20}
          y="60"
          width="16"
          height="20"
          rx="3"
          fill={i % 2 ? "#FCD34D" : "#93C5FD"}
        />
      ))}
      <line x1="146" y1="70" x2="176" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="176,64 186,70 176,76" fill={INK} />
      {Array.from({ length: 4 }, (_, i) => (
        <circle
          key={i}
          cx={204 + i * 22}
          cy="70"
          r="9"
          fill={i % 2 ? "#F97316" : "#10B981"}
        />
      ))}
      <text x="80" y="104" textAnchor="middle" fontSize="10" {...T}>
        つくった RNA
      </text>
      <text x="237" y="104" textAnchor="middle" fontSize="10" {...T}>
        アミノ酸のならび
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
      >
        → 暗号ののこりのなぞが解ける
      </text>
    </svg>
  );
}

function GellmannMany() {
  const pts = [
    [190, 40],
    [240, 60],
    [290, 35],
    [320, 90],
    [270, 120],
    [215, 122],
    [180, 95],
    [235, 95],
    [330, 125],
    [330, 50],
    [200, 70],
    [260, 30],
  ];
  const cs = ["#93C5FD", "#FCD34D", "#86EFAC", "#FCA5A5", "#DDD6FE"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>新しい加速器で、新しい素粒子がつぎつぎに見つかった</title>
      <rect
        x="16"
        y="60"
        width="110"
        height="40"
        rx="20"
        fill="#E5E7EB"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="71"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        加速器
      </text>
      <line x1="130" y1="80" x2="160" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="160,74 170,80 160,86" fill={INK} />
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={8 + (i % 3) * 2}
          fill={cs[i % 5]}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <text x="255" y="156" textAnchor="middle" fontSize="10" {...T}>
        新しい粒子がたくさん。どう整理する？
      </text>
    </svg>
  );
}

function GellmannSort() {
  const groups = [
    { label: "なかまA", c: "#93C5FD", x: 20 },
    { label: "なかまB", c: "#FCD34D", x: 135 },
    { label: "なかまC", c: "#86EFAC", x: 250 },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>粒子と、粒子どうしのはたらき合いを、なかま分けする</title>
      {groups.map((g) => (
        <g key={g.label}>
          <rect
            x={g.x}
            y="20"
            width="90"
            height="100"
            rx="10"
            fill="none"
            stroke={INK}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={g.x + 25 + (i % 2) * 40}
              cy={50 + Math.floor(i / 2) * 40}
              r="12"
              fill={g.c}
              stroke={INK}
              strokeWidth="1"
            />
          ))}
          <text
            x={g.x + 45}
            y="140"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {g.label}
          </text>
        </g>
      ))}
      <text x="180" y="157" textAnchor="middle" fontSize="10" {...T}>
        なかま分け（分類）
      </text>
    </svg>
  );
}

function GellmannQuark() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>粒子は、クォークという小さな部品が集まってできている</title>
      <circle
        cx="90"
        cy="75"
        r="45"
        fill="#FCD34D"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="90"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        見つかっている粒子
      </text>
      <line x1="145" y1="75" x2="185" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="185,69 195,75 185,81" fill={INK} />
      <circle
        cx="270"
        cy="75"
        r="45"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle cx="270" cy="55" r="13" fill={RED} />
      <circle cx="252" cy="88" r="13" fill={BLUE} />
      <circle cx="288" cy="88" r="13" fill="#86EFAC" />
      <text
        x="270"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        中は小さな部品「クォーク」
      </text>
    </svg>
  );
}

function BartonFlexible() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>炭素の化合物のつくりは、ある程度やわらかい</title>
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={60 + i * 50}
          cy="80"
          r="14"
          fill="#E5E7EB"
          stroke={INK}
          strokeWidth="2"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={74 + i * 50}
          y1="80"
          x2={96 + i * 50}
          y2="80"
          stroke={INK}
          strokeWidth="3"
        />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <text
          key={i}
          x={60 + i * 50}
          y="84"
          textAnchor="middle"
          fontSize="11"
          fontWeight="900"
          {...T}
        >
          C
        </text>
      ))}
      <path
        d="M 210 50 q 12 -14 24 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <polygon points="234,50 230,42 240,44" fill={RED} />
      <text x="290" y="60" textAnchor="middle" fontSize="10" fill={RED} {...T}>
        少し回る・まがる
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" {...T}>
        結びつきは、完全にかたくはない
      </text>
    </svg>
  );
}

function BartonShapes() {
  const shape = (pts: number[][]) => pts.map((p) => p.join(",")).join(" ");
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>同じ分子が、ちがうかたちをとることがある</title>
      <polyline
        points={shape([
          [30, 90],
          [60, 60],
          [100, 70],
          [130, 50],
        ])}
        fill="none"
        stroke={BLUE}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <text
        x="80"
        y="120"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        かたち 1
      </text>
      <text
        x="180"
        y="78"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        ⇄
      </text>
      <polyline
        points={shape([
          [230, 60],
          [260, 90],
          [300, 80],
          [330, 110],
        ])}
        fill="none"
        stroke={BLUE}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <text
        x="280"
        y="135"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        かたち 2
      </text>
      <text x="180" y="155" textAnchor="middle" fontSize="10" {...T}>
        かたちによって、反応のしかたが変わる
      </text>
    </svg>
  );
}

function BartonSteroid() {
  const hex = (cx: number, cy: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${cx + 22 * Math.cos(a)},${cy + 22 * Math.sin(a)}`;
    }).join(" ");
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ステロイドのような、環がつながった分子には、とりやすいかたちがある
      </title>
      <polygon
        points={hex(80, 90)}
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <polygon
        points={hex(118, 68)}
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <polygon
        points={hex(156, 90)}
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <polygon
        points={hex(194, 68)}
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <line x1="230" y1="80" x2="262" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="262,74 272,80 262,86" fill={INK} />
      <text
        x="310"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        反応を
      </text>
      <text
        x="310"
        y="92"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        予想
      </text>
      <text x="140" y="145" textAnchor="middle" fontSize="10" {...T}>
        環がつながった分子（ステロイドなど）
      </text>
    </svg>
  );
}

function HasselRing() {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [180 + 55 * Math.cos(a), 75 + 55 * Math.sin(a)];
  });
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>6つの炭素が輪になった分子（シクロヘキサン）</title>
      <polygon
        points={pts.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke={INK}
        strokeWidth="3"
      />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r="13"
            fill="#E5E7EB"
            stroke={INK}
            strokeWidth="2"
          />
          <text
            x={x}
            y={y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            C
          </text>
        </g>
      ))}
      <text x="180" y="155" textAnchor="middle" fontSize="10" {...T}>
        6つの炭素の輪（シクロヘキサン）
      </text>
    </svg>
  );
}

function HasselDiffraction() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>気体に電子線を当てて、分子のかたちを調べる（電子線回折）</title>
      <rect
        x="16"
        y="62"
        width="70"
        height="36"
        rx="6"
        fill="#E5E7EB"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="51"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        電子線
      </text>
      <line x1="90" y1="80" x2="150" y2="80" stroke={BLUE} strokeWidth="3" />
      <ellipse
        cx="180"
        cy="80"
        rx="30"
        ry="24"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text
        x="180"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        気体
      </text>
      {[-30, -15, 0, 15, 30].map((d) => (
        <line
          key={d}
          x1="210"
          y1="80"
          x2="300"
          y2={80 + d * 1.4}
          stroke={BLUE}
          strokeWidth="1.5"
        />
      ))}
      <rect x="300" y="30" width="10" height="100" fill={GRAY} />
      <text x="290" y="150" textAnchor="middle" fontSize="10" {...T}>
        電子線回折
      </text>
    </svg>
  );
}

function DelbruckPhage() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ファージが細菌にとりつき、遺伝物質を入れると、中で新しいファージがつくられる
      </title>
      <polygon
        points="60,20 78,30 78,50 60,60 42,50 42,30"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <line x1="60" y1="60" x2="60" y2="88" stroke={INK} strokeWidth="3" />
      <text
        x="60"
        y="14"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ファージ
      </text>
      <rect
        x="20"
        y="90"
        width="150"
        height="50"
        rx="25"
        fill="#BBF7D0"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 60 92 q 10 15 30 18"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <text x="120" y="130" textAnchor="middle" fontSize="10" {...T}>
        細菌
      </text>
      <line x1="185" y1="115" x2="215" y2="115" stroke={INK} strokeWidth="2" />
      <polygon points="215,109 225,115 215,121" fill={INK} />
      <rect
        x="235"
        y="90"
        width="110"
        height="50"
        rx="25"
        fill="#BBF7D0"
        stroke={INK}
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon
          key={i}
          points={`${255 + i * 18},104 ${261 + i * 18},108 ${261 + i * 18},116 ${255 + i * 18},120 ${249 + i * 18},116 ${249 + i * 18},108`}
          fill="#DDD6FE"
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <text x="265" y="155" textAnchor="middle" fontSize="10" {...T}>
        中で新しいファージがつくられる
      </text>
    </svg>
  );
}

function DelbruckStats() {
  const h = [20, 45, 70, 40, 18, 8];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ファージの研究に、遺伝の考え方と統計の方法をもちこむ</title>
      <text
        x="90"
        y="40"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        遺伝の考え方
      </text>
      <text
        x="90"
        y="80"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        {...T}
      >
        ＋
      </text>
      <text
        x="90"
        y="120"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        統計の方法
      </text>
      <line x1="190" y1="130" x2="340" y2="130" stroke={INK} strokeWidth="2" />
      {h.map((v, i) => (
        <rect
          key={i}
          x={200 + i * 23}
          y={130 - v}
          width="18"
          height={v}
          fill={BLUE}
        />
      ))}
      <text x="265" y="150" textAnchor="middle" fontSize="10" {...T}>
        統計で調べる
      </text>
    </svg>
  );
}

function DelbruckMutation() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細菌も、突然変異によって変わっていく</title>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={30 + (i % 3) * 50}
          y={40 + Math.floor(i / 3) * 40}
          width="40"
          height="20"
          rx="10"
          fill={i === 4 ? YEL : "#BBF7D0"}
          stroke={INK}
          strokeWidth="2"
        />
      ))}
      <text x="125" y="135" textAnchor="middle" fontSize="10" {...T}>
        細菌にも突然変異がおこる
      </text>
      <line x1="210" y1="70" x2="240" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="240,64 250,70 240,76" fill={INK} />
      <text
        x="300"
        y="66"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        突然変異
      </text>
      <text x="300" y="84" textAnchor="middle" fontSize="10" {...T}>
        （1943年）
      </text>
    </svg>
  );
}

function HersheyDna() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ファージから細菌へ、DNA がわたる</title>
      <polygon
        points="90,20 108,30 108,50 90,60 72,50 72,30"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <line x1="90" y1="60" x2="90" y2="92" stroke={INK} strokeWidth="3" />
      <text
        x="90"
        y="14"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ファージ
      </text>
      <rect
        x="30"
        y="94"
        width="300"
        height="52"
        rx="26"
        fill="#BBF7D0"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 90 96 q 20 30 50 20 q 30 -10 60 10"
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
      <text x="230" y="112" fontSize="11" fontWeight="900" fill={RED} {...T}>
        DNA が中へ
      </text>
      <text x="290" y="138" textAnchor="middle" fontSize="10" {...T}>
        細菌
      </text>
      <text
        x="250"
        y="50"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        遺伝の情報をになうのは
      </text>
      <text
        x="250"
        y="68"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill={BLUE}
        {...T}
      >
        DNA（1952年）
      </text>
    </svg>
  );
}

function AlfvenAurora() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        太陽から飛んでくる電気をおびた粒が、地球の磁場にぶつかってオーロラができる
      </title>
      <circle cx="40" cy="80" r="30" fill={YEL} />
      <text
        x="40"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        太陽
      </text>
      {[60, 75, 90, 105].map((y) => (
        <g key={y}>
          <circle cx="110" cy={y} r="3" fill={RED} />
          <circle cx="140" cy={y + 4} r="3" fill={RED} />
          <circle cx="170" cy={y} r="3" fill={RED} />
        </g>
      ))}
      <text x="140" y="135" textAnchor="middle" fontSize="10" {...T}>
        電気をおびた粒
      </text>
      <ellipse
        cx="290"
        cy="80"
        rx="60"
        ry="55"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <circle
        cx="290"
        cy="80"
        r="26"
        fill="#93C5FD"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="290"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        地球
      </text>
      <path
        d="M 272 52 q 18 -14 36 0"
        fill="none"
        stroke="#22C55E"
        strokeWidth="4"
      />
      <text
        x="290"
        y="20"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        オーロラ
      </text>
      <text
        x="290"
        y="152"
        textAnchor="middle"
        fontSize="10"
        fill={BLUE}
        {...T}
      >
        地球の磁場
      </text>
    </svg>
  );
}

function AlfvenPlasma() {
  const pts = [
    [60, 50],
    [110, 40],
    [160, 70],
    [210, 45],
    [260, 75],
    [300, 50],
    [80, 100],
    [140, 115],
    [200, 100],
    [250, 120],
    [310, 105],
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>プラズマは、電子とイオンでできた気体</title>
      <rect
        x="30"
        y="20"
        width="300"
        height="115"
        rx="14"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      {pts.map(([x, y], i) =>
        i % 2 === 0 ? (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="10"
              fill="#FCA5A5"
              stroke={INK}
              strokeWidth="1"
            />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="900"
              {...T}
            >
              ＋
            </text>
          </g>
        ) : (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="5"
              fill="#93C5FD"
              stroke={INK}
              strokeWidth="1"
            />
            <text x={x} y={y - 8} textAnchor="middle" fontSize="9" {...T}>
              −
            </text>
          </g>
        ),
      )}
      <text x="180" y="153" textAnchor="middle" fontSize="10" {...T}>
        ＋はイオン、−は電子（高い温度でできる）
      </text>
    </svg>
  );
}

function AlfvenMhd() {
  const nodes = [
    { x: 180, y: 30, t: "プラズマの動き" },
    { x: 70, y: 125, t: "電流と電場" },
    { x: 290, y: 125, t: "磁場" },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        電磁流体力学は、プラズマの動き・電流と電場・磁場の関係をあつかう
      </title>
      <polygon
        points="180,48 88,112 272,112"
        fill="none"
        stroke={GRAY}
        strokeWidth="2"
      />
      {nodes.map((n) => (
        <g key={n.t}>
          <rect
            x={n.x - 55}
            y={n.y - 16}
            width="110"
            height="30"
            rx="8"
            fill="#DDD6FE"
            stroke={INK}
            strokeWidth="2"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {n.t}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="95"
        textAnchor="middle"
        fontSize="10"
        fill={RED}
        fontWeight="900"
        {...T}
      >
        電磁流体力学
      </text>
    </svg>
  );
}

function NeelFerro() {
  const s = [40, 40, 40, 40, 40, 40, 40, 40];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>強磁性：小さな磁石がみな同じ向き</title>
      {s.map((v, i) => {
        const x = 40 + i * 40;
        const up = v > 0;
        const len = Math.abs(v);
        return (
          <g key={i}>
            <circle
              cx={x}
              cy="80"
              r="16"
              fill="#E5E7EB"
              stroke={INK}
              strokeWidth="1.5"
            />
            <line
              x1={x}
              y1={up ? 80 + len / 2 : 80 - len / 2}
              x2={x}
              y2={up ? 80 - len / 2 : 80 + len / 2}
              stroke={up ? RED : BLUE}
              strokeWidth="3"
            />
            <polygon
              points={
                up
                  ? `${x - 5},${80 - len / 2 + 6} ${x + 5},${80 - len / 2 + 6} ${x},${80 - len / 2 - 2}`
                  : `${x - 5},${80 + len / 2 - 6} ${x + 5},${80 + len / 2 - 6} ${x},${80 + len / 2 + 2}`
              }
              fill={up ? RED : BLUE}
            />
          </g>
        );
      })}
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        強磁性：みな同じ向き
      </text>
    </svg>
  );
}

function NeelAnti() {
  const s = [40, -40, 40, -40, 40, -40, 40, -40];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>反強磁性：となりあう小さな磁石が反対の向き</title>
      {s.map((v, i) => {
        const x = 40 + i * 40;
        const up = v > 0;
        const len = Math.abs(v);
        return (
          <g key={i}>
            <circle
              cx={x}
              cy="80"
              r="16"
              fill="#E5E7EB"
              stroke={INK}
              strokeWidth="1.5"
            />
            <line
              x1={x}
              y1={up ? 80 + len / 2 : 80 - len / 2}
              x2={x}
              y2={up ? 80 - len / 2 : 80 + len / 2}
              stroke={up ? RED : BLUE}
              strokeWidth="3"
            />
            <polygon
              points={
                up
                  ? `${x - 5},${80 - len / 2 + 6} ${x + 5},${80 - len / 2 + 6} ${x},${80 - len / 2 - 2}`
                  : `${x - 5},${80 + len / 2 - 6} ${x + 5},${80 + len / 2 - 6} ${x},${80 + len / 2 + 2}`
              }
              fill={up ? RED : BLUE}
            />
          </g>
        );
      })}
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        反強磁性：となりどうしが反対の向き
      </text>
    </svg>
  );
}

function NeelFerri() {
  const s = [44, -24, 44, -24, 44, -24, 44, -24];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>フェリ磁性：反対の向きで、大きさがちがう</title>
      {s.map((v, i) => {
        const x = 40 + i * 40;
        const up = v > 0;
        const len = Math.abs(v);
        return (
          <g key={i}>
            <circle
              cx={x}
              cy="80"
              r="16"
              fill="#E5E7EB"
              stroke={INK}
              strokeWidth="1.5"
            />
            <line
              x1={x}
              y1={up ? 80 + len / 2 : 80 - len / 2}
              x2={x}
              y2={up ? 80 - len / 2 : 80 + len / 2}
              stroke={up ? RED : BLUE}
              strokeWidth="3"
            />
            <polygon
              points={
                up
                  ? `${x - 5},${80 - len / 2 + 6} ${x + 5},${80 - len / 2 + 6} ${x},${80 - len / 2 - 2}`
                  : `${x - 5},${80 + len / 2 - 6} ${x + 5},${80 + len / 2 - 6} ${x},${80 + len / 2 + 2}`
              }
              fill={up ? RED : BLUE}
            />
          </g>
        );
      })}
      <text
        x="180"
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        フェリ磁性：反対の向きで、大きさがちがう
      </text>
    </svg>
  );
}

function LeloirCarb() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        炭水化物（糖やでんぷん）は、体の中でどうつくられ、変わるのか
      </title>
      {[0, 1, 2].map((i) => (
        <polygon
          key={i}
          points={`${60 + i * 40},60 ${78 + i * 40},70 ${78 + i * 40},90 ${60 + i * 40},100 ${42 + i * 40},90 ${42 + i * 40},70`}
          fill="#FEF3C7"
          stroke={INK}
          strokeWidth="2"
        />
      ))}
      <text
        x="100"
        y="125"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        糖
      </text>
      <text
        x="190"
        y="88"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={RED}
        {...T}
      >
        ？
      </text>
      {Array.from({ length: 6 }, (_, i) => (
        <circle
          key={i}
          cx={235 + (i % 3) * 30}
          cy={65 + Math.floor(i / 3) * 30}
          r="12"
          fill="#FEF3C7"
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      <text
        x="265"
        y="125"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        でんぷん・グリコーゲン
      </text>
    </svg>
  );
}

function LeloirSugarnuc() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ヌクレオチドと糖がくっついた分子（糖ヌクレオチド）</title>
      <rect
        x="20"
        y="60"
        width="70"
        height="36"
        rx="8"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="55"
        y="83"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ヌクレオチド
      </text>
      <text
        x="108"
        y="84"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        {...T}
      >
        ＋
      </text>
      <polygon
        points="145,58 165,68 165,88 145,98 125,88 125,68"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="145"
        y="83"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        糖
      </text>
      <line x1="180" y1="78" x2="208" y2="78" stroke={INK} strokeWidth="2" />
      <polygon points="208,72 218,78 208,84" fill={INK} />
      <rect
        x="225"
        y="60"
        width="60"
        height="36"
        rx="8"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <polygon
        points="305,58 325,68 325,88 305,98 285,88 285,68"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="285"
        y="125"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
        {...T}
      >
        糖ヌクレオチド（1949年）
      </text>
    </svg>
  );
}

function LeloirBuild() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        糖ヌクレオチドが、グリコーゲンやでんぷんをつくるときに糖をわたす
      </title>
      <rect
        x="20"
        y="62"
        width="44"
        height="32"
        rx="8"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <polygon
        points="82,60 100,70 100,88 82,98 64,88 64,70"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 105 70 q 30 -30 70 0"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <polygon points="175,70 166,64 168,74" fill={RED} />
      <text
        x="140"
        y="40"
        textAnchor="middle"
        fontSize="10"
        fill={RED}
        fontWeight="900"
        {...T}
      >
        糖をわたす
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon
          key={i}
          points={`${200 + i * 30},62 ${214 + i * 30},70 ${214 + i * 30},86 ${200 + i * 30},94 ${186 + i * 30},86 ${186 + i * 30},70`}
          fill="#FEF3C7"
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      <text
        x="260"
        y="125"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        のびていく糖のくさり
      </text>
      <text x="260" y="142" textAnchor="middle" fontSize="10" {...T}>
        （グリコーゲン・でんぷん）
      </text>
    </svg>
  );
}

function KatzNerve() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>神経細胞から筋肉へ、つなぎ目（シナプス）で信号が伝わる</title>
      <circle
        cx="50"
        cy="80"
        r="22"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="50"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        神経細胞
      </text>
      <line x1="72" y1="80" x2="200" y2="80" stroke={INK} strokeWidth="4" />
      <text x="135" y="70" textAnchor="middle" fontSize="10" {...T}>
        神経の線維
      </text>
      <circle
        cx="210"
        cy="80"
        r="10"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="232"
        y="50"
        width="110"
        height="60"
        rx="14"
        fill="#FCA5A5"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="287"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        筋肉
      </text>
      <text
        x="222"
        y="130"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
        {...T}
      >
        シナプス
      </text>
    </svg>
  );
}

function KatzMeasure() {
  const pts =
    "20,90 60,90 70,90 78,60 86,110 94,90 140,90 150,90 158,55 166,115 174,90 220,90 230,90 238,62 246,108 254,90 340,90";
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        電気のわずかな変化をはかって、信号が筋肉を動かすしくみを調べる
      </title>
      <rect
        x="10"
        y="30"
        width="340"
        height="100"
        rx="10"
        fill="#F3F4F6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <polyline points={pts} fill="none" stroke={BLUE} strokeWidth="2.5" />
      <text x="180" y="150" textAnchor="middle" fontSize="10" {...T}>
        電気のわずかな変化をはかる（1950年代）
      </text>
    </svg>
  );
}

function KatzAch() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>シナプスで、アセチルコリンが決まった量ずつ出される</title>
      <path
        d="M 20 40 L 150 40 Q 175 40 175 80 Q 175 120 150 120 L 20 120"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="215"
        y="30"
        width="125"
        height="100"
        rx="12"
        fill="#FCA5A5"
        stroke={INK}
        strokeWidth="2"
      />
      {[0, 1, 2].map((g) => (
        <g key={g}>
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={188 + (i % 2) * 8}
              cy={52 + g * 28 + Math.floor(i / 2) * 8}
              r="3.5"
              fill={YEL}
              stroke={INK}
              strokeWidth="0.8"
            />
          ))}
        </g>
      ))}
      <text
        x="90"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        神経の末端
      </text>
      <text
        x="277"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        筋肉
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" {...T}>
        アセチルコリンが決まった量ずつ出される
      </text>
    </svg>
  );
}

function AxelrodNor() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ノルアドレナリンは、危険なときなどに体のはたらきを高める信号を送る
      </title>
      <path
        d="M 20 40 L 130 40 Q 155 40 155 80 Q 155 120 130 120 L 20 120"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="80"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        神経の末端
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={170 + (i % 2) * 12}
          cy={55 + i * 12}
          r="4"
          fill={RED}
          stroke={INK}
          strokeWidth="0.8"
        />
      ))}
      <text
        x="176"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ノルアドレナリン
      </text>
      <line x1="200" y1="80" x2="240" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="240,74 250,80 240,86" fill={INK} />
      <text
        x="300"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
        {...T}
      >
        はたらきを
      </text>
      <text
        x="300"
        y="94"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
        {...T}
      >
        高める
      </text>
    </svg>
  );
}

function AxelrodReturn() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ノルアドレナリンは、出されたあと、たくわえられていた場所へもどる
      </title>
      <path
        d="M 20 40 L 150 40 Q 175 40 175 80 Q 175 120 150 120 L 20 120"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      <circle
        cx="90"
        cy="80"
        r="26"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="90"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        たくわえ場所
      </text>
      <path
        d="M 118 70 Q 190 30 240 70"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      <polygon points="240,70 230,64 232,74" fill={RED} />
      <text
        x="185"
        y="30"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        信号で出される
      </text>
      <path
        d="M 240 92 Q 190 132 118 92"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
      />
      <polygon points="118,92 128,92 124,100" fill={BLUE} />
      <text
        x="185"
        y="148"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        もとの場所へもどる（1957年）
      </text>
      <rect
        x="250"
        y="40"
        width="95"
        height="80"
        rx="12"
        fill="#FCA5A5"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="297"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        となりの細胞
      </text>
    </svg>
  );
}

function VoneulerVesicle() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        ノルアドレナリンは、小さなふくろ（小胞）の中にたくわえられている
      </title>
      <path
        d="M 20 30 L 200 30 Q 240 30 240 80 Q 240 130 200 130 L 20 130"
        fill="#DDD6FE"
        stroke={INK}
        strokeWidth="2"
      />
      {[
        [70, 60],
        [120, 55],
        [170, 65],
        [95, 100],
        [150, 105],
        [205, 90],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r="16"
            fill="#FEF3C7"
            stroke={INK}
            strokeWidth="1.5"
          />
          {[0, 1, 2].map((k) => (
            <circle
              key={k}
              cx={x - 6 + k * 6}
              cy={y + (k % 2) * 5 - 2}
              r="2.5"
              fill={RED}
            />
          ))}
        </g>
      ))}
      <text
        x="300"
        y="76"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        小さなふくろ
      </text>
      <text
        x="300"
        y="94"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        （小胞）
      </text>
      <text x="130" y="150" textAnchor="middle" fontSize="10" {...T}>
        神経の末端の中
      </text>
    </svg>
  );
}

function GaborPhoto() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>写真にうつるのは、平らな（2次元の）像</title>
      <polygon
        points="60,110 90,50 120,110"
        fill="#93C5FD"
        stroke={INK}
        strokeWidth="2"
      />
      <polygon
        points="90,50 140,70 120,110"
        fill="#60A5FA"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="100"
        y="135"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        奥行きのある物
      </text>
      <line x1="160" y1="80" x2="200" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="200,74 210,80 200,86" fill={INK} />
      <rect
        x="225"
        y="40"
        width="100"
        height="80"
        fill="#F3F4F6"
        stroke={INK}
        strokeWidth="2"
      />
      <polygon
        points="250,105 275,55 300,105"
        fill="#93C5FD"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        写真は平ら（2次元）
      </text>
    </svg>
  );
}

function GaborRecord() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>物にあたった光と、参照光をいっしょにフィルムに記録する</title>
      <rect
        x="10"
        y="66"
        width="44"
        height="28"
        rx="6"
        fill={YEL}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="32"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        光
      </text>
      <line x1="54" y1="74" x2="140" y2="40" stroke={RED} strokeWidth="2" />
      <polygon
        points="140,25 160,60 120,60"
        fill="#93C5FD"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="140"
        y="18"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        物
      </text>
      <line x1="160" y1="45" x2="290" y2="75" stroke={RED} strokeWidth="2" />
      <line
        x1="54"
        y1="86"
        x2="290"
        y2="95"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 3"
      />
      <text
        x="170"
        y="112"
        textAnchor="middle"
        fontSize="10"
        fill={BLUE}
        fontWeight="900"
        {...T}
      >
        参照光（物にあたらない光）
      </text>
      <rect x="292" y="40" width="12" height="90" fill={GRAY} />
      <text
        x="298"
        y="148"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        フィルム
      </text>
    </svg>
  );
}

function GaborReplay() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>フィルムに参照光だけをあてると、奥行きのある像があらわれる</title>
      <line
        x1="20"
        y1="80"
        x2="110"
        y2="80"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="6 3"
      />
      <text
        x="65"
        y="70"
        textAnchor="middle"
        fontSize="10"
        fill={BLUE}
        fontWeight="900"
        {...T}
      >
        参照光だけ
      </text>
      <rect x="112" y="35" width="12" height="90" fill={GRAY} />
      <line x1="124" y1="80" x2="220" y2="55" stroke={RED} strokeWidth="2" />
      <line x1="124" y1="80" x2="220" y2="105" stroke={RED} strokeWidth="2" />
      <polygon
        points="260,110 290,50 320,110"
        fill="#93C5FD"
        fillOpacity="0.7"
        stroke={INK}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <polygon
        points="290,50 335,70 320,110"
        fill="#60A5FA"
        fillOpacity="0.7"
        stroke={INK}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text
        x="290"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        奥行きのある像
      </text>
    </svg>
  );
}

function HerzbergRadical() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        分子がこわれて、すぐに結びつく小さな部分（フリーラジカル）ができる
      </title>
      <circle
        cx="45"
        cy="80"
        r="16"
        fill="#93C5FD"
        stroke={INK}
        strokeWidth="2"
      />
      <line x1="61" y1="80" x2="79" y2="80" stroke={INK} strokeWidth="3" />
      <circle
        cx="95"
        cy="80"
        r="16"
        fill="#FCA5A5"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="70"
        y="125"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        分子
      </text>
      <line x1="125" y1="80" x2="150" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="150,74 160,80 150,86" fill={INK} />
      <circle
        cx="185"
        cy="65"
        r="16"
        fill="#93C5FD"
        stroke={INK}
        strokeWidth="2"
      />
      <circle
        cx="225"
        cy="95"
        r="16"
        fill="#FCA5A5"
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx="200" cy="50" r="3" fill={RED} />
      <circle cx="210" cy="110" r="3" fill={RED} />
      <text
        x="205"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fill={RED}
        {...T}
      >
        フリーラジカル
      </text>
      <line x1="250" y1="80" x2="275" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="275,74 285,80 275,86" fill={INK} />
      <text
        x="320"
        y="76"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        すぐに
      </text>
      <text
        x="320"
        y="92"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        新しい分子に
      </text>
    </svg>
  );
}

function HerzbergSpectrum() {
  const lines = [40, 62, 95, 140, 152, 190, 230, 262];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>分子は決まった波長の光を吸収する（スペクトル）</title>
      <defs>
        <linearGradient id="hz-spec" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="0.2" stopColor="#2563EB" />
          <stop offset="0.4" stopColor="#10B981" />
          <stop offset="0.6" stopColor="#FACC15" />
          <stop offset="0.8" stopColor="#F97316" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
      </defs>
      <rect x="30" y="45" width="300" height="50" fill="url(#hz-spec)" />
      {lines.map((x) => (
        <rect key={x} x={30 + x} y="45" width="4" height="50" fill={INK} />
      ))}
      <text
        x="180"
        y="120"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        黒い線＝分子が吸収した光
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" {...T}>
        線のならびから、分子の形がわかる
      </text>
    </svg>
  );
}

function HerzbergRadicalmap() {
  const items = ["メチル", "メチレン", "ほか多数"];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1950〜1960年代に、多くのフリーラジカルの形を明らかにした</title>
      {items.map((t, i) => (
        <g key={t}>
          <rect
            x={30 + i * 105}
            y="45"
            width="90"
            height="56"
            rx="10"
            fill="#FEF3C7"
            stroke={INK}
            strokeWidth="2"
          />
          <text
            x={75 + i * 105}
            y="78"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            {...T}
          >
            {t}
          </text>
        </g>
      ))}
      <text x="180" y="130" textAnchor="middle" fontSize="10" {...T}>
        フリーラジカルの形を地図のように明らかにした（1950〜1960年代）
      </text>
    </svg>
  );
}

function SutherlandSignal() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>体の中の知らせは、電気の信号とホルモンで伝わる</title>
      <rect
        x="20"
        y="40"
        width="130"
        height="80"
        rx="14"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="85"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        電気の信号
      </text>
      <path
        d="M40 95 l15 -12 l10 20 l15 -20 l10 20 l15 -20 l10 12"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <rect
        x="210"
        y="40"
        width="130"
        height="80"
        rx="14"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="275"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ホルモン
      </text>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={240 + i * 20} cy={95} r="6" fill={RED} />
      ))}
      <text x="180" y="148" textAnchor="middle" fontSize="10" {...T}>
        細胞にとどいたあとは？ ← ここがなぞだった
      </text>
    </svg>
  );
}

function SutherlandRelay() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細胞から細胞へはホルモン、細胞の中では別の伝え役</title>
      <circle cx="40" cy="80" r="10" fill={RED} />
      <text
        x="40"
        y="115"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        アドレナリン
      </text>
      <line x1="55" y1="80" x2="110" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="110,74 120,80 110,86" fill={INK} />
      <ellipse
        cx="240"
        cy="80"
        rx="115"
        ry="60"
        fill="#F0FDF4"
        stroke={INK}
        strokeWidth="3"
      />
      <text
        x="240"
        y="40"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        細胞
      </text>
      <circle cx="160" cy="80" r="9" fill={YEL} stroke={INK} strokeWidth="2" />
      <line
        x1="172"
        y1="80"
        x2="225"
        y2="80"
        stroke={INK}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <polygon points="225,74 235,80 225,86" fill={INK} />
      <text
        x="290"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        中で伝える
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="10" {...T}>
        1番目の伝え役＝ホルモン、2番目の伝え役＝？
      </text>
    </svg>
  );
}

function SutherlandCamp() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>サイクリックAMP（cAMP）が細胞の中で2番目の伝え役になる</title>
      <rect
        x="20"
        y="55"
        width="80"
        height="44"
        rx="10"
        fill="#FEE2E2"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="60"
        y="82"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ホルモン
      </text>
      <line x1="100" y1="77" x2="135" y2="77" stroke={INK} strokeWidth="2" />
      <polygon points="135,71 145,77 135,83" fill={INK} />
      <rect
        x="148"
        y="50"
        width="80"
        height="54"
        rx="10"
        fill={YEL}
        stroke={INK}
        strokeWidth="3"
      />
      <text
        x="188"
        y="82"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        cAMP
      </text>
      <line x1="228" y1="77" x2="263" y2="77" stroke={INK} strokeWidth="2" />
      <polygon points="263,71 273,77 263,83" fill={INK} />
      <rect
        x="276"
        y="55"
        width="70"
        height="44"
        rx="10"
        fill="#DCFCE7"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="311"
        y="82"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        はたらき
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10" {...T}>
        1960年ごろ、cAMP が「2番目の伝え役」だと示した
      </text>
    </svg>
  );
}

function CooperZero() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>とても冷やすと、電気抵抗がゼロになる</title>
      <line x1="40" y1="130" x2="330" y2="130" stroke={INK} strokeWidth="2" />
      <line x1="40" y1="130" x2="40" y2="20" stroke={INK} strokeWidth="2" />
      <text x="185" y="152" textAnchor="middle" fontSize="10" {...T}>
        温度（右ほど高い）
      </text>
      <text x="48" y="18" fontSize="10" {...T}>
        電気抵抗
      </text>
      <polyline
        points="320,40 200,75 130,95 110,100"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <line x1="110" y1="100" x2="110" y2="128" stroke={RED} strokeWidth="3" />
      <line x1="44" y1="128" x2="110" y2="128" stroke={RED} strokeWidth="4" />
      <text
        x="76"
        y="118"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill={RED}
        {...T}
      >
        ゼロ
      </text>
    </svg>
  );
}

function CooperPair() {
  const atoms = [0, 1, 2, 3, 4, 5].flatMap((i) =>
    [0, 1, 2].map((j) => [60 + i * 48, 40 + j * 40]),
  );
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子と結晶の原子が作用しあい、電子が2つずつ対になる</title>
      {atoms.map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="9"
          fill="#E5E7EB"
          stroke={GRAY}
          strokeWidth="1.5"
        />
      ))}
      <ellipse
        cx="160"
        cy="80"
        rx="46"
        ry="18"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <circle cx="135" cy="80" r="7" fill={BLUE} />
      <circle cx="185" cy="80" r="7" fill={BLUE} />
      <text x="160" y="150" textAnchor="middle" fontSize="10" {...T}>
        電子（青）が2つずつ「対」になる
      </text>
    </svg>
  );
}

function CooperBcs() {
  const ppl = [
    ["B", "バーディーン"],
    ["C", "クーパー"],
    ["S", "シュリーファー"],
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>3人の頭文字をとって BCS理論（1957年）</title>
      {ppl.map(([k, n], i) => (
        <g key={k}>
          <rect
            x={30 + i * 105}
            y="35"
            width="90"
            height="70"
            rx="12"
            fill={i === 1 ? YEL : "#F3F4F6"}
            stroke={INK}
            strokeWidth="2"
          />
          <text
            x={75 + i * 105}
            y="72"
            textAnchor="middle"
            fontSize="24"
            fontWeight="900"
            {...T}
          >
            {k}
          </text>
          <text
            x={75 + i * 105}
            y="95"
            textAnchor="middle"
            fontSize="10"
            {...T}
          >
            {n}
          </text>
        </g>
      ))}
      <text
        x="180"
        y="138"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        1957年 BCS理論
      </text>
    </svg>
  );
}

function AnfinsenChain() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        アミノ酸のくさりは、決まった形に折りたたまれる。その形は何で決まるのか
      </title>
      <line x1="30" y1="55" x2="50" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="50" y1="55" x2="70" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="70" y1="55" x2="90" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="90" y1="55" x2="110" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="55" x2="130" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="130" y1="55" x2="150" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="150" y1="55" x2="170" y2="55" stroke={INK} strokeWidth="2" />
      <circle
        cx="30"
        cy="55"
        r="7"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="50"
        cy="55"
        r="7"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="70"
        cy="55"
        r="7"
        fill="#F7C8BE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="90"
        cy="55"
        r="7"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="110"
        cy="55"
        r="7"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="130"
        cy="55"
        r="7"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="150"
        cy="55"
        r="7"
        fill="#F7C8BE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="170"
        cy="55"
        r="7"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="100"
        y="90"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        アミノ酸のくさり
      </text>
      <line x1="188" y1="55" x2="222" y2="55" stroke={INK} strokeWidth="2" />
      <polygon points="222,49 232,55 222,61" fill={INK} />
      <line x1="250" y1="40" x2="270" y2="35" stroke={INK} strokeWidth="2" />
      <line x1="270" y1="35" x2="290" y2="45" stroke={INK} strokeWidth="2" />
      <line x1="290" y1="45" x2="300" y2="62" stroke={INK} strokeWidth="2" />
      <line x1="300" y1="62" x2="288" y2="78" stroke={INK} strokeWidth="2" />
      <line x1="288" y1="78" x2="268" y2="80" stroke={INK} strokeWidth="2" />
      <line x1="268" y1="80" x2="254" y2="68" stroke={INK} strokeWidth="2" />
      <line x1="254" y1="68" x2="268" y2="56" stroke={INK} strokeWidth="2" />
      <circle
        cx="250"
        cy="40"
        r="7"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="270"
        cy="35"
        r="7"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="290"
        cy="45"
        r="7"
        fill="#F7C8BE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="300"
        cy="62"
        r="7"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="288"
        cy="78"
        r="7"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="268"
        cy="80"
        r="7"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="254"
        cy="68"
        r="7"
        fill="#F7C8BE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="268"
        cy="56"
        r="7"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="275"
        y="108"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        決まった形
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        折りたたまれ方は、何で決まる？
      </text>
    </svg>
  );
}

function AnfinsenRnase() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵素リボヌクレアーゼは、RNAを小さな部品に分ける</title>
      <rect
        x="25"
        y="50"
        width="90"
        height="16"
        rx="8"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="70"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        RNA
      </text>
      <circle cx="170" cy="58" r="26" fill={YEL} stroke={INK} strokeWidth="2" />
      <text
        x="170"
        y="56"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        リボヌク
      </text>
      <text
        x="170"
        y="68"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        レアーゼ
      </text>
      <text
        x="170"
        y="102"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={GRAY}
      >
        酵素（タンパク質のなかま）
      </text>
      <line x1="205" y1="58" x2="232" y2="58" stroke={INK} strokeWidth="2" />
      <polygon points="232,52 242,58 232,64" fill={INK} />
      <rect
        x="255"
        y="50"
        width="24"
        height="16"
        rx="8"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="287"
        y="50"
        width="24"
        height="16"
        rx="8"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="319"
        y="50"
        width="24"
        height="16"
        rx="8"
        fill="#DDF3E4"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="299"
        y="85"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        小さな部品
      </text>
      <text
        x="180"
        y="138"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        この酵素を使って、形の決まり方をしらべた
      </text>
    </svg>
  );
}

function AnfinsenFold() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        1961年、折りたたまれ方はアミノ酸のならび方だけで決まると示した
      </title>
      <rect
        x="20"
        y="30"
        width="130"
        height="60"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="85"
        y="56"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        アミノ酸の
      </text>
      <text
        x="85"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ならび方
      </text>
      <line x1="158" y1="60" x2="198" y2="60" stroke={RED} strokeWidth="2.5" />
      <polygon points="198,54 208,60 198,66" fill={RED} />
      <text
        x="183"
        y="48"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        だけで決まる
      </text>
      <rect
        x="216"
        y="30"
        width="124"
        height="60"
        rx="10"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="278"
        y="56"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        くさりの
      </text>
      <text
        x="278"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        折りたたまれ方
      </text>
      <text
        x="180"
        y="116"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        ほかの遺伝の情報はいらない（1961年）
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={GRAY}
      >
        ノーベル財団の説明をもとにした図
      </text>
    </svg>
  );
}

function GiaeverWall() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        古い物理学では通れないかべを、粒が通りぬけることがある（トンネル効果）
      </title>
      <rect
        x="165"
        y="20"
        width="30"
        height="90"
        fill={GRAY}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="180"
        y="125"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        かべ
      </text>
      <circle cx="70" cy="65" r="10" fill={BLUE} />
      <line x1="85" y1="65" x2="150" y2="65" stroke={INK} strokeWidth="2" />
      <line
        x1="150"
        y1="65"
        x2="210"
        y2="65"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <line x1="210" y1="65" x2="270" y2="65" stroke={RED} strokeWidth="2" />
      <polygon points="270,59 280,65 270,71" fill={RED} />
      <circle cx="295" cy="65" r="10" fill={BLUE} opacity="0.5" />
      <text
        x="70"
        y="95"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        粒（波でもある）
      </text>
      <text
        x="290"
        y="95"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        通りぬける
      </text>
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        これを「トンネル効果」という
      </text>
    </svg>
  );
}

function GiaeverLayer() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>金属のあいだに、うすい酸化物の層をはさむ</title>
      <rect
        x="60"
        y="40"
        width="105"
        height="60"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="165"
        y="40"
        width="14"
        height="60"
        fill={YEL}
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="179"
        y="40"
        width="105"
        height="60"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="112"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        金属
      </text>
      <text
        x="232"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        金属
      </text>
      <line
        x1="172"
        y1="100"
        x2="172"
        y2="118"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="172"
        y="132"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        うすい酸化物の層
      </text>
      <text
        x="180"
        y="22"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={GRAY}
      >
        1958年から、うすい膜・トンネル効果・超伝導を研究
      </text>
      <text
        x="180"
        y="152"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        超伝導：低い温度で、電気抵抗がまったくなくなる
      </text>
    </svg>
  );
}

function GiaeverSuper() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        1960年、金属がふつうの状態でも超伝導の状態でも、うすい層でトンネル効果を示した
      </title>
      <rect
        x="20"
        y="30"
        width="150"
        height="56"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="95"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        ふつうの状態の金属
      </text>
      <text
        x="95"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        トンネル効果 ○
      </text>
      <rect
        x="190"
        y="30"
        width="150"
        height="56"
        rx="10"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="265"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        超伝導の状態の金属
      </text>
      <text
        x="265"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        トンネル効果 ○
      </text>
      <text
        x="180"
        y="112"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        うすい酸化物の層で示した（1960年）
      </text>
      <text
        x="180"
        y="136"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        超伝導についての知識を広げた
      </text>
      <text
        x="180"
        y="153"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={GRAY}
      >
        ノーベル財団の説明をもとにした図
      </text>
    </svg>
  );
}

function JosephsonTunnel() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>超伝導体どうしのあいだでは、何が起きるのか</title>
      <rect
        x="40"
        y="40"
        width="110"
        height="60"
        rx="6"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <rect
        x="210"
        y="40"
        width="110"
        height="60"
        rx="6"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="95"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        超伝導体
      </text>
      <text
        x="265"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        超伝導体
      </text>
      <text
        x="180"
        y="76"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        ？
      </text>
      <text
        x="180"
        y="128"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        あいだでは、何が起きる？
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={GRAY}
      >
        電気抵抗がまったくない物質
      </text>
    </svg>
  );
}

function JosephsonSandwich() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>2つの超伝導体のあいだに、うすい絶縁体をはさむ（1962年）</title>
      <rect
        x="60"
        y="40"
        width="105"
        height="60"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <rect
        x="165"
        y="40"
        width="14"
        height="60"
        fill={YEL}
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="179"
        y="40"
        width="105"
        height="60"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="112"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        超伝導体
      </text>
      <text
        x="232"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        超伝導体
      </text>
      <line
        x1="172"
        y1="100"
        x2="172"
        y2="118"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="172"
        y="132"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        うすい絶縁体
      </text>
      <text
        x="180"
        y="24"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        1962年、理論で考えた
      </text>
    </svg>
  );
}

function JosephsonEffects() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        電圧なしでも電流が流れる。直流の電圧をかけると交流の電流が生まれる
      </title>
      <rect
        x="20"
        y="30"
        width="150"
        height="62"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="95"
        y="55"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        電圧をかけなくても
      </text>
      <text
        x="95"
        y="75"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        電流が流れる
      </text>
      <rect
        x="190"
        y="30"
        width="150"
        height="62"
        rx="10"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="265"
        y="55"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        直流の電圧をかけると
      </text>
      <text
        x="265"
        y="75"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        交流の電流が生まれる
      </text>
      <text
        x="180"
        y="118"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        「ジョセフソン効果」とよばれる
      </text>
      <text
        x="180"
        y="142"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={GRAY}
      >
        ノーベル財団の説明をもとにした図
      </text>
    </svg>
  );
}

function EofischerQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>炭素の化合物と金属原子は、どんなふうに結びつくのか</title>
      <rect
        x="40"
        y="45"
        width="100"
        height="50"
        rx="10"
        fill="#DDF3E4"
        stroke={GREEN}
        strokeWidth="2"
      />
      <text
        x="90"
        y="75"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={GREEN}
      >
        炭素の化合物
      </text>
      <circle cx="270" cy="70" r="24" fill={YEL} stroke={INK} strokeWidth="2" />
      <text
        x="270"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        金属
      </text>
      <text
        x="180"
        y="76"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        ？
      </text>
      <text
        x="180"
        y="128"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        どんなふうに結びつく？
      </text>
    </svg>
  );
}

function EofischerNew() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        1952年、ウィルキンソンとは別々に、新しい種類の化合物を見つけた
      </title>
      <rect
        x="30"
        y="30"
        width="130"
        height="56"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="95"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        炭素の化合物
      </text>
      <text
        x="95"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        ＋ 金属原子
      </text>
      <line x1="168" y1="58" x2="200" y2="58" stroke={INK} strokeWidth="2" />
      <polygon points="200,52 210,58 200,64" fill={INK} />
      <rect
        x="215"
        y="30"
        width="120"
        height="56"
        rx="10"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="275"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        新しい種類の
      </text>
      <text
        x="275"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        化合物
      </text>
      <text
        x="180"
        y="116"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        1952年、ウィルキンソンとは別々に見つけた
      </text>
    </svg>
  );
}

function EofischerSandwich() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        輪の形の2つの炭素の化合物が、1つの金属原子を両側からはさむ（サンドイッチ化合物）
      </title>
      <polygon
        points="110,50 83,43 94,32 126,32 137,43"
        fill="#DDF3E4"
        stroke={GREEN}
        strokeWidth="2"
      />
      <circle cx="110" cy="72" r="13" fill={YEL} stroke={INK} strokeWidth="2" />
      <polygon
        points="110,114 83,107 94,96 126,96 137,107"
        fill="#DDF3E4"
        stroke={GREEN}
        strokeWidth="2"
      />
      <text
        x="110"
        y="76"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        金属
      </text>
      <text
        x="255"
        y="52"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={GREEN}
      >
        輪の形の炭素の化合物
      </text>
      <text
        x="255"
        y="76"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        1つの金属原子
      </text>
      <text
        x="255"
        y="100"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={GREEN}
      >
        輪の形の炭素の化合物
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        両側からはさむ「サンドイッチ」。自然にはない形
      </text>
    </svg>
  );
}

function WilkinsonQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>炭素の化合物と金属原子は、どんなふうに結びつくのか</title>
      <rect
        x="40"
        y="45"
        width="100"
        height="50"
        rx="10"
        fill="#DDF3E4"
        stroke={GREEN}
        strokeWidth="2"
      />
      <text
        x="90"
        y="75"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={GREEN}
      >
        炭素の化合物
      </text>
      <circle cx="270" cy="70" r="24" fill={YEL} stroke={INK} strokeWidth="2" />
      <text
        x="270"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        金属
      </text>
      <text
        x="180"
        y="76"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        ？
      </text>
      <text
        x="180"
        y="128"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        どんなふうに結びつく？
      </text>
    </svg>
  );
}

function WilkinsonNew() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        1952年、フィッシャーとは別々に、新しい種類の化合物を見つけた
      </title>
      <rect
        x="30"
        y="30"
        width="130"
        height="56"
        rx="10"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="95"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        炭素の化合物
      </text>
      <text
        x="95"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        ＋ 金属原子
      </text>
      <line x1="168" y1="58" x2="200" y2="58" stroke={INK} strokeWidth="2" />
      <polygon points="200,52 210,58 200,64" fill={INK} />
      <rect
        x="215"
        y="30"
        width="120"
        height="56"
        rx="10"
        fill="#E0F2FE"
        stroke={BLUE}
        strokeWidth="2"
      />
      <text
        x="275"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        新しい種類の
      </text>
      <text
        x="275"
        y="72"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        化合物
      </text>
      <text
        x="180"
        y="116"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        1952年、フィッシャーとは別々に見つけた
      </text>
    </svg>
  );
}

function WilkinsonSandwich() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        輪の形の2つの炭素の化合物が、1つの金属原子を両側からはさむ（サンドイッチ化合物）
      </title>
      <polygon
        points="110,50 83,43 94,32 126,32 137,43"
        fill="#DDF3E4"
        stroke={GREEN}
        strokeWidth="2"
      />
      <circle cx="110" cy="72" r="13" fill={YEL} stroke={INK} strokeWidth="2" />
      <polygon
        points="110,114 83,107 94,96 126,96 137,107"
        fill="#DDF3E4"
        stroke={GREEN}
        strokeWidth="2"
      />
      <text
        x="110"
        y="76"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        {...T}
      >
        金属
      </text>
      <text
        x="255"
        y="52"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={GREEN}
      >
        輪の形の炭素の化合物
      </text>
      <text
        x="255"
        y="76"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        1つの金属原子
      </text>
      <text
        x="255"
        y="100"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={GREEN}
      >
        輪の形の炭素の化合物
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        両側からはさむ「サンドイッチ」。自然にはない形
      </text>
    </svg>
  );
}

function FloryChain() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        高分子は、小さな分子が長いくさりのようにつながった大きな分子。液体にとけるとどんな形になるのか
      </title>
      <line x1="40" y1="60" x2="62" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="62" y1="60" x2="84" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="84" y1="60" x2="106" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="106" y1="60" x2="128" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="128" y1="60" x2="150" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="150" y1="60" x2="172" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="172" y1="60" x2="194" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="194" y1="60" x2="216" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="216" y1="60" x2="238" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="238" y1="60" x2="260" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="260" y1="60" x2="282" y2="60" stroke={INK} strokeWidth="2" />
      <line x1="282" y1="60" x2="304" y2="60" stroke={INK} strokeWidth="2" />
      <circle
        cx="40"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="62"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="84"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="106"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="128"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="150"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="172"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="194"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="216"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="238"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="260"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="282"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="304"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="95"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        小さな分子が長くつながった「高分子」
      </text>
      <text
        x="180"
        y="128"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        液体にとけると、どんな形になる？
      </text>
    </svg>
  );
}

function FloryStretch() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        液体にとけた高分子は、力のために少しのびて広がる。温度を下げるとちぢむ
      </title>
      <rect
        x="60"
        y="25"
        width="110"
        height="90"
        rx="10"
        fill="#EEF3FF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
      <rect
        x="195"
        y="25"
        width="140"
        height="90"
        rx="10"
        fill="#FFF1EC"
        stroke={RED}
        strokeWidth="1.5"
      />
      <line x1="90" y1="50" x2="110" y2="40" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="40" x2="125" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="125" y1="55" x2="110" y2="70" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="70" x2="95" y2="80" stroke={INK} strokeWidth="2" />
      <line x1="95" y1="80" x2="115" y2="90" stroke={INK} strokeWidth="2" />
      <line x1="115" y1="90" x2="135" y2="78" stroke={INK} strokeWidth="2" />
      <line x1="135" y1="78" x2="145" y2="60" stroke={INK} strokeWidth="2" />
      <circle
        cx="90"
        cy="50"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="110"
        cy="40"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="125"
        cy="55"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="110"
        cy="70"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="95"
        cy="80"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="115"
        cy="90"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="135"
        cy="78"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="145"
        cy="60"
        r="5"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="220" y1="40" x2="250" y2="55" stroke={INK} strokeWidth="2" />
      <line x1="250" y1="55" x2="235" y2="80" stroke={INK} strokeWidth="2" />
      <line x1="235" y1="80" x2="270" y2="95" stroke={INK} strokeWidth="2" />
      <line x1="270" y1="95" x2="300" y2="70" stroke={INK} strokeWidth="2" />
      <line x1="300" y1="70" x2="285" y2="45" stroke={INK} strokeWidth="2" />
      <line x1="285" y1="45" x2="320" y2="40" stroke={INK} strokeWidth="2" />
      <circle
        cx="220"
        cy="40"
        r="5"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="250"
        cy="55"
        r="5"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="235"
        cy="80"
        r="5"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="270"
        cy="95"
        r="5"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="300"
        cy="70"
        r="5"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="285"
        cy="45"
        r="5"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle
        cx="320"
        cy="40"
        r="5"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="115"
        y="135"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        温度を下げると ちぢむ
      </text>
      <text
        x="265"
        y="135"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        液体の中で 少しのびる
      </text>
      <text
        x="180"
        y="153"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={GRAY}
      >
        高分子と液体のあいだの力による（1930年代なかば）
      </text>
    </svg>
  );
}

function FloryBalance() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        力がつりあう温度では、とけていないときと同じくらいの長さになる
      </title>
      <line x1="90" y1="70" x2="270" y2="70" stroke={INK} strokeWidth="3" />
      <polygon points="180,72 168,96 192,96" fill={GRAY} />
      <rect
        x="70"
        y="48"
        width="60"
        height="22"
        rx="4"
        fill="#EEF3FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <rect
        x="230"
        y="48"
        width="60"
        height="22"
        rx="4"
        fill="#FFF1EC"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="100"
        y="63"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        ちぢむ力
      </text>
      <text
        x="260"
        y="63"
        textAnchor="middle"
        fontSize="9"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        のびる力
      </text>
      <text
        x="180"
        y="120"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        力がつりあう温度
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        → とけていないときと同じくらいの長さ
      </text>
    </svg>
  );
}

function RyleRadio() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>天体は、目に見える光だけでなく電波も出している</title>
      <circle cx="70" cy="70" r="22" fill={YEL} stroke={INK} strokeWidth="2" />
      <text
        x="70"
        y="110"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        星や銀河
      </text>
      <path
        d="M110 70 q 12 -14 24 0 t 24 0 t 24 0 t 24 0 t 24 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="2.5"
      />
      <text
        x="170"
        y="50"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        電波
      </text>
      <rect
        x="250"
        y="45"
        width="80"
        height="50"
        rx="8"
        fill="#F1F2F6"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="290"
        y="75"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        ？
      </text>
      <text
        x="180"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        電波をとらえて、宇宙をくわしく知るには？
      </text>
    </svg>
  );
}

function RyleTelescope() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        電波をとらえる望遠鏡と、データを読みとって処理する方法をつくった（1940年代）
      </title>
      <path
        d="M60 95 Q 100 40 140 95 Z"
        fill="#EEF3FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <line x1="100" y1="95" x2="100" y2="120" stroke={INK} strokeWidth="3" />
      <text
        x="100"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        電波望遠鏡
      </text>
      <line x1="150" y1="80" x2="200" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="200,74 210,80 200,86" fill={INK} />
      <rect
        x="215"
        y="55"
        width="120"
        height="50"
        rx="8"
        fill="#FFF4D6"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="275"
        y="76"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        データを読みとり
      </text>
      <text
        x="275"
        y="94"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        処理する方法
      </text>
      <text
        x="180"
        y="24"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        1940年代
      </text>
    </svg>
  );
}

function RyleSynthesis() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>
        はなれた望遠鏡をつなぐと、そのあいだの広さぜんぶの大きさの1つの望遠鏡のようにはたらく（開口合成）
      </title>
      <path
        d="M40 60 Q 180 -10 320 60"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <path
        d="M40 90 Q 60 70 80 90 Z"
        fill="#EEF3FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <path
        d="M160 90 Q 180 70 200 90 Z"
        fill="#EEF3FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <path
        d="M280 90 Q 300 70 320 90 Z"
        fill="#EEF3FF"
        stroke={BLUE}
        strokeWidth="2"
      />
      <line x1="60" y1="98" x2="300" y2="98" stroke={INK} strokeWidth="2" />
      <text
        x="180"
        y="42"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={RED}
      >
        1つの大きな望遠鏡のように
      </text>
      <text
        x="180"
        y="118"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        何kmもはなれた望遠鏡をつなぐ
      </text>
      <text
        x="180"
        y="142"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        fontFamily="inherit"
        fill={BLUE}
      >
        星や銀河の位置を、正確に地図にできる
      </text>
    </svg>
  );
}

function HewishAntenna() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>たくさんのアンテナを並べた大きな装置で、空を広く調べた（1967年に完成）</title>
      <line x1="40" y1="100" x2="320" y2="100" stroke={INK} strokeWidth="2" />
      <line x1="50" y1="70" x2="50" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="64" y1="70" x2="64" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="78" y1="70" x2="78" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="92" y1="70" x2="92" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="106" y1="70" x2="106" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="120" y1="70" x2="120" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="134" y1="70" x2="134" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="148" y1="70" x2="148" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="162" y1="70" x2="162" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="176" y1="70" x2="176" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="190" y1="70" x2="190" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="204" y1="70" x2="204" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="218" y1="70" x2="218" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="232" y1="70" x2="232" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="246" y1="70" x2="246" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="260" y1="70" x2="260" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="274" y1="70" x2="274" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="288" y1="70" x2="288" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="302" y1="70" x2="302" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="316" y1="70" x2="316" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="40" y1="70" x2="320" y2="70" stroke={INK} strokeWidth="1.5" />
      <text x="180" y="40" textAnchor="middle" fontSize="11" fontWeight="900" {...T}>
        空からとどく電波
      </text>
      <text x="180" y="128" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        たくさんのアンテナを並べた大きな装置
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        1967年に完成、7月から空の調査
      </text>
    </svg>
  );
}

function HewishPulse() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電波が、短い合図のように、とても決まった間かくでとどいていた</title>
      <line x1="40" y1="95" x2="330" y2="95" stroke={INK} strokeWidth="2" />
      <line x1="60" y1="95" x2="60" y2="45" stroke={RED} strokeWidth="3" />
      <line x1="110" y1="95" x2="110" y2="45" stroke={RED} strokeWidth="3" />
      <line x1="160" y1="95" x2="160" y2="45" stroke={RED} strokeWidth="3" />
      <line x1="210" y1="95" x2="210" y2="45" stroke={RED} strokeWidth="3" />
      <line x1="260" y1="95" x2="260" y2="45" stroke={RED} strokeWidth="3" />
      <line x1="310" y1="95" x2="310" y2="45" stroke={RED} strokeWidth="3" />
      <line x1="60" y1="112" x2="110" y2="112" stroke={BLUE} strokeWidth="1.5" />
      <text x="85" y="128" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        同じ間かく
      </text>
      <line x1="110" y1="112" x2="160" y2="112" stroke={BLUE} strokeWidth="1.5" />
      <text x="135" y="128" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        同じ間かく
      </text>
      <text x="180" y="28" textAnchor="middle" fontSize="11" fontWeight="900" {...T}>
        電波の「パルス」（短い合図）
      </text>
      <text x="240" y="128" textAnchor="middle" fontSize="9" fontWeight="700" {...T} fill={GRAY}>
        時間 →
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        大学院生のジョスリン・ベルが気づいた
      </text>
    </svg>
  );
}

function HewishNeutron() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>パルサーの中心には、とても小さくつまった星（中性子星）がある</title>
      <circle cx="120" cy="75" r="40" fill="none" stroke={BLUE} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="120" cy="75" r="10" fill={YEL} stroke={INK} strokeWidth="2" />
      <line x1="120" y1="65" x2="120" y2="25" stroke={RED} strokeWidth="2.5" />
      <line x1="120" y1="85" x2="120" y2="125" stroke={RED} strokeWidth="2.5" />
      <text x="120" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        パルサー
      </text>
      <text x="255" y="60" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        中心は「中性子星」
      </text>
      <text x="255" y="80" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        とても小さく
      </text>
      <text x="255" y="96" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ぎゅっとつまった星
      </text>
      <text x="255" y="125" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        本当にあると示せた
      </text>
    </svg>
  );
}

function ClaudeCell() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細胞の中には小さな部品（細胞小器官）があるが、ふつうの顕微鏡では小さすぎてよくわからなかった</title>
      <ellipse cx="120" cy="75" rx="80" ry="50" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="120" cy="75" r="20" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <ellipse cx="76" cy="55" rx="8" ry="4" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="164" cy="92" rx="8" ry="4" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="80" cy="97" rx="8" ry="4" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="168" cy="55" rx="8" ry="4" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="128" cy="110" rx="8" ry="4" fill={YEL} stroke={INK} strokeWidth="1" />
      <text x="120" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        細胞
      </text>
      <text x="275" y="65" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        小さな部品が
      </text>
      <text x="275" y="82" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        いろいろある
      </text>
      <text x="275" y="108" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        小さすぎて よく見えない
      </text>
    </svg>
  );
}

function ClaudeEm() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>できたばかりの電子顕微鏡で、それまでよりずっとくわしく見えるようになった（1945年ごろ）</title>
      <circle cx="90" cy="80" r="45" fill="#F1F2F6" stroke={INK} strokeWidth="2" />
      <ellipse cx="90" cy="80" rx="25" ry="16" fill="#EEF7EE" stroke={GREEN} strokeWidth="1.5" />
      <circle cx="270" cy="80" r="45" fill="#F1F2F6" stroke={INK} strokeWidth="2" />
      <ellipse cx="270" cy="80" rx="38" ry="28" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="270" cy="80" r="11" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <ellipse cx="249" cy="68" rx="3" ry="2" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="290" cy="89" rx="3" ry="2" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="251" cy="92" rx="3" ry="2" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="292" cy="68" rx="3" ry="2" fill={YEL} stroke={INK} strokeWidth="1" />
      <ellipse cx="273" cy="99" rx="3" ry="2" fill={YEL} stroke={INK} strokeWidth="1" />
      <line x1="150" y1="80" x2="205" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="205,74 215,80 205,86" fill={INK} />
      <text x="90" y="142" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ふつうの顕微鏡
      </text>
      <text x="270" y="142" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        電子顕微鏡
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        1945年ごろ
      </text>
    </svg>
  );
}

function ClaudeCentrifuge() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>細胞をくだいて、遠心分離機で回し、部品ごとに分けた</title>
      <circle cx="70" cy="70" r="26" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" strokeDasharray="5 4" />
      <text x="70" y="115" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        細胞をくだく
      </text>
      <line x1="105" y1="70" x2="135" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="135,64 145,70 135,76" fill={INK} />
      <circle cx="180" cy="70" r="28" fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="206,58 212,70 200,68" fill={BLUE} />
      <text x="180" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        回す
      </text>
      <text x="180" y="115" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        遠心分離機
      </text>
      <line x1="215" y1="70" x2="245" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="245,64 255,70 245,76" fill={INK} />
      <rect x="275" y="28" width="34" height="86" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <rect x="277" y="40" width="30" height="28" fill="#EEF7EE" />
      <rect x="277" y="68" width="30" height="22" fill="#EEF3FF" />
      <rect x="277" y="90" width="30" height="22" rx="8" fill={YEL} />
      <text x="292" y="132" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        部品ごとに分かれる
      </text>
      <text x="180" y="152" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        部品を1つずつ くわしく調べられる
      </text>
    </svg>
  );
}

function DeduveParts() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子顕微鏡と細胞を分ける方法で、細胞の中をくわしく調べる道がひらけた</title>
      <ellipse cx="150" cy="78" rx="120" ry="58" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="150" cy="78" r="20" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <circle cx="80" cy="60" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="100" cy="105" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="210" cy="55" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="220" cy="100" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="120" cy="40" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="80" y="64" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ?
      </text>
      <text x="100" y="109" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ?
      </text>
      <text x="210" y="59" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ?
      </text>
      <text x="220" y="104" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ?
      </text>
      <text x="120" y="44" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ?
      </text>
      <text x="320" y="60" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ほかに
      </text>
      <text x="320" y="76" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        どんな部品が
      </text>
      <text x="320" y="92" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        ある？
      </text>
      <text x="150" y="152" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        細胞
      </text>
    </svg>
  );
}

function DeduveLysosome() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ものを分解するはたらきをもつ部品があることを見つけた</title>
      <ellipse cx="150" cy="78" rx="120" ry="58" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="150" cy="78" r="20" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <circle cx="225" cy="70" r="16" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="225" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        分解
      </text>
      <line x1="242" y1="70" x2="290" y2="70" stroke={INK} strokeWidth="1.5" />
      <text x="318" y="66" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ものを分解する
      </text>
      <text x="318" y="80" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        部品
      </text>
      <text x="150" y="152" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        細胞を部品ごとに分けて調べた
      </text>
    </svg>
  );
}

function DeduveDigest() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>リソソームは細菌や古くなった細胞の部品などを分解する（1955年に名づけた）</title>
      <circle cx="180" cy="75" r="38" fill="#FDE7E1" stroke={RED} strokeWidth="2.5" />
      <text x="180" y="72" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        リソソーム
      </text>
      <text x="180" y="88" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1955年
      </text>
      <rect x="40" y="40" width="70" height="26" rx="13" fill="#FFF4D6" stroke={INK} strokeWidth="1.5" />
      <text x="75" y="57" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        細菌
      </text>
      <rect x="40" y="86" width="70" height="26" rx="6" fill="#F1F2F6" stroke={INK} strokeWidth="1.5" />
      <text x="75" y="103" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        古い部品
      </text>
      <line x1="112" y1="53" x2="140" y2="65" stroke={INK} strokeWidth="1.5" />
      <line x1="112" y1="99" x2="140" y2="86" stroke={INK} strokeWidth="1.5" />
      <line x1="220" y1="75" x2="260" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="260,69 270,75 260,81" fill={INK} />
      <text x="310" y="79" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={BLUE}>
        分解する
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        のちに「ペルオキシソーム」も見つけた
      </text>
    </svg>
  );
}

function PaladeQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>タンパク質は細胞の中のどこでつくられ、どこを通るのか</title>
      <ellipse cx="150" cy="78" rx="120" ry="58" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="150" cy="78" r="20" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <rect x="205" y="60" width="26" height="18" rx="4" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="218" y="95" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        タンパク質
      </text>
      <text x="320" y="56" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        どこで
      </text>
      <text x="320" y="72" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        つくられる？
      </text>
      <text x="320" y="96" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        どこを
      </text>
      <text x="320" y="112" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        通る？
      </text>
      <text x="150" y="152" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        細胞
      </text>
    </svg>
  );
}

function PaladeRibosome() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子顕微鏡で、細胞の中に小さなつぶがたくさんあることに気づいた</title>
      <ellipse cx="150" cy="78" rx="120" ry="58" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="150" cy="78" r="20" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <circle cx="70" cy="60" r="3" fill={INK} />
      <circle cx="82" cy="64" r="3" fill={INK} />
      <circle cx="94" cy="58" r="3" fill={INK} />
      <circle cx="106" cy="63" r="3" fill={INK} />
      <circle cx="76" cy="96" r="3" fill={INK} />
      <circle cx="88" cy="100" r="3" fill={INK} />
      <circle cx="100" cy="94" r="3" fill={INK} />
      <circle cx="205" cy="52" r="3" fill={INK} />
      <circle cx="217" cy="56" r="3" fill={INK} />
      <circle cx="229" cy="50" r="3" fill={INK} />
      <circle cx="212" cy="100" r="3" fill={INK} />
      <circle cx="224" cy="104" r="3" fill={INK} />
      <circle cx="236" cy="98" r="3" fill={INK} />
      <text x="150" y="152" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        小さなつぶが たくさん
      </text>
      <text x="320" y="70" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        電子
      </text>
      <text x="320" y="86" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        顕微鏡で
      </text>
    </svg>
  );
}

function PaladePath() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>リボソームでタンパク質がつくられ、細胞の中の決まった道すじを通っていく</title>
      <circle cx="60" cy="70" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="60" cy="70" r="4" fill={INK} />
      <text x="60" y="105" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        リボソーム
      </text>
      <text x="60" y="120" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        つくる場所
      </text>
      <path d="M80 70 C 120 30, 160 110, 200 70 S 270 40, 300 70" fill="none" stroke={BLUE} strokeWidth="2.5" strokeDasharray="6 4" />
      <polygon points="300,63 312,70 300,77" fill={BLUE} />
      <rect x="135" y="58" width="22" height="16" rx="4" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="200" y="115" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        タンパク質が通っていく道すじ
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        1955年ごろ
      </text>
    </svg>
  );
}

function AbohrSphere() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子核は、むかしはまるい球の形だと考えられていた</title>
      <ellipse cx="120" cy="75" rx="42" ry="42" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <circle cx="120" cy="75" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="138" cy="75" r="5" fill={RED} opacity="0.85" />
      <circle cx="101" cy="75" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="120" cy="93" r="5" fill={RED} opacity="0.85" />
      <circle cx="120" cy="56" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="134" cy="89" r="5" fill={RED} opacity="0.85" />
      <circle cx="105" cy="60" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="134" cy="60" r="5" fill={RED} opacity="0.85" />
      <circle cx="105" cy="89" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="149" cy="79" r="5" fill={RED} opacity="0.85" />
      <circle cx="90" cy="70" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="124" cy="104" r="5" fill={RED} opacity="0.85" />
      <circle cx="115" cy="45" r="5" fill={BLUE} opacity="0.85" />
      <text x="120" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        原子核（まるい球？）
      </text>
      <text x="270" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        むかしの考え
      </text>
      <text x="270" y="82" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        でも うまく
      </text>
      <text x="270" y="98" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        説明できないことも
      </text>
    </svg>
  );
}

function AbohrDeform() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>外がわのつぶが動き、内がわのつぶとはたらき合って、原子核の形がゆがむことがある</title>
      <ellipse cx="90" cy="75" rx="36" ry="36" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <circle cx="90" cy="75" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="106" cy="75" r="5" fill={RED} opacity="0.85" />
      <circle cx="73" cy="75" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="90" cy="91" r="5" fill={RED} opacity="0.85" />
      <circle cx="90" cy="58" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="102" cy="87" r="5" fill={RED} opacity="0.85" />
      <circle cx="77" cy="62" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="102" cy="62" r="5" fill={RED} opacity="0.85" />
      <circle cx="77" cy="87" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="115" cy="78" r="5" fill={RED} opacity="0.85" />
      <circle cx="64" cy="71" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="93" cy="100" r="5" fill={RED} opacity="0.85" />
      <circle cx="86" cy="49" r="5" fill={BLUE} opacity="0.85" />
      <line x1="140" y1="75" x2="190" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="190,69 200,75 190,81" fill={INK} />
      <ellipse cx="270" cy="75" rx="62" ry="32" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <circle cx="270" cy="75" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="297" cy="75" r="5" fill={RED} opacity="0.85" />
      <circle cx="242" cy="75" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="270" cy="89" r="5" fill={RED} opacity="0.85" />
      <circle cx="270" cy="60" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="291" cy="86" r="5" fill={RED} opacity="0.85" />
      <circle cx="248" cy="63" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="291" cy="63" r="5" fill={RED} opacity="0.85" />
      <circle cx="248" cy="86" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="313" cy="78" r="5" fill={RED} opacity="0.85" />
      <circle cx="226" cy="71" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="276" cy="97" r="5" fill={RED} opacity="0.85" />
      <circle cx="263" cy="52" r="5" fill={BLUE} opacity="0.85" />
      <text x="90" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        まるい
      </text>
      <text x="270" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        形がゆがむ
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1950年 レインウォーターの考え（ボーアも べつに同じ考え）
      </text>
    </svg>
  );
}

function AbohrTeam() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1952〜53年、モッテルソンとともに、この考えを実験で裏づけた</title>
      <ellipse cx="180" cy="70" rx="58" ry="30" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <circle cx="180" cy="70" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="206" cy="70" r="5" fill={RED} opacity="0.85" />
      <circle cx="153" cy="70" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="180" cy="83" r="5" fill={RED} opacity="0.85" />
      <circle cx="180" cy="56" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="200" cy="80" r="5" fill={RED} opacity="0.85" />
      <circle cx="159" cy="59" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="200" cy="59" r="5" fill={RED} opacity="0.85" />
      <circle cx="159" cy="80" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="220" cy="73" r="5" fill={RED} opacity="0.85" />
      <circle cx="139" cy="67" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="185" cy="91" r="5" fill={RED} opacity="0.85" />
      <circle cx="174" cy="49" r="5" fill={BLUE} opacity="0.85" />
      <circle cx="55" cy="60" r="16" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="55" y="98" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        ボーア
      </text>
      <circle cx="305" cy="60" r="16" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="305" y="98" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        モッテルソン
      </text>
      <text x="180" y="128" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        実験で裏づけた
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        1952〜1953年
      </text>
    </svg>
  );
}

function CornforthEnzyme() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>酵素は反応を助けるが、できあがったものの一部にはならない。どの水素原子を入れかえるのか</title>
      <line x1="60" y1="75" x2="100" y2="75" stroke={INK} strokeWidth="2" />
      <line x1="100" y1="75" x2="140" y2="75" stroke={INK} strokeWidth="2" />
      <line x1="100" y1="75" x2="100" y2="40" stroke={INK} strokeWidth="2" />
      <line x1="100" y1="75" x2="100" y2="110" stroke={INK} strokeWidth="2" />
      <circle cx="60" cy="75" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="60" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        C
      </text>
      <circle cx="100" cy="75" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="100" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        C
      </text>
      <circle cx="140" cy="75" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="140" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        C
      </text>
      <circle cx="100" cy="40" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="100" y="44" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="100" cy="110" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="100" y="114" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <path d="M170 45 h60 l-10 30 l10 30 h-60 Z" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="200" y="80" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={BLUE}>
        酵素
      </text>
      <text x="300" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        どの水素（H）を
      </text>
      <text x="300" y="78" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        入れかえる？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        酵素は できあがったものの一部にはならない
      </text>
    </svg>
  );
}

function CornforthIsotope() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>重さのちがう水素（同位体）を目印にした。重さがちがうと反応の速さもちがう（1950年代なかばから）</title>
      <circle cx="110" cy="70" r="12" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="110" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="250" cy="70" r="18" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="250" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <text x="110" y="112" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ふつうの水素
      </text>
      <text x="250" y="112" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        重さのちがう水素（同位体）
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        重さのちがう水素を 目印にする
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        重さがちがうと、反応する速さもちがう
      </text>
    </svg>
  );
}

function CornforthMake() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>わかったことをもとに、生き物にとって大切な物質をいくつもつくれた</title>
      <rect x="40" y="50" width="90" height="44" rx="8" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="85" y="70" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        わかった
      </text>
      <text x="85" y="86" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        反応のしくみ
      </text>
      <line x1="140" y1="72" x2="190" y2="72" stroke={INK} strokeWidth="2" />
      <polygon points="190,66 200,72 190,78" fill={INK} />
      <circle cx="230" cy="55" r="14" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="270" cy="90" r="14" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <circle cx="310" cy="55" r="14" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <text x="180" y="135" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        生き物にとって大切な物質を いくつもつくれた
      </text>
    </svg>
  );
}

function PrelogShape() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>分子のつくりと、反応のしかたには、どんなつながりがあるのか</title>
      <polygon points="118,88 90,104 62,88 62,56 90,40 118,56" fill="none" stroke={INK} strokeWidth="2" />
      <text x="90" y="128" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        分子の形
      </text>
      <text x="180" y="78" textAnchor="middle" fontSize="20" fontWeight="900" {...T} fill={RED}>
        ?
      </text>
      <rect x="230" y="50" width="90" height="44" rx="8" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <text x="275" y="76" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        反応のしかた
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        形がちがうと、反応のしかたも変わる
      </text>
    </svg>
  );
}

function PrelogRing() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>中くらいの大きさの輪の分子や、分子の中のはなれた部分どうしがふれあう反応を調べた（1940年代の終わりから）</title>
      <polygon points="145,75 136,101 114,118 86,118 64,101 55,75 64,49 86,32 114,32 136,49" fill="#EEF3FF" stroke={INK} strokeWidth="2" />
      <text x="100" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        中くらいの大きさの輪
      </text>
      <polygon points="305,75 296,101 274,118 246,118 224,101 215,75 224,49 246,32 274,32 296,49" fill="#EEF3FF" stroke={INK} strokeWidth="2" />
      <line x1="225" y1="60" x2="295" y2="90" stroke={RED} strokeWidth="2.5" />
      <text x="260" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        はなれた部分どうしが ふれあう
      </text>
    </svg>
  );
}

function PrelogMirror() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>右手と左手のように、鏡にうつした2つの形がある物質と、その反応を調べた</title>
      <line x1="180" y1="25" x2="180" y2="125" stroke={GRAY} strokeWidth="2" />
      <line x1="110" y1="75" x2="80" y2="50" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="75" x2="80" y2="100" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="75" x2="140" y2="75" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="75" x2="110" y2="40" stroke={INK} strokeWidth="2" />
      <circle cx="110" cy="75" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="110" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        C
      </text>
      <circle cx="80" cy="50" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="80" y="54" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        A
      </text>
      <circle cx="80" cy="100" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="80" y="104" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        B
      </text>
      <circle cx="140" cy="75" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="140" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        D
      </text>
      <circle cx="110" cy="40" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="110" y="44" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        E
      </text>
      <line x1="250" y1="75" x2="280" y2="50" stroke={INK} strokeWidth="2" />
      <line x1="250" y1="75" x2="280" y2="100" stroke={INK} strokeWidth="2" />
      <line x1="250" y1="75" x2="220" y2="75" stroke={INK} strokeWidth="2" />
      <line x1="250" y1="75" x2="250" y2="40" stroke={INK} strokeWidth="2" />
      <circle cx="250" cy="75" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="250" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        C
      </text>
      <circle cx="280" cy="50" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="280" y="54" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        A
      </text>
      <circle cx="280" cy="100" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="280" y="104" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        B
      </text>
      <circle cx="220" cy="75" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="220" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        D
      </text>
      <circle cx="250" cy="40" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="250" y="44" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        E
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        鏡にうつした2つの形（右手と左手のよう）
      </text>
      <text x="195" y="22" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={GRAY}>
        鏡
      </text>
    </svg>
  );
}

function DulbeccoVirus() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>がんをひきおこすウイルスがある（1910年 ラウス）。どのようにして細胞をがんにするのか</title>
      <polygon points="86,70 78,84 62,84 54,70 62,56 78,56" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="70" y="110" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        がんをひきおこすウイルス
      </text>
      <line x1="100" y1="70" x2="150" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="150,64 160,70 150,76" fill={INK} />
      <ellipse cx="230" cy="72" rx="60" ry="40" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <text x="230" y="76" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        細胞
      </text>
      <text x="320" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        どうやって
      </text>
      <text x="320" y="78" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        がんに？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1910年 ラウスが、こうしたウイルスがあることを示した
      </text>
    </svg>
  );
}

function DulbeccoInsert() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ウイルスの遺伝のもと（DNA）が、細胞の遺伝子の中に入りこむ（1950年代）</title>
      <ellipse cx="180" cy="75" rx="150" ry="55" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <path d="M60 75 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0" fill="none" stroke={BLUE} strokeWidth="2.5" />
      <rect x="156" y="62" width="48" height="26" rx="4" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="180" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        ウイルス
      </text>
      <text x="180" y="40" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        細胞の遺伝子（DNA）
      </text>
      <text x="180" y="120" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        ウイルスの遺伝のもとが 入りこむ
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1950年代 ダルベッコとなかま
      </text>
    </svg>
  );
}

function DulbeccoGrowth() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>入りこんだウイルスの遺伝のもとは、細胞がふつうではないふえ方をするもとになる</title>
      <ellipse cx="70" cy="75" rx="30" ry="22" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <line x1="110" y1="75" x2="150" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="150,69 160,75 150,81" fill={INK} />
      <ellipse cx="190" cy="50" rx="20" ry="15" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <ellipse cx="230" cy="50" rx="20" ry="15" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <ellipse cx="270" cy="50" rx="20" ry="15" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <ellipse cx="190" cy="95" rx="20" ry="15" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <ellipse cx="230" cy="95" rx="20" ry="15" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <ellipse cx="270" cy="95" rx="20" ry="15" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <ellipse cx="310" cy="72" rx="20" ry="15" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <text x="70" y="120" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        細胞
      </text>
      <text x="250" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        ふつうではない ふえ方
      </text>
    </svg>
  );
}

function TeminQuestion() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>遺伝のもとが RNA のウイルスも、細胞の DNA に入りこめるのか</title>
      <rect x="40" y="55" width="80" height="34" rx="8" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="80" y="77" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        RNA のウイルス
      </text>
      <line x1="130" y1="72" x2="170" y2="72" stroke={INK} strokeWidth="2" />
      <polygon points="170,66 180,72 170,78" fill={INK} />
      <ellipse cx="260" cy="72" rx="80" ry="40" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <path d="M200 72 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0 q 6 -8 12 0 t 12 0" fill="none" stroke={BLUE} strokeWidth="2.5" />
      <text x="260" y="48" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        細胞の DNA
      </text>
      <text x="150" y="58" textAnchor="middle" fontSize="14" fontWeight="900" {...T} fill={RED}>
        ？
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        DNA のウイルスは入りこめた。では RNA のウイルスは？
      </text>
    </svg>
  );
}

function TeminEnzyme() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>逆転写酵素のはたらきで、RNA のウイルスも細胞の DNA に入りこめる</title>
      <rect x="30" y="55" width="60" height="34" rx="8" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="60" y="77" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        RNA
      </text>
      <line x1="95" y1="72" x2="135" y2="72" stroke={INK} strokeWidth="2" />
      <polygon points="135,66 145,72 135,78" fill={INK} />
      <path d="M150 50 h70 l-10 22 l10 22 h-70 Z" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="185" y="70" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        逆転写
      </text>
      <text x="185" y="84" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        酵素
      </text>
      <line x1="225" y1="72" x2="260" y2="72" stroke={INK} strokeWidth="2" />
      <polygon points="260,66 270,72 260,78" fill={INK} />
      <rect x="275" y="55" width="60" height="34" rx="8" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="305" y="77" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={BLUE}>
        DNA
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ボルティモアとテミンが、それぞれべつに見つけた
      </text>
    </svg>
  );
}

function TeminFlow() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>遺伝の情報は DNA から RNA へ一方向だけと考えられていたが、RNA から DNA へもうつる</title>
      <rect x="60" y="45" width="70" height="30" rx="8" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="95" y="65" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={BLUE}>
        DNA
      </text>
      <rect x="230" y="45" width="70" height="30" rx="8" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="265" y="65" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        RNA
      </text>
      <line x1="140" y1="55" x2="215" y2="55" stroke={INK} strokeWidth="2" />
      <polygon points="215,49 225,55 215,61" fill={INK} />
      <text x="180" y="44" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        これまでの考え
      </text>
      <line x1="225" y1="75" x2="145" y2="75" stroke={RED} strokeWidth="2.5" strokeDasharray="5 3" />
      <polygon points="145,69 135,75 145,81" fill={RED} />
      <text x="180" y="96" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        逆の向きもある
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        一方向だけ、という考えを見なおすことになった
      </text>
    </svg>
  );
}

function RichterQuarks() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>たくさんの素粒子の多くは、2つか3つのクォークでできていた（1970年ごろ）</title>
      <circle cx="90" cy="70" r="36" fill="#F1F2F6" stroke={INK} strokeWidth="2" />
      <circle cx="75" cy="60" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="75" y="64" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        q
      </text>
      <circle cx="105" cy="60" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="105" y="64" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        q
      </text>
      <circle cx="90" cy="86" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="90" y="90" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        q
      </text>
      <text x="90" y="125" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        3つのクォーク
      </text>
      <circle cx="200" cy="70" r="30" fill="#F1F2F6" stroke={INK} strokeWidth="2" />
      <circle cx="186" cy="70" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="186" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        q
      </text>
      <circle cx="214" cy="70" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="214" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        q
      </text>
      <text x="200" y="125" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        2つのクォーク
      </text>
      <text x="300" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        クォークは
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        何種類？
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1970年ごろ
      </text>
    </svg>
  );
}

function RichterCollide() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>とても大きなエネルギーで粒子をぶつける実験（1974年）</title>
      <circle cx="60" cy="70" r="10" fill={BLUE} />
      <circle cx="300" cy="70" r="10" fill={RED} />
      <line x1="75" y1="70" x2="160" y2="70" stroke={BLUE} strokeWidth="2.5" />
      <polygon points="160,64 170,70 160,76" fill={BLUE} />
      <line x1="285" y1="70" x2="200" y2="70" stroke={RED} strokeWidth="2.5" />
      <polygon points="200,64 190,70 200,76" fill={RED} />
      <polygon points="180,50 186,64 200,62 190,72 198,86 182,78 174,90 172,76 158,74 170,66" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="180" y="120" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        とても大きなエネルギーで ぶつける
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1974年 リヒターとティンが それぞれべつに
      </text>
    </svg>
  );
}

function RichterCharm() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>新しい重い素粒子 J/ψ を見つけ、4つめのクォーク（チャーム）があることを示した</title>
      <circle cx="90" cy="72" r="36" fill="#FDE7E1" stroke={RED} strokeWidth="2.5" />
      <text x="90" y="78" textAnchor="middle" fontSize="16" fontWeight="900" {...T} fill={RED}>
        J/ψ
      </text>
      <text x="90" y="128" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        新しい重い素粒子
      </text>
      <circle cx="200" cy="72" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="200" y="76" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1
      </text>
      <circle cx="235" cy="72" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="235" y="76" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        2
      </text>
      <circle cx="270" cy="72" r="11" fill={YEL} stroke={INK} strokeWidth="1.5" />
      <text x="270" y="76" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        3
      </text>
      <circle cx="305" cy="72" r="11" fill={RED} stroke={INK} strokeWidth="1.5" />
      <text x="305" y="76" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        4
      </text>
      <text x="305" y="105" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        チャーム
      </text>
      <text x="250" y="46" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        クォークの種類
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        4つめのクォークがあることが 実験で示された
      </text>
    </svg>
  );
}

function LipscombBorane() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ボランはホウ素と水素でできた物質。原子はどうつながっているのか</title>
      <line x1="90" y1="75" x2="130" y2="55" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="90" y1="75" x2="130" y2="95" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="170" y1="75" x2="130" y2="55" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="170" y1="75" x2="130" y2="95" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="90" y1="75" x2="60" y2="50" stroke={INK} strokeWidth="1.5" />
      <line x1="90" y1="75" x2="60" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="170" y1="75" x2="200" y2="50" stroke={INK} strokeWidth="1.5" />
      <line x1="170" y1="75" x2="200" y2="100" stroke={INK} strokeWidth="1.5" />
      <circle cx="90" cy="75" r="13" fill="#FFE4C4" stroke={INK} strokeWidth="1.5" />
      <text x="90" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        B
      </text>
      <circle cx="170" cy="75" r="13" fill="#FFE4C4" stroke={INK} strokeWidth="1.5" />
      <text x="170" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        B
      </text>
      <circle cx="130" cy="55" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="130" y="59" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="130" cy="95" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="130" y="99" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="60" cy="50" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="60" y="54" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="60" cy="100" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="60" y="104" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="200" cy="50" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="200" y="54" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="200" cy="100" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="200" y="104" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <text x="130" y="135" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ボラン（ホウ素 B と水素 H）
      </text>
      <text x="290" y="68" textAnchor="middle" fontSize="11" fontWeight="900" {...T}>
        どう
      </text>
      <text x="290" y="86" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        つながる？
      </text>
    </svg>
  );
}

function LipscombXray() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>X線を使う方法で、ボランの形（構造）を明らかにした（1950年代から）</title>
      <line x1="30" y1="75" x2="95" y2="75" stroke={BLUE} strokeWidth="3" strokeDasharray="6 4" />
      <polygon points="95,69 105,75 95,81" fill={BLUE} />
      <text x="60" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        X線
      </text>
      <rect x="115" y="50" width="50" height="50" rx="8" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <text x="140" y="80" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ボラン
      </text>
      <line x1="170" y1="75" x2="240" y2="35" stroke={BLUE} strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="170" y1="75" x2="245" y2="75" stroke={BLUE} strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="170" y1="75" x2="240" y2="115" stroke={BLUE} strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="255" y="30" width="80" height="90" rx="6" fill="#F1F2F6" stroke={INK} strokeWidth="1.5" />
      <circle cx="275" cy="50" r="3" fill={INK} />
      <circle cx="295" cy="60" r="3" fill={INK} />
      <circle cx="315" cy="45" r="3" fill={INK} />
      <circle cx="285" cy="85" r="3" fill={INK} />
      <circle cx="305" cy="95" r="3" fill={INK} />
      <circle cx="320" cy="75" r="3" fill={INK} />
      <circle cx="280" cy="105" r="3" fill={INK} />
      <text x="295" y="135" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        形の地図
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1950年代から
      </text>
    </svg>
  );
}

function LipscombBond() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>量子力学の計算もあわせて反応を予想し、原子の結びつき方の理解を深めた</title>
      <line x1="90" y1="75" x2="130" y2="55" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="90" y1="75" x2="130" y2="95" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="170" y1="75" x2="130" y2="55" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="170" y1="75" x2="130" y2="95" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="90" y1="75" x2="60" y2="50" stroke={INK} strokeWidth="1.5" />
      <line x1="90" y1="75" x2="60" y2="100" stroke={INK} strokeWidth="1.5" />
      <line x1="170" y1="75" x2="200" y2="50" stroke={INK} strokeWidth="1.5" />
      <line x1="170" y1="75" x2="200" y2="100" stroke={INK} strokeWidth="1.5" />
      <circle cx="90" cy="75" r="13" fill="#FFE4C4" stroke={INK} strokeWidth="1.5" />
      <text x="90" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        B
      </text>
      <circle cx="170" cy="75" r="13" fill="#FFE4C4" stroke={INK} strokeWidth="1.5" />
      <text x="170" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        B
      </text>
      <circle cx="130" cy="55" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="130" y="59" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="130" cy="95" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="130" y="99" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="60" cy="50" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="60" y="54" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="60" cy="100" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="60" y="104" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="200" cy="50" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="200" y="54" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <circle cx="200" cy="100" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x="200" y="104" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        H
      </text>
      <rect x="235" y="45" width="100" height="56" rx="8" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="285" y="68" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        量子力学の
      </text>
      <text x="285" y="84" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        計算
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        原子がどう結びつくかの理解が深まった
      </text>
    </svg>
  );
}

function BlumbergLiver() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>黄疸は肝臓の炎症からおこる。肝炎は何によっておこり、どう広がるのか</title>
      <path d="M50 70 C 50 40, 140 35, 170 50 C 190 60, 170 95, 130 100 C 90 105, 50 100, 50 70 Z" fill="#F4C7B8" stroke={INK} strokeWidth="2" />
      <text x="110" y="75" textAnchor="middle" fontSize="11" fontWeight="900" {...T}>
        肝臓
      </text>
      <text x="110" y="128" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        炎症 → 黄疸（体が黄色くなる）
      </text>
      <text x="275" y="62" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        何がもと？
      </text>
      <text x="275" y="82" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        どう広がる？
      </text>
    </svg>
  );
}

function BlumbergBlood() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>世界のいろいろな地域の人の血液を調べるうちに、B型肝炎のもとを見つけた（1969年ごろ）</title>
      <rect x="40" y="45" width="18" height="56" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <rect x="42" y="67" width="14" height="32" rx="6" fill="#E86A4A" />
      <rect x="70" y="45" width="18" height="56" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <rect x="72" y="67" width="14" height="32" rx="6" fill="#E86A4A" />
      <rect x="100" y="45" width="18" height="56" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <rect x="102" y="67" width="14" height="32" rx="6" fill="#E86A4A" />
      <rect x="130" y="45" width="18" height="56" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <rect x="132" y="67" width="14" height="32" rx="6" fill="#E86A4A" />
      <text x="95" y="125" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        世界の いろいろな地域の血液
      </text>
      <line x1="165" y1="72" x2="205" y2="72" stroke={INK} strokeWidth="2" />
      <polygon points="205,66 215,72 205,78" fill={INK} />
      <circle cx="265" cy="72" r="30" fill="#FDE7E1" stroke={RED} strokeWidth="2.5" />
      <text x="265" y="70" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        B型肝炎
      </text>
      <text x="265" y="84" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        のもと
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1969年ごろ 思いがけず見つけた
      </text>
    </svg>
  );
}

function BlumbergVaccine() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>見つけたウイルスから、ワクチンと、輸血で広がるのをふせぐ検査が生まれた</title>
      <circle cx="70" cy="72" r="28" fill="#FDE7E1" stroke={RED} strokeWidth="2.5" />
      <text x="70" y="76" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        ウイルス
      </text>
      <line x1="105" y1="55" x2="140" y2="55" stroke={INK} strokeWidth="2" />
      <polygon points="140,49 150,55 140,61" fill={INK} />
      <line x1="105" y1="95" x2="140" y2="95" stroke={INK} strokeWidth="2" />
      <polygon points="140,89 150,95 140,101" fill={INK} />
      <rect x="155" y="38" width="80" height="34" rx="8" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <text x="195" y="60" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ワクチン
      </text>
      <rect x="155" y="80" width="80" height="34" rx="8" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="195" y="102" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        輸血の検査
      </text>
      <text x="300" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        病気が
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        広がるのを
      </text>
      <text x="300" y="98" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={GREEN}>
        ふせぐ
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        もっていても病気にならない人もいるウイルス
      </text>
    </svg>
  );
}

function PandersonDisorder() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子の並びがばらばらな物質（合金やガラス）。その中で電子はどう動くのか</title>
      <circle cx="40" cy="40" r="5" fill={GRAY} />
      <circle cx="40" cy="62" r="5" fill={GRAY} />
      <circle cx="40" cy="84" r="5" fill={GRAY} />
      <circle cx="40" cy="106" r="5" fill={GRAY} />
      <circle cx="62" cy="40" r="5" fill={GRAY} />
      <circle cx="62" cy="62" r="5" fill={GRAY} />
      <circle cx="62" cy="84" r="5" fill={GRAY} />
      <circle cx="62" cy="106" r="5" fill={GRAY} />
      <circle cx="84" cy="40" r="5" fill={GRAY} />
      <circle cx="84" cy="62" r="5" fill={GRAY} />
      <circle cx="84" cy="84" r="5" fill={GRAY} />
      <circle cx="84" cy="106" r="5" fill={GRAY} />
      <circle cx="106" cy="40" r="5" fill={GRAY} />
      <circle cx="106" cy="62" r="5" fill={GRAY} />
      <circle cx="106" cy="84" r="5" fill={GRAY} />
      <circle cx="106" cy="106" r="5" fill={GRAY} />
      <circle cx="128" cy="40" r="5" fill={GRAY} />
      <circle cx="128" cy="62" r="5" fill={GRAY} />
      <circle cx="128" cy="84" r="5" fill={GRAY} />
      <circle cx="128" cy="106" r="5" fill={GRAY} />
      <text x="85" y="140" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        きちんと並んだ結晶
      </text>
      <circle cx="250" cy="104" r="5" fill={GRAY} />
      <circle cx="236" cy="82" r="5" fill={GRAY} />
      <circle cx="297" cy="95" r="5" fill={GRAY} />
      <circle cx="300" cy="43" r="5" fill={GRAY} />
      <circle cx="297" cy="36" r="5" fill={GRAY} />
      <circle cx="280" cy="68" r="5" fill={GRAY} />
      <circle cx="290" cy="64" r="5" fill={GRAY} />
      <circle cx="244" cy="95" r="5" fill={GRAY} />
      <circle cx="289" cy="105" r="5" fill={GRAY} />
      <circle cx="280" cy="85" r="5" fill={GRAY} />
      <circle cx="301" cy="54" r="5" fill={GRAY} />
      <circle cx="249" cy="54" r="5" fill={GRAY} />
      <circle cx="286" cy="84" r="5" fill={GRAY} />
      <circle cx="314" cy="36" r="5" fill={GRAY} />
      <circle cx="305" cy="43" r="5" fill={GRAY} />
      <circle cx="240" cy="40" r="5" fill={GRAY} />
      <circle cx="258" cy="38" r="5" fill={GRAY} />
      <circle cx="254" cy="95" r="5" fill={GRAY} />
      <circle cx="296" cy="84" r="5" fill={GRAY} />
      <circle cx="311" cy="89" r="5" fill={GRAY} />
      <text x="270" y="140" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ばらばら（合金・ガラス）
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        電子はどう動く？
      </text>
    </svg>
  );
}

function PandersonLocal() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子が自由に動けるときと、1か所にしばりつけられるときがある（1958年）</title>
      <rect x="25" y="40" width="140" height="70" rx="8" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <circle cx="45" cy="75" r="5" fill={BLUE} />
      <line x1="55" y1="75" x2="140" y2="75" stroke={BLUE} strokeWidth="2" />
      <polygon points="140,69 150,75 140,81" fill={BLUE} />
      <text x="95" y="130" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        自由に動ける
      </text>
      <rect x="195" y="40" width="140" height="70" rx="8" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <circle cx="265" cy="75" r="5" fill={BLUE} />
      <circle cx="265" cy="75" r="16" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="3 3" />
      <text x="265" y="130" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        1か所にとどまる
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        1958年 アンダーソン
      </text>
    </svg>
  );
}

function PandersonElec() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ばらばらな物質の中の電気の現象の理解が深まった</title>
      <rect x="30" y="55" width="90" height="40" rx="8" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <text x="75" y="80" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        電気の現象
      </text>
      <line x1="130" y1="75" x2="180" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="180,69 190,75 180,81" fill={INK} />
      <circle cx="250" cy="104" r="5" fill={GRAY} />
      <circle cx="236" cy="82" r="5" fill={GRAY} />
      <circle cx="297" cy="95" r="5" fill={GRAY} />
      <circle cx="300" cy="43" r="5" fill={GRAY} />
      <circle cx="297" cy="36" r="5" fill={GRAY} />
      <circle cx="280" cy="68" r="5" fill={GRAY} />
      <circle cx="290" cy="64" r="5" fill={GRAY} />
      <circle cx="244" cy="95" r="5" fill={GRAY} />
      <circle cx="289" cy="105" r="5" fill={GRAY} />
      <circle cx="280" cy="85" r="5" fill={GRAY} />
      <circle cx="301" cy="54" r="5" fill={GRAY} />
      <circle cx="249" cy="54" r="5" fill={GRAY} />
      <circle cx="286" cy="84" r="5" fill={GRAY} />
      <circle cx="314" cy="36" r="5" fill={GRAY} />
      <circle cx="305" cy="43" r="5" fill={GRAY} />
      <circle cx="240" cy="40" r="5" fill={GRAY} />
      <circle cx="258" cy="38" r="5" fill={GRAY} />
      <circle cx="254" cy="95" r="5" fill={GRAY} />
      <circle cx="296" cy="84" r="5" fill={GRAY} />
      <circle cx="311" cy="89" r="5" fill={GRAY} />
      <text x="180" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        ばらばらな物質の中の電気の理解が深まった
      </text>
    </svg>
  );
}

function MottElectrons() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電気や磁石の性質は、電子が原子核やほかの電子に対してどう動くかで決まる</title>
      <circle cx="70" cy="75" r="12" fill="#FFE4C4" />
      <circle cx="125" cy="75" r="12" fill="#FFE4C4" />
      <circle cx="180" cy="75" r="12" fill="#FFE4C4" />
      <circle cx="235" cy="75" r="12" fill="#FFE4C4" />
      <circle cx="290" cy="75" r="12" fill="#FFE4C4" />
      <circle cx="97" cy="58" r="5" fill={BLUE} />
      <circle cx="152" cy="58" r="5" fill={BLUE} />
      <circle cx="207" cy="58" r="5" fill={BLUE} />
      <circle cx="262" cy="58" r="5" fill={BLUE} />
      <text x="180" y="120" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        原子核（大きな丸）と電子（青い点）
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        電気を通すか通さないかは どう決まる？
      </text>
    </svg>
  );
}

function MottSwitch() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子どうしのはたらき合いで、結晶が導体と絶縁体のあいだで切りかわる（1949年）</title>
      <rect x="30" y="50" width="110" height="50" rx="8" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="85" y="72" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={BLUE}>
        導体
      </text>
      <text x="85" y="88" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        電気を通す
      </text>
      <rect x="220" y="50" width="110" height="50" rx="8" fill="#F1F2F6" stroke={INK} strokeWidth="2" />
      <text x="275" y="72" textAnchor="middle" fontSize="11" fontWeight="900" {...T}>
        絶縁体
      </text>
      <text x="275" y="88" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        電気を通さない
      </text>
      <line x1="150" y1="62" x2="200" y2="62" stroke={INK} strokeWidth="2" />
      <polygon points="200,56 210,62 200,68" fill={INK} />
      <line x1="210" y1="88" x2="160" y2="88" stroke={INK} strokeWidth="2" />
      <polygon points="160,82 150,88 160,94" fill={INK} />
      <text x="180" y="130" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        電子どうしのはたらき合いで 切りかわる
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1949年 モット
      </text>
    </svg>
  );
}

function MottDisorder() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>原子の並びがばらばらな固体を理解するための考え方も出した</title>
      <rect x="30" y="50" width="130" height="50" rx="8" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <text x="95" y="72" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ばらばらな固体を
      </text>
      <text x="95" y="88" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        理解する考え方
      </text>
      <circle cx="250" cy="104" r="5" fill={GRAY} />
      <circle cx="236" cy="82" r="5" fill={GRAY} />
      <circle cx="297" cy="95" r="5" fill={GRAY} />
      <circle cx="300" cy="43" r="5" fill={GRAY} />
      <circle cx="297" cy="36" r="5" fill={GRAY} />
      <circle cx="280" cy="68" r="5" fill={GRAY} />
      <circle cx="290" cy="64" r="5" fill={GRAY} />
      <circle cx="244" cy="95" r="5" fill={GRAY} />
      <circle cx="289" cy="105" r="5" fill={GRAY} />
      <circle cx="280" cy="85" r="5" fill={GRAY} />
      <circle cx="301" cy="54" r="5" fill={GRAY} />
      <circle cx="249" cy="54" r="5" fill={GRAY} />
      <circle cx="286" cy="84" r="5" fill={GRAY} />
      <circle cx="314" cy="36" r="5" fill={GRAY} />
      <circle cx="305" cy="43" r="5" fill={GRAY} />
      <circle cx="240" cy="40" r="5" fill={GRAY} />
      <circle cx="258" cy="38" r="5" fill={GRAY} />
      <circle cx="254" cy="95" r="5" fill={GRAY} />
      <circle cx="296" cy="84" r="5" fill={GRAY} />
      <circle cx="311" cy="89" r="5" fill={GRAY} />
      <text x="270" y="140" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ばらばらな固体
      </text>
    </svg>
  );
}

function VanvleckImpurity() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>結晶の中にほかの原子を入れると、性質が変わることがある</title>
      <circle cx="60" cy="45" r="6" fill={GRAY} />
      <circle cx="60" cy="75" r="6" fill={GRAY} />
      <circle cx="60" cy="105" r="6" fill={GRAY} />
      <circle cx="90" cy="45" r="6" fill={GRAY} />
      <circle cx="90" cy="75" r="6" fill={GRAY} />
      <circle cx="90" cy="105" r="6" fill={GRAY} />
      <circle cx="120" cy="45" r="6" fill={GRAY} />
      <circle cx="120" cy="75" r="6" fill={GRAY} />
      <circle cx="120" cy="105" r="6" fill={GRAY} />
      <circle cx="150" cy="45" r="6" fill={GRAY} />
      <circle cx="150" cy="75" r="6" fill={GRAY} />
      <circle cx="150" cy="105" r="6" fill={GRAY} />
      <circle cx="180" cy="45" r="6" fill={GRAY} />
      <circle cx="180" cy="75" r="6" fill={GRAY} />
      <circle cx="180" cy="105" r="6" fill={GRAY} />
      <circle cx="120" cy="75" r="10" fill={RED} />
      <text x="120" y="138" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        結晶の中に入った ほかの原子（赤）
      </text>
      <text x="290" y="68" textAnchor="middle" fontSize="11" fontWeight="900" {...T}>
        性質が
      </text>
      <text x="290" y="86" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        変わる？
      </text>
    </svg>
  );
}

function VanvleckField() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>結晶の中の電気の力（結晶場）が、入りこんだ原子にどうはたらくか（1930年代）</title>
      <circle cx="60" cy="45" r="6" fill={GRAY} />
      <circle cx="60" cy="75" r="6" fill={GRAY} />
      <circle cx="60" cy="105" r="6" fill={GRAY} />
      <circle cx="90" cy="45" r="6" fill={GRAY} />
      <circle cx="90" cy="75" r="6" fill={GRAY} />
      <circle cx="90" cy="105" r="6" fill={GRAY} />
      <circle cx="120" cy="45" r="6" fill={GRAY} />
      <circle cx="120" cy="75" r="6" fill={GRAY} />
      <circle cx="120" cy="105" r="6" fill={GRAY} />
      <circle cx="150" cy="45" r="6" fill={GRAY} />
      <circle cx="150" cy="75" r="6" fill={GRAY} />
      <circle cx="150" cy="105" r="6" fill={GRAY} />
      <circle cx="180" cy="45" r="6" fill={GRAY} />
      <circle cx="180" cy="75" r="6" fill={GRAY} />
      <circle cx="180" cy="105" r="6" fill={GRAY} />
      <circle cx="120" cy="75" r="10" fill={RED} />
      <line x1="90" y1="45" x2="106" y2="62" stroke={BLUE} strokeWidth="1.5" />
      <line x1="150" y1="45" x2="134" y2="62" stroke={BLUE} strokeWidth="1.5" />
      <line x1="90" y1="105" x2="106" y2="88" stroke={BLUE} strokeWidth="1.5" />
      <line x1="150" y1="105" x2="134" y2="88" stroke={BLUE} strokeWidth="1.5" />
      <text x="285" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        まわりからの
      </text>
      <text x="285" y="80" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        電気の力
      </text>
      <text x="285" y="98" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        （結晶場）
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1930年代 ヴァン・ヴレック
      </text>
    </svg>
  );
}

function VanvleckMoment() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電子どうしのはたらき合いで、結晶の中のところどころに小さな磁石ができる</title>
      <circle cx="60" cy="45" r="6" fill={GRAY} />
      <circle cx="60" cy="75" r="6" fill={GRAY} />
      <circle cx="60" cy="105" r="6" fill={GRAY} />
      <circle cx="90" cy="45" r="6" fill={GRAY} />
      <circle cx="90" cy="75" r="6" fill={GRAY} />
      <circle cx="90" cy="105" r="6" fill={GRAY} />
      <circle cx="120" cy="45" r="6" fill={GRAY} />
      <circle cx="120" cy="75" r="6" fill={GRAY} />
      <circle cx="120" cy="105" r="6" fill={GRAY} />
      <circle cx="150" cy="45" r="6" fill={GRAY} />
      <circle cx="150" cy="75" r="6" fill={GRAY} />
      <circle cx="150" cy="105" r="6" fill={GRAY} />
      <circle cx="180" cy="45" r="6" fill={GRAY} />
      <circle cx="180" cy="75" r="6" fill={GRAY} />
      <circle cx="180" cy="105" r="6" fill={GRAY} />
      <line x1="90" y1="85" x2="90" y2="61" stroke={RED} strokeWidth="2.5" />
      <polygon points="86,65 90,57 94,65" fill={RED} />
      <line x1="150" y1="55" x2="150" y2="31" stroke={RED} strokeWidth="2.5" />
      <polygon points="146,35 150,27 154,35" fill={RED} />
      <line x1="180" y1="115" x2="180" y2="91" stroke={RED} strokeWidth="2.5" />
      <polygon points="176,95 180,87 184,95" fill={RED} />
      <text x="285" y="70" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        小さな磁石
      </text>
      <text x="285" y="88" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        （磁気モーメント）
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        電子どうしのはたらき合いでできる
      </text>
    </svg>
  );
}

function PrigogineDisorder() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>もとにもどらない変化は、ふつうは、よりばらばらなほうへ向かう</title>
      <rect x="30" y="35" width="110" height="80" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="55" cy="55" r="4" fill={BLUE} />
      <circle cx="85" cy="55" r="4" fill={BLUE} />
      <circle cx="115" cy="55" r="4" fill={BLUE} />
      <circle cx="55" cy="75" r="4" fill={RED} />
      <circle cx="85" cy="75" r="4" fill={RED} />
      <circle cx="115" cy="75" r="4" fill={RED} />
      <circle cx="55" cy="95" r="4" fill={BLUE} />
      <circle cx="85" cy="95" r="4" fill={BLUE} />
      <circle cx="115" cy="95" r="4" fill={BLUE} />
      <line x1="150" y1="75" x2="200" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="200,69 210,75 200,81" fill={INK} />
      <rect x="215" y="35" width="110" height="80" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="266" cy="105" r="4" fill={BLUE} />
      <circle cx="244" cy="70" r="4" fill={BLUE} />
      <circle cx="308" cy="48" r="4" fill={BLUE} />
      <circle cx="234" cy="97" r="4" fill={BLUE} />
      <circle cx="293" cy="51" r="4" fill={BLUE} />
      <circle cx="271" cy="82" r="4" fill={BLUE} />
      <circle cx="232" cy="103" r="4" fill={BLUE} />
      <circle cx="289" cy="58" r="4" fill={BLUE} />
      <circle cx="229" cy="50" r="4" fill={BLUE} />
      <circle cx="280" cy="71" r="4" fill={BLUE} />
      <circle cx="233" cy="60" r="4" fill={BLUE} />
      <circle cx="236" cy="80" r="4" fill={BLUE} />
      <circle cx="279" cy="48" r="4" fill={BLUE} />
      <circle cx="297" cy="52" r="4" fill={BLUE} />
      <circle cx="253" cy="85" r="4" fill={BLUE} />
      <circle cx="305" cy="82" r="4" fill={BLUE} />
      <circle cx="232" cy="81" r="4" fill={BLUE} />
      <circle cx="299" cy="70" r="4" fill={BLUE} />
      <circle cx="231" cy="59" r="4" fill={BLUE} />
      <circle cx="230" cy="80" r="4" fill={BLUE} />
      <circle cx="242" cy="63" r="4" fill={BLUE} />
      <circle cx="278" cy="54" r="4" fill={BLUE} />
      <text x="85" y="135" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        きちんとしている
      </text>
      <text x="270" y="135" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ばらばら
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="11" fontWeight="900" {...T}>
        ふつうは ばらばらなほうへ
      </text>
    </svg>
  );
}

function PrigogineOrder() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>つりあいにたどりつく前に、ばらばらな状態から、きちんとした形が生まれることがある（散逸構造）</title>
      <rect x="30" y="35" width="110" height="80" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="109" cy="52" r="4" fill={BLUE} />
      <circle cx="113" cy="64" r="4" fill={BLUE} />
      <circle cx="111" cy="97" r="4" fill={BLUE} />
      <circle cx="127" cy="56" r="4" fill={BLUE} />
      <circle cx="53" cy="82" r="4" fill={BLUE} />
      <circle cx="113" cy="85" r="4" fill={BLUE} />
      <circle cx="64" cy="68" r="4" fill={BLUE} />
      <circle cx="52" cy="80" r="4" fill={BLUE} />
      <circle cx="48" cy="81" r="4" fill={BLUE} />
      <circle cx="47" cy="84" r="4" fill={BLUE} />
      <circle cx="66" cy="76" r="4" fill={BLUE} />
      <circle cx="127" cy="79" r="4" fill={BLUE} />
      <circle cx="94" cy="94" r="4" fill={BLUE} />
      <circle cx="80" cy="74" r="4" fill={BLUE} />
      <circle cx="114" cy="104" r="4" fill={BLUE} />
      <circle cx="98" cy="68" r="4" fill={BLUE} />
      <circle cx="78" cy="60" r="4" fill={BLUE} />
      <circle cx="63" cy="89" r="4" fill={BLUE} />
      <circle cx="71" cy="50" r="4" fill={BLUE} />
      <circle cx="113" cy="64" r="4" fill={BLUE} />
      <circle cx="107" cy="76" r="4" fill={BLUE} />
      <circle cx="83" cy="91" r="4" fill={BLUE} />
      <line x1="150" y1="75" x2="200" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="200,69 210,75 200,81" fill={INK} />
      <rect x="215" y="35" width="110" height="80" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx="240" cy="55" r="4" fill={BLUE} />
      <circle cx="270" cy="55" r="4" fill={BLUE} />
      <circle cx="300" cy="55" r="4" fill={BLUE} />
      <circle cx="240" cy="75" r="4" fill={RED} />
      <circle cx="270" cy="75" r="4" fill={RED} />
      <circle cx="300" cy="75" r="4" fill={RED} />
      <circle cx="240" cy="95" r="4" fill={BLUE} />
      <circle cx="270" cy="95" r="4" fill={BLUE} />
      <circle cx="300" cy="95" r="4" fill={BLUE} />
      <text x="85" y="135" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ばらばら
      </text>
      <text x="270" y="135" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        きちんとした形が生まれる
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="12" fontWeight="900" {...T} fill={RED}>
        散逸構造
      </text>
    </svg>
  );
}

function PrigogineUse() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>散逸構造の考えは、いろいろな分野で使われている</title>
      <circle cx="180" cy="72" r="30" fill="#FDE7E1" stroke={RED} strokeWidth="2.5" />
      <text x="180" y="70" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        散逸構造
      </text>
      <text x="180" y="84" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        の考え
      </text>
      <line x1="142" y1="61" x2="70" y2="40" stroke={GRAY} strokeWidth="1.5" />
      <circle cx="70" cy="40" r="12" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <line x1="142" y1="84" x2="70" y2="105" stroke={GRAY} strokeWidth="1.5" />
      <circle cx="70" cy="105" r="12" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <line x1="218" y1="61" x2="290" y2="40" stroke={GRAY} strokeWidth="1.5" />
      <circle cx="290" cy="40" r="12" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <line x1="218" y1="84" x2="290" y2="105" stroke={GRAY} strokeWidth="1.5" />
      <circle cx="290" cy="105" r="12" fill="#EEF3FF" stroke={BLUE} strokeWidth="1.5" />
      <text x="180" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        いろいろな分野で使われている
      </text>
    </svg>
  );
}

function YalowTiny() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>血液の中のホルモンは、とてもわずかな量しかない</title>
      <rect x="60" y="30" width="34" height="90" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <rect x="62" y="55" width="30" height="63" rx="10" fill="#E86A4A" />
      <circle cx="77" cy="85" r="2.5" fill={YEL} stroke={INK} strokeWidth="0.8" />
      <text x="77" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        血液
      </text>
      <circle cx="210" cy="75" r="30" fill="none" stroke={INK} strokeWidth="2" />
      <line x1="231" y1="96" x2="255" y2="120" stroke={INK} strokeWidth="4" />
      <circle cx="210" cy="75" r="5" fill={YEL} stroke={INK} strokeWidth="1" />
      <text x="300" y="62" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ホルモンは
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        ほんのわずか
      </text>
      <text x="300" y="98" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        どうはかる？
      </text>
    </svg>
  );
}

function YalowTracer() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>放射線を出すヨウ素を目印にして、インスリンなどのホルモンを追いかける</title>
      <circle cx="90" cy="75" r="22" fill={YEL} stroke={INK} strokeWidth="2" />
      <text x="90" y="79" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ホルモン
      </text>
      <circle cx="112" cy="55" r="9" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="112" y="59" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        I
      </text>
      <path d="M125 50 q 4 -4 8 0" fill="none" stroke={RED} strokeWidth="1.5" />
      <path d="M133 44 q 4 -4 8 0" fill="none" stroke={RED} strokeWidth="1.5" />
      <path d="M141 38 q 4 -4 8 0" fill="none" stroke={RED} strokeWidth="1.5" />
      <text x="90" y="125" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ヨウ素（I）の目印をつけた ホルモン
      </text>
      <line x1="170" y1="75" x2="215" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="215,69 225,75 215,81" fill={INK} />
      <text x="280" y="68" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        目印の放射線で
      </text>
      <text x="280" y="86" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        追いかける
      </text>
    </svg>
  );
}

function YalowMeasure() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ラジオイムノアッセイで、ごくわずかな物質の量をはかれるようになった</title>
      <rect x="60" y="30" width="34" height="90" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <rect x="62" y="55" width="30" height="63" rx="10" fill="#E86A4A" />
      <line x1="110" y1="75" x2="160" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="160,69 170,75 160,81" fill={INK} />
      <rect x="180" y="40" width="140" height="70" rx="10" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="250" y="66" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        ラジオイムノアッセイ
      </text>
      <text x="250" y="88" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        ごくわずかな量もはかれる
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        血液の中のホルモンの量がわかる
      </text>
    </svg>
  );
}

function KapitsaCold() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>とても低い温度で物質の性質が変わる。液体ヘリウムはたくさんつくるのがむずかしかった</title>
      <rect x="60" y="30" width="16" height="90" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <rect x="63" y="105" width="10" height="12" rx="5" fill={BLUE} />
      <text x="68" y="138" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        とても低い温度
      </text>
      <path d="M160 40 h30 v20 l20 40 h-70 l20 -40 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <path d="M148 110 l12 -24 h30 l12 24 Z" fill="#DCEBFF" stroke={BLUE} strokeWidth="1" />
      <text x="175" y="138" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        液体ヘリウム
      </text>
      <text x="300" y="68" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        たくさん
      </text>
      <text x="300" y="86" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        つくれない？
      </text>
    </svg>
  );
}

function KapitsaLiquefy() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1934年、液体ヘリウムを大量につくる方法を生み出した</title>
      <rect x="40" y="45" width="100" height="60" rx="10" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="90" y="72" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ヘリウムを
      </text>
      <text x="90" y="88" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        冷やす装置
      </text>
      <line x1="150" y1="75" x2="190" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="190,69 200,75 190,81" fill={INK} />
      <path d="M215 40 h30 v20 l20 40 h-70 l20 -40 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <path d="M203 110 l12 -24 h30 l12 24 Z" fill="#DCEBFF" stroke={BLUE} strokeWidth="1" />
      <path d="M265 40 h30 v20 l20 40 h-70 l20 -40 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <path d="M253 110 l12 -24 h30 l12 24 Z" fill="#DCEBFF" stroke={BLUE} strokeWidth="1" />
      <text x="255" y="138" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        液体ヘリウムを大量に
      </text>
      <text x="90" y="138" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        1934年
      </text>
    </svg>
  );
}

function KapitsaSuperfluid() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1937年、液体ヘリウムが少しもひっかからずに流れる「超流動」を見つけた</title>
      <path d="M40 60 h140 v50 h-140 Z" fill="#DCEBFF" stroke={BLUE} strokeWidth="2" />
      <line x1="50" y1="85" x2="80" y2="85" stroke={BLUE} strokeWidth="2" />
      <polygon points="80,81 88,85 80,89" fill={BLUE} />
      <line x1="95" y1="85" x2="125" y2="85" stroke={BLUE} strokeWidth="2" />
      <polygon points="125,81 133,85 125,89" fill={BLUE} />
      <line x1="140" y1="85" x2="170" y2="85" stroke={BLUE} strokeWidth="2" />
      <polygon points="170,81 178,85 170,89" fill={BLUE} />
      <text x="110" y="130" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        すいすい流れる
      </text>
      <text x="270" y="70" textAnchor="middle" fontSize="14" fontWeight="900" {...T} fill={RED}>
        超流動
      </text>
      <text x="270" y="92" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        少しもひっかからない
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        1937年 とても低い温度で
      </text>
    </svg>
  );
}

function CmbWeak() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>宇宙からの電波は、波長が短くなるほど弱くなると考えられていた</title>
      <line x1="50" y1="120" x2="320" y2="120" stroke={INK} strokeWidth="1.5" />
      <line x1="50" y1="120" x2="50" y2="30" stroke={INK} strokeWidth="1.5" />
      <path d="M60 40 C 140 60, 220 100, 310 112" fill="none" stroke={GRAY} strokeWidth="2.5" strokeDasharray="6 4" />
      <text x="185" y="140" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        波長が短い →
      </text>
      <text x="110" y="30" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        強さ
      </text>
      <text x="240" y="70" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={GRAY}>
        だんだん弱くなる？
      </text>
    </svg>
  );
}

function CmbAntenna() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1964年、波長7cmくらいのマイクロ波が思っていたより強かった。はじめは、はかりまちがいと考えた</title>
      <path d="M60 110 L120 50 L160 50 L160 110 Z" fill="#F1F2F6" stroke={INK} strokeWidth="2" />
      <text x="110" y="135" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        アンテナ
      </text>
      <path d="M200 60 q 6 -8 12 0 t 12 0" fill="none" stroke={RED} strokeWidth="2" />
      <path d="M212 62 q 6 -8 12 0 t 12 0" fill="none" stroke={RED} strokeWidth="2" />
      <path d="M224 64 q 6 -8 12 0 t 12 0" fill="none" stroke={RED} strokeWidth="2" />
      <text x="280" y="66" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        7cmくらいの
      </text>
      <text x="280" y="84" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        マイクロ波が強い
      </text>
      <text x="280" y="110" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={GRAY}>
        はかりまちがい？
      </text>
      <text x="180" y="24" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        1964年 ペンジアスとウィルソン
      </text>
    </svg>
  );
}

function CmbBigbang() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>強いマイクロ波は本当にあった。宇宙のはじまり（ビッグバン）の名ごりと考えられている</title>
      <circle cx="90" cy="75" r="14" fill={YEL} stroke={INK} strokeWidth="2" />
      <circle cx="90" cy="75" r="30" fill="none" stroke={RED} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="90" cy="75" r="46" fill="none" stroke={RED} strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="90" y="140" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        ビッグバン
      </text>
      <line x1="150" y1="75" x2="200" y2="75" stroke={INK} strokeWidth="2" />
      <polygon points="200,69 210,75 200,81" fill={INK} />
      <circle cx="270" cy="75" r="40" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="270" y="72" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        いまの宇宙に
      </text>
      <text x="270" y="88" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        のこる名ごり
      </text>
    </svg>
  );
}

function PmitchellAtp() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ATP がリン酸を1つはなして ADP になるとき、エネルギーが出る</title>
      <rect x="40" y="56" width="34" height="28" rx="6" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="57" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        ATP
      </text>
      <circle cx="84" cy="70" r="7" fill={YEL} stroke={INK} strokeWidth="1.2" />
      <circle cx="100" cy="70" r="7" fill={YEL} stroke={INK} strokeWidth="1.2" />
      <circle cx="116" cy="70" r="7" fill={YEL} stroke={INK} strokeWidth="1.2" />
      <line x1="150" y1="70" x2="190" y2="70" stroke={INK} strokeWidth="2" />
      <polygon points="190,64 200,70 190,76" fill={INK} />
      <rect x="210" y="56" width="34" height="28" rx="6" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="227" y="74" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={BLUE}>
        ADP
      </text>
      <circle cx="254" cy="70" r="7" fill={YEL} stroke={INK} strokeWidth="1.2" />
      <circle cx="270" cy="70" r="7" fill={YEL} stroke={INK} strokeWidth="1.2" />
      <circle cx="300" cy="110" r="7" fill={YEL} stroke={INK} strokeWidth="1.2" />
      <text x="300" y="132" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        リン酸
      </text>
      <text x="170" y="52" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        エネルギーが出る
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ATP はどうつくられ、どうこわれるのか？
      </text>
    </svg>
  );
}

function PmitchellMembrane() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>ミトコンドリアの膜をこえて、電子と水素イオンが流れる（1961年）</title>
      <circle cx="40" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="40" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="52" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="52" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="64" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="64" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="76" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="76" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="88" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="88" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="100" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="100" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="112" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="112" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="124" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="124" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="136" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="136" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="148" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="148" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="160" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="160" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="172" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="172" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="184" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="184" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="196" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="196" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="208" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="208" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="220" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="220" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="232" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="232" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="244" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="244" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="256" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="256" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="268" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="268" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="280" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="280" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="292" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="292" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="304" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="304" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="316" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="316" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="328" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="328" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <line x1="40" y1="73" x2="40" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="52" y1="73" x2="52" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="64" y1="73" x2="64" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="76" y1="73" x2="76" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="88" y1="73" x2="88" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="100" y1="73" x2="100" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="112" y1="73" x2="112" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="124" y1="73" x2="124" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="136" y1="73" x2="136" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="148" y1="73" x2="148" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="160" y1="73" x2="160" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="172" y1="73" x2="172" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="184" y1="73" x2="184" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="196" y1="73" x2="196" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="208" y1="73" x2="208" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="220" y1="73" x2="220" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="232" y1="73" x2="232" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="244" y1="73" x2="244" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="256" y1="73" x2="256" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="268" y1="73" x2="268" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="280" y1="73" x2="280" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="292" y1="73" x2="292" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="304" y1="73" x2="304" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="316" y1="73" x2="316" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="328" y1="73" x2="328" y2="87" stroke={INK} strokeWidth="0.8" />
      <text x="180" y="30" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        ミトコンドリアの膜
      </text>
      <line x1="110" y1="120" x2="110" y2="45" stroke={RED} strokeWidth="2" />
      <polygon points="105,48 110,38 115,48" fill={RED} />
      <text x="126" y="128" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        H+
      </text>
      <line x1="200" y1="120" x2="200" y2="45" stroke={RED} strokeWidth="2" />
      <polygon points="195,48 200,38 205,48" fill={RED} />
      <text x="216" y="128" textAnchor="middle" fontSize="9" fontWeight="900" {...T} fill={RED}>
        H+
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        水素イオン（H+）が 膜をこえて流れる
      </text>
    </svg>
  );
}

function PmitchellFlow() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>膜の両がわの電気のちがいで流れがおこり、ATP がつくられる（化学浸透説）</title>
      <circle cx="40" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="40" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="52" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="52" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="64" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="64" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="76" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="76" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="88" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="88" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="100" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="100" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="112" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="112" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="124" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="124" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="136" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="136" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="148" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="148" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="160" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="160" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="172" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="172" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="184" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="184" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="196" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="196" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="208" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="208" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="220" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="220" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="232" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="232" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="244" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="244" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="256" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="256" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="268" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="268" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="280" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="280" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="292" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="292" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="304" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="304" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="316" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="316" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="328" cy="68" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <circle cx="328" cy="92" r="5" fill="#F4C7B8" stroke={INK} strokeWidth="0.8" />
      <line x1="40" y1="73" x2="40" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="52" y1="73" x2="52" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="64" y1="73" x2="64" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="76" y1="73" x2="76" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="88" y1="73" x2="88" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="100" y1="73" x2="100" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="112" y1="73" x2="112" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="124" y1="73" x2="124" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="136" y1="73" x2="136" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="148" y1="73" x2="148" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="160" y1="73" x2="160" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="172" y1="73" x2="172" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="184" y1="73" x2="184" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="196" y1="73" x2="196" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="208" y1="73" x2="208" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="220" y1="73" x2="220" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="232" y1="73" x2="232" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="244" y1="73" x2="244" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="256" y1="73" x2="256" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="268" y1="73" x2="268" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="280" y1="73" x2="280" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="292" y1="73" x2="292" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="304" y1="73" x2="304" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="316" y1="73" x2="316" y2="87" stroke={INK} strokeWidth="0.8" />
      <line x1="328" y1="73" x2="328" y2="87" stroke={INK} strokeWidth="0.8" />
      <text x="60" y="36" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        ＋ ＋ ＋
      </text>
      <text x="60" y="124" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={BLUE}>
        － － －
      </text>
      <rect x="210" y="56" width="40" height="48" rx="8" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <text x="230" y="84" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        酵素
      </text>
      <line x1="230" y1="40" x2="230" y2="112" stroke={RED} strokeWidth="2" />
      <polygon points="225,108 230,118 235,108" fill={RED} />
      <text x="300" y="130" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        ATP ができる
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        電気のちがいで流れがおこる
      </text>
    </svg>
  );
}

function RzLong() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>DNA はとても長い分子。決まった場所で切る道具がほしい</title>
      <line x1="30" y1="69" x2="330" y2="69" stroke={BLUE} strokeWidth="2.5" />
      <line x1="30" y1="81" x2="330" y2="81" stroke={BLUE} strokeWidth="2.5" />
      <line x1="36" y1="69" x2="36" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="46" y1="69" x2="46" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="56" y1="69" x2="56" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="66" y1="69" x2="66" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="76" y1="69" x2="76" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="86" y1="69" x2="86" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="96" y1="69" x2="96" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="106" y1="69" x2="106" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="116" y1="69" x2="116" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="126" y1="69" x2="126" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="136" y1="69" x2="136" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="146" y1="69" x2="146" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="156" y1="69" x2="156" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="166" y1="69" x2="166" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="176" y1="69" x2="176" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="186" y1="69" x2="186" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="196" y1="69" x2="196" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="206" y1="69" x2="206" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="216" y1="69" x2="216" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="226" y1="69" x2="226" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="236" y1="69" x2="236" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="246" y1="69" x2="246" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="256" y1="69" x2="256" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="266" y1="69" x2="266" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="276" y1="69" x2="276" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="286" y1="69" x2="286" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="296" y1="69" x2="296" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="306" y1="69" x2="306" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="316" y1="69" x2="316" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="326" y1="69" x2="326" y2="81" stroke={BLUE} strokeWidth="1" />
      <text x="180" y="40" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={BLUE}>
        とても長い DNA
      </text>
      <text x="180" y="120" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        決まった場所で切る道具は？
      </text>
    </svg>
  );
}

function RzCut() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>制限酵素は、DNA の決まった並びのところで DNA を切る</title>
      <line x1="30" y1="69" x2="160" y2="69" stroke={BLUE} strokeWidth="2.5" />
      <line x1="30" y1="81" x2="160" y2="81" stroke={BLUE} strokeWidth="2.5" />
      <line x1="36" y1="69" x2="36" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="46" y1="69" x2="46" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="56" y1="69" x2="56" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="66" y1="69" x2="66" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="76" y1="69" x2="76" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="86" y1="69" x2="86" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="96" y1="69" x2="96" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="106" y1="69" x2="106" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="116" y1="69" x2="116" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="126" y1="69" x2="126" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="136" y1="69" x2="136" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="146" y1="69" x2="146" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="156" y1="69" x2="156" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="200" y1="69" x2="330" y2="69" stroke={BLUE} strokeWidth="2.5" />
      <line x1="200" y1="81" x2="330" y2="81" stroke={BLUE} strokeWidth="2.5" />
      <line x1="206" y1="69" x2="206" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="216" y1="69" x2="216" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="226" y1="69" x2="226" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="236" y1="69" x2="236" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="246" y1="69" x2="246" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="256" y1="69" x2="256" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="266" y1="69" x2="266" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="276" y1="69" x2="276" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="286" y1="69" x2="286" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="296" y1="69" x2="296" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="306" y1="69" x2="306" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="316" y1="69" x2="316" y2="81" stroke={BLUE} strokeWidth="1" />
      <line x1="326" y1="69" x2="326" y2="81" stroke={BLUE} strokeWidth="1" />
      <rect x="150" y="58" width="60" height="34" rx="6" fill="#FFF4D6" stroke={INK} strokeWidth="1.5" />
      <text x="180" y="79" textAnchor="middle" fontSize="8" fontWeight="900" {...T}>
        決まった並び
      </text>
      <circle cx="174" cy="34" r="5" fill="none" stroke={RED} strokeWidth="2" />
      <circle cx="186" cy="34" r="5" fill="none" stroke={RED} strokeWidth="2" />
      <line x1="176" y1="38" x2="183" y2="52" stroke={RED} strokeWidth="2" />
      <line x1="184" y1="38" x2="177" y2="52" stroke={RED} strokeWidth="2" />
      <text x="180" y="125" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        制限酵素がここで切る
      </text>
    </svg>
  );
}

function RzUse() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>切った DNA の切れはしで、遺伝子の地図づくりや研究ができる</title>
      <line x1="30" y1="54" x2="100" y2="54" stroke={BLUE} strokeWidth="2.5" />
      <line x1="30" y1="66" x2="100" y2="66" stroke={BLUE} strokeWidth="2.5" />
      <line x1="36" y1="54" x2="36" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="46" y1="54" x2="46" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="56" y1="54" x2="56" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="66" y1="54" x2="66" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="76" y1="54" x2="76" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="86" y1="54" x2="86" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="96" y1="54" x2="96" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="130" y1="54" x2="200" y2="54" stroke={BLUE} strokeWidth="2.5" />
      <line x1="130" y1="66" x2="200" y2="66" stroke={BLUE} strokeWidth="2.5" />
      <line x1="136" y1="54" x2="136" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="146" y1="54" x2="146" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="156" y1="54" x2="156" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="166" y1="54" x2="166" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="176" y1="54" x2="176" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="186" y1="54" x2="186" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="196" y1="54" x2="196" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="230" y1="54" x2="300" y2="54" stroke={BLUE} strokeWidth="2.5" />
      <line x1="230" y1="66" x2="300" y2="66" stroke={BLUE} strokeWidth="2.5" />
      <line x1="236" y1="54" x2="236" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="246" y1="54" x2="246" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="256" y1="54" x2="256" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="266" y1="54" x2="266" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="276" y1="54" x2="276" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="286" y1="54" x2="286" y2="66" stroke={BLUE} strokeWidth="1" />
      <line x1="296" y1="54" x2="296" y2="66" stroke={BLUE} strokeWidth="1" />
      <text x="180" y="30" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        DNA の切れはし
      </text>
      <rect x="25" y="95" width="80" height="30" rx="6" fill="#EEF7EE" stroke={GREEN} strokeWidth="1.5" />
      <rect x="140" y="95" width="80" height="30" rx="6" fill="#EEF7EE" stroke={GREEN} strokeWidth="1.5" />
      <rect x="255" y="95" width="80" height="30" rx="6" fill="#EEF7EE" stroke={GREEN} strokeWidth="1.5" />
      <text x="65" y="114" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        遺伝子の地図
      </text>
      <text x="180" y="114" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        つくりを調べる
      </text>
      <text x="295" y="114" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        組みかえる
      </text>
      <text x="180" y="150" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        遺伝子の研究の道具になった
      </text>
    </svg>
  );
}

function EwForces() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>自然界の4つの基本的な力。電磁気の力と弱い力は、別のものに見えていた</title>
      <rect x="20" y="40" width="75" height="40" rx="10" fill="#F1F2F6" stroke={GRAY} strokeWidth="2" />
      <text x="57" y="64" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        重力
      </text>
      <rect x="105" y="40" width="75" height="40" rx="10" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="142" y="64" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        電磁気の力
      </text>
      <rect x="190" y="40" width="75" height="40" rx="10" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="227" y="64" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        弱い力
      </text>
      <rect x="275" y="40" width="75" height="40" rx="10" fill="#F1F2F6" stroke={GRAY} strokeWidth="2" />
      <text x="312" y="64" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        強い力
      </text>
      <text x="180" y="110" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        自然界の4つの基本的な力
      </text>
      <text x="180" y="135" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        電磁気の力と弱い力は 別もの？
      </text>
    </svg>
  );
}

function EwUnify() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>電磁気の力と弱い力を、1つの「電弱相互作用」にまとめた（1968年ごろまでに）</title>
      <rect x="20" y="30" width="100" height="36" rx="10" fill="#EEF3FF" stroke={BLUE} strokeWidth="2" />
      <text x="70" y="52" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={BLUE}>
        電磁気の力
      </text>
      <rect x="20" y="90" width="100" height="36" rx="10" fill="#FDE7E1" stroke={RED} strokeWidth="2" />
      <text x="70" y="112" textAnchor="middle" fontSize="10" fontWeight="900" {...T} fill={RED}>
        弱い力
      </text>
      <line x1="125" y1="48" x2="190" y2="78" stroke={INK} strokeWidth="2" />
      <line x1="125" y1="108" x2="190" y2="78" stroke={INK} strokeWidth="2" />
      <polygon points="190,72 200,78 190,84" fill={INK} />
      <rect x="210" y="55" width="130" height="46" rx="10" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <text x="275" y="82" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        電弱相互作用
      </text>
      <text x="180" y="148" textAnchor="middle" fontSize="9" fontWeight="900" {...T}>
        グラショー・サラム・ワインバーグ
      </text>
    </svg>
  );
}

function EwNeutral() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>理論が予言した「弱い中性カレント」が、のちの実験でたしかめられた</title>
      <rect x="30" y="50" width="110" height="46" rx="10" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
      <text x="85" y="77" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        理論の予言
      </text>
      <line x1="150" y1="73" x2="200" y2="73" stroke={INK} strokeWidth="2" />
      <polygon points="200,67 210,73 200,79" fill={INK} />
      <rect x="215" y="50" width="120" height="46" rx="10" fill="#EEF7EE" stroke={GREEN} strokeWidth="2" />
      <text x="275" y="77" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        実験でたしかめた
      </text>
      <text x="180" y="30" textAnchor="middle" fontSize="11" fontWeight="900" {...T} fill={RED}>
        弱い中性カレント
      </text>
      <text x="180" y="130" textAnchor="middle" fontSize="10" fontWeight="900" {...T}>
        予言が実験で正しいとわかった
      </text>
    </svg>
  );
}

function BardeenTube() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>大きな電子管から、小さな半導体の増幅器へ</title>
      <rect
        x="50"
        y="25"
        width="70"
        height="100"
        rx="35"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="2"
      />
      <line x1="70" y1="125" x2="70" y2="145" stroke={INK} strokeWidth="2" />
      <line x1="100" y1="125" x2="100" y2="145" stroke={INK} strokeWidth="2" />
      <text
        x="85"
        y="80"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        電子管
      </text>
      <line x1="150" y1="80" x2="205" y2="80" stroke={INK} strokeWidth="2" />
      <polygon points="205,74 215,80 205,86" fill={INK} />
      <rect
        x="240"
        y="65"
        width="40"
        height="30"
        rx="4"
        fill={YEL}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="260"
        y="115"
        textAnchor="middle"
        fontSize="10"
        fontWeight="900"
        {...T}
      >
        半導体で小さく？
      </text>
    </svg>
  );
}

function BardeenSemi() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>小さな信号を、大きな信号にする増幅器</title>
      <path
        d="M20 80 q10 -10 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
      <text x="60" y="120" textAnchor="middle" fontSize="10" {...T}>
        小さな信号
      </text>
      <rect
        x="130"
        y="50"
        width="90"
        height="60"
        rx="10"
        fill={YEL}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="175"
        y="85"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        半導体
      </text>
      <path
        d="M240 80 q10 -40 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
      <text x="290" y="135" textAnchor="middle" fontSize="10" {...T}>
        大きな信号
      </text>
    </svg>
  );
}

function BardeenTwice() {
  return (
    <svg viewBox="0 0 360 160" role="img" className="block h-auto w-full">
      <title>1956年はトランジスタ、1972年は超伝導で受賞</title>
      <rect
        x="25"
        y="35"
        width="145"
        height="80"
        rx="12"
        fill="#FEF3C7"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="97"
        y="65"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        1956年
      </text>
      <text x="97" y="90" textAnchor="middle" fontSize="11" {...T}>
        トランジスタ
      </text>
      <rect
        x="190"
        y="35"
        width="145"
        height="80"
        rx="12"
        fill="#E0F2FE"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="262"
        y="65"
        textAnchor="middle"
        fontSize="13"
        fontWeight="900"
        {...T}
      >
        1972年
      </text>
      <text x="262" y="90" textAnchor="middle" fontSize="11" {...T}>
        超伝導（BCS理論）
      </text>
      <text x="180" y="145" textAnchor="middle" fontSize="10" {...T}>
        物理学賞を2回
      </text>
    </svg>
  );
}

const FIGS: Record<NobelFigKey, () => React.JSX.Element> = {
  "yukawa-question": Question,
  "yukawa-meson": Meson,
  "yukawa-cosmic": Cosmic,
  "tomonaga-infinity": TomonagaInfinity,
  "tomonaga-renorm": TomonagaRenorm,
  "tomonaga-three": TomonagaThree,
  "fukui-question": FukuiQuestion,
  "fukui-frontier": FukuiFrontier,
  "fukui-timeline": FukuiTimeline,
  "tonegawa-question": TonegawaQuestion,
  "tonegawa-parts": TonegawaParts,
  "tonegawa-compare": TonegawaCompare,
  "tanaka-problem": TanakaProblem,
  "tanaka-matrix": TanakaMatrix,
  "tanaka-timeline": TanakaTimeline,
  "shirakawa-common": ShirakawaCommon,
  "shirakawa-chain": ShirakawaChain,
  "shirakawa-move": ShirakawaMove,
  "koshiba-neutrino": KoshibaNeutrino,
  "koshiba-tank": KoshibaTank,
  "koshiba-sn": KoshibaSn,
  "esaki-wall": EsakiWall,
  "esaki-diode": EsakiDiode,
  "esaki-three": EsakiThree,
  "shimomura-jelly": ShimomuraJelly,
  "shimomura-tag": ShimomuraTag,
  "nambu-pencil": NambuPencil,
  "nambu-super": NambuSuper,
  "nambu-share": NambuShare,
  "maskawa-balance": MaskawaBalance,
  "maskawa-six": MaskawaSix,
  "maskawa-check": MaskawaCheck,
  "noyori-mirror": NoyoriMirror,
  "noyori-catalyst": NoyoriCatalyst,
  "noyori-share": NoyoriShare,
  "yamanaka-clock": YamanakaClock,
  "yamanaka-four": YamanakaFour,
  "yamanaka-use": YamanakaUse,
  "coupling-meet": CouplingMeet,
  "coupling-three": CouplingThree,
  "coupling-use": CouplingUse,
  "ohsumi-recycle": OhsumiRecycle,
  "ohsumi-vacuole": OhsumiVacuole,
  "ohsumi-genes": OhsumiGenes,
  "omura-soil": OmuraSoil,
  "omura-worm": OmuraWorm,
  "omura-timeline": OmuraTimeline,
  "kajita-three": KajitaThree,
  "kajita-earth": KajitaEarth,
  "kajita-mass": KajitaMass,
  "led-rgb": LedRgb,
  "led-layers": LedLayers,
  "led-compare": LedCompare,
  "sakaguchi-puzzle": SakaguchiPuzzle,
  "sakaguchi-treg": SakaguchiTreg,
  "sakaguchi-timeline": SakaguchiTimeline,
  "kitagawa-frame": KitagawaFrame,
  "kitagawa-gas": KitagawaGas,
  "kitagawa-area": KitagawaArea,
  "soai-mirror": SoaiMirror,
  "soai-auto": SoaiAuto,
  "soai-amplify": SoaiAmplify,
  "curie-rays": CurieRays,
  "curie-ore": CurieOre,
  "curie-timeline": CurieTimeline,
  "einstein-puzzle": EinsteinPuzzle,
  "einstein-quanta": EinsteinQuanta,
  "einstein-timeline": EinsteinTimeline,
  "rontgen-setup": RontgenSetup,
  "rontgen-through": RontgenThrough,
  "rontgen-spread": RontgenSpread,
  "fleming-plate": FlemingPlate,
  "fleming-dilute": FlemingDilute,
  "fleming-timeline": FlemingTimeline,
  "dna-parts": DnaParts,
  "dna-helix": DnaHelix,
  "dna-copy": DnaCopy,
  "bohr-collapse": BohrCollapse,
  "bohr-orbits": BohrOrbits,
  "bohr-lines": BohrLines,
  "pavlov-question": PavlovQuestion,
  "pavlov-nerve": PavlovNerve,
  "pavlov-foods": PavlovFoods,
  "rutherford-rays": RutherfordRays,
  "rutherford-change": RutherfordChange,
  "rutherford-chain": RutherfordChain,
  "morgan-fly": MorganFly,
  "morgan-white": MorganWhite,
  "morgan-map": MorganMap,
  "insulin-sugar": InsulinSugar,
  "insulin-duct": InsulinDuct,
  "insulin-timeline": InsulinTimeline,
  "landsteiner-clump": LandsteinerClump,
  "landsteiner-groups": LandsteinerGroups,
  "landsteiner-timeline": LandsteinerTimeline,
  "raman-scatter": RamanScatter,
  "raman-lines": RamanLines,
  "raman-energy": RamanEnergy,
  "planck-curve": PlanckCurve,
  "planck-steps": PlanckSteps,
  "planck-timeline": PlanckTimeline,
  "koch-culture": KochCulture,
  "koch-steps": KochSteps,
  "koch-timeline": KochTimeline,
  "becquerel-question": BecquerelQuestion,
  "becquerel-plate": BecquerelPlate,
  "becquerel-timeline": BecquerelTimeline,
  "jjthomson-tube": JjthomsonTube,
  "jjthomson-mass": JjthomsonMass,
  "jjthomson-timeline": JjthomsonTimeline,
  "marconi-wire": MarconiWire,
  "marconi-distance": MarconiDistance,
  "marconi-braun": MarconiBraun,
  "ehrlich-stain": EhrlichStain,
  "ehrlich-unit": EhrlichUnit,
  "ehrlich-two": EhrlichTwo,
  "behring-toxin": BehringToxin,
  "behring-serum": BehringSerum,
  "behring-timeline": BehringTimeline,
  "ross-question": RossQuestion,
  "ross-cycle": RossCycle,
  "ross-timeline": RossTimeline,
  "zeeman-question": ZeemanQuestion,
  "zeeman-split": ZeemanSplit,
  "zeeman-pair": ZeemanPair,
  "ramsay-question": RamsayQuestion,
  "ramsay-gases": RamsayGases,
  "ramsay-table": RamsayTable,
  "ostwald-question": OstwaldQuestion,
  "ostwald-speed": OstwaldSpeed,
  "ostwald-catalyst": OstwaldCatalyst,
  "rayleigh-weigh": RayleighWeigh,
  "rayleigh-mix": RayleighMix,
  "rayleigh-timeline": RayleighTimeline,
  "arrhenius-question": ArrheniusQuestion,
  "arrhenius-ions": ArrheniusIons,
  "arrhenius-timeline": ArrheniusTimeline,
  "cajal-question": CajalQuestion,
  "cajal-stain": CajalStain,
  "cajal-two": CajalTwo,
  "vanthoff-flat": VanthoffFlat,
  "vanthoff-3d": Vanthoff3d,
  "vanthoff-osmotic": VanthoffOsmotic,
  "efischer-sugars": EfischerSugars,
  "efischer-make": EfischerMake,
  "efischer-purine": EfischerPurine,
  "michelson-interfere": MichelsonInterfere,
  "michelson-device": MichelsonDevice,
  "michelson-meter": MichelsonMeter,
  "laveran-blood": LaveranBlood,
  "laveran-protozoa": LaveranProtozoa,
  "laveran-mosquito": LaveranMosquito,
  "buchner-before": BuchnerBefore,
  "buchner-juice": BuchnerJuice,
  "buchner-enzyme": BuchnerEnzyme,
  "moissan-hard": MoissanHard,
  "moissan-electrolysis": MoissanElectrolysis,
  "moissan-gas": MoissanGas,
  "lippmann-wave": LippmannWave,
  "lippmann-plate": LippmannPlate,
  "lippmann-color": LippmannColor,
  "kocher-neck": KocherNeck,
  "kocher-total": KocherTotal,
  "kocher-keep": KocherKeep,
  "waals-gap": WaalsGap,
  "waals-molecule": WaalsMolecule,
  "waals-critical": WaalsCritical,
  "wien-glow": WienGlow,
  "wien-shift": WienShift,
  "wien-planck": WienPlanck,
  "grignard-carbon": GrignardCarbon,
  "grignard-reagent": GrignardReagent,
  "grignard-join": GrignardJoin,
  "onnes-cold": OnnesCold,
  "onnes-helium": OnnesHelium,
  "onnes-super": OnnesSuper,
  "carrel-vessel": CarrelVessel,
  "carrel-triangle": CarrelTriangle,
  "carrel-cold": CarrelCold,
  "richet-question": RichetQuestion,
  "richet-second": RichetSecond,
  "richet-allergy": RichetAllergy,
  "werner-puzzle": WernerPuzzle,
  "werner-octahedron": WernerOctahedron,
  "werner-mirror": WernerMirror,
  "laue-unknown": LaueUnknown,
  "laue-grating": LaueGrating,
  "laue-pattern": LauePattern,
  "bragg-question": BraggQuestion,
  "bragg-layers": BraggLayers,
  "bragg-structure": BraggStructure,
  "richards-scale": RichardsScale,
  "richards-water": RichardsWater,
  "richards-elements": RichardsElements,
  "willstatter-leaf": WillstatterLeaf,
  "willstatter-two": WillstatterTwo,
  "willstatter-mg": WillstatterMg,
  "barkla-secondary": BarklaSecondary,
  "barkla-two": BarklaTwo,
  "barkla-elements": BarklaElements,
  "bordet-blood": BordetBlood,
  "bordet-two": BordetTwo,
  "bordet-test": BordetTest,
  "krogh-muscle": KroghMuscle,
  "krogh-capillary": KroghCapillary,
  "krogh-open": KroghOpen,
  "guillaume-expand": GuillaumeExpand,
  "guillaume-series": GuillaumeSeries,
  "guillaume-invar": GuillaumeInvar,
  "nernst-equilibrium": NernstEquilibrium,
  "nernst-cold": NernstCold,
  "nernst-third": NernstThird,
  "soddy-puzzle": SoddyPuzzle,
  "soddy-shift": SoddyShift,
  "soddy-isotope": SoddyIsotope,
  "aston-question": AstonQuestion,
  "aston-spectrograph": AstonSpectrograph,
  "aston-whole": AstonWhole,
  "einthoven-weak": EinthovenWeak,
  "einthoven-string": EinthovenString,
  "einthoven-ecg": EinthovenEcg,
  "hill-question": HillQuestion,
  "hill-heat": HillHeat,
  "hill-phases": HillPhases,
  "meyerhof-question": MeyerhofQuestion,
  "meyerhof-measure": MeyerhofMeasure,
  "meyerhof-cycle": MeyerhofCycle,
  "pregl-little": PreglLittle,
  "pregl-balance": PreglBalance,
  "pregl-mg": PreglMg,
  "siegbahn-question": SiegbahnQuestion,
  "siegbahn-spectrograph": SiegbahnSpectrograph,
  "siegbahn-levels": SiegbahnLevels,
  "zsigmondy-colloid": ZsigmondyColloid,
  "zsigmondy-ultra": ZsigmondyUltra,
  "zsigmondy-particles": ZsigmondyParticles,
  "franck-bohr": FranckBohr,
  "franck-tube": FranckTube,
  "franck-drop": FranckDrop,
  "perrin-question": PerrinQuestion,
  "perrin-brown": PerrinBrown,
  "perrin-sediment": PerrinSediment,
  "svedberg-question": SvedbergQuestion,
  "svedberg-spin": SvedbergSpin,
  "svedberg-sediment": SvedbergSediment,
  "wieland-bile": WielandBile,
  "wieland-study": WielandStudy,
  "wieland-steroid": WielandSteroid,
  "compton-question": ComptonQuestion,
  "compton-hit": ComptonHit,
  "compton-wave": ComptonWave,
  "ctrwilson-question": CtrwilsonQuestion,
  "ctrwilson-drop": CtrwilsonDrop,
  "ctrwilson-track": CtrwilsonTrack,
  "windaus-sterol": WindausSterol,
  "windaus-family": WindausFamily,
  "windaus-uv": WindausUv,
  "richardson-glow": RichardsonGlow,
  "richardson-out": RichardsonOut,
  "richardson-law": RichardsonLaw,
  "nicolle-question": NicolleQuestion,
  "nicolle-clean": NicolleClean,
  "nicolle-louse": NicolleLouse,
  "broglie-question": BroglieQuestion,
  "broglie-wave": BroglieWave,
  "broglie-crystal": BroglieCrystal,
  "eijkman-question": EijkmanQuestion,
  "eijkman-hen": EijkmanHen,
  "eijkman-husk": EijkmanHusk,
  "hopkins-question": HopkinsQuestion,
  "hopkins-rats": HopkinsRats,
  "hopkins-milk": HopkinsMilk,
  "harden-question": HardenQuestion,
  "harden-filter": HardenFilter,
  "harden-phosphate": HardenPhosphate,
  "hfischer-question": HfischerQuestion,
  "hfischer-map": HfischerMap,
  "hfischer-synth": HfischerSynth,
  "bosch-question": BoschQuestion,
  "bosch-pressure": BoschPressure,
  "bosch-factory": BoschFactory,
  "bergius-question": BergiusQuestion,
  "bergius-hydrogen": BergiusHydrogen,
  "bergius-fuel": BergiusFuel,
  "warburg-question": WarburgQuestion,
  "warburg-oxygen": WarburgOxygen,
  "warburg-iron": WarburgIron,
  "heisenberg-question": HeisenbergQuestion,
  "heisenberg-matrix": HeisenbergMatrix,
  "heisenberg-uncertainty": HeisenbergUncertainty,
  "langmuir-question": LangmuirQuestion,
  "langmuir-layer": LangmuirLayer,
  "langmuir-chess": LangmuirChess,
  "sherrington-question": SherringtonQuestion,
  "sherrington-pair": SherringtonPair,
  "sherrington-integrate": SherringtonIntegrate,
  "adrian-question": AdrianQuestion,
  "adrian-amp": AdrianAmp,
  "adrian-count": AdrianCount,
  "schrodinger-question": SchrodingerQuestion,
  "schrodinger-wave": SchrodingerWave,
  "schrodinger-levels": SchrodingerLevels,
  "dirac-question": DiracQuestion,
  "dirac-merge": DiracMerge,
  "dirac-positron": DiracPositron,
  "urey-question": UreyQuestion,
  "urey-distill": UreyDistill,
  "urey-deuterium": UreyDeuterium,
  "whipple-question": WhippleQuestion,
  "whipple-food": WhippleFood,
  "whipple-liver": WhippleLiver,
  "chadwick-question": ChadwickQuestion,
  "chadwick-idea": ChadwickIdea,
  "chadwick-neutron": ChadwickNeutron,
  "joliotcurie-question": JoliotcurieQuestion,
  "joliotcurie-alpha": JoliotcurieAlpha,
  "joliotcurie-phosphorus": JoliotcuriePhosphorus,
  "spemann-question": SpemannQuestion,
  "spemann-tools": SpemannTools,
  "spemann-organizer": SpemannOrganizer,
  "debye-question": DebyeQuestion,
  "debye-dipole": DebyeDipole,
  "debye-diffraction": DebyeDiffraction,
  "hess-question": HessQuestion,
  "hess-balloon": HessBalloon,
  "hess-cosmic": HessCosmic,
  "canderson-question": CandersonQuestion,
  "canderson-chamber": CandersonChamber,
  "canderson-positron": CandersonPositron,
  "dale-question": DaleQuestion,
  "dale-ach": DaleAch,
  "dale-messenger": DaleMessenger,
  "davisson-question": DavissonQuestion,
  "davisson-beam": DavissonBeam,
  "davisson-pattern": DavissonPattern,
  "szentgyorgyi-question": SzentgyorgyiQuestion,
  "szentgyorgyi-catalyst": SzentgyorgyiCatalyst,
  "szentgyorgyi-paprika": SzentgyorgyiPaprika,
  "gpthomson-question": GpthomsonQuestion,
  "gpthomson-film": GpthomsonFilm,
  "gpthomson-rings": GpthomsonRings,
  "haworth-question": HaworthQuestion,
  "haworth-ring": HaworthRing,
  "haworth-vitaminc": HaworthVitaminc,
  "karrer-question": KarrerQuestion,
  "karrer-carotene": KarrerCarotene,
  "karrer-vitamins": KarrerVitamins,
  "kuhn-question": KuhnQuestion,
  "kuhn-chromatography": KuhnChromatography,
  "kuhn-carotenes": KuhnCarotenes,
  "lawrence-question": LawrenceQuestion,
  "lawrence-spiral": LawrenceSpiral,
  "lawrence-isotopes": LawrenceIsotopes,
  "ruzicka-question": RuzickaQuestion,
  "ruzicka-isoprene": RuzickaIsoprene,
  "ruzicka-ring": RuzickaRing,
  "butenandt-question": ButenandtQuestion,
  "butenandt-crystal": ButenandtCrystal,
  "butenandt-hormones": ButenandtHormones,
  "heymans-question": HeymansQuestion,
  "heymans-sensor": HeymansSensor,
  "heymans-reflex": HeymansReflex,
  "domagk-question": DomagkQuestion,
  "domagk-dye": DomagkDye,
  "domagk-sulfa": DomagkSulfa,
  "stern-question": SternQuestion,
  "stern-beam": SternBeam,
  "stern-split": SternSplit,
  "dam-question": DamQuestion,
  "dam-seed": DamSeed,
  "dam-clot": DamClot,
  "doisy-question": DoisyQuestion,
  "doisy-k1k2": DoisyK1k2,
  "doisy-synthesis": DoisySynthesis,
  "hevesy-question": HevesyQuestion,
  "hevesy-mark": HevesyMark,
  "hevesy-trace": HevesyTrace,
  "erlanger-question": ErlangerQuestion,
  "erlanger-scope": ErlangerScope,
  "erlanger-speed": ErlangerSpeed,
  "gasser-question": GasserQuestion,
  "gasser-groups": GasserGroups,
  "gasser-arrive": GasserArrive,
  "pauli-question": PauliQuestion,
  "pauli-seats": PauliSeats,
  "pauli-nucleus": PauliNucleus,
  "virtanen-question": VirtanenQuestion,
  "virtanen-acid": VirtanenAcid,
  "virtanen-milk": VirtanenMilk,
  "chain-question": ChainQuestion,
  "chain-purify": ChainPurify,
  "chain-medicine": ChainMedicine,
  "florey-question": FloreyQuestion,
  "florey-team": FloreyTeam,
  "florey-medicine": FloreyMedicine,
  "bridgman-question": BridgmanQuestion,
  "bridgman-seal": BridgmanSeal,
  "bridgman-pressure": BridgmanPressure,
  "sumner-question": SumnerQuestion,
  "sumner-urease": SumnerUrease,
  "sumner-crystal": SumnerCrystal,
  "northrop-question": NorthropQuestion,
  "northrop-pepsin": NorthropPepsin,
  "northrop-enzymes": NorthropEnzymes,
  "stanley-question": StanleyQuestion,
  "stanley-leaves": StanleyLeaves,
  "stanley-crystal": StanleyCrystal,
  "muller-question": MullerQuestion,
  "muller-xray": MullerXray,
  "muller-dose": MullerDose,
  "appleton-question": AppletonQuestion,
  "appleton-reflect": AppletonReflect,
  "appleton-layers": AppletonLayers,
  "robinson-question": RobinsonQuestion,
  "robinson-amino": RobinsonAmino,
  "robinson-synthesis": RobinsonSynthesis,
  "ccori-question": CcoriQuestion,
  "ccori-cycle": CcoriCycle,
  "ccori-testtube": CcoriTesttube,
  "houssay-question": HoussayQuestion,
  "houssay-pituitary": HoussayPituitary,
  "houssay-balance": HoussayBalance,
  "tiselius-question": TiseliusQuestion,
  "tiselius-move": TiseliusMove,
  "tiselius-serum": TiseliusSerum,
  "blackett-question": BlackettQuestion,
  "blackett-counter": BlackettCounter,
  "blackett-pair": BlackettPair,
  "pmuller-question": PmullerQuestion,
  "pmuller-search": PmullerSearch,
  "pmuller-effect": PmullerEffect,
  "giauque-question": GiauqueQuestion,
  "giauque-magnet": GiauqueMagnet,
  "giauque-cold": GiauqueCold,
  "whess-question": WhessQuestion,
  "whess-brain": WhessBrain,
  "whess-map": WhessMap,
  "powell-question": PowellQuestion,
  "powell-emulsion": PowellEmulsion,
  "powell-pion": PowellPion,
  "kendall-question": KendallQuestion,
  "kendall-isolate": KendallIsolate,
  "kendall-cortisone": KendallCortisone,
  "diels-question": DielsQuestion,
  "diels-ring": DielsRing,
  "diels-industry": DielsIndustry,
  "cockcroft-question": CockcroftQuestion,
  "cockcroft-accel": CockcroftAccel,
  "cockcroft-split": CockcroftSplit,
  "theiler-question": TheilerQuestion,
  "theiler-virus": TheilerVirus,
  "theiler-vaccine": TheilerVaccine,
  "bloch-question": BlochQuestion,
  "bloch-radio": BlochRadio,
  "bloch-measure": BlochMeasure,
  "amartin-question": AmartinQuestion,
  "amartin-separate": AmartinSeparate,
  "amartin-gas": AmartinGas,
  "waksman-question": WaksmanQuestion,
  "waksman-soil": WaksmanSoil,
  "waksman-medicine": WaksmanMedicine,
  "zernike-question": ZernikeQuestion,
  "zernike-phase": ZernikePhase,
  "zernike-cell": ZernikeCell,
  "staudinger-question": StaudingerQuestion,
  "staudinger-chain": StaudingerChain,
  "staudinger-plastic": StaudingerPlastic,
  "krebs-question": KrebsQuestion,
  "krebs-cycle": KrebsCycle,
  "krebs-atp": KrebsAtp,
  "lipmann-question": LipmannQuestion,
  "lipmann-coa": LipmannCoa,
  "born-question": BornQuestion,
  "born-matrix": BornMatrix,
  "born-probability": BornProbability,
  "bothe-counter": BotheCounter,
  "bothe-coincidence": BotheCoincidence,
  "bothe-cosmic": BotheCosmic,
  "pauling-question": PaulingQuestion,
  "pauling-bond": PaulingBond,
  "pauling-helix": PaulingHelix,
  "enders-question": EndersQuestion,
  "enders-culture": EndersCulture,
  "enders-vaccine": EndersVaccine,
  "lamb-question": LambQuestion,
  "lamb-levels": LambLevels,
  "lamb-shift": LambShift,
  "vigneaud-question": VigneaudQuestion,
  "vigneaud-chain": VigneaudChain,
  "vigneaud-synth": VigneaudSynth,
  "theorell-question": TheorellQuestion,
  "theorell-split": TheorellSplit,
  "theorell-iron": TheorellIron,
  "shockley-question": ShockleyQuestion,
  "shockley-semi": ShockleySemi,
  "shockley-transistor": ShockleyTransistor,
  "hinshelwood-question": HinshelwoodQuestion,
  "hinshelwood-chain": HinshelwoodChain,
  "hinshelwood-h2o": HinshelwoodH2o,
  "cournand-question": CournandQuestion,
  "cournand-catheter": CournandCatheter,
  "cournand-measure": CournandMeasure,
  "yang-mirror": YangMirror,
  "yang-weak": YangWeak,
  "yang-cobalt": YangCobalt,
  "todd-question": ToddQuestion,
  "todd-split": ToddSplit,
  "todd-compare": ToddCompare,
  "bovet-question": BovetQuestion,
  "bovet-block": BovetBlock,
  "bovet-more": BovetMore,
  "cherenkov-question": CherenkovQuestion,
  "cherenkov-blue": CherenkovBlue,
  "cherenkov-wave": CherenkovWave,
  "sanger-question": SangerQuestion,
  "sanger-cut": SangerCut,
  "sanger-chains": SangerChains,
  "beadle-question": BeadleQuestion,
  "beadle-xray": BeadleXray,
  "beadle-enzyme": BeadleEnzyme,
  "heyrovsky-question": HeyrovskyQuestion,
  "heyrovsky-mercury": HeyrovskyMercury,
  "heyrovsky-curve": HeyrovskyCurve,
  "ochoa-question": OchoaQuestion,
  "ochoa-bacteria": OchoaBacteria,
  "ochoa-enzyme": OchoaEnzyme,
  "kornberg-question": KornbergQuestion,
  "kornberg-bacteria": KornbergBacteria,
  "kornberg-copy": KornbergCopy,
  "glaser-cloud": GlaserCloud,
  "glaser-liquid": GlaserLiquid,
  "glaser-bubbles": GlaserBubbles,
  "burnet-question": BurnetQuestion,
  "burnet-fetus": BurnetFetus,
  "burnet-transplant": BurnetTransplant,
  "hofstadter-question": HofstadterQuestion,
  "hofstadter-beam": HofstadterBeam,
  "hofstadter-inside": HofstadterInside,
  "mossbauer-levels": MossbauerLevels,
  "mossbauer-recoil": MossbauerRecoil,
  "mossbauer-crystal": MossbauerCrystal,
  "calvin-question": CalvinQuestion,
  "calvin-tracer": CalvinTracer,
  "calvin-phosphorus": CalvinPhosphorus,
  "bekesy-ear": BekesyEar,
  "bekesy-microscope": BekesyMicroscope,
  "bekesy-cochlea": BekesyCochlea,
  "landau-cold": LandauCold,
  "landau-quasi": LandauQuasi,
  "landau-liquids": LandauLiquids,
  "perutz-question": PerutzQuestion,
  "perutz-xray": PerutzXray,
  "perutz-map": PerutzMap,
  "kendrew-question": KendrewQuestion,
  "kendrew-steps": KendrewSteps,
  "kendrew-first": KendrewFirst,
  "monod-question": MonodQuestion,
  "monod-messenger": MonodMessenger,
  "monod-switch": MonodSwitch,
  "dhodgkin-question": DHodgkinQuestion,
  "dhodgkin-xray": DHodgkinXray,
  "dhodgkin-results": DHodgkinResults,
  "townes-stimulated": TownesStimulated,
  "townes-maser": TownesMaser,
  "townes-laser": TownesLaser,
  "jensen-electron": JensenElectron,
  "jensen-stable": JensenStable,
  "jensen-shells": JensenShells,
  "natta-chain": NattaChain,
  "natta-catalyst": NattaCatalyst,
  "natta-order": NattaOrder,
  "wigner-nucleus": WignerNucleus,
  "wigner-range": WignerRange,
  "wigner-same": WignerSame,
  "eccles-cells": EcclesCells,
  "eccles-electrode": EcclesElectrode,
  "eccles-balance": EcclesBalance,
  "ziegler-catalyst": ZieglerCatalyst,
  "ziegler-step": ZieglerStep,
  "lynen-cell": LynenCell,
  "lynen-acetic": LynenAcetic,
  "lynen-steps": LynenSteps,
  "basov-ammonia": BasovAmmonia,
  "basov-semiconductor": BasovSemiconductor,
  "prokhorov-ruby": ProkhorovRuby,
  "prokhorov-cavity": ProkhorovCavity,
  "feynman-fields": FeynmanFields,
  "feynman-diagram": FeynmanDiagram,
  "feynman-probability": FeynmanProbability,
  "schwinger-magnet": SchwingerMagnet,
  "schwinger-renorm": SchwingerRenorm,
  "woodward-carbon": WoodwardCarbon,
  "woodward-steps": WoodwardSteps,
  "woodward-list": WoodwardList,
  "lwoff-phage": LwoffPhage,
  "lwoff-latent": LwoffLatent,
  "lwoff-uv": LwoffUv,
  "kastler-levels": KastlerLevels,
  "kastler-pump": KastlerPump,
  "kastler-precise": KastlerPrecise,
  "mulliken-shells": MullikenShells,
  "mulliken-share": MullikenShare,
  "mulliken-orbital": MullikenOrbital,
  "rous-cell": RousCell,
  "rous-virus": RousVirus,
  "rous-gene": RousGene,
  "huggins-hormone": HugginsHormone,
  "huggins-balance": HugginsBalance,
  "bethe-fusion": BetheFusion,
  "bethe-star": BetheStar,
  "bethe-cycle": BetheCycle,
  "eigen-fast": EigenFast,
  "eigen-sound": EigenSound,
  "eigen-scale": EigenScale,
  "granit-eye": GranitEye,
  "granit-electrode": GranitElectrode,
  "granit-cones": GranitCones,
  "norrish-flash": NorrishFlash,
  "norrish-spectrum": NorrishSpectrum,
  "hartline-network": HartlineNetwork,
  "hartline-contrast": HartlineContrast,
  "wald-vitamin": WaldVitamin,
  "wald-change": WaldChange,
  "nirenberg-flow": NirenbergFlow,
  "nirenberg-triplet": NirenbergTriplet,
  "nirenberg-single": NirenbergSingle,
  "alvarez-hydrogen": AlvarezHydrogen,
  "alvarez-analysis": AlvarezAnalysis,
  "onsager-heat": OnsagerHeat,
  "onsager-oneway": OnsagerOneway,
  "onsager-relations": OnsagerRelations,
  "holley-trna": HolleyTrna,
  "holley-sequence": HolleySequence,
  "khorana-enzyme": KhoranaEnzyme,
  "khorana-protein": KhoranaProtein,
  "gellmann-many": GellmannMany,
  "gellmann-sort": GellmannSort,
  "gellmann-quark": GellmannQuark,
  "barton-flexible": BartonFlexible,
  "barton-shapes": BartonShapes,
  "barton-steroid": BartonSteroid,
  "hassel-ring": HasselRing,
  "hassel-diffraction": HasselDiffraction,
  "delbruck-phage": DelbruckPhage,
  "delbruck-stats": DelbruckStats,
  "delbruck-mutation": DelbruckMutation,
  "hershey-dna": HersheyDna,
  "alfven-aurora": AlfvenAurora,
  "alfven-plasma": AlfvenPlasma,
  "alfven-mhd": AlfvenMhd,
  "neel-ferro": NeelFerro,
  "neel-anti": NeelAnti,
  "neel-ferri": NeelFerri,
  "leloir-carb": LeloirCarb,
  "leloir-sugarnuc": LeloirSugarnuc,
  "leloir-build": LeloirBuild,
  "katz-nerve": KatzNerve,
  "katz-measure": KatzMeasure,
  "katz-ach": KatzAch,
  "axelrod-nor": AxelrodNor,
  "axelrod-return": AxelrodReturn,
  "voneuler-vesicle": VoneulerVesicle,
  "gabor-photo": GaborPhoto,
  "gabor-record": GaborRecord,
  "gabor-replay": GaborReplay,
  "herzberg-radical": HerzbergRadical,
  "herzberg-spectrum": HerzbergSpectrum,
  "herzberg-radicalmap": HerzbergRadicalmap,
  "sutherland-signal": SutherlandSignal,
  "sutherland-relay": SutherlandRelay,
  "sutherland-camp": SutherlandCamp,
  "cooper-zero": CooperZero,
  "cooper-pair": CooperPair,
  "cooper-bcs": CooperBcs,
  "bardeen-tube": BardeenTube,
  "bardeen-semi": BardeenSemi,
  "bardeen-twice": BardeenTwice,
  "anfinsen-chain": AnfinsenChain,
  "anfinsen-rnase": AnfinsenRnase,
  "anfinsen-fold": AnfinsenFold,
  "giaever-wall": GiaeverWall,
  "giaever-layer": GiaeverLayer,
  "giaever-super": GiaeverSuper,
  "josephson-tunnel": JosephsonTunnel,
  "josephson-sandwich": JosephsonSandwich,
  "josephson-effects": JosephsonEffects,
  "eofischer-question": EofischerQuestion,
  "eofischer-new": EofischerNew,
  "eofischer-sandwich": EofischerSandwich,
  "wilkinson-question": WilkinsonQuestion,
  "wilkinson-new": WilkinsonNew,
  "wilkinson-sandwich": WilkinsonSandwich,
  "flory-chain": FloryChain,
  "flory-stretch": FloryStretch,
  "flory-balance": FloryBalance,
  "ryle-radio": RyleRadio,
  "ryle-telescope": RyleTelescope,
  "ryle-synthesis": RyleSynthesis,
  "hewish-antenna": HewishAntenna,
  "hewish-pulse": HewishPulse,
  "hewish-neutron": HewishNeutron,
  "claude-cell": ClaudeCell,
  "claude-em": ClaudeEm,
  "claude-centrifuge": ClaudeCentrifuge,
  "deduve-parts": DeduveParts,
  "deduve-lysosome": DeduveLysosome,
  "deduve-digest": DeduveDigest,
  "palade-question": PaladeQuestion,
  "palade-ribosome": PaladeRibosome,
  "palade-path": PaladePath,
  "cornforth-enzyme": CornforthEnzyme,
  "cornforth-isotope": CornforthIsotope,
  "cornforth-make": CornforthMake,
  "prelog-shape": PrelogShape,
  "prelog-ring": PrelogRing,
  "prelog-mirror": PrelogMirror,
  "dulbecco-virus": DulbeccoVirus,
  "dulbecco-insert": DulbeccoInsert,
  "dulbecco-growth": DulbeccoGrowth,
  "temin-question": TeminQuestion,
  "temin-enzyme": TeminEnzyme,
  "temin-flow": TeminFlow,
  "richter-quarks": RichterQuarks,
  "richter-collide": RichterCollide,
  "richter-charm": RichterCharm,
  "lipscomb-borane": LipscombBorane,
  "lipscomb-xray": LipscombXray,
  "lipscomb-bond": LipscombBond,
  "blumberg-liver": BlumbergLiver,
  "blumberg-blood": BlumbergBlood,
  "blumberg-vaccine": BlumbergVaccine,
  "panderson-disorder": PandersonDisorder,
  "panderson-local": PandersonLocal,
  "panderson-elec": PandersonElec,
  "mott-electrons": MottElectrons,
  "mott-switch": MottSwitch,
  "mott-disorder": MottDisorder,
  "vanvleck-impurity": VanvleckImpurity,
  "vanvleck-field": VanvleckField,
  "vanvleck-moment": VanvleckMoment,
  "prigogine-disorder": PrigogineDisorder,
  "prigogine-order": PrigogineOrder,
  "prigogine-use": PrigogineUse,
  "yalow-tiny": YalowTiny,
  "yalow-tracer": YalowTracer,
  "yalow-measure": YalowMeasure,
  "kapitsa-cold": KapitsaCold,
  "kapitsa-liquefy": KapitsaLiquefy,
  "kapitsa-superfluid": KapitsaSuperfluid,
  "cmb-weak": CmbWeak,
  "cmb-antenna": CmbAntenna,
  "cmb-bigbang": CmbBigbang,
  "pmitchell-atp": PmitchellAtp,
  "pmitchell-membrane": PmitchellMembrane,
  "pmitchell-flow": PmitchellFlow,
  "rz-long": RzLong,
  "rz-cut": RzCut,
  "rz-use": RzUse,
  "ew-forces": EwForces,
  "ew-unify": EwUnify,
  "ew-neutral": EwNeutral,
  "abohr-sphere": AbohrSphere,
  "abohr-deform": AbohrDeform,
  "abohr-team": AbohrTeam,
  "honjo-brake": HonjoBrake,
  "honjo-release": HonjoRelease,
  "honjo-timeline": HonjoTimeline,
  "yoshino-relay": YoshinoRelay,
  "yoshino-cell": YoshinoCell,
  "yoshino-use": YoshinoUse,
  "manabe-co2": ManabeCo2,
  "manabe-column": ManabeColumn,
  "manabe-share": ManabeShare,
};

// 英語版：図の部品をたどって、日本語の文字を lib/nobel/en/figText.ts の表で英語に置きかえる。
// 表にない日本語が1つでもある図は、英語版には出さない（日本語がまざらないように）。
// 図の部品はどれもフックを使わないただの関数なので、その場で呼んで中身をたどれる。
const JA_RE = /[\u3040-\u30ff\u4e00-\u9fff]/;

function textWidth(s: string, size: number): number {
  let w = 0;
  for (const ch of s) w += ch.charCodeAt(0) > 0x2e7f ? 1 : 0.5;
  return w * size;
}

function toEn(
  node: React.ReactNode,
  dict: Record<string, string>,
  miss: string[],
  vbW: number,
): React.ReactNode {
  if (typeof node === "string") {
    if (!JA_RE.test(node)) return node;
    const en = dict[node.trim()];
    if (en === undefined) {
      miss.push(node.trim());
      return node;
    }
    return en;
  }
  if (Array.isArray(node)) {
    return node.map((n, i) => {
      const out = toEn(n, dict, miss, vbW);
      return isValidElement(out) && out.key == null ? (
        <Fragment key={i}>{out}</Fragment>
      ) : (
        out
      );
    });
  }
  if (!isValidElement(node)) return node;
  const el = node as React.ReactElement<Record<string, unknown>>;
  if (typeof el.type === "function") {
    const inner = (el.type as (p: unknown) => React.ReactNode)(el.props);
    const out = toEn(inner, dict, miss, vbW);
    return el.key != null ? <Fragment key={el.key}>{out}</Fragment> : out;
  }
  const props = el.props;
  let w = vbW;
  if (el.type === "svg" && typeof props.viewBox === "string") {
    w = Number(props.viewBox.split(/\s+/)[2]) || vbW;
  }
  const kids = props.children as React.ReactNode;
  if (kids === undefined || kids === null) return el;
  const next = toEn(kids, dict, miss, w);
  // 英語が日本語よりずっと長いときは、はみ出さないように字を小さくする。
  if (
    el.type === "text" &&
    typeof kids === "string" &&
    typeof next === "string" &&
    next !== kids
  ) {
    const size = Number(props.fontSize) || 12;
    const x = Number(props.x) || 0;
    const anchor = props.textAnchor;
    const edge =
      anchor === "middle"
        ? 2 * Math.min(x, w - x) - 6
        : anchor === "end"
          ? x - 3
          : w - x - 3;
    const enW = textWidth(next, size);
    const room = Math.min(
      edge,
      Math.max(textWidth(kids.trim(), size) * 1.15, 46),
    );
    if (enW > room && room > 0) {
      // 字を小さくしておさめる（引きのばしはしない）。小さくしすぎない。
      const scaled = Math.max(size * (room / enW), size * 0.72);
      return cloneElement(
        el,
        { fontSize: String(Math.round(scaled * 10) / 10) },
        next,
      );
    }
  }
  return cloneElement(el, undefined, next);
}

// 英語の図をつくる。表にない日本語があれば null（＝出さない）。
export function renderFigEn(k: NobelFigKey): {
  node: React.ReactNode;
  miss: string[];
} {
  const miss: string[] = [];
  const node = toEn(FIGS[k](), FIG_TEXT_EN[k] ?? {}, miss, 360);
  return { node, miss };
}

export function hasFigEn(k: NobelFigKey): boolean {
  return FIG_TEXT_EN[k] !== undefined && renderFigEn(k).miss.length === 0;
}

export function NobelFig({ k, lang }: { k: NobelFigKey; lang?: "en" }) {
  if (lang === "en") {
    const { node, miss } = renderFigEn(k);
    if (FIG_TEXT_EN[k] === undefined || miss.length > 0) return null;
    return (
      <figure className="m-0 mt-2.5 overflow-hidden rounded-[10px] border border-[#D9D6C8] bg-white p-2">
        {node}
        <figcaption className="px-1 pt-1 text-[11px] text-[#5A5D73]">
          Figure: made by Aoharu Learn (a picture of what the text says)
        </figcaption>
      </figure>
    );
  }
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
