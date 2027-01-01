import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TokiStart } from "@/components/course/TokiStart";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { ClassroomShare } from "@/components/season/ClassroomShare";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { PrintButton } from "@/components/station/PrintButton";
import { shukudaiHref, TOKI_HOME, TOKI_NAME, TOKI_PLAN, tokiHref, tokiPlan } from "@/lib/course/toki";
import { courseUnits, getToki, TOKI_GRADES } from "@/lib/course/tokiGrades";
import { gakunenTestHref } from "@/lib/gakunen";
import { lectureUnitInfo } from "@/lib/lecture";
import { needsOf } from "@/lib/sakanobori";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { seasonOgImages } from "@/lib/season/og";
import { KeepNote } from "@/components/plus/KeepNote";
import { keepByDay } from "@/lib/plus/keep-note";
import { TOC_LIVE } from "@/lib/toc/flags";

// /learn/toki-koshu/<学年>：学年別の冬期講習（2026-12-24）。小1〜中3と高校の10枚。
// コースのボタン（1回おすだけで始まる）、時間割の例（印刷して配れる）、さかのぼりの例。新しい事実は足さない。
const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return TOKI_GRADES.map((g) => ({ grade: g.key }));
}
export const dynamicParams = false;
// 説明文の「申込も登録もいりません」は、2027年2月1日の朝4時から自動で切りかわる（入口のページと同じ。1時間ごとに作り直す）
export const revalidate = 3600;

type P = { params: Promise<{ grade: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = getToki((await params).grade);
  if (!g) return {};
  const url = `${SITE}${tokiHref(g.key)}`;
  const ko = g.key === "ko";
  const title = `${ko ? "高校生" : g.label}の冬期講習（0円・申込なし）｜14日の時間割・プリント・たしかめテスト｜アオハルラーン`;
  const subj = ko ? "英文法・数学・古文などの科目" : g.key[3] === "1" && g.kids || g.key === "sho2" ? "国語・算数" : g.kids ? "国語・算数・理科・社会・英語" : "国語・数学・英語・理科・社会";
  const description = `${g.long}の冬期講習を、家で、0円で。${subj}${ko ? "をえらんで" : "の、12月までに習う目安の単元を"}、14日の時間割で復習します。図解の授業・プリント・たしかめテスト・修了証つき。${keepByDay({ live: TOC_LIVE.plusRoom, now: Date.now(), key: "aoharu_fuyu_v1", before: "申込も登録もいりません。", after: "申込はいりません。登録しなくても始められます。" })}時間割は印刷できます。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("toki", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: P) {
  const g = getToki((await params).grade);
  if (!g) notFound();
  const k = g.kids;
  const ko = g.key === "ko";
  const r = (kid: string, std: string) => <Rich text={k ? kid : std} />;
  const url = `${SITE}${tokiHref(g.key)}`;
  const units = courseUnits(g.fuyu, g.sample);
  const plan = tokiPlan(units, "2026-01-01");
  const label = g.sample.name.replace("コース", "");
  // さかのぼりの例：この時間割の単元のうち、前の学年の単元がもとになっているもの
  const saka = units
    .map((u) => ({ u, need: needsOf(u.id).map((n) => ({ n, info: lectureUnitInfo(n.unit) })).find((x) => x.info && x.info.group !== lectureUnitInfo(u.id)?.group) }))
    .filter((x) => x.need)
    .slice(0, 4);
  const link = "flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline";
  const more = ko
    ? [
        { href: "/learn/kyotsu-chokuzen", label: "共通テストの直前チェック（科目別の要点）" },
        { href: "/learn/kyotsu-moshi", label: "共通テスト模試（無料・マーク式）" },
        { href: "/guide/niji-shoronbun-mensetsu-menu", label: "共通テスト後の小論文・面接 練習メニュー" },
      ]
    : [
        { href: gakunenTestHref(g.key), label: k ? "はじめに 力《ちから》だめし：学年《がくねん》の まとめテスト" : "はじめに力だめし：5教科まとめテスト" },
        ...(g.key === "chu3"
          ? [
              { href: "/learn/nyushi-matome", label: "高校入試の総まとめ（中学3年間・5教科）" },
              { href: "/learn/koko-guide", label: "公立高校入試の県別ガイド（日程・教科・配点）" },
            ]
          : []),
        ...(g.key === "sho6" ? [{ href: "/learn/gakunen/chu1", label: "中学《ちゅうがく》1年生《ねんせい》の 単元《たんげん》を 先《さき》に 見《み》る" }] : []),
      ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: TOKI_NAME, item: `${SITE}${TOKI_HOME}` },
      { "@type": "ListItem", position: 3, name: `${ko ? "高校生" : g.label}の冬期講習`, item: url },
    ],
  };
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: TOKI_HOME, label: TOKI_NAME }, { label: ko ? "高校生" : g.label }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="toki_grade_view" id={g.key} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">{TOKI_NAME}</p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-tight">{r(`${g.label}の 冬期講習《とうきこうしゅう》`, `${ko ? "高校生" : g.label}の冬期講習`)}</h1>
        <p className="m-0 mt-2 inline-block rounded-full border-[1.5px] border-[#15172B] bg-white px-3 py-1 text-[13px] font-black">{r("0円《えん》・申込《もうしこみ》なし・いつでも 始《はじ》められる", "0円・申込なし・いつでも始められる")}</p>
        <p className="m-0 mt-3 text-[15px] leading-[1.9] text-[#3A3D55]">
          {ko
            ? r("", "科目のコースをおすと、きょうから14日の時間割ができます。1コマは「図解で読む → 3問でためす」。10〜15分くらいが目安です。")
            : r(
                "コースを おすと、きょうから 14日《にち》の 時間割《じかんわり》が できます。1コマは「図解《ずかい》で 読《よ》む → 3問《もん》で ためす」。10〜15分《ぷん》くらいが めやすです。",
                "コースをおすと、きょうから14日の時間割ができます。1コマは「図解で読む → 3問でためす」。10〜15分くらいが目安です。",
              )}
        </p>

        <h2 className="m-0 mt-6 text-[19px] font-black">{r("コースを えらんで 始《はじ》める", "コースをえらんで始める")}</h2>
        <TokiStart courses={g.courses} gradeKey={g.key} kids={k} />
        <details id="mikka" className="mt-4 scroll-mt-4 rounded-[16px] border-[1.5px] border-dashed border-[#15172B] bg-white px-4 py-3">
          <summary className="min-h-[32px] cursor-pointer text-[15px] font-black">{r("冬休《ふゆやす》みが のこり 少《すく》ない人《ひと》へ：3日《か》コース", "冬休みが残り少ない人へ：3日コース")}</summary>
          <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
            {ko
              ? "科目のさいごのほうの単元だけを、2日で読んで、3日目にたしかめます。"
              : r("2学期《がっき》の おわりごろの 単元《たんげん》だけを、2日で 読《よ》んで、3日目《め》に たしかめます。", "2学期の終わりごろに習う目安の単元だけを、2日で読んで、3日目にたしかめます。")}
          </p>
          <TokiStart courses={g.short} gradeKey={g.key} kids={k} />
        </details>
        <Link href={`${TOKI_PLAN}?g=${g.fuyu.key}`} className="mt-3 inline-flex min-h-[44px] items-center text-[13.5px] font-bold text-[#1533B8] underline underline-offset-2">
          {r("ほかの 教科《きょうか》や、習《なら》った 所《ところ》までで 作《つく》る →", ko ? "ほかの科目からえらぶ →" : "ほかの教科や、習った所までで作る →")}
        </Link>
      </div>

      {/* 時間割の例。印刷すると、この表と出席らんだけが1枚になる */}
      <section aria-labelledby="jikanwari-h" className="relative mt-8 print:mt-0">
        <QrCode url={url} size={68} label="このページの QR コード" className="absolute right-0 top-0 hidden print:block" />
        <p className="m-0 hidden text-[11px] font-black print:block">アオハルラーン　{TOKI_NAME}　（　　）月（　　）日から　　名前（　　　　　　　　　　　）</p>
        <h2 id="jikanwari-h" className="m-0 text-[19px] font-black print:mt-1">
          <span className="hidden print:inline">{ko ? "高校生" : g.label}　</span>
          {r("時間割《じかんわり》の 例《れい》", "時間割の例")}（{label}）
        </h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55] print:text-[10.5px]">
          {ko ? "科目の全単元を14日に分けた例です。" : r("12月《がつ》までに 習《なら》う めやすです。学校《がっこう》や 教科書《きょうかしょ》で 順番《じゅんばん》が ちがいます。", "12月までに習う目安です。学校や教科書で順番がちがいます。")}
        </p>
        <table className="mt-3 w-full border-collapse bg-white text-[14px] print:text-[11.5px]">
          <thead>
            <tr className="bg-[#15172B] text-white print:bg-white print:text-[#15172B]">
              <th scope="col" className="w-[3.4em] border border-[#15172B] px-2 py-1.5 text-left font-black">日</th>
              <th scope="col" className="border border-[#15172B] px-2.5 py-1.5 text-left font-black">{r("やること", "やること")}</th>
              <th scope="col" className="hidden w-[12%] border border-[#15172B] px-2 py-1.5 text-center font-black print:table-cell">出席</th>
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
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 print:hidden">
          <PrintButton event="toki_print" id={g.key} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B]" />
          <ClassroomShare path={tokiHref(g.key)} place="toki" />
          <Link href={shukudaiHref(g.key)} className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">先生へ：この学年の宿題セットを印刷する</Link>
        </div>
      </section>

      <div className="print:hidden">
        {saka.length > 0 && (
          <section aria-labelledby="saka-h" className="mt-9">
            <h2 id="saka-h" className="m-0 text-[19px] font-black">{r("まちがえたら、前《まえ》の 学年《がくねん》まで もどれます", "まちがえたら、前の学年までもどれます")}</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              {r("たしかめテストで「まだ」だった 単元《たんげん》は、もとに なる 単元へ もどって やり直《なお》せます。たとえば、こう もどります。", "たしかめテストで「まだ」だった単元は、もとになる単元へもどってやり直せます。たとえば、こうもどります。")}
            </p>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0">
              {saka.map(({ u, need }) => (
                <li key={u.id} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-3">
                  <p className="m-0 text-[14.5px] font-black leading-relaxed">
                    {u.name}
                    <span aria-label="から" className="mx-2 text-[#D9341F]">←</span>
                    <Link href={`/learn/lecture/${need!.n.unit}`} className="text-[#1533B8] underline underline-offset-2">
                      {need!.info!.group}　{need!.info!.name}
                    </Link>
                  </p>
                  <p className="m-0 mt-0.5 text-[13px] leading-relaxed text-[#3A3D55]">{need!.n.why}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="more-h" className="mt-9">
          <h2 id="more-h" className="m-0 text-[17px] font-black">{r("あわせて 使《つか》える ページ", "あわせて使えるページ")}</h2>
          <ul className="m-0 mt-2 grid list-none gap-2 p-0">
            {more.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className={link}>
                  <span><Rich text={x.label} /></span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="m-0 mt-6 text-[12.5px] leading-relaxed text-[#3A3D55]">
          図解で読む授業です。先生のライブ授業や、先生への質問はありません。<KeepNote what="時間割とスタンプ" before="講習で使うものはすべて無料で、時間割とスタンプはこの端末にだけ保存されます" lead="講習で使うものは、すべて無料です。" base="時間割とスタンプは、この端末にだけ保存されます" k="aoharu_fuyu_v1" />くわしくは
          <Link href={TOKI_HOME} className="font-bold text-[#1533B8] underline underline-offset-2">募集要項</Link>へ。
        </p>
        <div className="mt-4">
          <SendRow path={tokiHref(g.key)} text={`${ko ? "高校生" : g.label}の冬期講習（0円・申込なし・14日の時間割）`} place="toki" kids={k} />
        </div>
        <nav aria-label="ほかの学年" className="mt-6 flex flex-wrap gap-2">
          {TOKI_GRADES.filter((x) => x.key !== g.key).map((x) => (
            <Link key={x.key} href={tokiHref(x.key)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
              {x.label}
            </Link>
          ))}
        </nav>
      </div>
    </LearnShell>
  );
}
