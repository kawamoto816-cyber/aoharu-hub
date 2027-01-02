import type { Metadata } from "next";
import Link from "next/link";
import { JukuNav, KeyLink } from "@/components/juku/JukuNav";
import { COURSE_NAME, COURSE_TOTAL, KYOKA_STEPS, SOGO_STAGES, SOGO_TOTAL } from "@/lib/juku/course";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { KOKO_NAME, KOKO_STAGES, KOKO_TOTAL } from "@/lib/juku/koko-course";
import { KYOTSU_NAME, KYOTSU_STAGES, KYOTSU_TOTAL } from "@/lib/juku/kyotsu-course";
import { SEATS } from "@/lib/team-pass/pricing";

// /juku/course：塾・教室の「コースのしおり」の入口（2026-12-25）。
// 塾のメニューにそのまま載せられるように、進め方・先生が見ること・保護者への案内のひな形までを1か所に置く。
// 料金は書かない（/juku）。お試し中・契約中の先生に、先生用のページから案内する。
// 2027-01-02：「コースの席」で何ができるか（/juku/course/seki）と、資料の一覧（/juku/shiryo）への入口を足した。

export const metadata: Metadata = {
  title: "コースのしおり｜塾・教室向け｜アオハルOS",
  description: `塾・教室のコースとしてそのまま使える進め方。${COURSE_NAME}（幹${SOGO_TOTAL}回＋枝${COURSE_TOTAL - SOGO_TOTAL}回）・${KOKO_NAME}（全${KOKO_TOTAL}回）・${KYOTSU_NAME}（全${KYOTSU_TOTAL}回）と、教科の個別指導コース。先生向けチュートリアルと、保護者へのご案内のひな形つき。`,
  robots: { index: false, follow: false },
};

const PDFS: { t: string; d: string; f: string }[] = [
  { t: "先生向けチュートリアル ① 教科学習編", d: "生徒の画面と先生の画面の見方を、1枚に。", f: "aoharu-os-tutorial-kyoka" },
  { t: "先生向けチュートリアル ② 総合型選抜編", d: "4つの段階と11のAI、先生の15分の使い方を、1枚に。", f: "aoharu-os-tutorial-sogo" },
  { t: "総合型選抜・推薦対策コースのしおり（幹の25回）", d: "回ごとの進め方・生徒の進み表・保護者へのご案内のひな形（5ページ）。枝の10回と先生カードは、画面のしおりにあります。", f: "aoharu-os-course-sogo" },
  { t: "教科の個別指導コースのしおり", d: "6つのステップ・学習計画表・保護者へのご案内のひな形（3ページ）。", f: "aoharu-os-course-kyoka" },
  { t: "お試しの30日：週ごとの進め方", d: "30日のお試しを、準備と4つの週に分けた進め方（1枚）。", f: "aoharu-os-otameshi-30" },
];

export default function JukuCoursePage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-8">
        <JukuNav here="course" />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室の先生へ</p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">コースのしおり</h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3A3D55]">
          アオハルOSを、塾・教室のコースとしてそのまま使うための進め方です。回ごとにすること、先生が見ること、保護者へのご案内のひな形までをまとめています。回数や名前は、教室に合わせて変えてお使いください。
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link href="/juku/course/sogo" className="flex flex-col rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4 text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8]">
            <span className="text-[12px] font-black text-[#1533B8]">高校生（総合型選抜・学校推薦型選抜）</span>
            <span className="mt-1 text-[19px] font-black leading-snug">
              {COURSE_NAME}　幹{SOGO_TOTAL}回＋枝{COURSE_TOTAL - SOGO_TOTAL}回
            </span>
            <span className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
              {SOGO_STAGES.map((s) => s.name).join(" → ")}。11のAIとカードを、回ごとにならべています。入試方式に合わせて、推薦・活動・直前の枝を足します。回ごとに、先生カード（チェック表・聞くこと）がつきます。
            </span>
            <span className="mt-auto pt-3 text-[13.5px] font-black">開く →</span>
          </Link>
          <Link href="/juku/course/koko" className="flex flex-col rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4 text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8]">
            <span className="text-[12px] font-black text-[#1533B8]">中学3年生（公立高校入試）</span>
            <span className="mt-1 text-[19px] font-black leading-snug">
              {KOKO_NAME}　全{KOKO_TOTAL}回
            </span>
            <span className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
              {KOKO_STAGES.map((st) => st.name).join(" → ")}。5教科の模試・県の型の模試・過去問・単元の授業を、入試の日から逆算してならべています。回ごとに、先生カードがあります。
            </span>
            <span className="mt-auto pt-3 text-[13.5px] font-black">開く →</span>
          </Link>
          <Link href="/juku/course/kyotsu" className="flex flex-col rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4 text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8]">
            <span className="text-[12px] font-black text-[#1533B8]">高校生（大学入学共通テスト）</span>
            <span className="mt-1 text-[19px] font-black leading-snug">
              {KYOTSU_NAME}　全{KYOTSU_TOTAL}回
            </span>
            <span className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
              {KYOTSU_STAGES.map((st) => st.name).join(" → ")}。共通テストの形の模試・過去問・高校の単元の授業を、試験の日から逆算してならべています。回ごとに、先生カードがあります。
            </span>
            <span className="mt-auto pt-3 text-[13.5px] font-black">開く →</span>
          </Link>
          <Link href="/juku/course/kyoka" className="flex flex-col rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4 text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8]">
            <span className="text-[12px] font-black text-[#1533B8]">小学生・中学生・高校生（5教科）</span>
            <span className="mt-1 text-[19px] font-black leading-snug">教科の個別指導コース</span>
            <span className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
              ひとりずつの計画で進める、{KYOKA_STEPS.length}つのステップ。一斉の授業をしない教室に合わせた進め方です。
            </span>
            <span className="mt-auto pt-3 text-[13.5px] font-black">開く →</span>
          </Link>
        </div>
        {/* 「コースの席」で、できること（名簿・先生カード・逆算）への入口 */}
        <div className="mt-3 rounded-2xl border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
          <h2 className="m-0 text-[16px] font-black leading-snug">名簿・先生カード・逆算まで使うなら、「{SEATS.course.name}」</h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
            しおりは、どなたでも読めます。コースの名簿（生徒ごとのつぎの回・目安の日）、回ごとの先生カードの全部、出願の締切・入試の日からの逆算、先生のチェック、保護者の方にわたす1枚は、{SEATS.course.name}で使えます。
          </p>
          <p className="m-0 flex flex-wrap gap-x-5">
            <Link href={SEKI_HREF} className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
              {SEATS.course.name}で、できること（画面の見本つき）
            </Link>
            <KeyLink href="/juku/course/meibo" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
              コースの名簿（先生用）
            </KeyLink>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
          <h2 className="m-0 text-[17px] font-black leading-snug">生徒さんには、「生徒のページ」を配ります</h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
            生徒さんが開くのは、先生用のしおりではなく、生徒のページです。総合型選抜・推薦対策コースのつぎの回、教科の単元、よく使うAIを、1か所から開けます。料金や先生用のメニューは出ません。
          </p>
          <p className="m-0 mt-2 select-all break-all rounded-lg border border-[#15172B]/30 bg-white px-3 py-2 font-mono text-[13px]">https://app.bluespring.co.jp/juku/home</p>
          <p className="m-0 mt-1 flex flex-wrap gap-x-5">
            <Link href="/juku/home" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
              生徒のページを見る
            </Link>
            <Link href="/juku/home/sogo/1" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
              回ごとのページの例（第1回）
            </Link>
          </p>
        </div>
      </section>

      <section id="shiryo" className="mx-auto max-w-3xl scroll-mt-4 px-4 pb-14">
        <h2 className="m-0 text-[20px] font-black leading-snug">印刷して使える資料（PDF）</h2>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {PDFS.map((x) => (
            <li key={x.f}>
              <a
                href={`/docs/${x.f}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[#15172B] no-underline"
              >
                <span>
                  <b className="block text-[15px]">{x.t}</b>
                  <span className="text-[12.5px] leading-relaxed text-[#3A3D55]">{x.d}</span>
                </span>
                <span aria-hidden="true" className="font-black text-[#1533B8]">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Link href={SHIRYO_HREF} className="mt-3 flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-center text-[14px] font-black text-[#1533B8] no-underline">
          ほかの資料も見る（ご案内・スライド・チラシ・配るもの）→ 資料・しおりの一覧
        </Link>
        <p className="mt-4 text-[12.5px] leading-relaxed text-[#5A5D73]">
          資料は、授業や保護者へのご案内のために、印刷・配布していただけます。料金は
          <Link href="/juku/mitsumori" className="font-bold text-[#1533B8] underline underline-offset-2">
            お見積もり
          </Link>
          と
          <Link href="/juku#ryokin" className="font-bold text-[#1533B8] underline underline-offset-2">
            塾・教室向けのご案内
          </Link>
          をご覧ください。
        </p>
      </section>
    </main>
  );
}
