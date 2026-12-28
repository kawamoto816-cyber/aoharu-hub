import type { ReactNode } from "react";
import { LEVEL_MARK, LEVEL_NAME, LEVEL_RULE, MAP_STATE_NAME, type MapState, type ReportMap, type ReportUnit, type UnitLevel } from "@/lib/station/mimamori-report";
import { maru } from "./report-fonts";

// 「図でみる1枚レポート」の絵の部品（2026-12-28）。2つのレポートで、同じ部品を使う。
//   ・見守りコースの1週間レポート（components/station/MimamoriReport.tsx）
//   ・教室版の月ごとの学習レポート（components/juku/MonthReport.tsx）
// 色の役目：青＝時間と数／朱＝はんこ・しるし／黄→みどり＝理解度と地図（はじめた → できた → よくできた）。色だけにせず、印（◎○△）と文字と数を添える。
// 幅での切りかえは、画面の幅ではなく、紙そのものの幅で決める（@container と @xl:）。スマホから印刷しても、紙の上では広い形になるように。

export const INK = "#15172B";
export const BLUE = "#1533B8";
export const CORAL = "#FF6B4A";
export const TONE: Record<Exclude<MapState, "none">, { bg: string; line: string }> = {
  start: { bg: "#FFD84D", line: "#B98A00" },
  ok: { bg: "#5CC9A0", line: "#2A8F6B" },
  good: { bg: "#0E7C57", line: "#075C40" },
};
export const LEVEL_TONE: Record<UnitLevel, keyof typeof TONE> = { good: "good", ok: "ok", more: "start" };

export const card = "relative break-inside-avoid rounded-[20px] border-2 border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] @xl:p-[18px]";

/**
 * 何枚ものレポートを、1つのページにならべて、まとめて刷るときの決まり（教室版の月ごとのレポート。components/juku/ReportSheets.tsx）。
 * 1枚ぶんの要素に .mm-sheet、そのまわりの箱に .mm-wrap をつける。縮める割合は、1枚ずつ測って --mm-zoom に入れる。
 *   .mm-wrap[data-skip] … 印刷に出さない／.mm-wrap[data-last] … 印刷に出す最後の1枚（あとに白い紙を出さない）
 */
export const sheetsPrintCss = `
.mm-sheet { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@media print {
  @page { size: A4 portrait; margin: 7mm; }
  html, body { background: #fff !important; }
  body *:not(:has(.mm-sheet)):not(.mm-sheet):not(.mm-sheet *) { display: none !important; }
  body *:has(.mm-sheet) { background: none !important; padding: 0 !important; margin: 0 !important; border: 0 !important; box-shadow: none !important; min-height: 0 !important; max-width: none !important; }
  .mm-sheet { margin: 0 !important; max-width: none !important; width: 100% !important; zoom: var(--mm-zoom, 0.62); break-inside: avoid; }
  .mm-wrap[data-skip] { display: none !important; }
  .mm-wrap:not([data-last]) .mm-sheet { break-after: page; }
}`;

/** 何の期間のレポートか（言葉に使う） */
export type Span = "週" | "月";

/** 印刷のときの縮め方。A4 たて1枚に入るように、中身の多さで決める（画面は変わらない） */
export const printCss = (zoom: number) => `
#mm-report { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@media print {
  @page { size: A4 portrait; margin: 7mm; }
  html, body { background: #fff !important; }
  body *:not(:has(#mm-report)):not(#mm-report):not(#mm-report *) { display: none !important; }
  body *:has(#mm-report) { background: none !important; padding: 0 !important; margin: 0 !important; border: 0 !important; box-shadow: none !important; min-height: 0 !important; max-width: none !important; }
  #mm-report { margin: 0 !important; max-width: none !important; width: 100% !important; zoom: ${zoom}; }
}`;

export type IconKind = "clock" | "pencil" | "star" | "flag" | "calendar" | "check" | "note";

export function Icon({ kind }: { kind: IconKind }) {
  const p = { fill: "none", stroke: INK, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17">
      {kind === "clock" && (
        <>
          <circle cx="12" cy="12" r="8.5" {...p} />
          <path d="M12 7.5V12l3 2" {...p} />
        </>
      )}
      {kind === "pencil" && (
        <>
          <path d="M4 20l1-4.2L15.6 5.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20z" {...p} />
          <path d="M13.8 7l3.2 3.2" {...p} />
        </>
      )}
      {kind === "star" && <path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3.6z" {...p} />}
      {kind === "flag" && (
        <>
          <path d="M6 21V4" {...p} />
          <path d="M6 5h10.5l-2 3.5 2 3.5H6" {...p} />
        </>
      )}
      {kind === "calendar" && (
        <>
          <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" {...p} />
          <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" {...p} />
        </>
      )}
      {kind === "check" && (
        <>
          <rect x="4.5" y="4.5" width="15" height="15" rx="3" {...p} />
          <path d="M8.3 12.4l2.6 2.6 4.9-5.4" {...p} />
        </>
      )}
      {kind === "note" && (
        <>
          <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-7l-4.2 3.3V16.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z" {...p} />
          <path d="M8 9.7h8M8 12.6h5" {...p} />
        </>
      )}
    </svg>
  );
}

export type HeadTag = "h2" | "h3" | "h4";

export function Title({ as: H = "h2", icon, tone, children }: { as?: HeadTag; icon: IconKind; tone: string; children: ReactNode }) {
  return (
    <H className={`${maru.className} m-0 flex items-center gap-2 text-[16px] font-black leading-snug @xl:text-[17px]`}>
      <span aria-hidden="true" className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full border-2 border-[#15172B]" style={{ background: tone }}>
        <Icon kind={icon} />
      </span>
      {children}
    </H>
  );
}

/** 大きな数（単位つき） */
export function Big({ label, value, unit, sub }: { label: string; value: ReactNode; unit: string; sub?: string }) {
  return (
    <p className="m-0 leading-none">
      <span className="block text-[11.5px] font-black text-[#4A4D63]">{label}</span>
      <span className={`${maru.className} mt-1 inline-block text-[34px] font-black tabular-nums leading-none`}>{value}</span>
      <span className="ml-0.5 text-[13px] font-black">{unit}</span>
      {sub && <span className="ml-1.5 text-[11.5px] font-bold text-[#4A4D63]">{sub}</span>}
    </p>
  );
}

/** 正解の割合（輪） */
export function Donut({ pct, size = 104 }: { pct: number | null; size?: number }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={pct === null ? "正解の割合：記録なし" : `正解の割合 ${pct}%`} className="flex-none">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#E3E8FB" strokeWidth="13" />
      {pct !== null && pct > 0 && <circle cx="50" cy="50" r={r} fill="none" stroke={BLUE} strokeWidth="13" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 50 50)" />}
      <text x="50" y="47" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#4A4D63">
        正解の割合
      </text>
      <text x="50" y="68" textAnchor="middle" fontSize="21" fontWeight="900" fill={INK} className={maru.className}>
        {pct === null ? "—" : `${pct}%`}
      </text>
    </svg>
  );
}

export interface MiniBar {
  key: string;
  /** 棒の下の言葉 */
  label: string;
  value: number;
  /** さわったときに出る言葉 */
  title: string;
}

/** 小さな棒（いくつかの期間をならべる。いちばん右＝いまの期間だけ、濃い色） */
export function MiniBars({ bars, unit, label, floor, maxW = "max-w-[300px]" }: { bars: MiniBar[]; unit: string; label: string; floor: number; maxW?: string }) {
  const W = 240;
  const col = W / bars.length;
  const base = 52;
  const max = Math.max(floor, ...bars.map((w) => w.value));
  return (
    <svg viewBox={`0 0 ${W} 70`} role="img" aria-label={label} className={`mx-auto mt-1 block h-auto w-full ${maxW}`}>
      <line x1="4" x2={W - 4} y1={base + 0.5} y2={base + 0.5} stroke="#C9C6B8" strokeWidth="1" />
      {bars.map((w, i) => {
        const cx = col * i + col / 2;
        const h = w.value > 0 ? Math.max(4, (36 * w.value) / max) : 0;
        const now = i === bars.length - 1;
        return (
          <g key={w.key}>
            <title>{w.title}</title>
            <rect x={col * i} y="0" width={col} height="70" fill="transparent" />
            {h > 0 && <path d={`M${cx - 15} ${base}V${base - h + 4}a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4V${base}z`} fill={now ? BLUE : "#A9B7EE"} />}
            <text x={cx} y={base - h - 4} textAnchor="middle" fontSize="10.5" fontWeight="900" fill={INK}>
              {w.value}
              {unit}
            </text>
            <text x={cx} y={base + 13} textAnchor="middle" fontSize="9.5" fontWeight={now ? 900 : 700} fill={now ? INK : "#4A4D63"}>
              {w.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function LevelChip({ level }: { level: UnitLevel | null }) {
  if (!level)
    return (
      <span className="inline-flex min-h-[26px] items-center whitespace-nowrap rounded-full border-[1.5px] border-dashed border-[#9A9CB0] bg-white px-2.5 text-[11.5px] font-black text-[#4A4D63]">
        まだ{LEVEL_RULE.minSolved}問未満
      </span>
    );
  const t = TONE[LEVEL_TONE[level]];
  return (
    <span className="inline-flex min-h-[26px] items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] px-2.5 text-[12px] font-black" style={{ background: t.bg, color: level === "good" ? "#fff" : INK }}>
      <span aria-hidden="true">{LEVEL_MARK[level]}</span>
      {LEVEL_NAME[level]}
    </span>
  );
}

/** 正解の割合の棒（6割・8割の線つき） */
export function PctBar({ pct, level }: { pct: number | null; level: UnitLevel | null }) {
  const fill = level ? TONE[LEVEL_TONE[level]] : null;
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="relative block h-[14px] min-w-0 flex-1 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1F2F7]">
        {pct !== null && fill && <span className="absolute inset-y-0 left-0 block" style={{ width: `${Math.max(pct, 3)}%`, background: fill.bg }} />}
        <span className="absolute inset-y-0 block w-px bg-[#15172B]/45" style={{ left: `${LEVEL_RULE.ok}%` }} />
        <span className="absolute inset-y-0 block w-px bg-[#15172B]/45" style={{ left: `${LEVEL_RULE.good}%` }} />
      </span>
      <span className={`${maru.className} w-[3.1em] flex-none text-right text-[15px] font-black tabular-nums`}>{pct === null ? "—" : `${pct}%`}</span>
    </span>
  );
}

export function Tile({ state, fresh, name, small, span = "週" }: { state: MapState; fresh: boolean; name: string; small: boolean; span?: Span }) {
  const size = small ? 11 : 13;
  const t = state === "none" ? null : TONE[state];
  return (
    <span
      title={name ? `${name}：${MAP_STATE_NAME[state]}${fresh ? `（この${span}に新しく）` : ""}` : undefined}
      className="inline-block flex-none rounded-[3.5px] border"
      style={{
        width: size,
        height: size,
        borderColor: t ? t.line : "#C9C6B8",
        background: state === "good" ? `radial-gradient(circle at center, #fff 0 1.7px, transparent 2.2px), ${t!.bg}` : t ? t.bg : "#fff",
        ...(fresh ? { outline: `2px solid ${INK}`, outlineOffset: 1 } : {}),
      }}
    />
  );
}

export function Swatch({ state }: { state: MapState }) {
  return (
    <span aria-hidden="true" className="mr-1 inline-block align-[-2px]">
      <Tile state={state} fresh={false} name="" small={false} />
    </span>
  );
}

/** ヘッダーの飾り（意味は無い） */
export function Deco() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 block overflow-hidden rounded-[20px]">
      <span className="absolute -right-7 -top-9 block h-[104px] w-[104px] rounded-full bg-[#2A49D6]" />
      <span className="absolute -bottom-8 right-[28%] block h-[58px] w-[58px] rounded-full bg-[#2A49D6]" />
      <svg viewBox="0 0 24 24" width="22" height="22" className="absolute right-[136px] top-[10px] hidden @xl:block">
        <path d="M12 2l2.6 6.3 6.8.6-5.2 4.5 1.6 6.6-5.8-3.5-5.8 3.5 1.6-6.6-5.2-4.5 6.8-.6L12 2z" fill="#FFE45C" />
      </svg>
      <span className="absolute bottom-[14px] right-[128px] hidden h-[9px] w-[9px] rounded-full bg-[#FF6B4A] @xl:block" />
      <span className="absolute right-[40%] top-[14px] hidden h-[7px] w-[7px] rounded-full bg-[#5CC9A0] @xl:block" />
      <svg viewBox="0 0 44 12" width="44" height="12" className="absolute bottom-[12px] right-[34%] hidden @xl:block">
        <path d="M2 8q5-8 10 0t10 0 10 0 10 0" fill="none" stroke="#FFE45C" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/** その期間に学んだ単元と、理解度（カード1枚ぶん）。compact：広い紙（印刷のとき）では3列にならべ、下の注を1つにまとめる（中身の多い、月ごとのレポート用） */
export function UnitsCard({ as: h, span, units, moreUnits, className = "", compact = false }: { as: HeadTag; span: Span; units: ReportUnit[]; moreUnits: number; className?: string; compact?: boolean }) {
  // クラスの名前は、1つずつ、切れ目のある文字として書く（`@xl:grid-cols-2${…}` のように式とくっつけると、Tailwind が読み取れず、そのクラスの CSS が作られない）
  const cols = compact ? "@xl:grid-cols-2 @4xl:grid-cols-3" : "@xl:grid-cols-2";
  const firstRow = compact ? "@xl:[&:nth-child(-n+2)]:border-t-0 @4xl:[&:nth-child(-n+3)]:border-t-0" : "@xl:[&:nth-child(-n+2)]:border-t-0";
  const lone = compact ? "@xl:col-span-2 @4xl:col-span-3" : "@xl:col-span-2";
  return (
    <section className={`${card} ${className}`}>
      <Title as={h} icon="star" tone="#BFEBD8">
        {`この${span}に学んだ単元と、理解度`}
      </Title>
      {units.length === 0 ? (
        <p className="m-0 mt-2 text-[13.5px] font-bold leading-relaxed text-[#4A4D63]">{`この${span}は、問題を解いた記録がありません。`}</p>
      ) : (
        <ul className={`m-0 mt-1 grid list-none gap-x-6 p-0 ${cols}`}>
          {units.map((u) => (
            <li
              key={u.id}
              className={`border-t-2 border-dashed border-[#E4E1D3] py-2 first:border-t-0 ${firstRow} ${units.length === 1 ? lone : ""}`}
              style={{ breakInside: "avoid" }}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="m-0 min-w-0 text-[15.5px] font-black leading-snug">
                  {u.name}
                  {u.fresh && <span className="ml-1.5 inline-block -rotate-3 rounded-[6px] border-[1.5px] border-[#15172B] bg-[#FF6B4A] px-1.5 align-[2px] text-[10px] font-black text-white">はじめて</span>}
                  <span className="block text-[11.5px] font-bold text-[#4A4D63]">
                    {u.where}
                    {u.where ? "・" : ""}
                    {u.solved}問{u.moshi ? `・単元模試${u.moshi}回` : ""}
                  </span>
                </p>
                <span className="flex-none pt-0.5">
                  <LevelChip level={u.level} />
                </span>
              </div>
              <div className="mt-1.5">
                <PctBar pct={u.pct} level={u.level} />
              </div>
            </li>
          ))}
        </ul>
      )}
      {moreUnits > 0 && !compact && <p className="m-0 mt-1 text-[12px] font-bold text-[#4A4D63]">ほかに{moreUnits}単元（解いた数の多い順に、6つまで出しています）</p>}
      <p className="m-0 mt-1.5 rounded-[10px] bg-[#F4F5FA] px-2.5 py-1.5 text-[11px] font-bold leading-relaxed text-[#3A3D55]">
        {moreUnits > 0 && compact && <span className="mr-2 font-black text-[#15172B]">ほかに{moreUnits}単元（解いた数の多い順に、6つまで）</span>}
        理解度の目安：その単元の、いちばん新しい{LEVEL_RULE.recent}問までの正解の割合。
        <span className="whitespace-nowrap">◎ {LEVEL_RULE.good / 10}割以上</span>　<span className="whitespace-nowrap">○ {LEVEL_RULE.ok / 10}割以上</span>　<span className="whitespace-nowrap">△ {LEVEL_RULE.ok / 10}割未満</span>
        （棒の中の線が、{LEVEL_RULE.ok / 10}割と{LEVEL_RULE.good / 10}割）
      </p>
    </section>
  );
}

/** 学びの地図（カード1枚ぶん）。grade：いまの学年が分かるときだけ、その学年にしるしをつける。dense：ます を、いつも小さくする */
export function MapCard({ as: h, span, map, grade = "", className = "", dense = false }: { as: HeadTag; span: Span; map: ReportMap; grade?: string; className?: string; dense?: boolean }) {
  const colored = map.total - map.count.none;
  const small = dense || map.total > 300;
  const seg = (["good", "ok", "start"] as const).filter((s) => map.count[s] > 0);
  return (
    <section className={`${card} ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <Title as={h} icon="flag" tone="#FFD84D">
          学びの地図（{map.levelName}）
        </Title>
        {map.fresh > 0 && (
          <p className={`${maru.className} m-0 -rotate-2 rounded-full border-2 border-[#15172B] bg-[#FF6B4A] px-3 py-0.5 text-[12.5px] font-black text-white shadow-[2px_2px_0_#15172B]`}>
            {`この${span}に ＋`}
            {map.fresh}単元
          </p>
        )}
      </div>
      <p className="m-0 mt-2 text-[13.5px] font-black leading-snug">
        {map.total}単元のうち
        <span className={`${maru.className} mx-1 text-[28px] tabular-nums leading-none`}>{colored}</span>
        単元に、色がつきました
        <span className="ml-1 text-[12.5px] font-bold text-[#4A4D63]">（地図の{map.pct}%。これまでの全部の記録から）</span>
      </p>
      <div aria-hidden="true" className="mt-1.5 flex h-[14px] gap-[2px] overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-white">
        {seg.map((s) => (
          <span key={s} className="block h-full" style={{ width: `${(map.count[s] / map.total) * 100}%`, background: TONE[s].bg }} />
        ))}
      </div>
      <ul className="m-0 mt-1.5 flex list-none flex-wrap gap-x-3.5 gap-y-0.5 p-0 text-[11.5px] font-black">
        {(["good", "ok", "start", "none"] as const).map((s) => (
          <li key={s} className="whitespace-nowrap">
            <Swatch state={s} />
            {MAP_STATE_NAME[s]} <span className="tabular-nums">{map.count[s]}</span>
          </li>
        ))}
        {map.fresh > 0 && (
          <li className="whitespace-nowrap">
            <span aria-hidden="true" className="mr-1.5 inline-block align-[-2px]">
              <Tile state="start" fresh name="" small={false} />
            </span>
            {`太いわく＝この${span}に新しく`}
          </li>
        )}
        {map.subjects.some((x) => x.groups.some((g) => g.title === grade)) && (
          <li className="whitespace-nowrap">
            <span aria-hidden="true" className="mr-1 rounded-full bg-[#1533B8] px-1.5 py-[1.5px] text-[10px] text-white">{grade}</span>
            ＝いまの学年
          </li>
        )}
      </ul>

      <div className={`mt-3 grid ${small ? "gap-y-1.5" : "gap-y-2"}`}>
        {map.subjects.map((s) => (
          <div key={s.name} className={dense ? "grid grid-cols-[3.9em_minmax(0,1fr)] items-start gap-x-2 @xl:grid-cols-[7.2em_minmax(0,1fr)]" : "grid grid-cols-[3.9em_minmax(0,1fr)] items-start gap-x-2 @xl:grid-cols-[4.4em_minmax(0,1fr)]"}>
            <p className={dense ? "m-0 text-[13px] font-black leading-tight @xl:flex @xl:items-baseline @xl:justify-between @xl:gap-1" : "m-0 text-[13px] font-black leading-tight"}>
              {s.name}
              <span className={dense ? "block text-[10.5px] font-bold tabular-nums text-[#4A4D63] @xl:inline" : "block text-[10.5px] font-bold tabular-nums text-[#4A4D63]"}>
                {s.colored} / {s.total}
              </span>
            </p>
            <div role="img" aria-label={`${s.name}：${s.total}単元のうち${s.colored}単元に色`} className="flex flex-wrap items-center gap-x-[9px] gap-y-[5px] pt-[2px]">
              {s.groups.map((g) => (
                <span key={g.title} className="flex flex-wrap items-center gap-x-[2.5px] gap-y-[4px] @xl:gap-x-[3px]">
                  <span aria-hidden="true" className={`whitespace-nowrap text-[10px] font-black leading-none ${g.title === grade ? "rounded-full bg-[#1533B8] px-1.5 py-[2.5px] text-white" : "text-[#5A5D75]"}`}>
                    {g.title}
                  </span>
                  {g.units.map((u) => (
                    <Tile key={u.id} state={u.state} fresh={u.fresh} name={u.name} small={small} span={span} />
                  ))}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {(map.more.length > 0 || map.other.length > 0) && (
        <div className="mt-2.5 grid gap-1 border-t-2 border-dashed border-[#E4E1D3] pt-2 text-[12px] font-bold leading-relaxed">
          {map.more.length > 0 && (
            <p className="m-0">
              <span className="mr-1.5 rounded-full border-[1.5px] border-[#15172B] bg-[#FFD84D] px-2 py-px text-[11px] font-black">△ もう少しの単元</span>
              {map.more.join("、")}
            </p>
          )}
          {map.other.length > 0 && (
            <p className="m-0 text-[#4A4D63]">
              この地図のほかに記録がある単元：{map.other.map((o) => `${o.name} ${o.count}`).join("、")}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
