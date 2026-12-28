import { JISHU } from "@/lib/station/brand";
import { hourLabel, type Report, type ReportDay, type WeekBar } from "@/lib/station/mimamori-report";
import { ReportPrintFit } from "./ReportPrintFit";
import { maru } from "./report-fonts";
import { BLUE, CORAL, INK, Big, Deco, Donut, MapCard, MiniBars, Title, UnitsCard, card, printCss } from "./report-parts";

// 見守りコースの「図でみる1枚レポート」（2026-12-28 じゅんさんの指示：メールの文だけでなく、図解の1枚に。少し楽しげでポップに）。
// 中身（数字）は lib/station/mimamori-report.ts の buildReport が作る。ここは絵にするだけ（サーバーで描く。画面の動きは無い）。
//   上から：題（だれの・どの週）→ 入室と集中の時間 → 解いた問題と正解 → この週の単元と理解度 → 学びの地図 → 決まりの注
// 色の役目：青＝時間と数／朱＝入室のはんこ／黄→みどり＝理解度と地図（はじめた → できた → よくできた）。色だけにせず、印（◎○△）と文字と数を添える。
// 印刷：A4 たて1枚に入る大きさ（高校の地図は ます を小さくする）。色は、そのまま刷る（print-color-adjust）。
// 幅での切りかえは、画面の幅ではなく、この紙そのものの幅で決める（@container と @xl:）。スマホから印刷しても、紙の上では広い形になるように。
// 絵の部品（輪・棒・理解度の印・地図の ます）は ./report-parts.tsx。教室版の月ごとの学習レポート（components/juku/MonthReport.tsx）と同じものを使う。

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

/** この4週間の集中の時間（小さな棒。いまの週だけ濃い色） */
function WeeksChart({ weeks }: { weeks: WeekBar[] }) {
  return (
    <MiniBars
      unit="分"
      floor={60}
      label={`この4週間の集中の時間。${weeks.map((w) => `${w.label} ${w.focusMin}分`).join("、")}`}
      bars={weeks.map((w) => ({ key: w.monday, label: w.label, value: w.focusMin, title: `${w.label}の週：集中 ${w.focusMin}分・${w.solved}問` }))}
    />
  );
}

/** embed：ご案内のページの中に、見本として置くとき（印刷の決まりと、紙の大きさを測る部品を入れない） */
export function MimamoriReport({ r, embed = false }: { r: Report; embed?: boolean }) {
  const w = r.week;
  const who = r.nick ? `${r.nick}さん` : "お子さん";
  const small = r.map.total > 300;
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

      <UnitsCard as={h} span="週" units={r.units} moreUnits={r.moreUnits} className="mt-3.5" />

      <MapCard as={h} span="週" map={r.map} grade={r.grade} className="mt-3.5" />

      <footer className="mt-2.5 px-1.5 text-[10.5px] font-bold leading-[1.6] text-[#4A4005]">
        <p className="m-0">
          理解度と地図の色は、自動で採点する問題（単元模試・チェック問題など）の正解の割合から出した目安です。学校の成績とは別のものです。読んだだけ・紙で学んだ分は、入りません。人は同席していません。記録は、システムが自動で集めています。｜{JISHU.name}（株式会社ブルースプリング）
        </p>
      </footer>
      </div>
    </article>
  );
}
