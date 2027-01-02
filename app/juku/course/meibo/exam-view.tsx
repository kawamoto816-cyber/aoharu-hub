import Link from "next/link";
import { CourseCheckForm, KadaiQuick, KokoPlanAllForm, KokoPlanForm } from "@/components/juku/CourseTeacherForms";
import { TeacherCardView } from "@/components/juku/TeacherCardView";
import { addDays, dayLabel, daysBetween, doneCount, lateCount, nextRow, type DoneMap, type PlanRow } from "@/lib/juku/course-plan";
import { markShort } from "@/lib/juku/course-teacher";
import type { ExamCourseKey } from "@/lib/juku/courses";
import { EXAM_KITS, type ExamKit } from "@/lib/juku/exam-kit";
import { diffOf, lastTry, mdOf, mockScores, totalOf, UNIT_OK_PCT, unitMarks, type MockSubject, type UnitMarks } from "@/lib/juku/exam-record";
import { SEKI_HREF } from "@/lib/juku/hrefs";
import { kokoPrefList, type KokoPrefItem } from "@/lib/juku/koko-prefs";
import { getClassBook } from "@/lib/team-pass/classes";
import { courseMembers, getExamBook, loadCourseDone, type KokoBook, type KokoEntry } from "@/lib/team-pass/course-store";
import { clsOf, KADAI_DEFAULT_DAYS } from "@/lib/team-pass/kadai";
import { listKadai, targetsOf } from "@/lib/team-pass/kadai-store";
import { SEATS } from "@/lib/team-pass/pricing";
import { loadScores, type ScoreSnap } from "@/lib/team-pass/scores";
import { seatsActive, type TeamPass } from "@/lib/team-pass/store";

// コースの名簿の「公立高校対策コース」「共通テスト対策コース」のタブ（/juku/course/meibo?k=<鍵>&c=koko・c=kyotsu。2027-01-02）。
// 2つのコースは、どちらも「試験の日から逆算する」しくみなので、同じ画面を、コースごとのひとそろい（lib/juku/exam-kit.ts）で出し分ける。
//   生徒ごとの、試験の日・進め方・終わった回・つぎの回・目安の日からのおくれ・先生のチェックまち。
//   &s=<番号> を付けると、その生徒の回の並びと、回ごとのチェック表（先生カード）。
// 名簿に出るのは、コースのしくみを使える人（総合型と同じ決まり）：席の種類があるコードは「コースの席」の生徒さんだけ。席の種類がないコードは全員。
// 見えるのは、回の番号と日付と、先生がつけた印。それに、前から先生用ダッシュボードに届いている得点（模試の点・単元模試の得点率。lib/team-pass/scores.ts）を、
//   コースの科目と単元にしぼって出す（lib/juku/exam-record.ts。新しく集めるものは無い）。ほかの生徒とくらべる数字（順位・平均）は出さない。
//   生徒ごとのページでは、6割にとどかない単元を、その生徒の課題（/juku/kadai）に、1回の操作で出せる。
// 試験の日にちは、先生が、教育委員会の資料・大学入試センターの発表で確かめて入れる（このページは、日にちを決めつけない）。合格・成績は約束しない。
// 都道府県の欄と、県の型の模試・県別ガイドへの道は、公立高校だけ。

const link = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2";
const note = "mt-6 text-[12.5px] leading-relaxed text-[#5A5D75]";
const pill = "inline-block rounded-full border-[1.5px] border-[#15172B] px-2 py-0.5 text-[12px] font-black";
const md = (d: string) => d.split("-").map(Number).slice(1).join("/");

interface Row {
  /** 画面には出さない（課題の相手を確かめるときに使う） */
  userId: string;
  no: number;
  name: string;
  entry: KokoEntry;
  /** 進め方（おまかせのときは、試験の日から決まったもの。試験の日がまだなら null） */
  type: string | null;
  plan: PlanRow[];
  done: DoneMap;
  doneN: number;
  late: number;
  /** 終わった印があるのに、先生のチェックがまだの回（並びの順） */
  waiting: number[];
  next: PlanRow | null;
  /** 最後に印をつけた日 */
  last: string | null;
  /** 入試まで、あと何日（入試の日がまだなら null） */
  left: number | null;
  /** 届いている得点（まだ届いていなければ null） */
  snap: ScoreSnap | null;
  /** コースの模試の点（科目ごと・解いた順） */
  mock: MockSubject[];
  /** コースの単元の、単元模試の記録 */
  marks: UnitMarks;
}

function rowOf(m: { userId: string; no: number; name: string }, book: KokoBook, doneOf: Map<string, DoneMap>, scores: Map<string, ScoreSnap>, today: string, kit: ExamKit): Row {
  const entry = book.of[m.userId] ?? {};
  const done = doneOf.get(m.userId) ?? {};
  const { type, rows: plan } = kit.plan({ type: entry.type ?? null, start: entry.start ?? today, exam: entry.exam ?? null });
  const dates = Object.values(done).sort();
  const snap = scores.get(m.userId) ?? null;
  return {
    userId: m.userId,
    no: m.no,
    name: m.name,
    entry,
    type,
    plan,
    done,
    doneN: doneCount(plan, done),
    late: lateCount(plan, done, today),
    waiting: plan.filter((r) => done[String(r.no)] && !entry.checks?.[String(r.no)]).map((r) => r.no),
    next: nextRow(plan, done),
    last: dates.length ? dates[dates.length - 1] : null,
    left: entry.exam ? daysBetween(today, entry.exam) : null,
    snap,
    mock: mockScores(kit.subjects, kit.readTitle, snap?.exams ?? []),
    marks: unitMarks(kit.allUnits(), snap?.moshi ?? {}),
  };
}

/** 模試の1回ぶんの書き方（「1/5 52/100」。県の型で解いたものには、そう書く） */
const tryText = (t: { at: string; score: number; total: number; pref?: string }) => `${mdOf(t.at)} ${t.score}/${t.total}${t.pref ? `（${t.pref}の型）` : ""}`;
const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

const leftText = (left: number, kit: ExamKit) => (left > 0 ? `あと${left}日` : left === 0 ? "きょう" : kit.pastText);
/** 進め方の呼び方（おまかせで決まったものには、そう書く） */
const typeText = (r: Row, kit: ExamKit) => {
  const name = kit.typeName(r.type);
  return name ? `${name}${r.entry.type ? "" : "（おまかせ）"}` : null;
};

export async function ExamMeibo({ k, pass, s, today, course }: { k: string; pass: TeamPass; s?: string; today: string; course: ExamCourseKey }) {
  const kit = EXAM_KITS[course];
  const members = courseMembers(pass);
  let rows: Row[] | null = null;
  /** 得点を読めなかった（名簿は出す。得点の所だけ、読めなかったと書く） */
  let scoresNg = false;
  try {
    const ids = members.map((m) => m.userId);
    const [book, doneOf, scores] = await Promise.all([
      getExamBook(pass.code, course),
      loadCourseDone(ids, today, course),
      loadScores(ids).catch((e) => {
        console.error(`[juku/course/meibo ${course} scores]`, e instanceof Error ? e.message : e);
        scoresNg = true;
        return new Map<string, ScoreSnap>();
      }),
    ]);
    rows = members.map((m) => rowOf(m, book, doneOf, scores, today, kit));
  } catch (e) {
    console.error(`[juku/course/meibo ${course}]`, e instanceof Error ? e.message : e);
  }
  const base = `/juku/course/meibo?k=${encodeURIComponent(k)}&c=${course}`;
  // 都道府県は、公立高校だけ
  const prefs = course === "koko" ? kokoPrefList() : undefined;
  if (rows === null) return <p className="mt-3 text-[14.5px] font-bold text-[#B42318]">いま、名簿を読みこめません。時間をおいて開き直してください。</p>;
  if (s) {
    const one = rows.find((r) => String(r.no) === s) ?? null;
    // この生徒さんに、いま出ている課題（期限の前）の単元。同じ単元を、二重に出さないため
    let assigned: string[] = [];
    if (one && one.marks.under.length) {
      try {
        const tasks = (await listKadai(pass.code)).filter((t) => t.due >= today);
        const book = tasks.some((t) => clsOf(t.to) !== null) ? await getClassBook(pass.code) : { list: [], of: {} };
        assigned = tasks.filter((t) => targetsOf(pass, t, book).includes(one.userId)).flatMap((t) => t.units);
      } catch (e) {
        console.error(`[juku/course/meibo ${course} kadai]`, e instanceof Error ? e.message : e);
      }
    }
    return one ? (
      <Detail k={k} base={base} row={one} today={today} prefs={prefs} kit={kit} assigned={assigned} scoresNg={scoresNg} />
    ) : (
      <>
        <p className="mt-3 text-[14.5px] font-bold">この生徒さんは、名簿に見つかりませんでした。</p>
        <Link href={base} className={link}>
          ← 名簿にもどる
        </Link>
      </>
    );
  }
  return <Top k={k} base={base} rows={rows} today={today} prefs={prefs} kit={kit} bySeat={seatsActive(pass)} others={pass.users.length - members.length} scoresNg={scoresNg} />;
}

function Top({ k, base, rows, today, prefs, kit, bySeat, others, scoresNg }: { k: string; base: string; rows: Row[]; today: string; prefs?: KokoPrefItem[]; kit: ExamKit; /** 席の種類で使い分けているコードか */ bySeat: boolean; /** 名簿に出ていない人の数 */ others: number; scoresNg: boolean }) {
  const word = kit.dateWord;
  const waiting = rows.filter((r) => r.waiting.length > 0);
  const late = rows.filter((r) => r.late > 0);
  const still = rows.filter((r) => r.next && r.last !== null && daysBetween(r.last, today) >= 7);
  const noPlan = rows.filter((r) => !r.entry.exam);
  return (
    <>
      <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#3A3D55]">
        {kit.name}の、生徒さんごとの進み具合です。名前を押すと、その生徒さんの回の並びと、回ごとのチェック表（先生カード）が開きます。
      </p>

      {rows.length === 0 ? (
        <p className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4 text-[14px] leading-relaxed">
          {bySeat
            ? `まだ、コースの名簿に出る生徒さんがいません。ここに並ぶのは、「${SEATS.course.name}」の生徒さんです。${SEATS.course.name}は、契約のページで足せます。だれがどの席かは、ダッシュボードの「席の割り当て」で変えられます。`
            : "まだ、コースの名簿に出る生徒さんがいません。招待コードを入れた生徒さんが、ここに並びます。"}
          {bySeat && (
            <Link href={SEKI_HREF} className="ml-1 font-black text-[#1533B8] underline underline-offset-2">
              {SEATS.course.name}で、できること
            </Link>
          )}
        </p>
      ) : (
        <>
          <details open={noPlan.length === rows.length} className="mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] px-4">
            <summary className="flex min-h-[48px] cursor-pointer items-center text-[14.5px] font-black">
              {word}を、まとめて入れる{kit.allHint}
            </summary>
            <div className="pb-4">
              <KokoPlanAllForm k={k} course={kit.key} prefs={prefs} people={rows.length} empty={noPlan.length} />
            </div>
          </details>

          <section aria-label="きょう見るところ" className="mt-4 grid gap-2 sm:grid-cols-4">
            {[
              { n: waiting.length, t: "チェックまち", d: "終わった回があり、先生のチェックがまだの人" },
              { n: late.length, t: "目安よりおくれ", d: "目安の日を過ぎた回がある人" },
              { n: still.length, t: "7日以上、止まっている", d: "最後の印から7日以上たっている人" },
              { n: noPlan.length, t: `${word}がまだ`, d: `${word}を入れていない人` },
            ].map((x) => (
              <div key={x.t} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3">
                <p className="m-0 text-[12px] font-black text-[#1533B8]">{x.t}</p>
                <p className="m-0 text-[24px] font-black tabular-nums leading-tight">
                  {x.n}
                  <span className="text-[13px]">人</span>
                </p>
                <p className="m-0 text-[12px] leading-snug text-[#5A5D75]">{x.d}</p>
              </div>
            ))}
          </section>

          <ol className="m-0 mt-5 grid list-none gap-2.5 p-0">
            {rows.map((r) => {
              const nx = r.next ? kit.session(r.next.no) : null;
              const pct = r.plan.length ? Math.round((r.doneN / r.plan.length) * 100) : 0;
              const tt = typeText(r, kit);
              return (
                <li key={r.no} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Link href={`${base}&s=${r.no}`} className="inline-flex min-h-[44px] items-center text-[17px] font-black text-[#15172B] underline underline-offset-2">
                      {r.name}
                    </Link>
                    <span className={`${pill} ${tt ? "bg-[#E7F6EC]" : "bg-[#FFF8E1]"}`}>{tt ?? `${word}がまだ`}</span>
                    {r.entry.exam && r.left !== null && (
                      <span className="text-[12.5px] font-bold text-[#3A3D55]">
                        {word} {dayLabel(r.entry.exam)}・{leftText(r.left, kit)}
                      </span>
                    )}
                    {r.waiting.length > 0 && <span className={`${pill} bg-[#FFE45C]`}>チェックまち {r.waiting.length}回</span>}
                    {r.late > 0 && <span className={`${pill} border-[#B42318] text-[#B42318]`}>おくれ {r.late}回</span>}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-white" aria-hidden="true">
                      <div className="h-full bg-[#1533B8]" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="flex-none text-[13px] font-black tabular-nums">
                      {r.doneN} / {r.plan.length}回
                    </span>
                  </div>
                  <p className="m-0 mt-1.5 text-[13.5px] leading-relaxed">
                    {nx && r.next ? (
                      <>
                        <b className="font-black">つぎの回：</b>第{nx.no}回 {nx.title}
                        {r.next.due ? `（めやす ${dayLabel(r.next.due)}まで）` : ""}
                      </>
                    ) : (
                      <b className="font-black">並びの回は、全部終わっています。</b>
                    )}
                    <span className="ml-2 text-[12.5px] text-[#5A5D75]">{r.last ? `最後の印 ${md(r.last)}` : "まだ印がありません"}</span>
                  </p>
                  <RowScores r={r} kit={kit} />
                  <details className="mt-1">
                    <summary className="flex min-h-[44px] cursor-pointer items-center text-[13.5px] font-black text-[#1533B8]">{r.entry.exam ? `${word}・進め方を変える` : `${word}・進め方を決める`}</summary>
                    <div className="pb-1">
                      <KokoPlanForm k={k} course={kit.key} no={r.no} name={r.name} type={r.entry.type ?? ""} exam={r.entry.exam ?? ""} pref={r.entry.pref ?? ""} prefs={prefs} />
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </>
      )}

      <p className={note}>
        ここに出るのは、生徒さんが押した「この回は終わった」の印（回の番号と日付）と、先生がつけたチェック、それに、生徒さんの端末から届いた模試の点と、単元模試の得点率です（解いてから数分で届きます。答えの中身は届きません）。ほかの生徒さんとくらべる数字は出しません。問題を解いた数など、ほかの記録は、ダッシュボードの生徒さんごとのページで見られます。
        {scoresNg && (
          <>
            <br />
            <b className="font-black text-[#B42318]">いま、模試の点と単元模試の記録を読みこめません。時間をおいて開き直してください。</b>
          </>
        )}
        <br />
        {word}を入れていない生徒さんは、{kit.fallback.name}の型（{kit.fallback.n}回）が並びます。目安の日は、{word}を入れると出ます。{kit.dateSource}合格や成績を約束するものではありません。
        <br />
        {kit.scoreNote}
        {bySeat && (
          <>
            <br />
            ここに並ぶのは、「{SEATS.course.name}」の生徒さんです{others > 0 ? `（ほかの席の方が${others}人います。先生の席をふくみます）` : ""}。教科の記録が出る席の生徒さんは、生徒のページで、コースの回と教材を開けます。席は、ダッシュボードの「席の割り当て」と、契約のページで変えられます。
          </>
        )}
      </p>
      <p className="mt-2 flex flex-wrap gap-x-5">
        <Link href={kit.shiori} className={link}>
          コースのしおり（回ごとの進め方・先生カードの見本）
        </Link>
        <Link href={`/juku/dashboard?k=${encodeURIComponent(k)}`} className={link}>
          ← ダッシュボードへ
        </Link>
      </p>
    </>
  );
}

/** 名簿の1行に出す、模試のいちばん新しい点と、6割にとどかない単元の数（得点が届いていなければ、何も出さない） */
function RowScores({ r, kit }: { r: Row; kit: ExamKit }) {
  if (!r.mock.length && !r.marks.tried) return null;
  const sum = kit.sumLabel ? totalOf(kit.subjects, r.mock) : null;
  return (
    <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">
      {r.mock.length > 0 && (
        <>
          <b className="font-black">模試（いちばん新しい点）：</b>
          {r.mock.map((s) => `${s.name} ${lastTry(s).score}/${lastTry(s).total}`).join("・")}
          {sum ? `（${kit.sumLabel} ${sum.score}/${sum.total}）` : ""}
        </>
      )}
      {r.marks.tried > 0 && (
        <>
          {r.mock.length > 0 && <br />}
          <b className="font-black">単元模試：</b>
          {UNIT_OK_PCT / 10}割以上 {r.marks.over.length}単元・とどかない {r.marks.under.length}単元
        </>
      )}
    </p>
  );
}

/** 生徒ごとのページ：模試の点（科目ごと・解いた順）と、単元模試の記録。6割にとどかない単元は、課題に出せる */
function Scores({ k, row, today, kit, assigned, scoresNg }: { k: string; row: Row; today: string; kit: ExamKit; assigned: string[]; scoresNg: boolean }) {
  const h4 = "m-0 mt-3 text-[13px] font-black text-[#1533B8]";
  const sum = kit.sumLabel ? totalOf(kit.subjects, row.mock) : null;
  const done = new Set(assigned);
  const under = row.marks.under.slice(0, 8);
  // 課題に出すのは、点の低い順に3つまで（もう課題に出してある単元は、入れない）
  const pick = row.marks.under.filter((u) => !done.has(u.id)).slice(0, 3);
  return (
    <section aria-label="模試の点と、単元模試の記録" className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
      <h3 className="m-0 text-[16px] font-black">模試の点と、単元模試の記録</h3>
      {scoresNg ? (
        <p className="m-0 mt-2 text-[13.5px] font-bold text-[#B42318]">いま、読みこめません。時間をおいて開き直してください。</p>
      ) : !row.snap ? (
        <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">まだ、この生徒さんの得点が届いていません。生徒さんが、模試や単元模試を解くと、数分でここに出ます。</p>
      ) : (
        <>
          <p className={h4}>模試の点（科目ごと・解いた順）</p>
          {row.mock.length === 0 ? (
            <p className="m-0 mt-1 text-[13.5px] text-[#3A3D55]">まだ、このコースの模試の点は届いていません。</p>
          ) : (
            <ul className="m-0 mt-1 grid list-none gap-1 p-0 text-[13.5px] leading-relaxed">
              {row.mock.map((s) => {
                const d = diffOf(s);
                const shown = s.tries.slice(-4);
                return (
                  <li key={s.key} className="border-t border-[#E4E2D8] pt-1">
                    <b className="font-black">{s.name}</b>
                    <span className="ml-2 tabular-nums">
                      {s.tries.length > shown.length ? "… → " : ""}
                      {shown.map(tryText).join(" → ")}
                    </span>
                    {d !== null && <span className="ml-2 text-[12.5px] font-bold text-[#3A3D55]">（前の回から {signed(d)}点）</span>}
                  </li>
                );
              })}
            </ul>
          )}
          {sum && (
            <p className="m-0 mt-2 text-[13.5px] font-black">
              {kit.sumLabel}（いちばん新しい点）：{sum.score} / {sum.total}
            </p>
          )}

          <p className={h4}>単元模試（このコースの単元）</p>
          {row.marks.tried === 0 ? (
            <p className="m-0 mt-1 text-[13.5px] text-[#3A3D55]">まだ、このコースの単元の、単元模試の記録は届いていません。</p>
          ) : (
            <>
              <p className="m-0 mt-1 text-[13.5px]">
                解いた単元 {row.marks.tried}・{UNIT_OK_PCT / 10}割以上 {row.marks.over.length}・{UNIT_OK_PCT / 10}割にとどかない {row.marks.under.length}
              </p>
              {under.length > 0 && (
                <>
                  <p className="m-0 mt-2 text-[12.5px] font-black">{UNIT_OK_PCT / 10}割にとどかない単元（点の低い順{row.marks.under.length > under.length ? `・${under.length}つまで` : ""}）</p>
                  <ul className="m-0 mt-0.5 grid list-none gap-x-3 p-0 sm:grid-cols-2">
                    {under.map((u) => (
                      <li key={u.id} className="border-t border-[#E4E2D8]">
                        <Link href={u.href} className="flex min-h-[44px] items-center gap-2 py-1 text-[13.5px] font-bold text-[#1533B8] no-underline">
                          <span className="min-w-0 flex-1 underline underline-offset-2">{u.name}</span>
                          <span className="flex-none text-[12px] font-bold text-[#3A3D55]">
                            最高 {u.best}%・{u.c}回{done.has(u.id) ? "・課題に出してあります" : ""}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {pick.length > 0 ? (
                    <KadaiQuick key={pick.map((u) => u.id).join(",")} k={k} no={row.no} name={row.name} units={pick.map((u) => ({ id: u.id, name: u.name }))} due={addDays(today, KADAI_DEFAULT_DAYS)} dueLabel={dayLabel(addDays(today, KADAI_DEFAULT_DAYS))} />
                  ) : (
                    <p className="m-0 mt-2 text-[12.5px] text-[#5A5D75]">上の単元は、どれも、いま課題に出してあります。</p>
                  )}
                </>
              )}
            </>
          )}
          <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#5A5D75]">
            {row.snap.at ? `得点が届いた日：${mdOf(row.snap.at)}。` : ""}
            模試の記録は、新しいものから30回ぶんまで残ります。{kit.scoreNote}
          </p>
        </>
      )}
    </section>
  );
}

/** 回ごとの欄に出す、その回の記録（模試の回＝その科目の点／土台の回＝その単元の単元模試）。ほかの回は、何も出さない */
function SessionRecord({ row, no, kit }: { row: Row; no: number; kit: ExamKit }) {
  const keys = kit.mockKeys(no);
  const units = kit.units(no);
  if (!keys.length && !units.length) return null;
  const box = "m-0 mt-2 rounded-[10px] bg-[#F3F5FF] px-3 py-2 text-[13px] leading-relaxed";
  if (keys.length) {
    const list = row.mock.filter((s) => keys.includes(s.key));
    return (
      <p className={box}>
        <b className="font-black">届いている模試の点：</b>
        {list.length ? list.map((s) => `${s.name} ${s.tries.slice(-3).map(tryText).join(" → ")}`).join("／") : "まだ、この回の科目の点は届いていません。"}
      </p>
    );
  }
  const m = unitMarks(units, row.snap?.moshi ?? {});
  const names = (list: { name: string; best: number }[]) => list.slice(0, 4).map((u) => `${u.name} ${u.best}%`).join("・") + (list.length > 4 ? ` ほか${list.length - 4}` : "");
  return (
    <p className={box}>
      <b className="font-black">届いている単元模試の記録：</b>
      {m.tried === 0 ? (
        "まだ、この回の単元の記録は届いていません。"
      ) : (
        <>
          解いた単元 {m.tried}・{UNIT_OK_PCT / 10}割以上 {m.over.length}
          {m.over.length ? `（${names(m.over)}）` : ""}・とどかない {m.under.length}
          {m.under.length ? `（${names(m.under)}）` : ""}
        </>
      )}
    </p>
  );
}

function Detail({ k, base, row, today, prefs, kit, assigned, scoresNg }: { k: string; base: string; row: Row; today: string; prefs?: KokoPrefItem[]; kit: ExamKit; assigned: string[]; scoresNg: boolean }) {
  const word = kit.dateWord;
  const inPlan = new Set(row.plan.map((r) => r.no));
  const extra = Object.keys(row.done)
    .map(Number)
    .filter((n) => !inPlan.has(n))
    .sort((a, b) => a - b);
  const tt = typeText(row, kit);
  const p = row.entry.pref && prefs ? prefs.find((x) => x.slug === row.entry.pref) : undefined;
  return (
    <>
      <Link href={base} className={link}>
        ← 名簿にもどる
      </Link>
      <h2 className="m-0 mt-1 text-[24px] font-black leading-snug">{row.name}</h2>
      <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
        {tt ? `${tt}の型（全${row.plan.length}回）` : `${word}がまだ入っていません（${kit.fallback.name}の型の${row.plan.length}回を並べています）`}
        {row.entry.exam && row.left !== null ? `／${word} ${dayLabel(row.entry.exam)}・${leftText(row.left, kit)}` : ""}
        {p ? `／${p.name}` : ""}
      </p>
      <p className="m-0 mt-2 flex flex-wrap gap-2">
        <span className={`${pill} bg-white`}>
          終わった回 {row.doneN} / {row.plan.length}
        </span>
        {row.waiting.length > 0 && <span className={`${pill} bg-[#FFE45C]`}>チェックまち {row.waiting.length}回</span>}
        {row.late > 0 && <span className={`${pill} border-[#B42318] text-[#B42318]`}>おくれ {row.late}回</span>}
      </p>
      <p className="m-0 mt-1 flex flex-wrap gap-x-5">
        <Link href={`/juku/dashboard?k=${encodeURIComponent(k)}&s=${row.no}`} className={link}>
          問題を解いた数・単元ごとの記録（ダッシュボード）
        </Link>
        <Link href={`/juku/course/sheet?k=${encodeURIComponent(k)}&c=${kit.key}&s=${row.no}`} className={link}>
          保護者の方にわたす1枚（進み表）
        </Link>
        {p && (
          <Link href={`/learn/koko-moshi/${p.slug}`} className={link}>
            {p.name}の型の模試
          </Link>
        )}
        {p?.guide && (
          <Link href={`/learn/koko-guide/${p.slug}`} className={link}>
            {p.name}の県別ガイド
          </Link>
        )}
      </p>

      <section className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
        <h3 className="m-0 text-[16px] font-black">{word}と、進め方</h3>
        <div className="mt-2">
          <KokoPlanForm key={`${row.no}-${row.entry.exam ?? ""}-${row.entry.type ?? ""}-${row.entry.pref ?? ""}`} k={k} course={kit.key} no={row.no} name={row.name} type={row.entry.type ?? ""} exam={row.entry.exam ?? ""} pref={row.entry.pref ?? ""} prefs={prefs} />
        </div>
      </section>

      <Scores k={k} row={row} today={today} kit={kit} assigned={assigned} scoresNg={scoresNg} />

      <h3 className="mb-0 mt-7 text-[17px] font-black">回の並びと、チェック</h3>
      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">回を開くと、その回の先生カードが出ます。生徒さんにノートと画面を見せてもらい、チェック表の3つに印をつけて、次に直す1点をえらびます。</p>
      <ol className="m-0 mt-3 grid list-none gap-2 p-0">
        {row.plan.map((r, i) => (
          <SessionItem key={r.no} k={k} row={row} r={r} index={i + 1} today={today} kit={kit} open={row.waiting[0] === r.no || (row.waiting.length === 0 && row.next?.no === r.no)} />
        ))}
      </ol>

      {extra.length > 0 && (
        <>
          <h3 className="mb-0 mt-7 text-[17px] font-black">並びの外で、終わった回</h3>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">この進め方の並びには入っていませんが、生徒さんが印をつけた回です。</p>
          <ol className="m-0 mt-3 grid list-none gap-2 p-0">
            {extra.map((n) => (
              <SessionItem key={n} k={k} row={row} r={{ no: n, phase: "pre", due: null }} index={null} today={today} kit={kit} open={false} />
            ))}
          </ol>
        </>
      )}

      <p className={note}>
        チェックは、生徒さんの画面にも出ます（印と、次に直す1点）。{kit.scoreNote}
      </p>
    </>
  );
}

function SessionItem({ k, row, r, index, today, open, kit }: { k: string; row: Row; r: PlanRow; index: number | null; today: string; open: boolean; kit: ExamKit }) {
  const s = kit.session(r.no);
  const card = kit.card(r.no);
  if (!s || !card) return null;
  const at = row.done[String(r.no)];
  const check = row.entry.checks?.[String(r.no)] ?? null;
  const late = !at && r.due !== null && r.due < today;
  return (
    <li className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
      <details open={open}>
        <summary className="flex min-h-[56px] cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-0.5 px-3.5 py-2">
          <span className="min-w-0 flex-1">
            <span className="block text-[11.5px] font-black" style={{ color: s.stage.color }}>
              {index !== null ? `${index}番め・` : ""}第{s.no}回（{s.stage.name}）
            </span>
            <span className="block text-[15.5px] font-black leading-snug">{s.title}</span>
          </span>
          <span className="flex flex-none flex-wrap items-center gap-1.5 text-[12.5px] font-bold">
            {at ? <span className={`${pill} bg-[#E7F6EC]`}>終わった {md(at)}</span> : <span className={`${pill} ${late ? "border-[#B42318] text-[#B42318]" : "bg-white"}`}>{r.due ? `めやす ${md(r.due)}${late ? "（すぎています）" : ""}` : "まだ"}</span>}
            {check ? (
              <span className={`${pill} bg-[#1533B8] text-white`} aria-label="先生のチェックずみ">
                {check.m.map(markShort).join(" ")}
              </span>
            ) : at ? (
              <span className={`${pill} bg-[#FFE45C]`}>チェックまち</span>
            ) : null}
          </span>
        </summary>
        <div className="border-t border-[#15172B]/20 px-3.5 pb-4 pt-3">
          <p className="m-0 text-[13.5px] leading-relaxed">
            <b className="font-black">この回で残るもの：</b>
            {s.make}
          </p>
          <SessionRecord row={row} no={r.no} kit={kit} />
          <div className="mt-3">
            <CourseCheckForm
              key={`${row.no}-${r.no}-${check?.at ?? ""}-${check?.m.join("") ?? ""}-${check?.next ?? ""}`}
              k={k}
              course={kit.key}
              no={row.no}
              name={row.name}
              session={r.no}
              checks={card.checks}
              next={card.next}
              marks={check ? [...check.m] : null}
              picked={check?.next ?? null}
              at={check ? md(check.at) : ""}
            />
          </div>
          <TeacherCardView card={card} noChecks dont={kit.dont} />
          <Link href={kit.href(r.no)} className={`${link} mt-1`}>
            生徒の画面（第{r.no}回）
          </Link>
        </div>
      </details>
    </li>
  );
}
