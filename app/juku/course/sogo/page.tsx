import type { Metadata } from "next";
import Link from "next/link";
import { SEKI_HREF } from "@/lib/juku/hrefs";
import { SEATS } from "@/lib/team-pass/pricing";
import { JukuNav, KeyLink } from "@/components/juku/JukuNav";
import { TeacherCardView } from "@/components/juku/TeacherCardView";
import { AIS, chapterHref, COURSE_NAME, COURSE_TOTAL, DECKS, SOGO_BRANCHES, SOGO_DATES, SOGO_LESSON, SOGO_NOT, SOGO_PACES, SOGO_STAGES, SOGO_TELL, SOGO_TOTAL } from "@/lib/juku/course";
import { COURSE_TYPE_KEYS, COURSE_TYPES } from "@/lib/juku/course-plan";
import { teacherCard } from "@/lib/juku/course-teacher";
import { chapterTitle, courseSession, sessionHref } from "@/lib/juku/course-topics";

// /juku/course/sogo：塾・教室がそのまま使える「総合型選抜・推薦対策コース」のしおり（先生用。2026-12-25。2027-01-02 に広げた）。
//   幹の25回（カードの章と11のAIを、4つの段階にならべたもの）に、入試方式ごとの枝の10回（推薦・活動・直前）を足した。
//   回ごとに「先生カード」（ねらい・チェック表・聞くこと・つまずきと声かけ・次に直す1点・しないこと）をたたんで出す。
// 生徒が開くのは、回ごとのページ（/juku/home/sogo/[no]）。進み具合と、先生のチェックは、コースの名簿（/juku/course/meibo）。
// 中身は lib/juku/course.ts・course-plan.ts・course-teacher.ts。料金は書かない（/juku）。合格・成績は約束しない。

export const metadata: Metadata = {
  title: `${COURSE_NAME}のしおり｜塾・教室向け｜アオハルOS`,
  description: "志望理由書・小論文・面接の準備を、幹の25回と、入試方式に合わせて足す枝の10回に分けたコースの進め方。回ごとに、学ぶ教材・使うAI・できあがるもの・先生カードをまとめています。",
  robots: { index: false, follow: false },
};

const h2 = "m-0 text-[20px] font-black leading-snug";
const card = "rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4";
const label = "m-0 text-[11.5px] font-black text-[#1533B8]";
const link = "inline-flex min-h-[44px] items-center font-bold text-[#1533B8] underline underline-offset-2";
const branchCount = COURSE_TOTAL - SOGO_TOTAL;

/**
 * 先生カードの見本を出す回（2027-01-02 案B）。全35回ぶんの先生カードは「コースのしくみ」の中身なので、
 * ここ（だれでも開けるページ）には見本だけを出し、全部は、鍵つきのコースの名簿（コースの席・無料お試し）で出す。
 */
const SAMPLE_CARDS = [1, 13, 21];

function TeacherDetails({ no }: { no: number }) {
  const c = SAMPLE_CARDS.includes(no) ? teacherCard(no) : null;
  if (!c) return null;
  return (
    <details className="mt-2 rounded-xl border border-[#15172B]/30 bg-[#FBF8EE] px-3 print:hidden">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[13.5px] font-black text-[#1533B8]">先生カードの見本を開く（チェック表・聞くこと・声かけ）</summary>
      <div className="pb-3">
        <TeacherCardView card={c} />
      </div>
    </details>
  );
}

export default function SogoCoursePage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-8">
        <JukuNav here="course" />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/course" className="text-[#1533B8]">
            アオハルOS ／ 塾・教室のコースのしおり
          </Link>
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">
          {COURSE_NAME}
          <span className="block text-[17px]">
            幹{SOGO_TOTAL}回＋枝{branchCount}回
          </span>
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3A3D55]">
          志望理由書・小論文・面接の準備を、幹の{SOGO_TOTAL}回と、入試方式に合わせて足す枝の{branchCount}回に分けたコースです。毎回「学ぶ → AIで試す →
          先生と確かめる」の順に進み、回ごとに、書類や面接に使えるものが1つずつ残ります。先生は、回ごとの「先生カード」のとおりに確かめます。回数と時間は目安です。
        </p>
        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <KeyLink href="/juku/course/meibo" className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#15172B] px-4 text-[14px] font-black text-white no-underline">
            コースの名簿（進み具合とチェック）→
          </KeyLink>
          <a
            href="/docs/aoharu-os-course-sogo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline"
          >
            印刷用（PDF・5ページ。幹の{SOGO_TOTAL}回）
          </a>
          <a
            href="/docs/aoharu-os-tutorial-sogo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline"
          >
            先生向けチュートリアル（PDF・1枚）
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>先生がすること（毎回、同じ4つ）</h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {[
            ["名簿を開く", "コースの名簿に、生徒ごとの「つぎの回」と、目安の日からのおくれが出ます。"],
            ["できあがったものを見る", "生徒に画面を見せてもらいます。自己分析のAIで話した中身は、見なくてかまいません。"],
            ["チェック表の3つに印をつける", "「できた・もう少し・まだ」の3つからえらびます。基準は、先生カードに書いてあります。"],
            ["聞くことを1つ読み、次に直す1点をえらぶ", "先生カードの問いを、そのまま読めます。次に直す1点は、3つの中からえらびます。"],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className={label}>{i + 1}</p>
              <p className="m-0 text-[14.5px] font-black">{t}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[13px] leading-relaxed text-[#3A3D55]">
          入試の決まり（出願の条件・日付・書式・AIの使い方）を聞かれたら、答えを言わずに、募集要項を生徒と一緒に開きます。大学ごとにちがい、年度ごとに変わるためです。
        </p>
        <p className="mt-2 rounded-xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-3 text-[13px] leading-relaxed">
          <b className="font-black">先生カードについて：</b>
          回ごとの先生カード（チェック表・聞くこと・つまずきと声かけ・次に直す1点）は、全{COURSE_TOTAL}回ぶんあります。このページには、見本として第{SAMPLE_CARDS.join("回・第")}回ぶんを、下の回の中に入れています。全部のカードと、コースの名簿・出願日からの逆算・先生のチェックは、「{SEATS.course.name}」の生徒さんについて使えます（無料お試しのあいだは、コードを入れた全員）。くわしくは、
          <Link href={SEKI_HREF} className="font-black text-[#1533B8] underline underline-offset-2">
            {SEATS.course.name}で、できること
          </Link>
          へ。
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>入試方式ごとの型</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
          コースの名簿で、生徒ごとに「方式」と「出願の締切」をえらぶと、その生徒の回の並びと、回ごとの目安の日が決まります。並びは、生徒のページにも出ます。順番は、生徒に合わせて入れかえてかまいません。
        </p>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {COURSE_TYPE_KEYS.map((k) => (
            <li key={k} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className="m-0 text-[15px] font-black">
                {COURSE_TYPES[k].name}
                <span className="ml-2 text-[12.5px] font-bold text-[#1533B8]">全{COURSE_TYPES[k].order.length}回</span>
              </p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{COURSE_TYPES[k].who}</p>
              <p className="m-0 mt-1 text-[12px] leading-relaxed text-[#5A5D75]">並び：第{COURSE_TYPES[k].order.join("・")}回</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">
          目安の日の決め方：書類までの回は、きょうから「出願の締切の7日前」までに、同じ間隔で並べます。面接の回は、出願のあと、試験の2日前までに並べます（試験の日を入れないときは、出願のあと1週間ごと）。
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>1回の進め方（60分の例）</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">一斉の授業はしません。生徒が自分で進め、先生は確かめる役です。50分の授業では、はじめのカードを宿題にまわし、「学ぶ10分・AIで試す25分・確かめる10分」にします。</p>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-4">
          {SOGO_LESSON.map((x) => (
            <li key={x.title} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className={label}>{x.time}</p>
              <p className="m-0 text-[14.5px] font-black">{x.title}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>幹の{SOGO_TOTAL}回（4つの段階）</h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {SOGO_STAGES.map((st) => (
            <li key={st.no} className="overflow-hidden rounded-2xl border-[1.5px] border-[#15172B] bg-white">
              <a href={`#dankai-${st.no}`} className="flex min-h-[44px] items-center gap-2 px-3 text-[15px] font-black text-white no-underline" style={{ background: st.color }}>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[13px] text-[#15172B]">{st.no}</span>
                {st.name}
                <span className="ml-auto text-[12px] font-bold">
                  第{st.sessions[0].no}〜{st.sessions[st.sessions.length - 1].no}回
                </span>
              </a>
              <p className="m-0 px-3 py-2.5 text-[13px] leading-relaxed text-[#3A3D55]">{st.aim}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[13.5px] leading-relaxed text-[#3A3D55]">
          AIは、招待コードを入れたアカウントで開きます（キャリキャラだけは登録なしで使えます）。生徒さんには、回ごとのページ（1回分が1ページ）を開いてもらいます。入口は{" "}
          <Link href="/juku/home" className="font-black text-[#1533B8] underline underline-offset-2">
            生徒のページ
          </Link>{" "}
          です。
        </p>
        {SOGO_STAGES.map((st) => (
          <div key={st.no} id={`dankai-${st.no}`} className="mt-6 scroll-mt-4">
            <h3 className="m-0 flex items-center gap-2 text-[17px] font-black">
              <span className="grid h-7 w-7 place-items-center rounded-full text-[14px] text-white" style={{ background: st.color }}>
                {st.no}
              </span>
              {st.name}
            </h3>
            <ol className="m-0 mt-2 grid list-none gap-2.5 p-0">
              {st.sessions.map((s) => (
                <li key={s.no} className={`${card} break-inside-avoid`}>
                  <p className="m-0 text-[12px] font-black" style={{ color: st.color }}>
                    第{s.no}回
                  </p>
                  <p className="m-0 text-[17px] font-black leading-snug">{chapterTitle(s.deck, s.chapter)}</p>
                  <dl className="m-0 mt-2 grid gap-2 text-[13.5px] leading-relaxed sm:grid-cols-[7.5em_1fr]">
                    <dt className="font-black">カードで学ぶ</dt>
                    <dd className="m-0">
                      <Link href={chapterHref(s.deck, s.chapter)} className={link}>
                        「{DECKS[s.deck].label}」第{s.chapter}章（4枚）を開く
                      </Link>
                    </dd>
                    <dt className="font-black">AIで試す</dt>
                    <dd className="m-0">
                      {s.ai.length > 0 && (
                        <span className="flex flex-wrap gap-x-4">
                          {s.ai.map((k) => (
                            <a key={k} href={AIS[k].url} target="_blank" rel="noopener noreferrer" className={link}>
                              {AIS[k].name}を開く ↗
                            </a>
                          ))}
                        </span>
                      )}
                      <span className="block text-[#3A3D55]">{s.aiDo}</span>
                    </dd>
                    <dt className="font-black">できあがるもの</dt>
                    <dd className="m-0 text-[#3A3D55]">{s.make}</dd>
                    <dt className="font-black">先生が見ること</dt>
                    <dd className="m-0 text-[#3A3D55]">{s.teacher}</dd>
                  </dl>
                  <TeacherDetails no={s.no} />
                  <Link href={sessionHref(s.no)} className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2 print:hidden">
                    生徒の画面（第{s.no}回）
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>枝の{branchCount}回（入試方式に合わせて足す）</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
          枝の回は、新しいカードではなく、いまある教材（図解の教科書・カード・記事・教科の教材）を読んで進めます。推薦書と調査書は、学校の先生が書く書類なので、このコースでは扱いません。生徒が用意するのは、学校の先生にわたす材料までです。
        </p>
        {SOGO_BRANCHES.map((b) => (
          <div key={b.key} id={`eda-${b.key}`} className="mt-6 scroll-mt-4">
            <h3 className="m-0 flex flex-wrap items-center gap-2 text-[17px] font-black">
              <span className="rounded-full px-2.5 py-0.5 text-[13px] text-white" style={{ background: b.color }}>
                {b.name}
              </span>
              <span className="text-[12.5px] font-bold text-[#5A5D75]">{b.who}</span>
            </h3>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{b.aim}</p>
            <ol className="m-0 mt-2 grid list-none gap-2.5 p-0">
              {b.sessions.map((s) => (
                <li key={s.no} className={`${card} break-inside-avoid`}>
                  <p className="m-0 text-[12px] font-black" style={{ color: b.color }}>
                    第{s.no}回
                  </p>
                  <p className="m-0 text-[17px] font-black leading-snug">{s.title}</p>
                  <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{courseSession(s.no)?.summary}</p>
                  <dl className="m-0 mt-2 grid gap-2 text-[13.5px] leading-relaxed sm:grid-cols-[7.5em_1fr]">
                    <dt className="font-black">読んで学ぶ</dt>
                    <dd className="m-0">
                      <span className="grid">
                        {s.read.map((r) => (
                          <Link key={r.href} href={r.href} className={link}>
                            {r.label}
                          </Link>
                        ))}
                      </span>
                    </dd>
                    <dt className="font-black">{s.ai.length > 0 ? "AIで試す" : "まとめる"}</dt>
                    <dd className="m-0">
                      {s.ai.length > 0 && (
                        <span className="flex flex-wrap gap-x-4">
                          {s.ai.map((k) => (
                            <a key={k} href={AIS[k].url} target="_blank" rel="noopener noreferrer" className={link}>
                              {AIS[k].name}を開く ↗
                            </a>
                          ))}
                        </span>
                      )}
                      <span className="block text-[#3A3D55]">{s.aiDo}</span>
                    </dd>
                    <dt className="font-black">できあがるもの</dt>
                    <dd className="m-0 text-[#3A3D55]">{s.make}</dd>
                    <dt className="font-black">先生が見ること</dt>
                    <dd className="m-0 text-[#3A3D55]">{s.teacher}</dd>
                  </dl>
                  <TeacherDetails no={s.no} />
                  <Link href={sessionHref(s.no)} className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2 print:hidden">
                    生徒の画面（第{s.no}回）
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>学年ごとの、進める速さの目安</h2>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
          {SOGO_PACES.map((p) => (
            <li key={p.who} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className="m-0 text-[15px] font-black">{p.who}</p>
              <p className={label}>{p.pace}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{p.plan}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">入試の日付：{SOGO_DATES}</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
            <h2 className="m-0 text-[16px] font-black">生徒に伝えること</h2>
            <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed">
              {SOGO_TELL.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
            <h2 className="m-0 text-[16px] font-black">このコースが約束しないこと</h2>
            <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed">
              {SOGO_NOT.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/juku/course" className="mt-6 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← コースのしおりの一覧へ
        </Link>
      </section>
    </main>
  );
}
