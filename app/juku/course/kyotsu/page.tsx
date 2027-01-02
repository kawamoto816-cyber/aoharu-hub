import type { Metadata } from "next";
import Link from "next/link";
import { JukuNav, KeyLink } from "@/components/juku/JukuNav";
import { TeacherCardView } from "@/components/juku/TeacherCardView";
import { KYOTSU_LESSON, KYOTSU_NAME, KYOTSU_SCORE_NOTE, KYOTSU_STAGES, KYOTSU_TOTAL, kyotsuHref } from "@/lib/juku/kyotsu-course";
import { KYOTSU_TYPE_KEYS, KYOTSU_TYPES } from "@/lib/juku/kyotsu-plan";
import { KYOTSU_DONT, kyotsuCard } from "@/lib/juku/kyotsu-teacher";
import { kyotsuGroup } from "@/lib/juku/kyotsu-units";
import { SEKI_HREF } from "@/lib/juku/hrefs";
import { SEATS } from "@/lib/team-pass/pricing";

// /juku/course/kyotsu：塾・教室がそのまま使える「共通テスト対策コース」のしおり（先生用。2027-01-02。公立高校対策コースのしおりと同じ形）。
//   いまある教材（共通テストの形の模試・過去問チャレンジ・直前チェック・高校の単元・英単語や古文単語）を、試験の日から逆算した全23回にならべたもの。
//   回ごとに「先生カード」（ねらい・チェック表・聞くこと・つまずきと声かけ・次に直す1点・しないこと）がある。ここには見本だけを出す。
// 生徒が開くのは、回ごとのページ（/juku/home/kyotsu/[no]）。進み具合と、先生のチェックは、コースの名簿（/juku/course/meibo?c=kyotsu）。
// 中身は lib/juku/kyotsu-course.ts・kyotsu-plan.ts・kyotsu-teacher.ts。料金は書かない（/juku）。合格・成績は約束しない。試験の日にち・時間割・配点は書かない。

export const metadata: Metadata = {
  title: `${KYOTSU_NAME}のしおり｜塾・教室向け｜アオハルOS`,
  description: `大学入学共通テストにむけて、共通テストの形の模試・過去問・高校の単元の授業を、試験の日から逆算した全${KYOTSU_TOTAL}回にならべたコースの進め方。回ごとに、読むもの・解くもの・残るもの・先生カードをまとめています。`,
  robots: { index: false, follow: false },
};

const h2 = "m-0 text-[20px] font-black leading-snug";
const label = "m-0 text-[11.5px] font-black text-[#1533B8]";

/**
 * 先生カードの見本を出す回。全23回ぶんの先生カードは「コースのしくみ」の中身なので、
 * ここ（だれでも開けるページ）には見本だけを出し、全部は、鍵つきのコースの名簿（コースの席・無料お試し）で出す。
 */
const SAMPLE_CARDS = [2, 6, 16];

function TeacherDetails({ no }: { no: number }) {
  const c = SAMPLE_CARDS.includes(no) ? kyotsuCard(no) : null;
  if (!c) return null;
  return (
    <details className="mt-2 rounded-xl border border-[#15172B]/30 bg-[#FBF8EE] px-3 print:hidden">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[13.5px] font-black text-[#1533B8]">先生カードの見本を開く（チェック表・聞くこと・声かけ）</summary>
      <div className="pb-3">
        <TeacherCardView card={c} dont={KYOTSU_DONT} />
      </div>
    </details>
  );
}

export default function KyotsuCoursePage() {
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
          {KYOTSU_NAME}
          <span className="block text-[17px]">全{KYOTSU_TOTAL}回（試験の日から逆算）</span>
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3A3D55]">
          大学入学共通テストにむけて、「いまの点を知る → 落とした単元を直す → 本番の形で解く」の順に進めるコースです。共通テストの形の模試・過去問チャレンジ・直前チェック・高校の単元の授業を、全{KYOTSU_TOTAL}
          回にならべています。先生は、回ごとの「先生カード」のとおりに確かめます。回数と時間は目安です。
        </p>
        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <KeyLink href="/juku/course/meibo" query="c=kyotsu" className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#15172B] px-4 text-[14px] font-black text-white no-underline">
            コースの名簿（進み具合とチェック）→
          </KeyLink>
          <Link href="/juku/home/kyotsu" className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            生徒のページを見る
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>先生がすること（毎回、同じ4つ）</h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {[
            ["名簿を開く", "コースの名簿に、生徒ごとの「つぎの回」と、共通テストまであと何日、目安の日からのおくれが出ます。届いている模試の点と、単元模試の記録も出ます。"],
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
          試験の決まり（日にち・時間割・配点・要る科目・持ち物）を聞かれたら、答えを言わずに、大学入試センターの発表と、受ける大学の募集要項を、生徒と一緒に開きます。大学・学部ごとにちがい、年度ごとに変わるためです。
        </p>
        <p className="mt-2 rounded-xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-3 text-[13px] leading-relaxed">
          <b className="font-black">先生カードについて：</b>
          回ごとの先生カード（チェック表・聞くこと・つまずきと声かけ・次に直す1点）は、全{KYOTSU_TOTAL}回ぶんあります。このページには、見本として第{SAMPLE_CARDS.join("回・第")}
          回ぶんを、下の回の中に入れています。全部のカードと、生徒ごとのチェックの欄は、コースの名簿で開けます（「{SEATS.course.name}」の生徒さんと、無料お試しの教室）。
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">{KYOTSU_SCORE_NOTE}</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>進め方の型（3つ）</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
          コースの名簿で、生徒ごとに「共通テストの日（1日め）」を入れると、その生徒の回の並びと、回ごとの目安の日が決まります。進め方は、試験までの週の数から自動で決まります（17週以上＝じっくり・8〜16週＝標準・8週未満＝直前）。先生が、えらび直すこともできます。並びは、生徒のページにも出ます。順番は、生徒に合わせて入れかえてかまいません。
        </p>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
          {KYOTSU_TYPE_KEYS.map((k) => (
            <li key={k} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className="m-0 text-[15px] font-black">
                {KYOTSU_TYPES[k].name}
                <span className="ml-2 text-[12.5px] font-bold text-[#1533B8]">全{KYOTSU_TYPES[k].order.length}回</span>
              </p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{KYOTSU_TYPES[k].who}</p>
              <p className="m-0 mt-1 text-[12px] leading-relaxed text-[#5A5D75]">並び：第{KYOTSU_TYPES[k].order.join("・")}回</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">
          目安の日の決め方：試験の前の回は、きょうから「共通テストの前の日」までに、同じ間隔で並べます。試験のあとの回（自己採点と出願・個別試験へ）は、共通テストの日から1週間ごとに並べます。日付は、どれも目安です。共通テストの日にちは、大学入試センターの発表で確かめたものを入れてください。
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>1回分の進め方（60分の目安）</h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
          {KYOTSU_LESSON.map((x) => (
            <li key={x.title} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className={label}>{x.time}</p>
              <p className="m-0 text-[14.5px] font-black">{x.title}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{x.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">受ける科目は、生徒ごとにちがいます。模試と土台の回では、受ける科目だけを進めます（受けない科目は、とばします）。</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>全{KYOTSU_TOTAL}回（5つの段階）</h2>
        {KYOTSU_STAGES.map((st) => (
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
                      {s.groups
                        .map(kyotsuGroup)
                        .filter((g) => !!g)
                        .map((g) => `${g.label}（${g.units.length}単元）`)
                        .join("・")}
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
                  <Link href={kyotsuHref(s.no)} className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2 print:hidden">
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
            コースの名簿・先生カードの全部・試験の日からの逆算・先生のチェックは、「{SEATS.course.name}」の生徒さんと、無料お試しの教室で使えます。受験の学年の生徒さんだけを「{SEATS.course.name}」にする使い方もできます。できることは、
            <Link href={SEKI_HREF} className="font-black text-[#1533B8] underline underline-offset-2">
              {SEATS.course.name}で、できること
            </Link>
            に、料金は、
            <Link href="/juku" className="font-black text-[#1533B8] underline underline-offset-2">
              塾・教室向けのご案内
            </Link>
            にあります。
          </li>
          <li>試験の日にち・時間割・配点・要る科目は、このコースでは決めつけません。大学入試センターの発表と、受ける大学の募集要項で確かめてください。</li>
          <li>模試は、共通テストの形に寄せたオリジナルの問題です。過去問は、大学入試センターが公開している問題のページを開いて解きます。</li>
          <li>合格や、点が上がることを約束するものではありません。共通テストの自己採点から、合格の見こみを出すことはしません。大学別模試の結果に出る A〜E は、その型での得点率の目安で、合格の可能性を示すものではありません。</li>
          <li>アオハルOSは、教材と記録のしくみです。対面での指導は行っていません（指導は、教室の先生が行います）。</li>
        </ul>
        <Link href="/juku/course" className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← コースのしおりの一覧へ
        </Link>
      </section>
    </main>
  );
}
