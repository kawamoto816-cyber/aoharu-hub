import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { MATSU_GRADES, MATSU_HOME, matsuHref } from "@/lib/course/matsu";
import { GAKUNENMATSU_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { KeepHow } from "@/components/plus/KeepHow";
import { PvCard } from "@/components/pv/PvCard";
import { KeepNote } from "@/components/plus/KeepNote";
import { keepStatic } from "@/lib/plus/keep-note";
import { TOC_LIVE } from "@/lib/toc/flags";

// /learn/gakunenmatsu：学年末テスト対策の入口（2026-12-25）。小1〜中2。中3は入試のページへ。
// 冬期講習と同じ型（14日の時間割・スタンプ・たしかめテスト・プリントセット）。無料のものだけ。点数や成績の約束はしない。
// GAKUNENMATSU_PUBLIC が false のあいだは確認用（noindex・サイトマップなし・ほかのページからリンクなし）。
const SITE = "https://app.bluespring.co.jp";
const TITLE = "学年末テスト対策｜中1・中2・小学生の3学期のまとめを、14日の時間割とプリントで（無料）｜アオハルラーン";
// 公開のあと（プラスルーム）は、時間割とスタンプが「その日かぎり」になる人がいる（2月1日から。lib/plus/save.ts の KEEP_UNTIL）。
// 「登録はいりません」と言い切るのは、授業・プリント・テストだけにする（2027-01-01 じゅんさん決定：期限は 1月31日のまま・文を直す）。
const DESCRIPTION = `学年末テストと、学年のまとめに。学年をえらぶと、3学期に習う目安の単元や、1年ぶんの数学・英語を、14日の時間割で復習できます。図解の授業・対策プリント・たしかめテストつき。${keepStatic(TOC_LIVE.plusRoom, "無料で、登録はいりません。", "授業・プリント・テストは、無料で、登録なしで使えます。")}`;

export const metadata: Metadata = {
  title: GAKUNENMATSU_PUBLIC ? TITLE : "学年末テスト対策（確認用）｜アオハルラーン",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}${MATSU_HOME}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}${MATSU_HOME}` },
  robots: seasonRobots(GAKUNENMATSU_PUBLIC),
};

const STEPS: [string, string][] = [
  ["テストの日と、範囲", "テストの日を入れると、その前の日に終わる時間割になります。範囲は、3学期の単元か、教科の1年ぶん"],
  ["1日1コマ", "図解で読んで、3問でためす。1コマは10〜15分くらいが目安です"],
  ["まん中と、さいごの日", "学んだ単元だけの、たしかめテスト。まちがえた単元は、前の学年までもどれます"],
  ["紙でも", "範囲の単元のプリントを、表紙と答えつきで1回で印刷できます"],
];

export default function Page() {
  const cell = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white text-[17px] font-black text-[#15172B] no-underline shadow-[2px_2px_0_#15172B]";
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "学年末テスト対策" }]}>
      <SeasonLand event="matsu_home_view" />
      <section className="rounded-[22px] border-[2px] border-[#15172B] bg-[#15172B] p-5 text-white shadow-[5px_5px_0_#1533B8] sm:p-7">
        <h1 className="m-0 text-[15px] font-black tracking-wide text-[#FFE45C]">学年末テスト対策</h1>
        <p className="m-0 mt-2 text-[34px] font-black leading-[1.3]">
          1年ぶんを、
          <br />
          <span className="text-[#FFE45C]">14日で。</span>
        </p>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed text-[#DDE3FA]">学年とテストの日をえらぶと、テストの前の日に終わる時間割ができます。{keepStatic(TOC_LIVE.plusRoom, "0円で、申込も登録もいりません。", "授業・プリント・テストは、0円で、申込も登録もいりません。")}</p>
      </section>

      <PvCard id="toki" place="matsu_home" compact className="mt-4" />

      <section aria-labelledby="g-h" className="mt-7">
        <h2 id="g-h" className="m-0 text-[19px] font-black">学年をえらぶ</h2>
        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          {MATSU_GRADES.map((m) => (
            <Link key={m.g.key} href={matsuHref(m.g.key)} className={`${cell} ${m.g.key.startsWith("chu") ? "!bg-[#FFE45C]" : ""}`}>
              {m.g.label}
            </Link>
          ))}
        </div>
        <p className="m-0 mt-3 text-[13.5px] leading-relaxed text-[#3A3D55]">
          中3のみなさんは、
          <Link href="/learn/nyushi-matome" className="font-bold text-[#1533B8] underline underline-offset-2">高校入試の総まとめ</Link>
          と
          <Link href="/learn/koko-guide" className="font-bold text-[#1533B8] underline underline-offset-2">県別ガイド</Link>
          へ。
        </p>
      </section>

      <section aria-labelledby="s-h" className="mt-9">
        <h2 id="s-h" className="m-0 text-[19px] font-black">進め方</h2>
        <ol className="m-0 mt-2.5 grid list-none gap-2 p-0">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-3">
              <span aria-hidden="true" className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[13px] font-black text-white">{i + 1}</span>
              <span>
                <b className="block text-[15px]">{t}</b>
                <span className="text-[13.5px] leading-relaxed text-[#3A3D55]">{d}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#3A3D55]">
          <KeepNote what="時間割とスタンプ" before="時間割とスタンプは、この端末のブラウザにだけ保存されます" k="aoharu_fuyu_v1" />
          <KeepHow />
          {" "}時間割は、印刷もできます。
        </p>
      </section>

      <p className="m-0 mt-6 text-[12.5px] leading-relaxed text-[#3A3D55]">
        学年末テストの時期と範囲は、学校によってちがいます。範囲表が配られたら、それに合わせてください。範囲の単元だけで確認テストを作るときは、
        <Link href="/learn/test-maker" className="font-bold text-[#1533B8] underline underline-offset-2">範囲テストメーカー</Link>
        が使えます。図解で読む授業で、先生のライブ授業や質問はありません。
      </p>
    </LearnShell>
  );
}
