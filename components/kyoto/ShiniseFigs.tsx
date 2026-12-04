import type { ShiniseFigKey } from "@/lib/kyoto/shinise";

// 老舗のページの図。使える写真がない品を、店の公式の説明をもとに図であらわす（形や色はイメージ。実物の写しではない）。

const INK = "#15172B";
const T = { fontFamily: "inherit", fill: INK } as const;
const NOTE = "#5A5D73";

// 雲龍：村雨餡（そぼろ）で小倉餡を巻きこんだ棹菓子、という説明をもとにした切り口の図
function UnryuRoll() {
  return (
    <svg viewBox="0 0 360 190" role="img" className="block h-auto w-full">
      <title>
        雲龍の切り口のイメージ。外がわのそぼろ（村雨餡）が、内がわの小倉餡をうずのように巻きこんでいる
      </title>
      <path
        d="M110 150 C70 150 56 110 70 78 C84 44 150 34 190 52 C232 70 236 126 200 146 C172 160 140 152 110 150 Z"
        fill="#E8D9B5"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M118 132 C92 128 86 100 98 84 C114 62 160 60 180 76 C200 92 196 122 172 130 C150 138 132 124 136 108 C140 94 158 92 164 102"
        fill="none"
        stroke="#5B2E2A"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <line x1="216" y1="70" x2="262" y2="52" stroke={INK} strokeWidth="1.2" />
      <text x="266" y="50" fontSize="12" fontWeight="900" {...T}>
        村雨餡
      </text>
      <text x="266" y="66" fontSize="10.5" fill={NOTE}>
        （そぼろ。外がわ）
      </text>
      <line
        x1="178"
        y1="112"
        x2="262"
        y2="112"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text x="266" y="110" fontSize="12" fontWeight="900" {...T}>
        小倉餡
      </text>
      <text x="266" y="126" fontSize="10.5" fill={NOTE}>
        （巻きこまれている）
      </text>
      <text x="180" y="180" textAnchor="middle" fontSize="10.5" fill={NOTE}>
        図はイメージです（公式の説明をもとにした切り口の図）
      </text>
    </svg>
  );
}

// 巻簾で手で巻くと、上にくぼみができる、という説明の図
function UnryuDent() {
  return (
    <svg viewBox="0 0 360 170" role="img" className="block h-auto w-full">
      <title>
        巻簾（まきす）で手で巻くと、菓子の上にくぼみができる、という図
      </title>
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={24 + i * 11}
          y={50}
          width="8"
          height="70"
          rx="3"
          fill="#D9C58A"
          stroke={INK}
          strokeWidth="0.8"
        />
      ))}
      <text
        x="88"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        巻簾（まきす）
      </text>
      <text x="88" y="155" textAnchor="middle" fontSize="10" fill={NOTE}>
        手で巻く
      </text>
      <path d="M170 86 h26" stroke={INK} strokeWidth="2" />
      <polygon points="196,80 208,86 196,92" fill={INK} />
      <path
        d="M226 110 C222 76 240 62 262 64 C272 65 276 74 284 74 C292 74 296 65 306 64 C328 62 344 78 340 110 C338 126 228 126 226 110 Z"
        fill="#E8D9B5"
        stroke={INK}
        strokeWidth="2"
      />
      <line
        x1="284"
        y1="72"
        x2="284"
        y2="40"
        stroke="#C8321E"
        strokeWidth="1.5"
      />
      <text
        x="284"
        y="34"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        fill="#C8321E"
      >
        くぼみ
      </text>
      <text x="284" y="146" textAnchor="middle" fontSize="10.5" fill={NOTE}>
        手巻きの「証し」
      </text>
      <text x="180" y="166" textAnchor="middle" fontSize="10" fill={NOTE}>
        図はイメージです
      </text>
    </svg>
  );
}

// 寺の「雲龍図」から菓子へ、というつながりの図
function UnryuDragon() {
  const box = (x: number, a: string, b: string, fill: string) => (
    <g transform={`translate(${x} 36)`}>
      <rect
        width="100"
        height="74"
        rx="10"
        fill={fill}
        stroke={INK}
        strokeWidth="1.5"
      />
      <text
        x="50"
        y="32"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        {a}
      </text>
      <text x="50" y="52" textAnchor="middle" fontSize="10" {...T}>
        {b}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        相国寺の「雲龍図」に心を動かされた菓子職人が、龍の姿を菓子にした、という流れの図
      </title>
      {box(8, "雲龍図", "相国寺の龍の絵", "#EEF1FF")}
      <path d="M112 73 h14" stroke={INK} strokeWidth="2" />
      <polygon points="126,67 136,73 126,79" fill={INK} />
      {box(130, "菓子職人", "七代目・石原留治郎", "#FFFFFF")}
      <path d="M234 73 h14" stroke={INK} strokeWidth="2" />
      <polygon points="248,67 258,73 248,79" fill={INK} />
      {box(252, "雲龍", "龍の姿を1本の菓子に", "#FFF7E0")}
      <text x="180" y="136" textAnchor="middle" fontSize="10.5" fill={NOTE}>
        名前をつけたのは、相国寺の管長
      </text>
    </svg>
  );
}

// 松風：直径およそ45.5cmの一文字鍋で丸く焼き、短冊の形に切り分ける、という説明の図
function MatsukazeCut() {
  const xs = [78, 100, 122, 144, 166];
  return (
    <svg viewBox="0 0 360 204" role="img" className="block h-auto w-full">
      <title>
        松風の切り分け方のイメージ。大きな丸い形に焼いたものを、短冊の形に切り分ける
      </title>
      <circle
        cx="112"
        cy="88"
        r="62"
        fill="#C98A3C"
        stroke={INK}
        strokeWidth="2"
      />
      {xs.map((x) => (
        <line
          key={x}
          x1={x}
          y1="30"
          x2={x}
          y2="146"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
      ))}
      <line
        x1="50"
        y1="88"
        x2="174"
        y2="88"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeDasharray="5 4"
      />
      <line x1="50" y1="162" x2="174" y2="162" stroke={INK} strokeWidth="1.2" />
      <line x1="50" y1="157" x2="50" y2="167" stroke={INK} strokeWidth="1.2" />
      <line
        x1="174"
        y1="157"
        x2="174"
        y2="167"
        stroke={INK}
        strokeWidth="1.2"
      />
      <text
        x="112"
        y="178"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        直径およそ45.5cm
      </text>
      <path
        d="M190 88 H226 M218 81 L227 88 L218 95"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="244"
        y="62"
        width="30"
        height="52"
        fill="#C98A3C"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="284" y="84" fontSize="12" fontWeight="900" {...T}>
        短冊の形
      </text>
      <text x="284" y="100" fontSize="10.5" fill={NOTE}>
        （これが松風）
      </text>
      <text
        x="112"
        y="22"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        {...T}
      >
        丸く焼く
      </text>
      <text x="180" y="198" textAnchor="middle" fontSize="10.5" fill={NOTE}>
        図はイメージです（切る線の数や向きは実物とちがいます）
      </text>
    </svg>
  );
}

// 八ッ橋：琴（箏）に似せた干菓子、という説明の図。形はイメージ
function YatsuhashiKoto() {
  return (
    <svg viewBox="0 0 360 150" role="img" className="block h-auto w-full">
      <title>
        琴（箏）と八ッ橋をならべた図。どちらも細長く、ゆるやかに反った形
      </title>
      <text
        x="96"
        y="22"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        琴（箏）
      </text>
      <path
        d="M20 70 Q96 42 172 70 L172 86 Q96 58 20 86 Z"
        fill="#B98A57"
        stroke={INK}
        strokeWidth="2"
      />
      {[40, 58, 76, 94, 112, 130, 148].map((x) => (
        <line
          key={x}
          x1={x}
          y1={60 + Math.abs(x - 96) / 6}
          x2={x - 6}
          y2={74 + Math.abs(x - 96) / 6}
          stroke={INK}
          strokeWidth="1.4"
        />
      ))}
      <text x="96" y="110" textAnchor="middle" fontSize="10.5" fill={NOTE}>
        細長い胴に、弦をはる
      </text>
      <text
        x="282"
        y="22"
        textAnchor="middle"
        fontSize="12"
        fontWeight="900"
        {...T}
      >
        八ッ橋
      </text>
      <path
        d="M226 68 Q282 46 338 68 L338 82 Q282 60 226 82 Z"
        fill="#D9A55B"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="282" y="110" textAnchor="middle" fontSize="10.5" fill={NOTE}>
        琴に似せて作った干菓子
      </text>
      <text x="180" y="140" textAnchor="middle" fontSize="10.5" fill={NOTE}>
        図はイメージです（大きさや反りぐあいは実物とちがいます）
      </text>
    </svg>
  );
}

const FIGS: Record<ShiniseFigKey, () => React.JSX.Element> = {
  "unryu-roll": UnryuRoll,
  "unryu-dent": UnryuDent,
  "unryu-dragon": UnryuDragon,
  "matsukaze-cut": MatsukazeCut,
  "yatsuhashi-koto": YatsuhashiKoto,
};

export function ShiniseFig({ k }: { k: ShiniseFigKey }) {
  const F = FIGS[k];
  return (
    <div className="mt-2 rounded-[10px] border border-[#E4E2D8] bg-[#FFFDF5] p-2">
      <F />
    </div>
  );
}

/** 年表を1本の帯であらわす（年は、文字列のはじめの4けたから読む） */
export function ShiniseTimeline({
  items,
}: {
  items: { year: string; text: string }[];
}) {
  const ys = items
    .map((t) => Number(t.year.slice(0, 4)))
    .filter((n) => Number.isFinite(n));
  if (ys.length < 2) return null;
  const min = Math.min(...ys);
  const max = Math.max(...ys);
  const x = (y: number) => 24 + ((y - min) / Math.max(1, max - min)) * 312;
  return (
    <svg viewBox="0 0 360 76" role="img" className="mb-3 block h-auto w-full">
      <title>{`${min}年から${max}年までの年表の帯`}</title>
      <line
        x1="24"
        y1="36"
        x2="336"
        y2="36"
        stroke="#B8892E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {ys.map((y, i) => (
        <g key={`${y}-${i}`}>
          <circle
            cx={x(y)}
            cy="36"
            r="6"
            fill="#FFFFFF"
            stroke="#8A6A1E"
            strokeWidth="2.5"
          />
          {(i === 0 || i === ys.length - 1) && (
            <text
              x={x(y)}
              y="62"
              textAnchor={i === 0 ? "start" : "end"}
              fontSize="12"
              fontWeight="900"
              fill="#8A6A1E"
            >
              {y}年
            </text>
          )}
        </g>
      ))}
      <text
        x="180"
        y="18"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#15172B"
      >
        {max - min}年のあゆみ
      </text>
    </svg>
  );
}
