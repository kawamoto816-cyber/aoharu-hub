import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { shukudaiHref, TOKI_HOME, TOKI_NAME, tokiHref } from "@/lib/course/toki";
import { TOKI_GRADES } from "@/lib/course/tokiGrades";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { seasonOgImages } from "@/lib/season/og";
import { TOC_LIVE } from "@/lib/toc/flags";
import { dayLabel, keepByDay, keepFaq, wipeAtOf } from "@/lib/plus/keep-note";

// /learn/toki-koshu：アオハル冬期講習の入口（2026-12-24）。塾の冬期講習の「募集要項」の形で、0円・申込なしを見せる。
// 生徒も見るページなので、有料の案内は出さない。成績や合格の約束はしない。ライブの授業ではないことを必ず書く。
const SITE = "https://app.bluespring.co.jp";
const TITLE = `${TOKI_NAME}｜小1〜高校の冬期講習を、0円・申込なしで。14日の時間割と修了証｜アオハルラーン`;
// 時間割とスタンプが、登録なしでも次の日に残るのは、2027年1月31日まで（lib/plus/config.ts の fuyuKeepUntil）。
// そのあと（2月1日の朝4時から）は、「登録もいりません」「スタンプは消えません」と言い切らない文に、自動で切りかわる（2027-01-01）。
// ページは1時間ごとに作り直し、そのときの時刻で決める（下の revalidate）。1月31日までは、前の文のまま。
const FUYU = "aoharu_fuyu_v1" as const;
const byDay = (before: string, after: string) => keepByDay({ live: TOC_LIVE.plusRoom, now: Date.now(), key: FUYU, before, after });
const SONOHI = `${dayLabel(wipeAtOf(FUYU))}からは、登録なしだと、時間割とスタンプは その日かぎりです`;
const description = () => `小学生・中学生・高校生の冬期講習を、家で、0円で。学年をえらぶと、12月までの単元を復習する14日の時間割ができます。図解の授業・プリント・たしかめテスト・出席スタンプ・修了証つき。${byDay("申込も登録もいりません。", "申込はいりません。登録しなくても始められます。")}`;
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const d = description();
  return {
    title: TITLE,
    description: d,
    alternates: { canonical: `${SITE}${TOKI_HOME}` },
    openGraph: { title: TITLE, description: d, url: `${SITE}${TOKI_HOME}`, images: seasonOgImages("toki", TITLE) },
    robots: seasonRobots(SEASON_PUBLIC),
  };
}

const yoko = (): [string, string][] => [
  ["受講料", "0円。講習で使うものは、すべて無料です（サイトには、講習で使わない有料の機能もあります）"],
  ["申込・登録", byDay("いりません。学年とコースをえらぶと、その場で始まります", "申込はいりません。登録しなくても、学年とコースをえらぶと、その場で始まります")],
  ["定員・締切", "ありません。いつ始めても14日です"],
  ["対象", "小学1年生〜高校生"],
  ["会場", "家のこたつ、図書館、おじいちゃんの家。ネットにつながる所なら、どこでも"],
  ["時間", "1日1〜3コマ。1コマは「読む → 3問」で、10〜15分くらいが目安です"],
  ["授業", "図解で読む授業です。先生のライブ授業や、先生への質問はありません。自分のペースで進めます"],
  ["持ち物", "スマホ・タブレット・パソコンのどれか。紙がすきな人は、プリントと時間割を印刷できます"],
  ["休んだら", byDay("続きから始められます。日づけがずれても、スタンプは消えません", `続きから始められます（${SONOHI}）`)],
];
const FLOW: [string, string, string][] = [
  ["1〜6日目", "きょうのコマ", "図解で読んで、3問でためす。1つできたら、出席スタンプ"],
  ["7日目", "前半のたしかめ", "学んだ単元だけのテスト。まちがえたら、前の学年までもどる"],
  ["8〜13日目", "後半のコマ", "教科をまぜて、少しずつ進む"],
  ["14日目", "まとめと、教える日", "さいごは、あなたが先生。生徒のハルに教えて、修了証を受け取る"],
];
const faq = (): [string, string][] => [
  ["本当に無料ですか？", byDay("はい。授業・プリント・テスト・スタンプ・修了証は、すべて無料で、登録もいりません。途中でお金がかかることはありません。", `はい。授業・プリント・テスト・スタンプ・修了証は、すべて無料です。登録しなくても始められます。途中でお金がかかることはありません。${SONOHI}。`)],
  ["冬休みの途中からでも、間に合いますか？", `始めた日から14日の時間割になります。${byDay("冬休みが終わっても、そのまま続けられます。", `冬休みが終わっても、始められます（${SONOHI}）。`)}残りが少ないときは、学年のページに「3日コース」もあります。1日に2日ぶん進めることもできます。`],
  ["どこまでの範囲ですか？", "12月までに習う目安の範囲です。教科書や学校によって順番がちがうので、時間割の「えらび直す」から、習った所までに変えられます。"],
  ["塾の冬期講習と、いっしょに使えますか？", "使えます。塾や学校の宿題を先にして、あいた時間に1コマだけ進める使い方もできます。"],
  ["学習の記録は、どこに残りますか？", keepFaq({ live: TOC_LIVE.plusRoom, before: "使っている端末のブラウザにだけ残ります。名前や学校は聞きません。ほかの端末には引きつがれません。", key: "aoharu_fuyu_v1", tail: "名前や学校は聞きません。" })],
];

export default function Page() {
  const YOKO = yoko();
  const FAQ = faq();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: TOKI_NAME, item: `${SITE}${TOKI_HOME}` },
    ],
  };
  const cell = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white text-[17px] font-black text-[#15172B] no-underline shadow-[2px_2px_0_#15172B]";
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: TOKI_NAME }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="toki_home_view" />
      <section className="rounded-[22px] border-[2px] border-[#15172B] bg-[#1533B8] p-5 text-white shadow-[5px_5px_0_#15172B] sm:p-7">
        <h1 className="m-0 text-[15px] font-black tracking-wide text-[#FFE45C]">{TOKI_NAME}</h1>
        <p className="m-0 mt-2 text-[38px] font-black leading-[1.25] sm:text-[46px]">
          冬期講習、
          <br />
          <span className="text-[#FFE45C]">0円。</span>
        </p>
        <p className="m-0 mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[19px] font-black">
          {["申込書", "定員", "締切"].map((x) => (
            <del key={x} className="decoration-[#FFE45C] decoration-[3px]">
              {x}
            </del>
          ))}
          <span>ありません。</span>
        </p>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed text-[#DDE3FA]">12月までに習った単元を、家で復習する14日の時間割です。学年をえらぶと、きょうから始められます。</p>
      </section>

      <section aria-labelledby="gakunen-h" className="mt-7">
        <h2 id="gakunen-h" className="m-0 text-[19px] font-black">学年をえらぶ</h2>
        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          {TOKI_GRADES.map((g) => (
            <Link key={g.key} href={tokiHref(g.key)} className={`${cell} ${g.key === "ko" ? "col-span-3" : ""}`}>
              {g.key === "ko" ? "高校生（科目をえらぶ）" : g.label}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="flow-h" className="mt-9">
        <h2 id="flow-h" className="m-0 text-[19px] font-black">14日の流れ</h2>
        <ol className="m-0 mt-2.5 grid list-none gap-0 p-0">
          {FLOW.map(([d, name, text], i) => (
            <li key={d} className="relative border-l-[3px] border-[#1533B8] pb-4 pl-4 last:pb-0">
              <span aria-hidden="true" className={`absolute left-[-9px] top-1 h-[15px] w-[15px] rounded-full border-[3px] border-[#1533B8] ${i === FLOW.length - 1 ? "bg-[#FFE45C]" : "bg-white"}`} />
              <p className="m-0 text-[12.5px] font-black text-[#1533B8]">{d}</p>
              <p className="m-0 text-[16px] font-black">{name}</p>
              <p className="m-0 text-[14px] leading-relaxed text-[#3A3D55]">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="yoko-h" className="mt-9">
        <h2 id="yoko-h" className="m-0 text-[19px] font-black">募集要項</h2>
        <dl className="m-0 mt-2.5 overflow-hidden rounded-[16px] border-[1.5px] border-[#15172B] bg-white">
          {YOKO.map(([t, d], i) => (
            <div key={t} className={`grid grid-cols-[6.2em_1fr] gap-2 px-3.5 py-3 ${i ? "border-t border-[#E4E2D8]" : ""}`}>
              <dt className="text-[13.5px] font-black text-[#1533B8]">{t}</dt>
              <dd className="m-0 text-[14px] leading-relaxed">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="faq-h" className="mt-9">
        <h2 id="faq-h" className="m-0 text-[19px] font-black">よくある質問</h2>
        <div className="mt-2.5 grid gap-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3">
              <summary className="min-h-[28px] cursor-pointer text-[14.5px] font-black">{q}</summary>
              <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#3A3D55]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="otona-h" className="mt-9 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4">
        <h2 id="otona-h" className="m-0 text-[16px] font-black">おうちの方・先生へ</h2>
        <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">
          学年のページから、14日の時間割と出席らんを1枚に印刷できます。家にはる、クラスや教室で配る、どちらも自由です（無料）。修了証は、お子さんが自分でおうちの方に送れます。
        </p>
<div className="mt-3 grid gap-2">
          {[
            { href: "/learn/hogosha", label: "おうちの方へ：冬休みの見守り方と、届く記録" },
            { href: shukudaiHref("sho5"), label: "先生へ：冬休みの宿題セット（表紙・プリント・答え）" },
            { href: "/learn/oshogatsu", label: "お正月に：ことわざかるた・一問一答すごろく" },
          ].map((x) => (
            <Link key={x.href} href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
              <span>{x.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="mt-5">
        <SendRow path={TOKI_HOME} text="アオハル冬期講習（0円・申込なし・14日の時間割）" place="toki" />
      </div>
    </LearnShell>
  );
}
