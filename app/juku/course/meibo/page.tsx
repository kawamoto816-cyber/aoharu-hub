import type { Metadata } from "next";
import Link from "next/link";
import { CourseCheckForm, CoursePlanForm, KouOkForm } from "@/components/juku/CourseTeacherForms";
import { JukuNav } from "@/components/juku/JukuNav";
import { TeacherCardView } from "@/components/juku/TeacherCardView";
import { COURSE_NAME } from "@/lib/juku/course";
import { buildPlan, COURSE_TYPES, dayLabel, daysBetween, doneCount, jstToday, lateCount, nextRow, type DoneMap, type PlanRow } from "@/lib/juku/course-plan";
import { markShort, teacherCard } from "@/lib/juku/course-teacher";
import { COURSE_KEYS, COURSES, courseKeyOf, type CourseKey, isExamCourse } from "@/lib/juku/courses";
import { SEKI_HREF } from "@/lib/juku/hrefs";
import { KOU_KEEP_DAYS, KOU_ON, kouDay, kouUntil } from "@/lib/juku/kou";
import { courseSession, sessionHref } from "@/lib/juku/course-topics";
import { getTeamAccess } from "@/lib/team-pass/access";
import { courseMembers, getCourseBook, kouUsers, loadCourseDone, type CourseBook, type CourseEntry } from "@/lib/team-pass/course-store";
import { dropKouOfCode, listKouOfCode, loadKouOfUser, type KouItem, type KouMeta } from "@/lib/team-pass/kou-store";
import { SEATS } from "@/lib/team-pass/pricing";
import { seatsActive } from "@/lib/team-pass/store";
import { ExamMeibo } from "./exam-view";

// /juku/course/meibo?k=<先生用の鍵>：コースの名簿（総合型選抜・推薦対策コース。2027-01-02 じゅんさん：「あと5つ」の実装）。
//   生徒ごとの、方式・出願の締切・終わった回・つぎの回・目安の日からのおくれ・先生のチェックまち。
//   &s=<番号> を付けると、その生徒の回の並びと、回ごとのチェック表（先生カード）。
// 見えるのは、回の番号と日付と、先生がつけた印だけ。生徒が書いた文章・AIとの対話・点数は、出ない（保存もしていない）。
//   ただし「下書きを先生に見せる」（lib/juku/kou.ts）を教室が使う設定にしていて、保護者の方の同意を先生が確かめた生徒については、
//   その生徒が自分で「先生に見せる」を押した下書きだけが、生徒ごとのページの回の欄に出る（全体のスイッチ TOC_LIVE.jukuKou が入っているときだけ）。
// 鍵は、先生用ダッシュボードと同じもの（管理用・先生ごと、どちらでも）。
// 名簿に出るのは、コースのしくみを使える人（2027-01-02 案B）：席の種類があるコードは「コースの席」の生徒さんだけ。席の種類がないコード（無料お試しなど）は全員。
// コースが3つになった（2027-01-02）：上のタブで切りかえる。&c=koko は公立高校対策コース、&c=kyotsu は共通テスト対策コース（中身は、どちらも ./exam-view.tsx）。c が無ければ、総合型選抜・推薦対策コース（これまでどおり、このファイル）。

export const metadata: Metadata = {
  title: "コースの名簿｜先生用｜アオハルOS",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const link = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2";
const note = "mt-6 text-[12.5px] leading-relaxed text-[#5A5D75]";
const pill = "inline-block rounded-full border-[1.5px] border-[#15172B] px-2 py-0.5 text-[12px] font-black";
const md = (d: string) => d.split("-").map(Number).slice(1).join("/");
/** いまの時刻（ページを開くたびに読み直す。下書きの期限と、招待コードの期限を見るのに使う） */
const nowMs = () => Date.now();

interface Row {
  no: number;
  name: string;
  entry: CourseEntry;
  plan: PlanRow[];
  done: DoneMap;
  doneN: number;
  late: number;
  /** 終わった印があるのに、先生のチェックがまだの回（並びの順） */
  waiting: number[];
  next: PlanRow | null;
  /** 最後に印をつけた日 */
  last: string | null;
  /** 下書きを先生に見せる：保護者の方の同意を確かめた日（まだなら null） */
  kouOk: string | null;
  /** いま見せている下書き（回と時刻。本文は、生徒ごとのページでだけ読む） */
  kou: KouMeta[];
}

/** 下書きを先生に見せる：この教室の、いまのようす（全体のスイッチが切れていれば null） */
interface KouView {
  /** 教室が、使う設定にしているか */
  on: boolean;
}

function rowOf(m: { userId: string; no: number; name: string }, book: CourseBook, doneOf: Map<string, DoneMap>, today: string, kouOf: Map<string, KouMeta[]>): Row {
  const entry = book.of[m.userId] ?? {};
  const done = doneOf.get(m.userId) ?? {};
  const plan = buildPlan({ type: entry.type ?? null, start: entry.start ?? today, apply: entry.apply ?? null, exam: entry.exam ?? null });
  const dates = Object.values(done).sort();
  return {
    no: m.no,
    name: m.name,
    entry,
    plan,
    done,
    doneN: doneCount(plan, done),
    late: lateCount(plan, done, today),
    waiting: plan.filter((r) => done[String(r.no)] && !entry.checks?.[String(r.no)]).map((r) => r.no),
    next: nextRow(plan, done),
    last: dates.length ? dates[dates.length - 1] : null,
    kouOk: book.kou && entry.kouOk ? entry.kouOk : null,
    kou: kouOf.get(m.userId) ?? [],
  };
}

/** コースを切りかえるタブ（いまのコースは、こく出す） */
function CourseTabs({ k, here }: { k: string; here: CourseKey }) {
  return (
    <nav aria-label="コースの切りかえ" className="mt-3 flex flex-wrap gap-2 print:hidden">
      {COURSE_KEYS.map((c) => (
        <Link
          key={c}
          href={`/juku/course/meibo?k=${encodeURIComponent(k)}${c === "sogo" ? "" : `&c=${c}`}`}
          aria-current={c === here ? "page" : undefined}
          className={`inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] px-4 text-[13.5px] font-black no-underline ${c === here ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}
        >
          {COURSES[c].name}
        </Link>
      ))}
    </nav>
  );
}

export default async function JukuCourseMeiboPage({ searchParams }: { searchParams: Promise<{ k?: string; s?: string; c?: string }> }) {
  const { k, s, c } = await searchParams;
  const course = courseKeyOf(c);
  const pass = typeof k === "string" ? ((await getTeamAccess(k).catch(() => null))?.pass ?? null) : null;
  if (!k || !pass)
    return (
      <main className="mx-auto max-w-xl flex-1 px-5 py-8 text-[#15172B]">
        <JukuNav here="meibo" />
        <h1 className="mt-8 text-2xl font-black">コースの名簿</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#3A3D55]">
          先生用ダッシュボードの「コースの名簿」から開いてください。ダッシュボードで「この端末で、上のメニューから開けるようにする」をオンにすると、上のメニューからも開けます。ダッシュボードのURLが分からないときは、pr@bluespring.co.jp
          までご連絡ください。
        </p>
        {/* 鍵を持っていない方（導入を考えている先生など）が、上のメニューから来たときの行き先 */}
        <p className="mt-3 text-sm leading-relaxed text-[#3A3D55]">
          コースの名簿で何ができるかは、画面の見本つきで、
          <Link href={SEKI_HREF} className="font-black text-[#1533B8] underline underline-offset-2">
            {SEATS.course.name}で、できること
          </Link>
          にまとめています。
        </p>
      </main>
    );

  const today = jstToday();
  // 公立高校対策コース・共通テスト対策コースのタブ（試験の日から逆算するコース。同じ画面を、コースごとに出し分ける）
  if (isExamCourse(course))
    return (
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-[#15172B] sm:px-6">
        <JukuNav here="meibo" k={k} />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室の先生用{pass.org ? ` ／ ${pass.org}` : ""}</p>
        <h1 className="mt-1 text-[24px] font-black leading-snug">コースの名簿</h1>
        <CourseTabs k={k} here={course} />
        <ExamMeibo k={k} pass={pass} s={s} today={today} course={course} />
      </main>
    );
  const members = courseMembers(pass);
  let rows: Row[] | null = null;
  let kou: KouView | null = null;
  /** 生徒ごとのページで出す、その生徒の下書き（回の番号 → 本文つき） */
  let drafts: Record<string, KouItem> = {};
  try {
    const now = nowMs();
    const [book, doneOf, kouAll] = await Promise.all([
      getCourseBook(pass.code),
      loadCourseDone(members.map((m) => m.userId), today),
      KOU_ON ? listKouOfCode(pass.code, now) : new Map<string, KouMeta[]>(),
    ]);
    // 下書きを先生に見せる：いま見せられる人（名簿に出ていて、同意を確かめた人。招待コードの期限が切れていれば、だれもいない）
    const alive = Date.parse(pass.endsAt) > now;
    const allowed = KOU_ON && alive ? kouUsers(pass, book) : new Set<string>();
    // それ以外の人の下書きが残っていたら、ここで消す（席を入れかえた・教室から外れた・期限が切れた、のあとの片づけ）
    if ([...kouAll.keys()].some((u) => !allowed.has(u))) await dropKouOfCode(pass.code, allowed).catch((e) => console.error("[juku/course/meibo] kou", e instanceof Error ? e.message : e));
    const kouOf = new Map([...kouAll].filter(([u]) => allowed.has(u)));
    rows = members.map((m) => rowOf(m, book, doneOf, today, kouOf));
    if (KOU_ON) {
      kou = { on: !!book.kou && alive };
      const me = s ? members.find((m) => String(m.no) === s) : undefined;
      if (me && (kouOf.get(me.userId)?.length ?? 0) > 0) drafts = await loadKouOfUser(pass.code, me.userId, now);
    }
  } catch (e) {
    console.error("[juku/course/meibo]", e instanceof Error ? e.message : e);
  }
  const one = s && rows ? (rows.find((r) => String(r.no) === s) ?? null) : null;
  const base = `/juku/course/meibo?k=${encodeURIComponent(k)}`;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-[#15172B] sm:px-6">
      <JukuNav here="meibo" k={k} />
      <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室の先生用{pass.org ? ` ／ ${pass.org}` : ""}</p>
      {rows === null ? (
        <>
          <h1 className="mt-1 text-[24px] font-black leading-snug">コースの名簿</h1>
          <p className="mt-3 text-[14.5px] font-bold text-[#B42318]">いま、名簿を読みこめません。時間をおいて開き直してください。</p>
        </>
      ) : s ? (
        one ? (
          <Detail k={k} base={base} row={one} today={today} kou={kou} drafts={drafts} />
        ) : (
          <>
            <h1 className="mt-1 text-[24px] font-black leading-snug">コースの名簿</h1>
            <p className="mt-3 text-[14.5px] font-bold">この生徒さんは、名簿に見つかりませんでした。</p>
            <Link href={base} className={link}>
              ← 名簿にもどる
            </Link>
          </>
        )
      ) : (
        <Top k={k} base={base} rows={rows} today={today} bySeat={seatsActive(pass)} others={pass.users.length - members.length} kou={kou} />
      )}
    </main>
  );
}

function Top({ k, base, rows, today, bySeat, others, kou }: { k: string; base: string; rows: Row[]; today: string; /** 席の種類で使い分けているコードか */ bySeat: boolean; /** 名簿に出ていない人の数 */ others: number; kou: KouView | null }) {
  const waiting = rows.filter((r) => r.waiting.length > 0);
  const late = rows.filter((r) => r.late > 0);
  const still = rows.filter((r) => r.next && r.last !== null && daysBetween(r.last, today) >= 7);
  const noPlan = rows.filter((r) => !r.entry.type || !r.entry.apply);
  const showing = rows.filter((r) => r.kou.length > 0);
  return (
    <>
      <h1 className="mt-1 text-[24px] font-black leading-snug">コースの名簿</h1>
      <CourseTabs k={k} here="sogo" />
      <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#3A3D55]">
        {COURSE_NAME}の、生徒さんごとの進み具合です。名前を押すと、その生徒さんの回の並びと、回ごとのチェック表（先生カード）が開きます。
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
          <section aria-label="きょう見るところ" className="mt-5 grid gap-2 sm:grid-cols-4">
            {[
              { n: waiting.length, t: "チェックまち", d: "終わった回があり、先生のチェックがまだの人" },
              { n: late.length, t: "目安よりおくれ", d: "目安の日を過ぎた回がある人" },
              { n: still.length, t: "7日以上、止まっている", d: "最後の印から7日以上たっている人" },
              { n: noPlan.length, t: "方式がまだ", d: "方式か、出願の締切を決めていない人" },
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

          {kou?.on && (
            <p className="m-0 mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-3 text-[13.5px] leading-relaxed">
              <b className="font-black">下書きを見せている生徒さん：{showing.length}人</b>（{showing.reduce((a, r) => a + r.kou.length, 0)}本）
              <span className="ml-1 text-[12.5px] text-[#3A3D55]">
                名前を押すと、その回の欄で読めます。保護者の方の同意がまだの生徒さん：{rows.filter((r) => !r.kouOk).length}人（生徒さんごとのページで入れます）。
              </span>
            </p>
          )}

          <ol className="m-0 mt-5 grid list-none gap-2.5 p-0">
            {rows.map((r) => {
              const t = r.entry.type ? COURSE_TYPES[r.entry.type] : null;
              const nx = r.next ? courseSession(r.next.no) : null;
              const pct = r.plan.length ? Math.round((r.doneN / r.plan.length) * 100) : 0;
              return (
                <li key={r.no} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Link href={`${base}&s=${r.no}`} className="inline-flex min-h-[44px] items-center text-[17px] font-black text-[#15172B] underline underline-offset-2">
                      {r.name}
                    </Link>
                    <span className={`${pill} ${t ? "bg-[#E7F6EC]" : "bg-[#FFF8E1]"}`}>{t ? t.name : "方式がまだ"}</span>
                    {r.entry.apply && <span className="text-[12.5px] font-bold text-[#3A3D55]">出願の締切 {dayLabel(r.entry.apply)}</span>}
                    {r.waiting.length > 0 && <span className={`${pill} bg-[#FFE45C]`}>チェックまち {r.waiting.length}回</span>}
                    {r.late > 0 && <span className={`${pill} border-[#B42318] text-[#B42318]`}>おくれ {r.late}回</span>}
                    {r.kou.length > 0 && <span className={`${pill} bg-[#EEF1FD]`}>下書き {r.kou.length}本</span>}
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
                    <summary className="flex min-h-[44px] cursor-pointer items-center text-[13.5px] font-black text-[#1533B8]">{t && r.entry.apply ? "方式・出願の締切を変える" : "方式・出願の締切を決める"}</summary>
                    <div className="pb-1">
                      <CoursePlanForm k={k} no={r.no} name={r.name} type={r.entry.type ?? ""} apply={r.entry.apply ?? ""} exam={r.entry.exam ?? ""} />
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </>
      )}

      <p className={note}>
        {kou?.on
          ? "ここに出るのは、生徒さんが押した「この回は終わった」の印（回の番号と日付）と、先生がつけたチェック、それに、生徒さんが自分で「先生に見せる」を押した下書きです。それ以外の書いた文章・AIとの対話・点数は、出ません（保存もしていません）。"
          : "ここに出るのは、生徒さんが押した「この回は終わった」の印（回の番号と日付）と、先生がつけたチェックだけです。生徒さんが書いた文章・AIとの対話・点数は、出ません（保存もしていません）。できあがったものは、教室で画面を見せてもらって確かめます。"}
        <br />
        方式を決めていない生徒さんは、幹の25回が並びます。目安の日は、出願の締切を入れると出ます。合格や成績を約束するものではありません。
        {bySeat && (
          <>
            <br />
            ここに並ぶのは、「{SEATS.course.name}」の生徒さんです{others > 0 ? `（ほかの席の方が${others}人います。先生の席をふくみます）` : ""}。席は、ダッシュボードの「席の割り当て」と、契約のページで変えられます。
          </>
        )}
      </p>
      <p className="mt-2 flex flex-wrap gap-x-5">
        <Link href="/juku/course/sogo" className={link}>
          コースのしおり（回ごとの進め方・先生カード）
        </Link>
        <Link href={`/juku/dashboard?k=${encodeURIComponent(k)}`} className={link}>
          ← ダッシュボードへ
        </Link>
      </p>
    </>
  );
}

function Detail({ k, base, row, today, kou, drafts }: { k: string; base: string; row: Row; today: string; kou: KouView | null; drafts: Record<string, KouItem> }) {
  const t = row.entry.type ? COURSE_TYPES[row.entry.type] : null;
  const inPlan = new Set(row.plan.map((r) => r.no));
  // 並びの外の回：終わった印がある回と、下書きを見せている回（並びに入っていない回で見せた下書きも、読めるように）
  const extra = [...new Set([...Object.keys(row.done), ...Object.keys(drafts)].map(Number))].filter((n) => !inPlan.has(n)).sort((a, b) => a - b);
  const extraDraft = extra.some((n) => drafts[String(n)]);
  return (
    <>
      <Link href={base} className={link}>
        ← 名簿にもどる
      </Link>
      <h1 className="mt-1 text-[24px] font-black leading-snug">{row.name}</h1>
      <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
        {t ? `${t.name}の型（全${row.plan.length}回）` : `方式がまだ決まっていません（幹の${row.plan.length}回を並べています）`}
        {row.entry.apply ? `／出願の締切 ${dayLabel(row.entry.apply)}` : ""}
        {row.entry.exam ? `／試験の日 ${dayLabel(row.entry.exam)}` : ""}
      </p>
      <p className="m-0 mt-2 flex flex-wrap gap-2">
        <span className={`${pill} bg-white`}>
          終わった回 {row.doneN} / {row.plan.length}
        </span>
        {row.waiting.length > 0 && <span className={`${pill} bg-[#FFE45C]`}>チェックまち {row.waiting.length}回</span>}
        {row.late > 0 && <span className={`${pill} border-[#B42318] text-[#B42318]`}>おくれ {row.late}回</span>}
      </p>
      <p className="m-0 mt-1 flex flex-wrap gap-x-5">
        <Link href={`/juku/course/sheet?k=${encodeURIComponent(k)}&s=${row.no}`} className={link}>
          保護者の方にわたす1枚（進み表）
        </Link>
      </p>

      <section className="mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
        <h2 className="m-0 text-[16px] font-black">方式と、出願の締切</h2>
        <div className="mt-2">
          <CoursePlanForm k={k} no={row.no} name={row.name} type={row.entry.type ?? ""} apply={row.entry.apply ?? ""} exam={row.entry.exam ?? ""} />
        </div>
      </section>

      {kou && (
        <section id="kou" className="mt-4 scroll-mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
          <h2 className="m-0 text-[16px] font-black">下書きを先生に見せる（えらべます）</h2>
          {kou.on ? (
            <>
              <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                オンにすると、この生徒さんの回のページに「先生に見せる」が出ます。生徒さんが自分で押した下書きだけが、下の回の欄に出ます。見せた日から{KOU_KEEP_DAYS}日で、自動で消えます。
              </p>
              <div className="mt-2">
                <KouOkForm key={`${row.no}-${row.kouOk ?? ""}`} k={k} no={row.no} name={row.name} since={row.kouOk ? md(row.kouOk) : ""} drafts={row.kou.length} />
              </div>
              <Link href="/juku/course/kou-doui" target="_blank" className={link}>
                保護者の方へのお知らせと同意書（印刷用のひな形）
              </Link>
            </>
          ) : (
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
              いまは、使わない設定です。使うときは、
              <Link href={`/juku/dashboard?k=${encodeURIComponent(k)}#kou`} className="font-black text-[#1533B8] underline underline-offset-2">
                ダッシュボードの「下書きを先生に見せる」
              </Link>
              で、設定を入れてください。
            </p>
          )}
        </section>
      )}

      <h2 className="mb-0 mt-7 text-[17px] font-black">回の並びと、チェック</h2>
      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">回を開くと、その回の先生カードが出ます。生徒さんに画面を見せてもらい、チェック表の3つに印をつけて、次に直す1点をえらびます。</p>
      <ol className="m-0 mt-3 grid list-none gap-2 p-0">
        {row.plan.map((r, i) => (
          <SessionItem key={r.no} k={k} row={row} r={r} index={i + 1} today={today} draft={drafts[String(r.no)] ?? null} open={row.waiting[0] === r.no || (row.waiting.length === 0 && row.next?.no === r.no)} />
        ))}
      </ol>

      {extra.length > 0 && (
        <>
          <h2 className="mb-0 mt-7 text-[17px] font-black">{extraDraft ? "並びの外の回（終わった回・下書きがある回）" : "並びの外で、終わった回"}</h2>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
            {extraDraft ? "この方式の並びには入っていませんが、生徒さんが印をつけた回と、下書きを見せた回です。" : "この方式の並びには入っていませんが、生徒さんが印をつけた回です。"}
          </p>
          <ol className="m-0 mt-3 grid list-none gap-2 p-0">
            {extra.map((n) => (
              <SessionItem key={n} k={k} row={row} r={{ no: n, phase: "pre", due: null }} index={null} today={today} draft={drafts[String(n)] ?? null} open={false} />
            ))}
          </ol>
        </>
      )}

      <p className={note}>
        {kou?.on && row.kouOk
          ? "チェックは、生徒さんの画面にも出ます（印と、次に直す1点）。この画面に出る文章は、生徒さんが自分で「先生に見せる」を押した下書きだけです。下書きは、指導のためだけに使い、教室の外に出さないでください（印刷には出ません）。"
          : "チェックは、生徒さんの画面にも出ます（印と、次に直す1点）。書いた文章は、この画面には出ません。できあがったものは、生徒さんに画面を見せてもらって確かめてください。"}
      </p>
    </>
  );
}

function SessionItem({ k, row, r, index, today, open, draft }: { k: string; row: Row; r: PlanRow; index: number | null; today: string; open: boolean; /** 生徒が見せている、この回の下書き */ draft: KouItem | null }) {
  const s = courseSession(r.no);
  const card = teacherCard(r.no);
  if (!s || !card) return null;
  const at = row.done[String(r.no)];
  const check = row.entry.checks?.[String(r.no)] ?? null;
  const late = !at && r.due !== null && r.due < today;
  return (
    <li className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
      {/* 下書きがあって、まだチェックしていない回は、開いておく（先生が、読みに来た回） */}
      <details open={open || (!!draft && !check)}>
        <summary className="flex min-h-[56px] cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-0.5 px-3.5 py-2">
          <span className="min-w-0 flex-1">
            <span className="block text-[11.5px] font-black" style={{ color: s.group.color }}>
              {index !== null ? `${index}番め・` : ""}第{s.no}回（{s.group.name}）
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
            {draft && <span className={`${pill} bg-[#EEF1FD]`}>下書きあり</span>}
          </span>
        </summary>
        <div className="border-t border-[#15172B]/20 px-3.5 pb-4 pt-3">
          <p className="m-0 text-[13.5px] leading-relaxed">
            <b className="font-black">できあがるもの：</b>
            {s.make}
          </p>
          {draft && (
            <div className="mt-3 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-3 print:hidden">
              <p className="m-0 text-[12.5px] font-black">
                生徒さんが見せた下書き（{md(kouDay(draft.at))}・{draft.n.toLocaleString("ja-JP")}字）
                <span className="ml-2 font-normal text-[#3A3D55]">{md(kouUntil(draft.at))} に、自動で消えます</span>
              </p>
              <p className="m-0 mt-2 whitespace-pre-wrap break-words rounded-[10px] bg-white p-3 text-[14.5px] leading-[1.9]">{draft.text}</p>
            </div>
          )}
          <div className="mt-3">
            <CourseCheckForm
              key={`${row.no}-${r.no}-${check?.at ?? ""}-${check?.m.join("") ?? ""}-${check?.next ?? ""}`}
              k={k}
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
          <TeacherCardView card={card} noChecks />
          <Link href={sessionHref(r.no)} className={`${link} mt-1`}>
            生徒の画面（第{r.no}回）
          </Link>
        </div>
      </details>
    </li>
  );
}
