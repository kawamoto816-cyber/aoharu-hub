import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich, plain } from "@/components/lecture/Rich";
import { ReportShare, ReportViewPing } from "@/components/report/ReportShare";
import { LECTURES, getLecture, lectureHref, lectureUnitInfo } from "@/lib/lecture";
import { decodeReport, REPORT_HOME, type ReportItem } from "@/lib/report/card";
import { jishuLive } from "@/lib/station/brand";
import { paidWatch } from "@/lib/station/paid";

// /report/<data>：成果カード（2026-12-16 戦略キュー S20〜S22）。
// 単元ページの「家の人に見せるカードを作る」から来る。中身はリンクの中（data）にだけあり、サーバーには保存しない。
// 名前・学校・メールなどの個人の情報は入らない。書くのは事実と数だけ（評価や指導の言葉は入れない）。
//   ?from=me … 作った本人が開いたとき。送るボタン（LINE・コピー）を出す。保護者向けの案内は出さない
//   それ以外  … 送られた先（家の人）が開いたとき。「保護者の方へ」（よくあるまちがい・つぎにやること・アオハルラーンの説明）を出す
// 有料のサービスの案内は、保護者の方への部分にだけ出す（生徒あての画面には出さない）。検索には出さない。

export const metadata: Metadata = {
  title: "きょうの成果｜学習の記録｜アオハルラーン",
  description: "アオハルラーンで学んだ単元と、問いにできた数の記録です。",
  robots: { index: false, follow: false },
};

const jpDate = (d: string) => `${Number(d.slice(0, 4))}年${Number(d.slice(5, 7))}月${Number(d.slice(8, 10))}日`;
const mark = (ok: boolean, no = "✕") => (ok ? "○" : no);

export default async function Page({ params, searchParams }: { params: Promise<{ data: string }>; searchParams: Promise<{ from?: string }> }) {
  const { data } = await params;
  const { from } = await searchParams;
  const card = decodeReport(data);
  // 単元がいまの教材にあるものだけ出す（リンクは だれでも作れるので、ない単元は出さない）
  const rows = (card?.items ?? [])
    .map((it) => ({ it, lec: getLecture(it.unit), info: lectureUnitInfo(it.unit) }))
    .filter((r): r is { it: ReportItem; lec: NonNullable<ReturnType<typeof getLecture>>; info: NonNullable<ReturnType<typeof lectureUnitInfo>> } => !!r.lec && !!r.info);
  const crumbs = [{ href: "/learn", label: "まなぶ" }, { label: "きょうの成果" }];

  if (!card || rows.length === 0) {
    return (
      <LearnShell narrow crumbs={crumbs}>
        <h1 className="m-0 text-[24px] font-black leading-tight">このカードは開けません</h1>
        <p className="m-0 mt-3 text-[15px] leading-[1.85]">リンクが途中で切れているか、形がちがうようです。送った人に、もう一度送ってもらってください。</p>
        <Link href="/learn" className="mt-5 inline-flex min-h-[48px] items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[15px] font-black text-[#15172B] no-underline">
          アオハルラーンを見る →
        </Link>
      </LearnShell>
    );
  }

  const mine = from === "me";
  const hasChu = rows.some((r) => r.it.unit.startsWith("j-"));
  const hasKo = rows.some((r) => r.it.unit.startsWith("h-"));
  const box = "rounded-[18px] border-[1.5px] border-[#15172B] p-4 sm:p-5";

  return (
    <LearnShell narrow crumbs={crumbs}>
      {!mine && <ReportViewPing units={rows.length} />}
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルラーン　学習の記録</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">きょうの成果</h1>
      <p className="m-0 mt-1 text-[15px] font-bold text-[#3A3D55]">{jpDate(card.date)}</p>

      {mine && (
        <section aria-labelledby="rep-send" className={`${box} mt-5 bg-[#E6EAFB] shadow-[3px_3px_0_#15172B]`}>
          <h2 id="rep-send" className="m-0 text-[16px] font-black">
            家の人に見せるカードができました
          </h2>
          <p className="m-0 mt-1.5 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">
            下の記録が、そのまま家の人に見えます。名前は入っていません。送るのはリンクだけです。
          </p>
          <ReportShare path={`${REPORT_HOME}/${data}`} units={rows.length} />
        </section>
      )}

      <ul className="m-0 mt-5 grid list-none gap-3 p-0">
        {rows.map(({ it, info }) => (
          <li key={it.unit} className={`${box} bg-white shadow-[3px_3px_0_#15172B]`}>
            <p className="m-0 text-[12px] font-black text-[#1533B8]">
              {info.level}・{info.subject}・{info.group}
            </p>
            <h2 className="m-0 mt-0.5 text-[19px] font-black leading-snug">
              <Link href={lectureHref(it.unit)} className="text-[#15172B] underline-offset-2">
                {plain(info.name)}
              </Link>
            </h2>
            <dl className="m-0 mt-2 grid gap-1 text-[14.5px] font-bold leading-[1.8]">
              {(it.pre !== null || it.post !== null) && (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-[#3A3D55]">確認の問い</dt>
                  <dd className="m-0">
                    {it.pre !== null && (
                      <>
                        読む前 <span className="font-black">{it.pre}/{it.total}</span>
                      </>
                    )}
                    {it.pre !== null && it.post !== null && (
                      <span aria-hidden="true" className="mx-1.5 text-[#1533B8]">
                        →
                      </span>
                    )}
                    {it.post !== null && (
                      <>
                        読んだあと <span className="font-black text-[#1533B8]">{it.post}/{it.total}</span>
                      </>
                    )}
                  </dd>
                </div>
              )}
              {it.teach && (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-[#3A3D55]">AIの生徒に教える</dt>
                  <dd className="m-0">
                    教え方 <span className="font-black text-[#1533B8]">{mark(it.teach.pick, "△")}</span>
                    <span className="mx-1 text-[#C9C6B4]">／</span>
                    言い直しを見ぬく <span className="font-black text-[#1533B8]">{mark(it.teach.judge)}</span>
                  </dd>
                </div>
              )}
            </dl>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-3 text-[12.5px] leading-[1.8] text-[#3A3D55]">
        「確認の問い」は、単元の問いに頭の中で答えてから答えを見て、本人が「できた／まだ」をつけた数です。このカードは本人の端末で作った学習の記録で、成績を証明するものではありません。名前などの個人の情報は入っていません。
      </p>

      {!mine && (
        <section aria-labelledby="rep-parent" className="mt-9">
          <h2 id="rep-parent" className="m-0 text-[19px] font-black">
            保護者の方へ
          </h2>
          <p className="m-0 mt-2 text-[15px] leading-[1.85]">
            このカードは、お子さんが学習サイト「アオハルラーン」で学んだ記録です。上の単元名を押すと、お子さんが読んだ図解の授業をそのまま読めます。
          </p>

          <h3 className="m-0 mt-6 text-[16px] font-black">この単元で、よくあるまちがい</h3>
          <ul className="m-0 mt-2 grid list-none gap-3 p-0">
            {rows.map(({ it, lec, info }) => (
              <li key={it.unit} className={`${box} bg-white`}>
                <p className="m-0 text-[13px] font-black text-[#1533B8]">{plain(info.name)}</p>
                <ul className="m-0 mt-1.5 grid list-none gap-2 p-0">
                  {lec.mistakes.slice(0, 2).map((m) => (
                    <li key={m.wrong} className="text-[14px] leading-[1.75]">
                      <p className="m-0 font-bold text-[#B42318]">
                        <span aria-hidden="true">✕　</span>
                        <span className="sr-only">まちがい：</span>
                        <Rich text={m.wrong} />
                      </p>
                      <p className="m-0 font-black text-[#1533B8]">
                        <span aria-hidden="true">○　</span>
                        <span className="sr-only">正しくは：</span>
                        <Rich text={m.right} />
                      </p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <h3 className="m-0 mt-6 text-[16px] font-black">お子さんが、つぎにやること</h3>
          <ul className="m-0 mt-2 grid list-none gap-2 p-0">
            {rows.map(({ it, lec, info }) => {
              const again = it.post === null || it.post < it.total;
              const next = again ? { label: `「${plain(info.name)}」の確認の問いを、もう一度`, href: lectureHref(it.unit) } : lec.next[0];
              if (!next) return null;
              return (
                <li key={it.unit}>
                  <Link href={next.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
                    <span>
                      <Rich text={next.label} />
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <h3 className="m-0 mt-6 text-[16px] font-black">アオハルラーンについて</h3>
          <p className="m-0 mt-2 text-[15px] leading-[1.85]">
            小学校から高校までの{LECTURES.length}単元の図解の授業と問題を、無料で使える学習サイトです。登録しなくても読めます。運営は株式会社ブルースプリングです。
          </p>
          <div className="mt-3 grid gap-2">
            <Link href="/learn" className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2 text-[15px] font-black text-[#15172B] no-underline">
              <span>教材を見る（無料）</span>
              <span aria-hidden="true">→</span>
            </Link>
            {jishuLive() ? (
              <Link href={paidWatch().href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
                <span>
                  <span className="block text-[12px] font-bold text-[#3A3D55]">小学生〜高校生・有料{paidWatch().closed ? "（お申し込みの受付は、準備中です）" : ""}</span>
                  決めた時刻の入室と学習の記録が、メールで届く{paidWatch().label}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            ) : (
              hasChu && (
                <Link href="/station/gakushubin" className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
                  <span>
                    <span className="block text-[12px] font-bold text-[#3A3D55]">中学生・有料</span>
                    決まった時刻に集まって学ぶ、見守りつきのオンライン自習「ラーニングトレイン」
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              )
            )}
            {hasKo && (
              <Link href="/station/course" className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
                <span>
                  <span className="block text-[12px] font-bold text-[#3A3D55]">高校生・診断と最初の1週間は無料</span>
                  大学入試 直前コース
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
            <Link href="/parents" className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
              <span>保護者の方へ（料金と、有料のサービスについて）</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}
    </LearnShell>
  );
}
