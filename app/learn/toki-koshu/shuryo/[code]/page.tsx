import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TokiCertShare } from "@/components/course/TokiCertShare";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { certHref, decodeCert, TOKI_HOME, TOKI_NAME } from "@/lib/course/toki";
import { FUYU_GRADES } from "@/lib/course/tokiGrades";
import { seasonOgImages } from "@/lib/season/og";

// /learn/toki-koshu/shuryo/<code>：修了証（2026-12-24）。中身はリンクの中にだけある（サーバーには保存しない）。
//   ?from=me … 本人。印刷と「家の人に送る」を出す　／　それ以外 … 送られた先（家の人）。声のかけ方を出す
// だれでも作れるリンクなので、成績の証明にはしない・検索には出さない。名前は印刷して手で書く。有料の案内は出さない。
export const metadata: Metadata = {
  title: `修了証｜${TOKI_NAME}`,
  description: "冬期講習の時間割を、さいごまでやりました。",
  robots: { index: false, follow: false },
  openGraph: { title: `修了証｜${TOKI_NAME}`, description: "冬期講習の時間割を、さいごまでやりました。", images: seasonOgImages("toki", TOKI_NAME) },
};
const jp = (d: string) => `${+d.slice(0, 4)}年${+d.slice(5, 7)}月${+d.slice(8)}日`;

export default async function Page({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ from?: string }> }) {
  const c = decodeCert(decodeURIComponent((await params).code));
  const g = c && FUYU_GRADES.find((x) => x.key === c.grade);
  const sets = g ? c.sets.map((id) => g.sets.find((s) => s.id === id)) : [];
  if (!c || !g || !sets.length || sets.some((s) => !s)) notFound();
  const mine = (await searchParams).from === "me";
  const next = "flex min-h-[52px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[15px] font-black leading-snug text-[#15172B] no-underline";
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { href: TOKI_HOME, label: TOKI_NAME }, { label: "修了証" }]}>
      <SeasonLand event={mine ? "toki_cert_mine" : "toki_cert_view"} />
      <section className="border-[3px] border-[#1533B8] bg-white p-1.5 print:mx-auto print:mt-[8mm] print:w-[180mm]">
        <div className="relative border-[1.5px] border-[#1533B8] px-5 pb-6 pt-8 text-center print:pb-[22mm] print:pt-[24mm]">
          <h1 className="m-0 text-[36px] font-black tracking-[0.35em] text-[#15172B] [text-indent:0.35em] print:text-[54px]">修了証</h1>
          <p className="mx-auto mb-0 mt-6 max-w-[290px] border-b-[1.5px] border-[#15172B] pb-1 text-right text-[18px] font-black print:mt-[16mm] print:max-w-[110mm] print:text-[24px]">さん</p>
          <p className="m-0 mt-6 text-[16px] font-bold leading-[2.1] print:mt-[14mm] print:text-[20px]">
            あなたは、{TOKI_NAME}
            <br />
            （{g.label}・{sets.map((s) => s!.label).join("・")}）の
            <br />
            時間割を、さいごまでやりとげました。
          </p>
          <p className="m-0 mt-4 text-[14px] font-bold leading-relaxed text-[#3A3D55] print:mt-[10mm] print:text-[16px]">
            {c.units > 0 && <>学んだ単元　{c.units}<br /></>}
            {jp(c.start)}{c.end !== c.start && ` 〜 ${jp(c.end)}`}
          </p>
          <p className="m-0 mt-7 text-[15px] font-black print:mt-[18mm] print:text-[18px]">アオハルラーン</p>
          <span aria-hidden="true" className="absolute bottom-5 right-4 flex h-[62px] w-[62px] rotate-[-9deg] items-center justify-center rounded-full border-[3px] border-[#D9341F] text-[17px] font-black text-[#D9341F] print:bottom-[20mm] print:right-[16mm] print:h-[26mm] print:w-[26mm] print:text-[24px]">
            修了
          </span>
        </div>
      </section>
      <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#3A3D55] print:hidden">本人が自分で進めた記録です。成績の証明ではありません。名前は、印刷してから手で書きます。</p>

      <div className="print:hidden">
        {mine ? (
          <section className="mt-5">
            <h2 className="m-0 text-[19px] font-black">おうちの人に、見せよう</h2>
            <TokiCertShare path={certHref(c)} />
            <h2 className="m-0 mt-8 text-[17px] font-black">3学期のはじめに</h2>
            <div className="mt-2 grid gap-2">
              <Link href="/guide/fuyuyasumi-ake-test" className={next}><span>冬休み明けのテストの前にやること</span><span aria-hidden="true">→</span></Link>
              <Link href="/learn/sengen" className={next}><span>2027年の宣言カードを作る</span><span aria-hidden="true">→</span></Link>
              <Link href={TOKI_HOME} className={next}><span>ほかのコースも、やってみる</span><span aria-hidden="true">→</span></Link>
            </div>
          </section>
        ) : (
          <section className="mt-6">
            <h2 className="m-0 text-[19px] font-black">おうちの方へ</h2>
            <p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-[#3A3D55]">
              お子さんが、冬期講習の時間割を自分でさいごまで進めて、この修了証を送りました。よかったら、点数より先に「続けたこと」に声をかけてあげてください。
            </p>
            <p className="m-0 mt-4 text-[14px] font-black text-[#1533B8]">声のかけ方（3つの例）</p>
            <ol className="m-0 mt-1.5 grid list-decimal gap-1 pl-5 text-[14.5px] leading-relaxed">
              <li>「さいごまで、続けたんだね」</li>
              <li>「いちばんおもしろかったのは、どの単元？」</li>
              <li>「1つ、わたしに教えて」</li>
            </ol>
            <Link href={TOKI_HOME} className={`${next} mt-5 !bg-[#FFE45C]`}>
              <span>{TOKI_NAME}（0円・申込なし）を見る</span>
              <span aria-hidden="true">→</span>
            </Link>
          </section>
        )}
      </div>
    </LearnShell>
  );
}
