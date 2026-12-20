import type { Metadata } from "next";
import Link from "next/link";
import { SeriesPage } from "@/components/exam/SeriesPage";
import { UNIV_EXAMS } from "@/lib/exam/univ";

// /learn/daigaku-moshi: 大学別模試 (高校向け)。大学別型 (lib/exam/univ) を、第1回〜の回にして出す。
// 並び: 早慶上智 → MARCH → 国公立 (それぞれ偏差値の高い順)。

const URL = "https://app.bluespring.co.jp/learn/daigaku-moshi";
const TITLE = "大学別模試（早慶上智・MARCH・国公立の英語・数学・国語・日本史・世界史・地理・物理・化学・生物・地学）｜出題形式に寄せたオリジナル問題｜アオハルラーン｜アオハルOS";
const DESC = "早稲田・慶應・上智、明治・青山学院・立教・中央・法政、東大・京大・一橋・阪大・東京科学大・東北・名古屋・九州・北海道・神戸の英語・数学（文系・理系）・国語・日本史・世界史（大学によって科目はちがいます）を、大学ごとの大問構成・時間・問い方（長文読解・英作文・小問集合・空所補充・記述と証明・現代文・古文・漢文・正誤判定・史料・論述）に寄せて解く練習。解くたびに問題の組み合わせが変わり、まちがえた単元は次の回に多めに出せます。問題はすべてオリジナルの予想問題です。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

export default function DaigakuMoshiPage() {
  return (
    <SeriesPage
      id="daigaku"
      lead="志望大学の出題形式に寄せた英語・数学・国語・日本史・世界史・地理・物理・化学・生物・地学の模試です。英文・本文・数学の問題はすべて書き下ろし（古文・漢文は原典から）です。数学の数値の答えは自動で採点し、記述・証明は模範解答と採点基準で自己採点します。大問の数・時間・問い方を大学ごとに変えています。第1回〜第6回は同じ問題、おまかせは毎回ちがう組み合わせ。結果画面から、つまずきの根っこ探し（さかのぼり）と、苦手に合わせた次の回へ進めます。"
      howto={["大学と科目、回をえらぶ", "本番の時間で解く。時間になると自動で提出", "大問別・単元別の結果から、根っこの単元へさかのぼって学びなおす"]}
      extra={
        <>
          <aside aria-label="過去問チャレンジ" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
          <p className="m-0 text-[15px] font-black">2次試験の過去問チャレンジ</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">本物の2次試験（いまは京都大学 2026年度の全科目と、東京大学 2026年度の英語をのぞく全科目。ほかの国公立大学も順に追加中）を、大学のページの問題で時間を計って解き、設問ごとに自己採点します。落とした点を単元と「記述の階段」の段に分けて、次にやることを出します。</p>
          <Link href="/learn/niji" className="mt-2 inline-flex min-h-[40px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] no-underline">
            過去問チャレンジを開く →
          </Link>
        </aside>
          <aside aria-label="大学入試 直前コース" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
            <p className="m-0 text-[15px] font-black">大学入試 直前コース（国公立2次・私大）</p>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">模試の結果から、目標まであと何点・どの大問・どの単元かを作戦表にして、試験日までの計画を作ります。診断・作戦表・最初の1週間は無料です。</p>
            <Link href="/station/course" className="mt-2 inline-flex min-h-[40px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[13px] font-black text-[#15172B] no-underline">
              計画を作る →
            </Link>
          </aside>
          {UNIV_EXAMS.length > 0 && (
          <section aria-labelledby="univ-basis" className="mt-6 max-w-[720px]">
            <h2 id="univ-basis" className="m-0 text-[16px] font-black">
              各大学型の形式
            </h2>
            <ul className="m-0 mt-2 grid list-none gap-2 p-0">
              {UNIV_EXAMS.map((u) => (
                <li key={u.key} className="rounded-[12px] bg-[#F7F6F1] p-3 text-[13px] leading-relaxed">
                  <span className="font-black">
                    {u.univ}型　{u.kamoku}
                  </span>
                  <span className="ml-1.5 text-[12px] font-bold text-[#5A5D73]">
                    {u.minutes}分・{u.basis}
                  </span>
                  <span className="mt-0.5 block text-[#3A3D55]">{u.format}</span>
                </li>
              ))}
            </ul>
          </section>
          )}
        </>
      }
    />
  );
}
