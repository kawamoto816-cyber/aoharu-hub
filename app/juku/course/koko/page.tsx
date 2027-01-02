import type { Metadata } from "next";
import Link from "next/link";
import { JukuNav, KeyLink } from "@/components/juku/JukuNav";
import { TeacherCardView } from "@/components/juku/TeacherCardView";
import { KOKO_LESSON, KOKO_NAME, KOKO_SCORE_NOTE, KOKO_STAGES, KOKO_TOTAL, kokoHref } from "@/lib/juku/koko-course";
import { KOKO_TYPE_KEYS, KOKO_TYPES } from "@/lib/juku/koko-plan";
import { KOKO_DONT, kokoCard } from "@/lib/juku/koko-teacher";
import { KOKO_GROUP_LABEL, kokoUnits } from "@/lib/juku/koko-units";
import { SEKI_HREF } from "@/lib/juku/hrefs";
import { SEATS } from "@/lib/team-pass/pricing";

// /juku/course/koko：塾・教室がそのまま使える「公立高校対策コース」のしおり（先生用。2027-01-02）。
//   いまある教材（公立高校入試の形の模試・県の型の模試・過去問チャレンジ・県別ガイド・中学3年間の単元）を、入試の日から逆算した全24回にならべたもの。
//   回ごとに「先生カード」（ねらい・チェック表・聞くこと・つまずきと声かけ・次に直す1点・しないこと）がある。ここには見本だけを出す。
// 生徒が開くのは、回ごとのページ（/juku/home/koko/[no]）。進み具合と、先生のチェックは、コースの名簿（/juku/course/meibo?c=koko）。
// 中身は lib/juku/koko-course.ts・koko-plan.ts・koko-teacher.ts。料金は書かない（/juku）。合格・成績は約束しない。入試の日にち・配点は書かない。

export const metadata: Metadata = {
  title: `${KOKO_NAME}のしおり｜塾・教室向け｜アオハルOS`,
  description: "公立高校入試にむけて、5教科の模試・県の型の模試・過去問・単元の授業を、入試の日から逆算した全24回にならべたコースの進め方。回ごとに、読むもの・解くもの・残るもの・先生カードをまとめています。",
  robots: { index: false, follow: false },
};

const h2 = "m-0 text-[20px] font-black leading-snug";
const label = "m-0 text-[11.5px] font-black text-[#1533B8]";

/**
 * 先生カードの見本を出す回。全24回ぶんの先生カードは「コースのしくみ」の中身なので、
 * ここ（だれでも開けるページ）には見本だけを出し、全部は、鍵つきのコースの名簿（コースの席・無料お試し）で出す。
 */
const SAMPLE_CARDS = [2, 4, 17];

function TeacherDetails({ no }: { no: number }) {
  const c = SAMPLE_CARDS.includes(no) ? kokoCard(no) : null;
  if (!c) return null;
  return (
    <details className="mt-2 rounded-xl border border-[#15172B]/30 bg-[#FBF8EE] px-3 print:hidden">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[13.5px] font-black text-[#1533B8]">先生カードの見本を開く（チェック表・聞くこと・声かけ）</summary>
      <div className="pb-3">
        <TeacherCardView card={c} dont={KOKO_DONT} />
      </div>
    </details>
  );
}

export default function KokoCoursePage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-8">
        <JukuNav here="course" />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/course" className="inline-flex min-h-[44px] items-center text-[#1533B8]">
            アオハルOS ／ 塾・教室のコースのしおり
          </Link>
        </p>
        <h1 className="mt-1 text-[26px] font-black leading-tight sm:text-[32px]">
          {KOKO_NAME}
          <span className="block text-[17px]">全{KOKO_TOTAL}回（入試の日から逆算）</span>
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3A3D55]">
          公立高校の入試にむけて、「いまの点を知る → 落とした単元を直す → 本番の形で解く」の順に進めるコースです。5教科の模試・県の型の模試・過去問チャレンジ・単元の授業を、全{KOKO_TOTAL}
          回にならべています。先生は、回ごとの「先生カード」のとおりに確かめます。回数と時間は目安です。
        </p>
        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <KeyLink href="/juku/course/meibo" query="c=koko" className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#15172B] px-4 text-[14px] font-black text-white no-underline">
            コースの名簿（進み具合とチェック）→
          </KeyLink>
          <Link href="/juku/home/koko" className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            生徒のページを見る
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>先生がすること（毎回、同じ4つ）</h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {[
            ["名簿を開く", "コースの名簿に、生徒ごとの「つぎの回」と、入試まであと何日、目安の日からのおくれが出ます。届いている模試の点と、単元模試の記録も出ます。"],
            ["ノートと画面を見る", "生徒に、ノートと模試の結果の画面を見せてもらいます。点の高い低いではなく、落とした大問と単元を見ます。"],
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
          入試の決まり（日にち・教科・配点・内申の数え方・面接や作文があるか）を聞かれたら、答えを言わずに、県別ガイドと、教育委員会・学校の資料を、生徒と一緒に開きます。都道府県ごとにちがい、年度ごとに変わるためです。
        </p>
        <p className="mt-2 rounded-xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-3 text-[13px] leading-relaxed">
          <b className="font-black">先生カードについて：</b>
          回ごとの先生カード（チェック表・聞くこと・つまずきと声かけ・次に直す1点）は、全{KOKO_TOTAL}回ぶんあります。このページには、見本として第{SAMPLE_CARDS.join("回・第")}
          回ぶんを、下の回の中に入れています。全部のカードと、生徒ごとのチェックの欄は、コースの名簿で開けます（「{SEATS.course.name}」の生徒さんと、無料お試しの教室）。
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">{KOKO_SCORE_NOTE}</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>進め方の型（3つ）</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
          コースの名簿で、生徒ごとに「入試（学力検査）の日」を入れると、その生徒の回の並びと、回ごとの目安の日が決まります。進め方は、入試までの週の数から自動で決まります（17週以上＝じっくり・8〜16週＝標準・8週未満＝直前）。先生が、えらび直すこともできます。並びは、生徒のページにも出ます。順番は、生徒に合わせて入れかえてかまいません。
        </p>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
          {KOKO_TYPE_KEYS.map((k) => (
            <li key={k} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className="m-0 text-[15px] font-black">
                {KOKO_TYPES[k].name}
                <span className="ml-2 text-[12.5px] font-bold text-[#1533B8]">全{KOKO_TYPES[k].order.length}回</span>
              </p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{KOKO_TYPES[k].who}</p>
              <p className="m-0 mt-1 text-[12px] leading-relaxed text-[#5A5D75]">並び：第{KOKO_TYPES[k].order.join("・")}回</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">
          目安の日の決め方：入試の前の回は、きょうから「入試の前の日」までに、同じ間隔で並べます。入試のあとの回は、入試の日から1週間ごとに並べます。第21回（面接・作文・志望理由）は、必要な生徒さんだけが、一覧から開きます。日付は、どれも目安です。入試の日にちは、教育委員会の資料で確かめたものを入れてください。
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>1回分の進め方（60分の目安）</h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
          {KOKO_LESSON.map((x) => (
            <li key={x.title} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className={label}>{x.time}</p>
              <p className="m-0 text-[14.5px] font-black">{x.title}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>全{KOKO_TOTAL}回（5つの段階）</h2>
        {KOKO_STAGES.map((st) => (
          <div key={st.no} className="mt-4">
            <h3 className="m-0 flex flex-wrap items-center gap-2 text-[17px] font-black">
              <span className="grid h-7 w-7 flex-none place-items-center rounded-full text-[14px] text-white" style={{ background: st.color }}>
                {st.no}
              </span>
              {st.name}
              <span className="text-[12.5px] font-bold text-[#5A5D75]">
                第{st.sessions[0].no}〜{st.sessions[st.sessions.length - 1].no}回
              </span>
            </h3>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{st.aim}</p>
            <ol className="m-0 mt-2 grid list-none gap-2 p-0">
              {st.sessions.map((s) => (
                <li key={s.no} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
                  <p className="m-0 text-[11.5px] font-black" style={{ color: st.color }}>
                    第{s.no}回
                  </p>
                  <p className="m-0 text-[15.5px] font-black leading-snug">{s.title}</p>
                  <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{s.summary}</p>
                  {s.groups && (
                    <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">
                      <b className="font-black">単元：</b>
                      {s.groups.map((g) => `${KOKO_GROUP_LABEL[g] ?? g}（${kokoUnits(g).length}単元）`).join("・")}
                    </p>
                  )}
                  <p className="m-0 mt-1 text-[13px] leading-relaxed">
                    <b className="font-black">残るもの：</b>
                    {s.make}
                  </p>
                  <p className="m-0 mt-1 text-[13px] leading-relaxed">
                    <b className="font-black">先生が見ること：</b>
                    {s.teacher}
                  </p>
                  <TeacherDetails no={s.no} />
                  <Link href={kokoHref(s.no)} className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2 print:hidden">
                    生徒の画面（第{s.no}回）
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <h2 className={h2}>先生へ：使える席と、このコースがしないこと</h2>
        <ul className="m-0 mt-3 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed">
          <li>生徒のページ（回の並び・教材・模試）は、教科の記録が出る席の生徒さんが使えます。</li>
          <li>
            コースの名簿・先生カードの全部・入試の日からの逆算・先生のチェックは、「{SEATS.course.name}」の生徒さんと、無料お試しの教室で使えます。受験の学年の生徒さんだけを「{SEATS.course.name}」にする使い方もできます。できることは、
            <Link href={SEKI_HREF} className="font-black text-[#1533B8] underline underline-offset-2">
              {SEATS.course.name}で、できること
            </Link>
            に、料金は、
            <Link href="/juku" className="font-black text-[#1533B8] underline underline-offset-2">
              塾・教室向けのご案内
            </Link>
            にあります。
          </li>
          <li>入試の日にち・配点・内申の数え方は、このコースでは決めつけません。県別ガイドと、教育委員会の資料で確かめてください。</li>
          <li>合格や、点が上がることを約束するものではありません。</li>
          <li>アオハルOSは、教材と記録のしくみです。対面での指導は行っていません（指導は、教室の先生が行います）。</li>
        </ul>
        <Link href="/juku/course" className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← コースのしおりの一覧へ
        </Link>
      </section>
    </main>
  );
}
