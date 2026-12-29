"use client";

import { PREF_TILES, REGION_COLOR, TILE_COLS, TILE_ROWS, prefLabel, prefTile, type PrefTile } from "@/lib/learn/japan-tiles";

// タイルの形の日本地図。中身のある県だけ色がつき、押せる。えらんだ県は黄色。
// スマホではマスが小さいので、地図の下に、えらんだ地方の県を大きなボタンでならべる（押しまちがえても、そこで直せる）。
// counts：県ごとの数（大学の数など。なければ出さない）。active：中身のある県。

const U = 40; // 1マスの大きさ（SVG の中の単位）
const GAP = 3;

export function JapanTiles({
  active,
  value,
  onPick,
  counts,
  unit = "",
  hint = "地図から、都道府県をタップ",
  emptyWord = "準備中",
}: {
  active: Set<string>;
  value: string | null;
  onPick: (pref: string) => void;
  counts?: Record<string, number>;
  /** 数の単位（「大学」など） */
  unit?: string;
  hint?: string;
  emptyWord?: string;
}) {
  const sel = value ? prefTile(value) : undefined;
  const region = sel?.region;
  const near = region ? PREF_TILES.filter((p) => p.region === region) : [];
  const label = (p: PrefTile) => `${p.name}${counts?.[p.name] ? `（${counts[p.name]}${unit}）` : ""}${active.has(p.name) ? "" : `（${emptyWord}）`}`;

  return (
    <div>
      <div className="relative">
        <svg viewBox={`0 0 ${TILE_COLS * U} ${TILE_ROWS * U}`} role="group" aria-label="日本地図（都道府県をえらぶ）" className="block h-auto w-full select-none">
          {PREF_TILES.map((p) => {
            const on = active.has(p.name);
            const picked = value === p.name;
            const w = (p.w ?? 1) * U - GAP;
            const c = REGION_COLOR[p.region];
            const sameRegion = region === p.region;
            return (
              <g
                key={p.name}
                role="button"
                tabIndex={on ? 0 : -1}
                aria-label={label(p)}
                aria-pressed={picked}
                aria-disabled={!on}
                onClick={() => on && onPick(p.name)}
                onKeyDown={(e) => {
                  if (on && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    onPick(p.name);
                  }
                }}
                className={on ? "cursor-pointer outline-none [&:focus-visible>rect]:stroke-[#1533B8] [&:focus-visible>rect]:stroke-[4px] [&:hover>rect]:brightness-95" : ""}
              >
                {picked && <rect x={p.x * U + 3} y={p.y * U + 4} width={w} height={U - GAP} rx={9} fill="#15172B" />}
                <rect
                  x={p.x * U}
                  y={p.y * U}
                  width={w}
                  height={U - GAP}
                  rx={9}
                  fill={picked ? "#FFE45C" : on ? c.fill : "#F1F0EA"}
                  stroke={picked ? "#15172B" : on ? (sameRegion ? c.deep : "#15172B") : "#D5D2C6"}
                  strokeWidth={picked ? 2.6 : on ? (sameRegion ? 2.2 : 1.4) : 1}
                  strokeDasharray={on ? undefined : "3 3"}
                />
                <text
                  x={p.x * U + w / 2}
                  y={p.y * U + (U - GAP) / 2 + (counts?.[p.name] ? -3 : 1)}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={p.short.length > 2 ? 12.5 : 14}
                  fontWeight={900}
                  fill={on ? "#15172B" : "#A9A69A"}
                  style={{ pointerEvents: "none" }}
                >
                  {p.short}
                </text>
                {on && counts?.[p.name] ? (
                  <text x={p.x * U + w / 2} y={p.y * U + U - GAP - 8} textAnchor="middle" dominantBaseline="middle" fontSize={10.5} fontWeight={900} fill={picked ? "#15172B" : c.deep} style={{ pointerEvents: "none" }}>
                    {counts[p.name]}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        {/* 左上のあいた所：えらんだ県のふきだし */}
        <div className="pointer-events-none absolute left-0 top-0 w-[62%] max-w-[330px]">
          <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-white px-3 py-2.5 shadow-[3px_3px_0_#15172B]">
            {sel ? (
              <>
                <p className="m-0 text-[11px] font-black tracking-wider" style={{ color: REGION_COLOR[sel.region].deep }}>
                  {sel.region}
                </p>
                <p className="m-0 text-[22px] font-black leading-tight sm:text-[26px]">{sel.name}</p>
                {counts?.[sel.name] ? (
                  <p className="m-0 text-[12px] font-bold text-[#3A3D55]">
                    {counts[sel.name]}
                    {unit}
                  </p>
                ) : null}
              </>
            ) : (
              <>
                <p className="m-0 text-[15px] font-black leading-snug sm:text-[17px]">{hint}</p>
                <p className="m-0 mt-0.5 text-[11.5px] font-bold text-[#5A5D73]">色のついた所がえらべます</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* えらんだ地方の県を、大きなボタンで */}
      {region && (
        <div className="mt-2 rounded-[14px] p-2.5" style={{ background: REGION_COLOR[region].fill }}>
          <p className="m-0 text-[12px] font-black" style={{ color: REGION_COLOR[region].deep }}>
            {region}の都道府県
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {near.map((p) => {
              const on = active.has(p.name);
              const picked = value === p.name;
              return (
                <button
                  key={p.name}
                  type="button"
                  disabled={!on}
                  aria-pressed={picked}
                  aria-label={label(p)}
                  onClick={() => onPick(p.name)}
                  className={`min-h-[44px] rounded-full border-[1.5px] px-3.5 text-[14.5px] font-black ${
                    picked ? "border-[#15172B] bg-[#FFE45C] text-[#15172B] shadow-[0_3px_0_#15172B]" : on ? "cursor-pointer border-[#15172B] bg-white text-[#15172B]" : "border-dashed border-[#B9B6A8] bg-white/50 text-[#8A8778]"
                  }`}
                >
                  {prefLabel(p.name)}
                  {on && counts?.[p.name] ? <span className="ml-1 text-[11.5px] font-bold text-[#3A3D55]">{counts[p.name]}</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
