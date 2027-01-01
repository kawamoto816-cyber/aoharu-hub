import { TrackedLink } from "@/components/TrackedLink";
import type { Metadata } from "next";
import Link from "next/link";
import { SeriesPage } from "@/components/exam/SeriesPage";
import { jishuLive } from "@/lib/station/brand";
import { TOC_LIVE } from "@/lib/toc/flags";
import { KOKO_PREFS } from "@/lib/exam/koko";
import { paidWatch } from "@/lib/station/paid";

/** 有料の見守り（公開の前＝見守りコース／アオハル プラスルームの公開のあと＝プラスルームの「見守りの設定」） */
const PAID_WATCH = paidWatch();

// /learn/koko-moshi: 公立高校入試模試 (中3向け)。公立高校入試型 (lib/exam) の5教科を、第1回〜の回にして出す。

const URL = "https://app.bluespring.co.jp/learn/koko-moshi";
const TITLE = "公立高校入試模試（中3・5教科）｜本番と同じ50分で解いて、大問別・単元別に弱点がわかる｜アオハルラーン｜アオハルOS";
const DESC = "国語・数学・英語・理科・社会の5教科を、各50分・100点の公立高校入試の形で。第1回〜第6回は同じ問題なので友だちや先生と点数をくらべられ、おまかせは毎回ちがう問題。時間切れで自動提出、大問別・単元別の得点と、弱い単元の解説へ。問題はすべてオリジナルの予想問題です。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

export default function KokoMoshiPage() {
  return (
    <SeriesPage
      extra={
        <>
        {TOC_LIVE.kokoPrefMoshi && (
          <nav aria-label="都道府県の型の模試" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
            <p className="m-0 text-[15px] font-black">受ける都道府県の型で解く（{KOKO_PREFS.length}都道府県）</p>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">時間と満点を都道府県の入試に合わせ、大問の並びも寄せたオリジナル問題です（配点が目安の県もあります）。</p>
            <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
              {KOKO_PREFS.map((x) => (
                <li key={x.slug}>
                  <Link href={`/learn/koko-moshi/${x.slug}`} prefetch={false} className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-[#F7F6F1] px-3.5 text-[13.5px] font-black text-[#15172B] no-underline">
                    {x.pref}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <aside aria-label="過去問チャレンジ" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
          <p className="m-0 text-[15px] font-black">公立高校入試の過去問チャレンジ</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">本物の入試問題（いまは東京都立高校の令和8年度）を、教育委員会のページの問題で時間を計って解き、答えを入れると正答表の配点で採点します。落とした点を単元に分けて、次にやることを出します。</p>
          <Link href="/learn/koko-nyushi" className="mt-2 inline-flex min-h-[40px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] no-underline">
            過去問チャレンジを開く →
          </Link>
        </aside>
        <aside aria-label="公立高校入試 直前コース" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
          <p className="m-0 text-[15px] font-black">公立高校入試 直前コース</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">模試の結果から、目標まであと何点・どの大問・どの単元かを作戦表にして、入試の日までの計画を作ります。診断・作戦表・最初の1週間は無料です。</p>
          <Link href="/station/course/koko" className="mt-2 inline-flex min-h-[40px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[13px] font-black text-[#15172B] no-underline">
            計画を作る →
          </Link>
          {jishuLive() ? (
            <p className="m-0 mt-3 border-t border-[#E4E2D8] pt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">
              保護者の方へ：決めた時刻の入室と学習の記録がメールで届く{PAID_WATCH.label}があります（人は同席しません{PAID_WATCH.closed ? "。お申し込みの受付は、準備中です" : ""}）。
              <TrackedLink href={PAID_WATCH.href} event="jishu_cta_click" params={{ to: PAID_WATCH.to, place: "koko_moshi" }} className="ml-1 font-black text-[#1533B8]">{PAID_WATCH.guide}を見る →</TrackedLink>
            </p>
          ) : (
            <p className="m-0 mt-3 border-t border-[#E4E2D8] pt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">
              保護者の方へ：決まった時刻に集まって学ぶ、見守りつきのオンライン自習便があります。
              <TrackedLink href="/station" event="bin_link_click" params={{ location: "koko_moshi" }} className="ml-1 font-black text-[#1533B8]">アオハル ラーニングトレインを見る →</TrackedLink>
            </p>
          )}
        </aside>
        </>
      }
      id="koko"
      pv="exam"
      lead="中1〜中3の全範囲から、公立高校入試によく出る分野で5教科を組みました。各50分・100点。時間になると自動で提出し、大問ごと・単元ごとの得点と、時間の使い方がわかります。"
      howto={["教科と回をえらぶ（同じ回は、だれが解いても同じ問題）", "50分で解く。時間になると自動で提出", "大問別・単元別の得点を見て、弱い単元の解説と単元模試へ"]}
      sumLabel="5教科"
    />
  );
}
