import Link from "next/link";
import { CourseCheckForm, KokoPlanAllForm, KokoPlanForm } from "@/components/juku/CourseTeacherForms";
import { TeacherCardView } from "@/components/juku/TeacherCardView";
import { dayLabel, daysBetween, doneCount, lateCount, nextRow, type DoneMap, type PlanRow } from "@/lib/juku/course-plan";
import { markShort } from "@/lib/juku/course-teacher";
import type { ExamCourseKey } from "@/lib/juku/courses";
import { EXAM_KITS, type ExamKit } from "@/lib/juku/exam-kit";
import { kokoPrefList, type KokoPrefItem } from "@/lib/juku/koko-prefs";
import { courseMembers, getExamBook, loadCourseDone, type KokoBook, type KokoEntry } from "@/lib/team-pass/course-store";
import { SEATS } from "@/lib/team-pass/pricing";
import { seatsActive, type TeamPass } from "@/lib/team-pass/store";

// コースの名簿の「公立高校対策コース」「共通テスト対策コース」のタブ（/juku/course/meibo?k=<鍵>&c=koko・c=kyotsu。2027-01-02）。
// 2つのコースは、どちらも「試験の日から逆算する」しくみなので、同じ画面を、コースごとのひとそろい（lib/juku/exam-kit.ts）で出し分ける。
//   生徒ごとの、試験の日・進め方・終わった回・つぎの回・目安の日からのおくれ・先生のチェックまち。
//   &s=<番号> を付けると、その生徒の回の並びと、回ごとのチェック表（先生カード）。
// 名簿に出るのは、コースのしくみを使える人（総合型と同じ決まり）：席の種類があるコードは「コースの席」の生徒さんだけ。席の種類がないコードは全員。
// 見えるのは、回の番号と日付と、先生がつけた印だけ。模試の点と単元ごとの記録は、ダッシュボードの生徒ごとのページで見る。
// 試験の日にちは、先生が、教育委員会の資料・大学入試センターの発表で確かめて入れる（このページは、日にちを決めつけない）。合格・成績は約束しない。
// 都道府県の欄と、県の型の模試・県別ガイドへの道は、公立高校だけ。

const link = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2";
const note = "mt-6 text-[12.5px] leading-relaxed text-[#5A5D75]";
const pill = "inline-block rounded-full border-[1.5px] border-[#15172B] px-2 py-0.5 text-[12px] font-black";
const md = (d: string) => d.split("-").map(Number).slice(1).join("/");

interface Row {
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
}

function rowOf(m: { userId: string; no: number; name: string }, book: KokoBook, doneOf: Map<string, DoneMap>, today: string, kit: ExamKit): Row {
  const entry = book.of[m.userId] ?? {};
  const done = doneOf.get(m.userId) ?? {};
  const { type, rows: plan } = kit.plan({ type: entry.type ?? null, start: entry.start ?? today, exam: entry.exam ?? null });
  const dates = Object.values(done).sort();
  return {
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
  };
}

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
  try {
    const [book, doneOf] = await Promise.all([getExamBook(pass.code, course), loadCourseDone(members.map((m) => m.userId), today, course)]);
    rows = members.map((m) => rowOf(m, book, doneOf, today, kit));
  } catch (e) {
    console.error(`[juku/course/meibo ${course}]`, e instanceof Error ? e.message : e);
  }
  const base = `/juku/course/meibo?k=${encodeURIComponent(k)}&c=${course}`;
  // 都道府県は、公立高校だけ
  const prefs = course === "koko" ? kokoPrefList() : undefined;
  if (rows === null) return <p className="mt-3 text-[14.5px] font-bold text-[#B42318]">いま、名簿を読みこめません。時間をおいて開き直してください。</p>;
  if (s) {
    const one = rows.find((r) => String(r.no) === s) ?? null;
    return one ? (
      <Detail k={k} base={base} row={one} today={today} prefs={prefs} kit={kit} />
    ) : (
      <>
        <p className="mt-3 text-[14.5px] font-bold">この生徒さんは、名簿に見つかりませんでした。</p>
        <Link href={base} className={link}>
          ← 名簿にもどる
        </Link>
      </>
    );
  }
  return <Top k={k} base={base} rows={rows} today={today} prefs={prefs} kit={kit} bySeat={seatsActive(pass)} others={pass.users.length - members.length} />;
}

function Top({ k, base, rows, today, prefs, kit, bySeat, others }: { k: string; base: string; rows: Row[]; today: string; prefs?: KokoPrefItem[]; kit: ExamKit; /** 席の種類で使い分けているコードか */ bySeat: boolean; /** 名簿に出ていない人の数 */ others: number }) {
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
        ここに出るのは、生徒さんが押した「この回は終わった」の印（回の番号と日付）と、先生がつけたチェックだけです。模試の点と、単元ごとの記録は、ダッシュボードの生徒さんごとのページで見られます。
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

function Detail({ k, base, row, today, prefs, kit }: { k: string; base: string; row: Row; today: string; prefs?: KokoPrefItem[]; kit: ExamKit }) {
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
          模試の点と、単元ごとの記録（ダッシュボード）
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
