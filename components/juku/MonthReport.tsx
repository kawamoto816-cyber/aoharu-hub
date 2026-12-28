import { mdLabel } from "@/lib/station/bin";
import { DOW } from "@/lib/station/mimamori";
import { dueLabel, KADAI_STATE_NAME, type KadaiState } from "@/lib/team-pass/kadai";
import { CAL_STEPS, calStep, dayTitle, type MonthDay, type MonthReport as Report, type MonthTask } from "@/lib/team-pass/month-report";
import { ReportPrintFit } from "@/components/station/ReportPrintFit";
import { maru } from "@/components/station/report-fonts";
import { BLUE, INK, TONE, Big, Deco, Donut, MapCard, MiniBars, Title, UnitsCard, card, printCss } from "@/components/station/report-parts";
import { EditLine, EditNote } from "./ReportEdit";

// 教室版の「月ごとの学習レポート」（保護者の方にわたす1枚。2026-12-28 じゅんさんの指示）。
// 中身（数字）は lib/team-pass/month-report.ts の buildMonthReport が作る。ここは絵にするだけ。
//   上から：題（だれの・どの月・どの教室）→ 学習した日のカレンダー／解いた問題と正解 → この月の単元と理解度 → 課題とテスト／先生から → 学びの地図 → 決まりの注
// 絵の部品（輪・棒・理解度の印・地図の ます）は、見守りコースの1週間レポートと同じもの（components/station/report-parts.tsx）。
// 紙の上で直せる所：名前と「先生から」（components/juku/ReportEdit.tsx。保存はしない）。
// 印刷：A4 たて1枚。縮める割合は、ReportPrintFit が、画面で高さを測って決める。

/** カレンダーの ます の色（解いた問題の数の段。1つの色の、うすい → こい） */
const CAL_TONE = [
  { bg: "#FFFFFF", line: "#D9D6C8", ink: "#4A4D63" },
  { bg: "#DCE6FF", line: "#A9B7EE", ink: INK },
  { bg: "#A9B7EE", line: "#6F86E0", ink: INK },
  { bg: BLUE, line: INK, ink: "#FFFFFF" },
] as const;

/** 紙の上で直せる所の見た目と、印刷のときの決まり（まとめて刷るページでは、ページに1回だけ入れる） */
export const monthEditCss = `
.mm-month .mr-edit { outline: none; white-space: pre-wrap; overflow-wrap: anywhere; }
.mm-month .mr-edit:focus-visible { outline: 3px solid #FFB300; outline-offset: 2px; }
.mm-month .mr-edit:empty::before { content: attr(data-ph); font-weight: 700; }
.mm-month .mr-line { display: inline-block; min-width: 1.5em; padding: 0 1px; border-bottom: 2px dotted rgba(255,255,255,.75); border-radius: 4px 4px 0 0; }
.mm-month .mr-line:focus { background: rgba(255,255,255,.16); border-bottom-style: solid; }
.mm-month .mr-line:empty::before { color: rgba(255,255,255,.8); }
.mm-month .mr-note { position: relative; flex: 1 1 auto; min-height: 112px; padding: 0 5px; border-radius: 6px; font-size: 14px; font-weight: 700; line-height: 28px; }
.mm-month .mr-note:focus { background-color: rgba(255, 228, 92, .22); }
.mm-month .mr-note:empty::before { color: #6B6E85; font-size: 12.5px; }
@media print {
  .mm-month .mr-edit { outline: none !important; background-color: transparent !important; caret-color: transparent; }
  .mm-month .mr-edit:empty::before { content: ""; }
  .mm-month .mr-line { border-bottom-color: transparent; }
  .mm-month .mr-line:empty { min-width: 5em; border-bottom: 2px solid #fff; }
}`;

function Cell({ d, kyoka }: { d: MonthDay; kyoka: boolean }) {
  const step = d.future ? 0 : kyoka ? calStep(d.solved) : d.ai > 0 ? 1 : 0;
  const t = CAL_TONE[step];
  return (
    <td title={dayTitle(d, { kyoka })} className="relative h-[31px] rounded-[7px] border-[1.5px] p-0 align-top" style={{ background: d.future ? "transparent" : t.bg, borderColor: t.line, borderStyle: d.future ? "dashed" : "solid", color: t.ink }}>
      <span className="block px-[4px] pt-[2.5px] text-left text-[9px] font-bold leading-none tabular-nums" style={{ opacity: d.future ? 0.55 : 1 }}>
        {d.day}
      </span>
      <span className="block text-center text-[12.5px] font-black leading-[1.2] tabular-nums">
        {kyoka && d.solved > 0 ? (
          <>
            {d.solved}
            <span className="text-[8.5px]">問</span>
          </>
        ) : !kyoka && d.ai > 0 ? (
          <>
            {d.ai}
            <span className="text-[8.5px]">回</span>
          </>
        ) : (
          "\u00a0"
        )}
      </span>
      {kyoka && d.ai > 0 && <span aria-hidden="true" className="absolute right-[3px] top-[3px] block h-[7px] w-[7px] rounded-full border border-[#15172B] bg-[#FF6B4A]" />}
    </td>
  );
}

function Calendar({ r }: { r: Report }) {
  return (
    <table className="-mx-[3px] mt-1.5 w-[calc(100%+6px)] table-fixed border-separate border-spacing-[3px]">
      <caption className="sr-only">
        {r.label}のカレンダー。{r.kyoka ? "日ごとの、解いた問題の数" : "日ごとの、添削・面接練習・AIの学習の回数"}
      </caption>
      <thead>
        <tr>
          {[1, 2, 3, 4, 5, 6, 0].map((dow) => (
            <th key={dow} scope="col" className="p-0 pb-[1px] text-center text-[11px] font-black leading-none" style={{ color: dow === 6 ? BLUE : dow === 0 ? "#B93A1C" : "#4A4D63" }}>
              {DOW[dow]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {r.weeks.map((w, i) => (
          <tr key={i}>{w.map((d, j) => (d ? <Cell key={d.date} d={d} kyoka={r.kyoka} /> : <td key={`x${j}`} aria-hidden="true" className="h-[31px] p-0" />))}</tr>
        ))}
      </tbody>
    </table>
  );
}

function CalSwatch({ step }: { step: 0 | 1 | 2 | 3 }) {
  const t = CAL_TONE[step];
  return <span aria-hidden="true" className="mr-1 inline-block h-[11px] w-[11px] rounded-[3px] border align-[-1.5px]" style={{ background: t.bg, borderColor: t.line }} />;
}

function Tag({ kind }: { kind: "kadai" | "test" | "exam" }) {
  const look = kind === "test" ? "bg-[#1533B8] text-white" : kind === "exam" ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]";
  return <span className={`mr-1.5 inline-block whitespace-nowrap rounded-[6px] border-[1.5px] border-[#15172B] px-1.5 align-[1.5px] text-[10.5px] font-black leading-[1.5] ${look}`}>{kind === "test" ? "確認テスト" : kind === "exam" ? "模試" : "課題"}</span>;
}

function StateChip({ state }: { state: KadaiState }) {
  if (state === "yet") return <span className="inline-flex min-h-[24px] items-center whitespace-nowrap rounded-full border-[1.5px] border-dashed border-[#9A9CB0] bg-white px-2.5 text-[11.5px] font-black text-[#4A4D63]">{KADAI_STATE_NAME.yet}</span>;
  const t = state === "done" ? TONE.ok : TONE.start;
  return (
    <span className="inline-flex min-h-[24px] items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] px-2.5 text-[12px] font-black" style={{ background: t.bg }}>
      {state === "done" && <span aria-hidden="true">✓</span>}
      {KADAI_STATE_NAME[state]}
    </span>
  );
}

/** 確認テストの点（はじめの回） */
function ScoreChip({ score, total }: { score: number; total: number }) {
  return (
    <span className={`${maru.className} inline-flex min-h-[24px] items-baseline whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] bg-[#DCE6FF] px-2.5 text-[15px] font-black leading-[22px] tabular-nums`}>
      {score}
      <span className="ml-0.5 text-[11px]">/ {total}点</span>
    </span>
  );
}

const row = "flex items-center justify-between gap-2 border-t-2 border-dashed border-[#E4E1D3] py-[3px] first:border-t-0";
const rowSub = "mr-1.5 inline-block whitespace-nowrap text-[11.5px] font-bold text-[#4A4D63]";

function TaskRow({ t }: { t: MonthTask }) {
  const sub = t.kind === "test" ? (t.test ? (t.test.n > 1 ? `${t.test.n}回受けて、最高${t.test.best[0]}点` : "") : "まだ受けていません") : t.rule;
  return (
    <li className={row} style={{ breakInside: "avoid" }}>
      <p className="m-0 min-w-0 text-[14.5px] font-black leading-snug">
        <Tag kind={t.kind} />
        <span className="mr-1.5">{t.title}</span>
        <span className={rowSub}>{dueLabel(t.due)}まで</span>
        {sub && <span className={rowSub}>{sub}</span>}
      </p>
      <span className="flex-none">{t.test ? <ScoreChip score={t.test.first[0]} total={t.test.first[1]} /> : <StateChip state={t.state} />}</span>
    </li>
  );
}

/** sheet：何人ぶんもならべて、まとめて刷るページの1枚（components/juku/ReportSheets.tsx）。印刷の決まりと、紙の大きさを測る部品は、ページのほうで1回だけ入れる。題は h2・中の見出しは h3 */
export function MonthReport({ r, sheet = false }: { r: Report; sheet?: boolean }) {
  const s = r.sum;
  const H1 = sheet ? "h2" : "h1";
  const h = sheet ? "h3" : "h2";
  const anyAi = r.ai.tensaku + r.ai.mensetsu + r.ai.other > 0;
  const hasTasks = r.tasks.total > 0 || r.exams.list.length > 0;
  const aiDots = r.kyoka && r.weeks.some((w) => w.some((d) => d && d.ai > 0));
  return (
    <article id={sheet ? undefined : "mm-report"} className={`@container mx-auto w-full max-w-[760px] rounded-[26px] bg-[#FFF3B0] text-[#15172B] mm-month ${sheet ? "mm-sheet" : ""}`}>
      {!sheet && (
        <>
          {/* 印刷のときの縮め方の、はじめの値は小さめ。画面が開いたら、ReportPrintFit が実際の大きさを測って決め直す */}
          <style>{printCss(0.66) + monthEditCss}</style>
          <ReportPrintFit />
        </>
      )}
      <div className="p-3 @xl:p-4">
        <header className="relative rounded-[22px] border-2 border-[#15172B] bg-[#1533B8] px-4 py-3.5 text-white shadow-[4px_4px_0_#15172B] @xl:px-6">
          <Deco />
          <div className="relative flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="m-0 text-[11px] font-black leading-snug tracking-[0.06em] text-[#FFE45C] @xl:text-[12px]">
                {r.org && <span>{r.org}｜</span>}
                <span className="whitespace-nowrap">保護者の方へ</span>
                {r.sample && <span className="ml-2 inline-block whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] bg-white px-2 py-px text-[11px] font-black tracking-normal text-[#15172B]">見本（実在の生徒さんの記録ではありません）</span>}
              </p>
              <H1 className={`${maru.className} m-0 mt-1 text-[24px] font-black leading-[1.25] @xl:text-[30px]`}>
                <EditLine text={r.name} label="紙に出す名前（ここで直せます。保存はされません）" placeholder="（お名前）" />
                さんの<span className="whitespace-nowrap">{r.short}の学習レポート</span>
              </H1>
              <p className="m-0 mt-1 text-[13px] font-bold @xl:text-[14px]">
                <span className="whitespace-nowrap">
                  {Number(r.month.slice(0, 4))}年 {r.span.split("〜")[0]}〜
                </span>
                <span className="whitespace-nowrap">
                  {r.span.split("〜")[1]}
                  {r.open ? "（とちゅう）" : ""}
                </span>
              </p>
            </div>
            <p className={`${maru.className} m-0 flex h-[86px] w-[86px] flex-none rotate-[7deg] flex-col items-center justify-center rounded-full border-2 border-[#15172B] bg-[#FFE45C] text-center font-black leading-none text-[#15172B] shadow-[3px_3px_0_#15172B] @xl:h-[96px] @xl:w-[96px]`}>
              <span className="text-[11px]">学習した日</span>
              <span className="mt-0.5 text-[28px] tabular-nums @xl:text-[30px]">{s.studyDays}</span>
              <span className="mt-0.5 text-[11px]">日</span>
            </p>
          </div>
        </header>

        <div className="mt-3.5 grid gap-3.5 @xl:grid-cols-[1.42fr_1fr]">
          <section className={card}>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <Title as={h} icon="calendar" tone="#DCE6FF">
                学習した日
              </Title>
              <p className="m-0 text-[13px] font-black leading-none">
                {s.days}日のうち
                <span className={`${maru.className} mx-1 text-[26px] tabular-nums leading-none`}>{s.studyDays}</span>日
              </p>
            </div>
            <Calendar r={r} />
            <p className="m-0 mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[10.5px] font-bold text-[#4A4D63]">
              {r.kyoka ? (
                <>
                  <span className="whitespace-nowrap">
                    <CalSwatch step={1} />
                    {CAL_STEPS[0]}〜{CAL_STEPS[1] - 1}問
                  </span>
                  <span className="whitespace-nowrap">
                    <CalSwatch step={2} />
                    {CAL_STEPS[1]}〜{CAL_STEPS[2] - 1}問
                  </span>
                  <span className="whitespace-nowrap">
                    <CalSwatch step={3} />
                    {CAL_STEPS[2]}問以上
                  </span>
                  <span className="whitespace-nowrap">数字は、その日に解いた問題の数</span>
                  {aiDots && (
                    <span className="whitespace-nowrap">
                      <span aria-hidden="true" className="mr-1 inline-block h-[8px] w-[8px] rounded-full border border-[#15172B] bg-[#FF6B4A]" />
                      {r.sogo ? "添削・面接練習・AIの学習をした日" : "AIを使った学習をした日"}
                    </span>
                  )}
                </>
              ) : (
                <span className="whitespace-nowrap">
                  <CalSwatch step={1} />
                  添削・面接練習・AIの学習をした日（数字は回数）
                </span>
              )}
            </p>
          </section>

          {r.kyoka ? (
            <section className={card}>
              <Title as={h} icon="pencil" tone="#FFE45C">
                解いた問題と、正解
              </Title>
              <div className="mt-2.5 flex items-center gap-3.5">
                <Donut pct={s.pct} size={92} />
                <div className="min-w-0">
                  <Big label="解いた問題" value={s.solved} unit="問" />
                  <p className="m-0 mt-2 text-[13px] font-black leading-snug">
                    正解 <span className={`${maru.className} text-[18px] tabular-nums`}>{s.correct}</span>問
                    <span className="block text-[12px] font-bold text-[#4A4D63]">
                      <span className="whitespace-nowrap">単元模試 {s.moshi}回</span>・<span className="whitespace-nowrap">学んだ単元 {s.units}</span>
                    </span>
                  </p>
                </div>
              </div>
              <div className="mt-2 border-t-2 border-dashed border-[#D9D6C8] pt-1.5">
                <p className="m-0 text-[11.5px] font-black text-[#4A4D63]">この3か月の解いた問題</p>
                <MiniBars unit="問" floor={20} maxW="max-w-[236px]" label={`この3か月の解いた問題。${r.bars.map((b) => `${b.label} ${b.solved}問`).join("、")}`} bars={r.bars.map((b) => ({ key: b.month, label: b.label, value: b.solved, title: `${b.label}：${b.solved}問（問題を解いた日 ${b.days}日）` }))} />
              </div>
              {anyAi && (
                <p className="m-0 mt-2 rounded-[10px] bg-[#FFF1EC] px-2.5 py-1.5 text-[12px] font-black leading-relaxed">
                  {[r.sogo && r.ai.tensaku > 0 && `文章の添削 ${r.ai.tensaku}回`, r.sogo && r.ai.mensetsu > 0 && `面接練習 ${r.ai.mensetsu}回`, r.ai.other > 0 && `AIを使った学習 ${r.ai.other}回`].filter(Boolean).join("・")}
                </p>
              )}
            </section>
          ) : (
            <section className={card}>
              <Title as={h} icon="pencil" tone="#FFE45C">
                添削と、面接練習
              </Title>
              <div className="mt-2.5 grid gap-3">
                <Big label="文章の添削（小論文・志望理由書など）" value={r.ai.tensaku} unit="回" />
                <Big label="面接練習" value={r.ai.mensetsu} unit="回" />
              </div>
              {r.ai.other > 0 && <p className="m-0 mt-3 text-[12.5px] font-black">そのほかのAIを使った学習 {r.ai.other}回</p>}
              <p className="m-0 mt-3 rounded-[10px] bg-[#F4F5FA] px-2.5 py-1.5 text-[11px] font-bold leading-relaxed text-[#3A3D55]">回数は、結果まで出した回の数です。書いた文章の中身は、このレポートに出ません。</p>
            </section>
          )}
        </div>

        {r.kyoka && <UnitsCard as={h} span="月" units={r.units} moreUnits={r.moreUnits} className="mt-3.5" compact />}

        <div className={`mt-3.5 grid gap-3.5 ${hasTasks ? "@xl:grid-cols-[1.42fr_1fr]" : ""}`}>
          {hasTasks && (
            <section className={card}>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <Title as={h} icon="check" tone="#FFD9CF">
                  先生からの課題と、テスト
                </Title>
                {r.tasks.total > 0 && (
                  <p className="m-0 text-[13px] font-black leading-none">
                    課題 {r.tasks.total}件のうち
                    <span className={`${maru.className} mx-1 text-[26px] tabular-nums leading-none`}>{r.tasks.done}</span>
                    件が「できた」
                  </p>
                )}
              </div>
              <ul className="m-0 mt-1.5 list-none p-0">
                {r.tasks.list.map((t) => (
                  <TaskRow key={t.id} t={t} />
                ))}
                {r.exams.list.map((e, i) => (
                  <li key={`e${i}`} className={row} style={{ breakInside: "avoid" }}>
                    <p className="m-0 min-w-0 text-[14.5px] font-black leading-snug">
                      <Tag kind="exam" />
                      <span className="mr-1.5">{e.title}</span>
                      <span className={rowSub}>{mdLabel(e.date)}に受けた、時間をはかる試験</span>
                    </p>
                    <span className="flex-none">
                      <ScoreChip score={e.score} total={e.total} />
                    </span>
                  </li>
                ))}
              </ul>
              {(r.tasks.more > 0 || r.exams.more > 0 || r.tasks.list.some((t) => t.test)) && (
                <p className="m-0 mt-1 text-[11.5px] font-bold leading-relaxed text-[#4A4D63]">
                  {[r.tasks.list.some((t) => t.test) && "確認テストの点は、はじめの回の点です", r.tasks.more > 0 && `ほかに、課題 ${r.tasks.more}件`, r.exams.more > 0 && `ほかに、模試 ${r.exams.more}回`].filter(Boolean).join("・")}
                </p>
              )}
            </section>
          )}
          <section className={`${card} flex flex-col`}>
            <Title as={h} icon="note" tone="#FFE45C">
              先生から
            </Title>
            <div className="relative mt-2 flex flex-1 flex-col">
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 block overflow-hidden">
                {Array.from({ length: 24 }, (_, i) => (
                  <span key={i} className="block h-[28px] border-b border-[#D9D6C8]" />
                ))}
              </span>
              <EditNote label="先生からのひとこと（ここに打てます。保存はされません）" placeholder="ここに、ひとことを打てます（保存はされません）。空のまま印刷すると、手で書ける線が出ます。" />
            </div>
            {r.org && <p className="m-0 mt-1.5 text-right text-[12.5px] font-black">{r.org}</p>}
          </section>
        </div>

        {r.map && <MapCard as={h} span="月" map={r.map} className="mt-3.5" dense />}

        <footer className="mt-2.5 px-1.5 text-[10.5px] font-bold leading-[1.6] text-[#4A4005]">
          <p className="m-0">
            {r.kyoka
              ? "理解度と地図の色は、自動で採点する問題（単元模試・確認テスト・チェック問題など）の正解の割合から出した目安です。学校の成績とは別のものです。読んだだけ・紙で学んだ分は、入りません。"
              : "回数は、生徒さんがログインして使った分を数えたものです。学校の成績とは別のものです。"}
            記録は、システムが自動で集めています。｜{r.org ? `${r.org}｜` : ""}教材：アオハルOS（株式会社ブルースプリング）
          </p>
        </footer>
      </div>
    </article>
  );
}
