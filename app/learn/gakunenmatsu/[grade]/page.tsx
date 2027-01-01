import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TokiStart } from "@/components/course/TokiStart";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { PrintButton } from "@/components/station/PrintButton";
import { getMatsu, MATSU_GRADES, MATSU_HOME, matsuHref, matsuPrintHref } from "@/lib/course/matsu";
import { tokiPlan } from "@/lib/course/toki";
import { courseUnits } from "@/lib/course/tokiGrades";
import { gakunenTestHref } from "@/lib/gakunen";
import { GAKUNENMATSU_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { KeepHow } from "@/components/plus/KeepHow";
import { KeepNote } from "@/components/plus/KeepNote";
import { keepStatic } from "@/lib/plus/keep-note";
import { TOC_LIVE } from "@/lib/toc/flags";

// /learn/gakunenmatsu/<学年>：学年別の学年末テスト対策（2026-12-25）。コースを1回おすと、14日の時間割が始まる。
const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return MATSU_GRADES.map((m) => ({ grade: m.g.key }));
}
export const dynamicParams = false;

type P = { params: Promise<{ grade: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = getMatsu((await params).grade);
  if (!m) return {};
  const url = `${SITE}${matsuHref(m.g.key)}`;
  const chu = m.g.key.startsWith("chu");
  const title = chu
    ? `${m.g.label} 学年末テスト対策｜3学期の単元と1年ぶんの数学・英語を14日で（プリント・無料）｜アオハルラーン`
    : `${m.g.long}のまとめ｜3学期の単元と1年ぶんの算数・国語を14日で（プリント・無料）｜アオハルラーン`;
  const description = `${m.g.long}の${chu ? "学年末テスト" : "学年のまとめ"}に。3学期に習う目安の単元や、教科の1年ぶんを、14日の時間割で復習します。図解の授業・対策プリント・たしかめテストつき。${keepStatic(TOC_LIVE.plusRoom, "無料・登録なし。", "授業・プリント・テストは、無料・登録なしで使えます。")}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url }, robots: seasonRobots(GAKUNENMATSU_PUBLIC) };
}

export default async function Page({ params }: P) {
  const m = getMatsu((await params).grade);
  if (!m) notFound();
  const { g } = m;
  const k = g.kids;
  const r = (kid: string, std: string) => <Rich text={k ? kid : std} />;
  const url = `${SITE}${matsuHref(g.key)}`;
  const plan = tokiPlan(courseUnits(g.fuyu, m.sample), "2026-01-01");
  const link = "flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline";
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: MATSU_HOME, label: "学年末テスト対策" }, { label: g.label }]}>
      <SeasonLand event="matsu_grade_view" id={g.key} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">{r("学年末《がくねんまつ》の まとめ", "学年末テスト対策")}</p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-tight">{r(`${g.label}の まとめを、14日《か》で`, `${g.label}の学年末テスト対策`)}</h1>
        <p className="m-0 mt-3 text-[15px] leading-[1.9] text-[#3A3D55]">
          {r(
            "テストの 日《ひ》を 入《い》れて コースを おすと、その 前《まえ》の 日《ひ》に おわる 時間割《じかんわり》が できます。入《い》れなければ、きょうから 14日《か》です。1コマは「図解《ずかい》で 読《よ》む → 3問《もん》で ためす」。10〜15分《ふん》くらいが めやすです。",
            "テストの日を入れてコースをおすと、その前の日に終わる時間割ができます。入れなければ、きょうから14日です。1コマは「図解で読む → 3問でためす」。10〜15分くらいが目安です。",
          )}
        </p>
        <h2 className="m-0 mt-6 text-[19px] font-black">{r("コースを えらんで 始《はじ》める", "コースをえらんで始める")}</h2>
        <TokiStart courses={m.courses} gradeKey={g.key} kids={k} exam printHref={matsuPrintHref(g.key)} />
        <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#3A3D55]">
          {r(
            "「3学期《がっき》の 単元《たんげん》」は めやすです。学校《がっこう》や 教科書《きょうかしょ》で 順番《じゅんばん》が ちがいます。",
            "「3学期の単元」は目安です。学校や教科書で順番がちがうので、範囲表が出たら、それに合わせてください。",
          )}
        </p>
        {/* 時間割とスタンプの残り方（公開のあとは、人によって文が変わる。2月1日から、プラスルームでない人は「その日かぎり」） */}
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">
          <KeepNote what="時間割とスタンプ" before="時間割とスタンプは、この端末のブラウザにだけ保存されます" k="aoharu_fuyu_v1" />
          <KeepHow />
        </p>
      </div>

      <section aria-labelledby="jikanwari-h" className="relative mt-8 print:mt-0">
        <QrCode url={url} size={68} label="このページの QR コード" className="absolute right-0 top-0 hidden print:block" />
        <p className="m-0 hidden text-[11px] font-black print:block">アオハルラーン　学年末テスト対策　（　　）月（　　）日から　　名前（　　　　　　　　　　　）</p>
        <h2 id="jikanwari-h" className="m-0 text-[19px] font-black print:mt-1">
          <span className="hidden print:inline">{g.label}　</span>
          {r("時間割《じかんわり》の 例《れい》", "時間割の例")}（{m.sample.name.replace("コース", "")}）
        </h2>
        <table className="mt-3 w-full border-collapse bg-white text-[14px] print:text-[11.5px]">
          <thead>
            <tr className="bg-[#15172B] text-white print:bg-white print:text-[#15172B]">
              <th scope="col" className="w-[3.4em] border border-[#15172B] px-2 py-1.5 text-left font-black">日</th>
              <th scope="col" className="border border-[#15172B] px-2.5 py-1.5 text-left font-black">やること</th>
              <th scope="col" className="hidden w-[12%] border border-[#15172B] px-2 py-1.5 text-center font-black print:table-cell">できた</th>
            </tr>
          </thead>
          <tbody>
            {plan.map((d) => (
              <tr key={d.day} className={d.steps[0].kind === "test" ? "bg-[#FFFBE6] print:bg-white" : ""}>
                <td className="border border-[#15172B] px-2 py-1.5 align-top font-black text-[#1533B8]">{d.day}</td>
                <td className="border border-[#15172B] px-2.5 py-1.5 leading-relaxed">
                  {d.steps.map((s) => (
                    <div key={s.id}>
                      {s.kyoka && <span className="mr-1.5 text-[12px] font-black text-[#1533B8] print:text-[10.5px]">{s.kyoka}</span>}
                      {s.unit ? (
                        <Link href={s.kind === "sheet" ? `/learn/worksheet/${s.unit}` : `/learn/lecture/${s.unit}`} className="font-bold text-[#15172B] underline decoration-[#C9C6B4] underline-offset-4 print:no-underline">
                          {s.name}
                        </Link>
                      ) : (
                        <b>{s.name}</b>
                      )}
                      {s.kind === "sheet" && "（プリント）"}
                      {s.kind === "teach" && "（ハルに教える）"}
                    </div>
                  ))}
                </td>
                <td className="hidden border border-[#15172B] text-center text-[18px] leading-none print:table-cell">○</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3 print:hidden">
          <PrintButton event="matsu_print" id={g.key} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B]" />
        </div>
      </section>

      <div className="print:hidden">
        <h2 className="m-0 mt-9 text-[17px] font-black">{r("あわせて 使《つか》える ページ", "あわせて使えるページ")}</h2>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0">
          {[
            { href: matsuPrintHref(g.key), label: k ? "まとめの プリントセット（表紙《ひょうし》・答《こた》えつき）" : "対策プリントセット（表紙・答えつきで1回で印刷）" },
            { href: gakunenTestHref(g.key), label: k ? "学年《がくねん》の まとめテスト" : "5教科まとめテスト" },
            { href: "/learn/test-maker", label: k ? "範囲《はんい》テストメーカー" : "範囲テストメーカー（範囲表の単元で確認テストを作る）" },
          ].map((x) => (
            <li key={x.href}>
              <Link href={x.href} className={link}>
                <span><Rich text={x.label} /></span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-6 rounded-[14px] bg-[#EEF1FD] px-4 py-3 text-[13.5px] leading-relaxed">
          <b>おうちの方へ：</b>1日10〜15分くらいです。点数より先に、「きょうは何を思い出した？」と聞いて、1つ説明してもらうと、わかっている所と、まだの所が見えてきます。
        </p>
        <nav aria-label="ほかの学年" className="mt-6 flex flex-wrap gap-2">
          {MATSU_GRADES.filter((x) => x.g.key !== g.key).map((x) => (
            <Link key={x.g.key} href={matsuHref(x.g.key)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
              {x.g.label}
            </Link>
          ))}
        </nav>
      </div>
    </LearnShell>
  );
}
