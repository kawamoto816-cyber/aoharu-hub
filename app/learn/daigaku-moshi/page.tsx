import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { UnivPicker } from "@/components/exam/UnivPicker";
import { UnivMapPicker } from "@/components/picker/UnivMapPicker";
import { TOC_LIVE } from "@/lib/toc/flags";
import { getMode, NOTICE_COMMON } from "@/lib/exam";
import { AREAS, pickList, UNIV_LIST } from "@/lib/exam/univ/area";
import { KeepNote } from "@/components/plus/KeepNote";

// /learn/daigaku-moshi: 大学別模試 (高校向け) の「大学をえらぶ」画面。
// 2026-12-30 えらぶ形を、日本地図からに（components/picker/UnivMapPicker.tsx。lib/toc/flags.ts の examPicker）。
// 大学がふえて一覧が長くなりすぎたので、ここでは大学だけを地方ごとに並べ、科目と回は大学ごとのページ (/learn/daigaku-moshi/<slug>) で出す。

const URL = "https://app.bluespring.co.jp/learn/daigaku-moshi";
const N = UNIV_LIST.length;
const TITLE = `大学別模試（国公立・早慶上智・MARCH・関関同立などの${N}大学）｜出題形式に寄せたオリジナル問題｜アオハルラーン｜アオハルOS`;
const DESC = `国立・公立・私立の${N}大学の英語・数学・国語・地歴・理科（大学によって科目はちがいます）を、大学ごとの大問構成・時間・問い方に寄せて解く練習。大学の名前・科目・地方からさがせます。解くたびに問題の組み合わせが変わり、まちがえた単元は次の回に多めに出せます。問題はすべてオリジナルの予想問題です。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

const link = "mt-2 inline-flex min-h-[40px] items-center rounded-[10px] border-[1.5px] border-[#15172B] px-3 text-[13px] font-black text-[#15172B] no-underline";
const box = "min-w-0 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4";

export default function DaigakuMoshiPage() {
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "大学別模試" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">模試・高校向け</p>
      <h1 className="m-0 mt-1 text-[26px] font-black sm:text-[32px]">大学別模試</h1>
      <p className="mb-0 mt-2 max-w-[720px] text-[15px] leading-relaxed text-[#3A3D55]">志望大学の出題形式に寄せたオリジナルの模試です。{TOC_LIVE.examPicker ? "地図か名前で" : ""}大学をえらぶと、科目と回（第1回〜第6回・おまかせ）が出ます。</p>
      {TOC_LIVE.examPicker ? <UnivMapPicker list={pickList()} areas={[...AREAS]} /> : <UnivPicker list={pickList()} areas={[...AREAS]} />}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <aside aria-label="過去問チャレンジ" className={box}>
          <p className="m-0 text-[15px] font-black">2次試験の過去問チャレンジ</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">本物の2次試験を、大学のページの問題で時間を計って解き、設問ごとに自己採点します。落とした点から、次にやることを出します。</p>
          <Link href="/learn/niji" className={`${link} bg-white`}>
            過去問チャレンジを開く →
          </Link>
        </aside>
        <aside aria-label="大学入試 直前コース" className={box}>
          <p className="m-0 text-[15px] font-black">大学入試 直前コース（国公立2次・私大）</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">模試の結果から、目標まであと何点・どの大問・どの単元かを作戦表にして、試験日までの計画を作ります。診断・作戦表・最初の1週間は無料です。</p>
          <Link href="/station/course" className={`${link} bg-[#FFE45C]`}>
            計画を作る →
          </Link>
        </aside>
      </div>
      <aside aria-label="ご注意" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4 text-[12.5px] leading-relaxed text-[#3A3D55]">
        <p className="m-0 font-black text-[#15172B]">ご注意</p>
        <p className="m-0 mt-1">{getMode("daigaku")!.notice}</p>
        <p className="m-0 mt-1">{NOTICE_COMMON}</p>
        <p className="m-0 mt-1">登録なしでは1回分、無料登録すると何回でも解けます。<KeepNote what="結果" before="結果はこの端末の中に保存します" k="aoharu.exam.results.v1" /></p>
      </aside>
    </LearnShell>
  );
}
