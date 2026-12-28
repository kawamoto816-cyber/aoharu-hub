import type { ReactNode } from "react";
import { JISHU } from "@/lib/station/brand";
import { LEVEL_MARK, LEVEL_NAME, LEVEL_RULE, MAP_STATE_NAME, hourLabel, type MapState, type Report, type ReportDay, type UnitLevel, type WeekBar } from "@/lib/station/mimamori-report";
import { ReportPrintFit } from "./ReportPrintFit";
import { maru } from "./report-fonts";

// 見守りコースの「図でみる1枚レポート」（2026-12-28 じゅんさんの指示：メールの文だけでなく、図解の1枚に。少し楽しげでポップに）。
// 中身（数字）は lib/station/mimamori-report.ts の buildReport が作る。ここは絵にするだけ（サーバーで描く。画面の動きは無い）。
//   上から：題（だれの・どの週）→ 入室と集中の時間 → 解いた問題と正解 → この週の単元と理解度 → 学びの地図 → 決まりの注
// 色の役目：青＝時間と数／朱＝入室のはんこ／黄→みどり＝理解度と地図（はじめた → できた → よくできた）。色だけにせず、印（◎○△）と文字と数を添える。
// 印刷：A4 たて1枚に入る大きさ（高校の地図は ます を小さくする）。色は、そのまま刷る（print-color-adjust）。
// 幅での切りかえは、画面の幅ではなく、この紙そのものの幅で決める（@container と @xl:）。スマホから印刷しても、紙の上では広い形になるように。

const INK = "#15172B";
const BLUE = "#1533B8";
const CORAL = "#FF6B4A";
const TONE: Record<Exclude<MapState, "none">, { bg: string; line: string }> = {
  start: { bg: "#FFD84D", line: "#B98A00" },
  ok: { bg: "#5CC9A0", line: "#2A8F6B" },
  good: { bg: "#0E7C57", line: "#075C40" },
};
const LEVEL_TONE: Record<UnitLevel, keyof typeof TONE> = { good: "good", ok: "ok", more: "start" };

const card = "relative break-inside-avoid rounded-[20px] border-2 border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] @xl:p-[18px]";

/** 印刷のときの縮め方。A4 たて1枚に入るように、中身の多さで決める（画面は変わらない） */
const printCss = (zoom: number) => `
#mm-report { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@media print {
  @page { size: A4 portrait; margin: 7mm; }
  html, body { background: #fff !important; }
  body *:not(:has(#mm-report)):not(#mm-report):not(#mm-report *) { display: none !important; }
  body *:has(#mm-report) { background: none !important; padding: 0 !important; margin: 0 !important; border: 0 !important; box-shadow: none !important; min-height: 0 !important; max-width: none !important; }
  #mm-report { margin: 0 !important; max-width: none !important; width: 100% !important; zoom: ${zoom}; }
}`;

function Icon({ kind }: { kind: "clock" | "pencil" | "star" | "flag" }) {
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
    </svg>
  );
}

function Title({ as: H = "h2", icon, tone, children }: { as?: "h2" | "h4"; icon: "clock" | "pencil" | "star" | "flag"; tone: string; children: ReactNode }) {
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
function Big({ label, value, unit, sub }: { label: string; value: ReactNode; unit: string; sub?: string }) {
  return (
    <p className="m-0 leading-none">
      <span className="block text-[11.5px] font-black text-[#4A4D63]">{label}</span>
      <span className={`${maru.className} mt-1 inline-block text-[34px] font-black tabular-nums leading-none`}>{value}</span>
      <span className="ml-0.5 text-[13px] font-black">{unit}</span>
      {sub && <span className="ml-1.5 text-[11.5px] font-bold text-[#4A4D63]">{sub}</span>}
    </p>
  );
}

/** 日ごとの集中の時間（棒）と、入室のはんこ */
function FocusChart({ days }: { days: ReportDay[] }) {
  const W = 420;
  const H = 164;
  const col = W / 7;
  const top = 18;
  const base = 98;
  const max = Math.max(60, ...days.map((d) => d.focusMin));
  const bw = 30;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`日ごとの集中の時間。${days.map((d) => `${d.dow}曜 ${d.focusMin}分${d.plan ? (d.entered ? "・入室" : d.entered === false ? "・入室の記録なし" : "・予定") : ""}`).join("、")}`} className="mx-auto mt-2 block h-auto w-full max-w-[440px]">
      <line x1="6" x2={W - 6} y1={base + 0.5} y2={base + 0.5} stroke="#C9C6B8" strokeWidth="1" />
      {days.map((d, i) => {
        const cx = col * i + col / 2;
        const h = d.focusMin > 0 ? Math.max(6, ((base - top) * d.focusMin) / max) : 0;
        return (
          <g key={d.date}>
            <title>{`${d.dow}曜：${d.plan ? `予定 ${d.plan}・${d.entered ? "入室" : d.entered === false ? "入室の記録なし" : "これから"}・` : ""}集中 ${d.focusMin}分`}</title>
            {/* さわれる幅を、棒より広く */}
            <rect x={col * i} y="0" width={col} height={H} fill="transparent" />
            {h > 0 && (
              <>
                <path d={`M${cx - bw / 2} ${base}V${base - h + 5}a5 5 0 0 1 5-5h${bw - 10}a5 5 0 0 1 5 5V${base}z`} fill={BLUE} />
                <text x={cx} y={base - h - 6} textAnchor="middle" fontSize="12.5" fontWeight="900" fill={INK}>
                  {d.focusMin}分
                </text>
              </>
            )}
            <text x={cx} y={base + 19} textAnchor="middle" fontSize="13.5" fontWeight="900" fill={d.plan ? INK : "#8A8C9C"}>
              {d.dow}
            </text>
            {d.plan &&
              (d.entered ? (
                <>
                  <circle cx={cx} cy={base + 39} r="11" fill={CORAL} stroke={INK} strokeWidth="1.6" />
                  <path d={`M${cx - 5} ${base + 39.5}l3.4 3.6 6.4-7`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </>
              ) : (
                <circle cx={cx} cy={base + 39} r="10.5" fill="#fff" stroke={d.entered === false ? CORAL : "#9A9CB0"} strokeWidth="1.8" strokeDasharray="3.2 3" />
              ))}
            {d.plan && (
              <text x={cx} y={base + 63} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4A4D63">
                {d.plan}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** 正解の割合（輪） */
function Donut({ pct }: { pct: number | null }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" width="104" height="104" role="img" aria-label={pct === null ? "正解の割合：記録なし" : `正解の割合 ${pct}%`} className="flex-none">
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

/** この4週間の集中の時間（小さな棒。いまの週だけ濃い色） */
function WeeksChart({ weeks }: { weeks: WeekBar[] }) {
  const W = 240;
  const col = W / weeks.length;
  const base = 52;
  const max = Math.max(60, ...weeks.map((w) => w.focusMin));
  return (
    <svg viewBox={`0 0 ${W} 70`} role="img" aria-label={`この4週間の集中の時間。${weeks.map((w) => `${w.label} ${w.focusMin}分`).join("、")}`} className="mx-auto mt-1 block h-auto w-full max-w-[300px]">
      <line x1="4" x2={W - 4} y1={base + 0.5} y2={base + 0.5} stroke="#C9C6B8" strokeWidth="1" />
      {weeks.map((w, i) => {
        const cx = col * i + col / 2;
        const h = w.focusMin > 0 ? Math.max(4, (36 * w.focusMin) / max) : 0;
        const now = i === weeks.length - 1;
        return (
          <g key={w.monday}>
            <title>{`${w.label}の週：集中 ${w.focusMin}分・${w.solved}問`}</title>
            <rect x={col * i} y="0" width={col} height="70" fill="transparent" />
            {h > 0 && <path d={`M${cx - 15} ${base}V${base - h + 4}a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4V${base}z`} fill={now ? BLUE : "#A9B7EE"} />}
            <text x={cx} y={base - h - 4} textAnchor="middle" fontSize="10.5" fontWeight="900" fill={INK}>
              {w.focusMin}分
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

function LevelChip({ level }: { level: UnitLevel | null }) {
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
function PctBar({ pct, level }: { pct: number | null; level: UnitLevel | null }) {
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

function Tile({ state, fresh, name, small }: { state: MapState; fresh: boolean; name: string; small: boolean }) {
  const size = small ? 11 : 13;
  const t = state === "none" ? null : TONE[state];
  return (
    <span
      title={name ? `${name}：${MAP_STATE_NAME[state]}${fresh ? "（この週に新しく）" : ""}` : undefined}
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

function Swatch({ state }: { state: MapState }) {
  return (
    <span aria-hidden="true" className="mr-1 inline-block align-[-2px]">
      <Tile state={state} fresh={false} name="" small={false} />
    </span>
  );
}

/** ヘッダーの飾り（意味は無い） */
function Deco() {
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

/** embed：ご案内のページの中に、見本として置くとき（印刷の決まりと、紙の大きさを測る部品を入れない） */
export function MimamoriReport({ r, embed = false }: { r: Report; embed?: boolean }) {
  const w = r.week;
  const who = r.nick ? `${r.nick}さん` : "お子さん";
  const colored = r.map.total - r.map.count.none;
  const small = r.map.total > 300;
  const seg = (["good", "ok", "start"] as const).filter((s) => r.map.count[s] > 0);
  // 印刷のときの縮め方の、はじめの値（単元の行が多い週・ます の多い地図は、小さめ）。画面が開いたら、ReportPrintFit が実際の大きさを測って決め直す
  const zoom = r.units.length > 4 || small ? 0.66 : 0.74;
  // 見出しの段：1枚だけのページでは h1・h2、ご案内のページの中（embed）では h3・h4
  const H1 = embed ? "h3" : "h1";
  const h = embed ? "h4" : "h2";
  return (
    <article id={embed ? undefined : "mm-report"} className="@container mx-auto w-full max-w-[760px] rounded-[26px] bg-[#FFF3B0] text-[#15172B]">
      {!embed && (
        <>
          <style>{printCss(zoom)}</style>
          <ReportPrintFit />
        </>
      )}
      <div className="p-3 @xl:p-4">

      <header className="relative rounded-[22px] border-2 border-[#15172B] bg-[#1533B8] px-4 py-3.5 text-white shadow-[4px_4px_0_#15172B] @xl:px-6">
        <Deco />
        <div className="relative flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="m-0 text-[11px] font-black leading-snug tracking-[0.06em] text-[#FFE45C] @xl:text-[12px]">
              <span className="whitespace-nowrap">{JISHU.name}</span>
              <span className="whitespace-nowrap">｜{JISHU.paid}</span>
            </p>
            <H1 className={`${maru.className} m-0 mt-1 text-[24px] font-black leading-[1.25] @xl:text-[30px]`}>
              {who}の<span className="whitespace-nowrap">1週間レポート</span>
            </H1>
            <p className="m-0 mt-1 text-[13px] font-bold @xl:text-[14px]">
              {r.span}
              {r.grade ? `・${r.grade}` : ""}
              {r.open ? "（とちゅう）" : ""}
            </p>
          </div>
          <p className={`${maru.className} m-0 flex h-[86px] w-[86px] flex-none rotate-[7deg] flex-col items-center justify-center rounded-full border-2 border-[#15172B] bg-[#FFE45C] text-center font-black leading-none text-[#15172B] shadow-[3px_3px_0_#15172B] @xl:h-[96px] @xl:w-[96px]`}>
            {w.planned > 0 ? (
              <>
                <span className="text-[11.5px]">予定の日に</span>
                <span className="mt-1 text-[27px] tabular-nums @xl:text-[30px]">
                  {w.entered}
                  <span className="text-[15px]">/{w.planned}</span>
                  <span className="ml-px text-[12px]">回</span>
                </span>
                <span className="mt-1 text-[11.5px]">入室</span>
              </>
            ) : (
              <>
                <span className="text-[11px]">学習した日</span>
                <span className="mt-0.5 text-[28px] tabular-nums">{w.studyDays}</span>
                <span className="mt-0.5 text-[11px]">日</span>
              </>
            )}
          </p>
        </div>
        {r.sample && (
          <p className="relative m-0 mt-2 inline-block rounded-full border-[1.5px] border-[#15172B] bg-white px-2.5 py-0.5 text-[11.5px] font-black text-[#15172B]">見本（実在のお子さんの記録ではありません）</p>
        )}
      </header>

      <div className="mt-3.5 grid gap-3.5 @xl:grid-cols-[1.42fr_1fr]">
        <section className={card}>
          <Title as={h} icon="clock" tone="#DCE6FF">
            自習室に入った日と、集中した時間
          </Title>
          <div className="mt-2.5 flex flex-wrap items-end gap-x-6 gap-y-2">
            <Big label="集中した時間" value={w.focusMin} unit="分" sub={w.focusMin >= 60 ? `（${hourLabel(w.focusMin)}）` : undefined} />
            {w.planned > 0 && <Big label="予定の日の入室" value={w.entered} unit={`/ ${w.planned}回`} />}
          </div>
          <FocusChart days={r.days} />
          <p className="m-0 mt-0.5 flex flex-wrap gap-x-3.5 gap-y-0.5 text-[10.5px] font-bold text-[#4A4D63]">
            <span>
              <span aria-hidden="true" className="mr-1 inline-block h-[10px] w-[10px] rounded-full border border-[#15172B] bg-[#FF6B4A] align-[-1px]" />
              予定の日に入室
            </span>
            <span>
              <span aria-hidden="true" className="mr-1 inline-block h-[10px] w-[10px] rounded-full border border-dashed border-[#FF6B4A] bg-white align-[-1px]" />
              予定の日・入室の記録なし
            </span>
            <span>数字の下は、予定の時刻</span>
          </p>
        </section>

        <section className={card}>
          <Title as={h} icon="pencil" tone="#FFE45C">
            解いた問題と、正解
          </Title>
          <div className="mt-2.5 flex items-center gap-3.5">
            <Donut pct={w.pct} />
            <div className="min-w-0">
              <Big label="解いた問題" value={w.solved} unit="問" />
              <p className="m-0 mt-2 text-[13px] font-black leading-snug">
                正解 <span className={`${maru.className} text-[18px] tabular-nums`}>{w.correct}</span>問
                <span className="block text-[12px] font-bold text-[#4A4D63]">
                  単元模試 {w.moshi}回・学習した日 {w.studyDays}日
                </span>
              </p>
            </div>
          </div>
          <div className="mt-3 border-t-2 border-dashed border-[#D9D6C8] pt-2">
            <p className="m-0 text-[11.5px] font-black text-[#4A4D63]">この4週間の集中した時間</p>
            <WeeksChart weeks={r.weeks} />
          </div>
        </section>
      </div>

      <section className={`${card} mt-3.5`}>
        <Title as={h} icon="star" tone="#BFEBD8">
          この週に学んだ単元と、理解度
        </Title>
        {r.units.length === 0 ? (
          <p className="m-0 mt-2 text-[13.5px] font-bold leading-relaxed text-[#4A4D63]">この週は、問題を解いた記録がありません。</p>
        ) : (
          <ul className="m-0 mt-1 grid list-none gap-x-6 p-0 @xl:grid-cols-2">
            {r.units.map((u) => (
              <li
                key={u.id}
                className={`border-t-2 border-dashed border-[#E4E1D3] py-2 first:border-t-0 @xl:[&:nth-child(-n+2)]:border-t-0 ${r.units.length === 1 ? "@xl:col-span-2" : ""}`}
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
        {r.moreUnits > 0 && <p className="m-0 mt-1 text-[12px] font-bold text-[#4A4D63]">ほかに{r.moreUnits}単元（解いた数の多い順に、6つまで出しています）</p>}
        <p className="m-0 mt-1.5 rounded-[10px] bg-[#F4F5FA] px-2.5 py-1.5 text-[11px] font-bold leading-relaxed text-[#3A3D55]">
          理解度の目安：その単元の、いちばん新しい{LEVEL_RULE.recent}問までの正解の割合。
          <span className="whitespace-nowrap">◎ {LEVEL_RULE.good / 10}割以上</span>　<span className="whitespace-nowrap">○ {LEVEL_RULE.ok / 10}割以上</span>　<span className="whitespace-nowrap">△ {LEVEL_RULE.ok / 10}割未満</span>
          （棒の中の線が、{LEVEL_RULE.ok / 10}割と{LEVEL_RULE.good / 10}割）
        </p>
      </section>

      <section className={`${card} mt-3.5`}>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <Title as={h} icon="flag" tone="#FFD84D">
            学びの地図（{r.map.levelName}）
          </Title>
          {r.map.fresh > 0 && (
            <p className={`${maru.className} m-0 -rotate-2 rounded-full border-2 border-[#15172B] bg-[#FF6B4A] px-3 py-0.5 text-[12.5px] font-black text-white shadow-[2px_2px_0_#15172B]`}>
              この週に ＋{r.map.fresh}単元
            </p>
          )}
        </div>
        <p className="m-0 mt-2 text-[13.5px] font-black leading-snug">
          {r.map.total}単元のうち
          <span className={`${maru.className} mx-1 text-[28px] tabular-nums leading-none`}>{colored}</span>
          単元に、色がつきました
          <span className="ml-1 text-[12.5px] font-bold text-[#4A4D63]">（地図の{r.map.pct}%。これまでの全部の記録から）</span>
        </p>
        <div aria-hidden="true" className="mt-1.5 flex h-[14px] gap-[2px] overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-white">
          {seg.map((s) => (
            <span key={s} className="block h-full" style={{ width: `${(r.map.count[s] / r.map.total) * 100}%`, background: TONE[s].bg }} />
          ))}
        </div>
        <ul className="m-0 mt-1.5 flex list-none flex-wrap gap-x-3.5 gap-y-0.5 p-0 text-[11.5px] font-black">
          {(["good", "ok", "start", "none"] as const).map((s) => (
            <li key={s} className="whitespace-nowrap">
              <Swatch state={s} />
              {MAP_STATE_NAME[s]} <span className="tabular-nums">{r.map.count[s]}</span>
            </li>
          ))}
          {r.map.fresh > 0 && (
            <li className="whitespace-nowrap">
              <span aria-hidden="true" className="mr-1.5 inline-block align-[-2px]">
                <Tile state="start" fresh name="" small={false} />
              </span>
              太いわく＝この週に新しく
            </li>
          )}
          {r.map.subjects.some((x) => x.groups.some((g) => g.title === r.grade)) && (
            <li className="whitespace-nowrap">
              <span aria-hidden="true" className="mr-1 rounded-full bg-[#1533B8] px-1.5 py-[1.5px] text-[10px] text-white">{r.grade}</span>
              ＝いまの学年
            </li>
          )}
        </ul>

        <div className={`mt-3 grid ${small ? "gap-y-1.5" : "gap-y-2"}`}>
          {r.map.subjects.map((s) => (
            <div key={s.name} className="grid grid-cols-[3.9em_minmax(0,1fr)] items-start gap-x-2 @xl:grid-cols-[4.4em_minmax(0,1fr)]">
              <p className="m-0 text-[13px] font-black leading-tight">
                {s.name}
                <span className="block text-[10.5px] font-bold tabular-nums text-[#4A4D63]">
                  {s.colored} / {s.total}
                </span>
              </p>
              <div role="img" aria-label={`${s.name}：${s.total}単元のうち${s.colored}単元に色`} className="flex flex-wrap items-center gap-x-[9px] gap-y-[5px] pt-[2px]">
                {s.groups.map((g) => (
                  <span key={g.title} className="flex flex-wrap items-center gap-x-[2.5px] gap-y-[4px] @xl:gap-x-[3px]">
                    <span aria-hidden="true" className={`whitespace-nowrap text-[10px] font-black leading-none ${g.title === r.grade ? "rounded-full bg-[#1533B8] px-1.5 py-[2.5px] text-white" : "text-[#5A5D75]"}`}>
                      {g.title}
                    </span>
                    {g.units.map((u) => (
                      <Tile key={u.id} state={u.state} fresh={u.fresh} name={u.name} small={small} />
                    ))}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {(r.map.more.length > 0 || r.map.other.length > 0) && (
          <div className="mt-2.5 grid gap-1 border-t-2 border-dashed border-[#E4E1D3] pt-2 text-[12px] font-bold leading-relaxed">
            {r.map.more.length > 0 && (
              <p className="m-0">
                <span className="mr-1.5 rounded-full border-[1.5px] border-[#15172B] bg-[#FFD84D] px-2 py-px text-[11px] font-black">△ もう少しの単元</span>
                {r.map.more.join("、")}
              </p>
            )}
            {r.map.other.length > 0 && (
              <p className="m-0 text-[#4A4D63]">
                この地図のほかに記録がある単元：{r.map.other.map((o) => `${o.name} ${o.count}`).join("、")}
              </p>
            )}
          </div>
        )}
      </section>

      <footer className="mt-2.5 px-1.5 text-[10.5px] font-bold leading-[1.6] text-[#4A4005]">
        <p className="m-0">
          理解度と地図の色は、自動で採点する問題（単元模試・チェック問題など）の正解の割合から出した目安です。学校の成績とは別のものです。読んだだけ・紙で学んだ分は、入りません。人は同席していません。記録は、システムが自動で集めています。｜{JISHU.name}（株式会社ブルースプリング）
        </p>
      </footer>
      </div>
    </article>
  );
}
