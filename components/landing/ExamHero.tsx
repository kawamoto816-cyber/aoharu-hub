import { AfterWinter, UntilWinter } from "@/components/course/UntilWinter";
import { TrackedLink } from "@/components/TrackedLink";
import { TOKI_HOME } from "@/lib/course/toki";
import { COURSES, type CourseKind } from "@/lib/station/course-kinds";
import { coursesOnSale, examCountdown } from "@/lib/toc/scenes";

// 表紙（/）の、入試の直前（1月〜3月なかば）の主役（2026-12-28 じゅんさん OK の提案）。
//   共通テスト → 国公立2次・私大 → 高校入試 の順に、無料の1歩（模試で診断）への入口を並べる。売っている期間をすぎたコースは、日付で自動に消える。
// ここには値段を書かない（料金は、同じページの下の「料金」に場面で書いてある）。書くのは事実だけ（点や合否の約束はしない）。
// 総合型選抜・学校推薦型選抜の案内（いままでの最初の画面）は、このすぐ下に続く。

const paper =
  "bg-[#F7F6F1] [background-image:linear-gradient(#E4E2D8_1px,transparent_1px),linear-gradient(90deg,#E4E2D8_1px,transparent_1px)] [background-size:28px_28px]";
const mark = "bg-[linear-gradient(transparent_58%,#FFE45C_58%)]";

const ROW: Record<CourseKind, { who: string; name: string; sub: string }> = {
  kyotsu: { who: "高校3年生", name: "共通テスト", sub: "共通テスト模試（マーク式・オリジナル問題）で診断する" },
  daigaku: { who: "高校3年生", name: "国公立2次・私大", sub: "志望校の出題の形に寄せた模試で診断する" },
  koko: { who: "中学3年生", name: "公立高校入試", sub: "5教科の模試で診断する（入試の日を入れる）" },
  shikoko: { who: "中学3年生", name: "私立高校入試", sub: "国語・数学・英語（または5教科）の模試で診断する" },
};
const ORDER: CourseKind[] = ["kyotsu", "daigaku", "koko", "shikoko"];

export function ExamHero({ as = "h1" }: { /** 題の段。表紙の主役がほかにあるとき（2027-01-02 からの表紙：HomeTop.tsx）は h2（字も小さく、地は白） */ as?: "h1" | "h2" } = {}) {
  const H = as;
  const count = examCountdown();
  const on = coursesOnSale();
  // 共通テストは、試験の日をすぎたら入口から外す（コース自体は1月31日まで使える）
  const kinds = ORDER.filter((k) => on.includes(k) && (k !== "kyotsu" || count?.href === COURSES.kyotsu.href));
  if (!kinds.length) return null;
  return (
    <section id="nyushi" className={`${as === "h1" ? paper : "bg-white"} scroll-mt-20 border-b border-[#E4E2D8]`}>
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-x-14 gap-y-8 px-4 pb-14 pt-10 sm:px-6 sm:pt-[64px]">
        <div className="min-w-0 flex-[1_1_460px]">
          <p className="inline-block rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 py-1.5 text-[13px] font-bold">
            {count ? (
              <>
                {count.label} <b className="font-black text-[#1533B8]">あと{count.days}日</b>
              </>
            ) : (
              "高校入試・大学入試の直前です"
            )}
          </p>
          <H className={as === "h1" ? "mt-6 text-[28px] font-black leading-[1.35] tracking-tight sm:text-[42px] sm:leading-[1.25] xl:text-[50px]" : "mt-5 text-[min(6.4vw,25px)] font-black leading-[1.4] tracking-tight sm:text-[34px] sm:leading-[1.3] xl:text-[40px]"}>
            <span className="whitespace-nowrap">入試まで、あと何点。</span>
            <br />
            <span className={`${mark} whitespace-nowrap`}>模試で測って、</span>
            <wbr />
            <span className={`${mark} whitespace-nowrap`}>きょうやることを決める。</span>
          </H>
          <p className="mt-6 max-w-[34em] text-[15px] leading-[1.85] text-[#3A3D55] sm:text-lg">
            入試の形の模試（オリジナル問題）を解くと、目標まであと何点か・どの大問・どの単元かが、作戦表になります。入試の日までの計画も作れます。模試・授業・最初の1週間の計画は無料です（2週目からの伴走は有料）。
          </p>
          <p className="mt-3 text-[13px] text-[#5A5D73]">登録なしでも、模試を1回ためせます。点数は模試での目安で、本番の点数や合否を約束するものではありません。</p>
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <ul className="m-0 grid list-none gap-3 p-0">
            {kinds.map((k) => (
              <li key={k}>
                <TrackedLink
                  href={COURSES[k].href}
                  event="home_exam_click"
                  params={{ place: "hero", course: k }}
                  className="flex min-h-[72px] items-center gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[#15172B] no-underline shadow-[4px_4px_0_#15172B] hover:bg-[#FFFBE6]"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[12px] font-black text-[#1533B8]">
                      {ROW[k].who}
                      {count?.href === COURSES[k].href ? `・あと${count.days}日` : ""}
                    </span>
                    <span className="text-[19px] font-black leading-snug">{ROW[k].name}</span>
                    <span className="text-[12.5px] leading-snug text-[#3A3D55]">{ROW[k].sub}</span>
                  </span>
                  <span className="flex-none rounded-full bg-[#E7F6EC] px-2 py-0.5 text-[11px] font-black text-[#11643A]">無料</span>
                  <span aria-hidden="true" className="flex-none text-[18px] font-black">
                    →
                  </span>
                </TrackedLink>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] leading-[1.8] text-[#3A3D55]">
            診断・作戦表・最初の1週間の計画まで、無料です。2週目からの伴走の料金は
            <a href="#pricing" className="mx-0.5 font-bold text-[#1533B8] underline underline-offset-2">
              下の「料金」
            </a>
            に。保護者の方は
            <TrackedLink href="/parents" event="parents_cta_click" params={{ location: "lp_exam_hero" }} className="mx-0.5 font-bold text-[#1533B8] underline underline-offset-2">
              こちら
            </TrackedLink>
            。
          </p>
          {/* 上の帯が「試験まであと何日」のあいだ、冬期講習・学年末テスト対策への道は、ここに置く（2026-12-29。帯の切りかわりで、受験の学年ではない人の入口が消えないように）。
              最初の画面には値段を書かない決まりなので、「0円」「無料」とは書かない（行った先のページに書いてある） */}
          <UntilWinter>
            <p className="mt-2 text-[13px] leading-[1.8] text-[#3A3D55]">
              受験の学年ではない方は：
              <TrackedLink href={TOKI_HOME} event="home_exam_click" params={{ place: "toki" }} className="mx-0.5 font-bold text-[#1533B8] underline underline-offset-2">
                アオハル冬期講習（申込なしで、きょうから14日の時間割）→
              </TrackedLink>
            </p>
          </UntilWinter>
          <AfterWinter>
            <p className="mt-2 text-[13px] leading-[1.8] text-[#3A3D55]">
              受験の学年ではない方は：
              <TrackedLink href="/learn/gakunenmatsu" event="home_exam_click" params={{ place: "matsu" }} className="mx-0.5 font-bold text-[#1533B8] underline underline-offset-2">
                学年末テスト対策（小1〜中2。テストの前の日に終わる時間割）→
              </TrackedLink>
            </p>
          </AfterWinter>
        </div>
      </div>
    </section>
  );
}
