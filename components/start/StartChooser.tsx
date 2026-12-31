"use client";

import Link from "next/link";
import { useState } from "react";
import { MiniTry } from "@/components/toc/Minis";
import { SceneCard } from "@/components/toc/SceneCard";
import { trackEvent } from "@/lib/analytics";
import { sendStartEvent, type StartVariant } from "@/lib/start/ab";
import { TOC_LIVE } from "@/lib/toc/flags";
import type { Grade, Scene } from "@/lib/toc/scenes";

// /start の D 案「えらぶ形」（2026-12-28 じゅんさん OK の提案）。
//   1つの文 → だれが使いますか（小学生・中学生・高校生・書類と面接・保護者の方・先生）→ えらぶと、きょうの1歩が出る。
// 小・中・高の面には値段を出さない（季節の場面は無料の段だけ。「くわしくは、おうちの人のページに」）。
// 「書類と面接」は、高校生・大学生・社会人が自分で払えるので値段を出す。「保護者の方」は保護者の方のページへの入口、「先生」は押すとそのまま導入のご案内へ進む。
// 数・単元の問い・場面（値段・期限）は、サーバー（app/start/page.tsx）で、もとの定義から作って受け取る。ここに数字を書かない。

export interface ChooserData {
  numbers: { lecture: number; moshi: number };
  samples: Record<Grade, { unit: string; level: string; name: string; q: string }>;
  /** 季節の場面（売っている期間だけ。なければ null） */
  season: { chu: Scene | null; ko: Scene | null };
  docs: Scene | null;
  /** 保護者の方のページ（/parents が新しい形になるまでは /learn/hogosha） */
  parentsHref: string;
}

type Who = Grade | "docs" | "oya";
const WHO: { key: Who; label: string }[] = [
  { key: "sho", label: "小学生" },
  { key: "chu", label: "中学生" },
  { key: "ko", label: "高校生" },
  { key: "docs", label: "書類と面接" },
  { key: "oya", label: "保護者の方" },
];

const STUDENT: Record<Grade, { label: string; title: string; rows: [string, string, string][] }> = {
  sho: {
    label: "小学生",
    title: "きょうの10分から、学年のまとめまで",
    rows: [
      ["学年のまとめ", "1年ぶんを、教科ごとに復習する", "/learn/gakunen"],
      ["テストの前に", "範囲をえらんで、確認テストを作る", "/learn/test-maker"],
      ["紙でやる", "プリント・一問一答を印刷する", "/learn/worksheet"],
    ],
  },
  chu: {
    label: "中学生",
    title: "きょうの10分から、入試の日まで",
    rows: [
      ["テストの前に", "範囲をえらんで、確認テストを作る", "/learn/test-maker"],
      ["入試に向けて", "公立高校入試の模試（5教科・第1〜6回）", "/learn/koko-moshi"],
      ["紙でやる", "プリント・一問一答を印刷する", "/learn/worksheet"],
    ],
  },
  ko: {
    label: "高校生",
    title: "きょうの10分から、入試の日まで",
    rows: [
      ["テストの前に", "範囲をえらんで、確認テストを作る", "/learn/test-maker"],
      ["入試に向けて", "共通テスト模試（マーク式・19の型）", "/learn/kyotsu-moshi"],
      ["志望校に合わせて", "大学別の模試で、出題の形に慣れる", "/learn/daigaku-moshi"],
    ],
  },
};

const panel = "rounded-[20px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:p-5";
const yellowBtn =
  "flex min-h-[56px] w-full items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-center text-[16px] font-black text-[#15172B] no-underline shadow-[0_4px_0_#15172B]";
const freeTag = "flex-none rounded-full bg-[#E7F6EC] px-2 py-0.5 text-[11px] font-black text-[#11643A]";
const chip = "min-h-[50px] rounded-[14px] border-[1.5px] border-[#15172B] px-1 text-[14.5px] font-black";

export function StartChooser({ d, v }: { d: ChooserData; v: StartVariant }) {
  const [who, setWho] = useState<Who>("chu");
  const [done, setDone] = useState("");

  const cta = (what: string) => {
    sendStartEvent(v, "cta");
    trackEvent("start_cta", { variant: v, what });
  };
  function choose(k: Who) {
    setWho(k);
    trackEvent("start_pick", { variant: v, who: k });
  }

  const shareText = "勉強に「アオハルラーン」を使っています。小学校から高校までの授業とテストが無料です（一部の機能は有料）。おうちの人むけの説明はこちらです。";
  const shareUrl = `https://app.bluespring.co.jp${d.parentsHref}`;
  async function copy() {
    cta("share_parent_copy");
    trackEvent("show_parent", { place: "start_d", method: "copy" });
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setDone("コピーしました。LINEなどに貼りつけて送れます");
    } catch {
      setDone("");
    }
  }

  return (
    <>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ はじめての方へ</p>
      {/* 幅 360 の画面で「小・中・高の授業とテスト。」（13字）が、はみ出していた（28px × 13字）。せまい画面では、幅に合わせて小さくする */}
      <h1 className="m-0 mt-1 text-[min(28px,6.9vw)] font-black leading-[1.35] sm:text-[36px]">
        <span className="whitespace-nowrap">小・中・高の授業とテスト。</span>
        <wbr />
        <span className="whitespace-nowrap">
          無料で、<span className="bg-[linear-gradient(transparent_62%,#FFE45C_62%)]">きょうから。</span>
        </span>
      </h1>
      <p className="m-0 mt-3 text-[15px] leading-[1.9] text-[#3A3D55]">
        {TOC_LIVE.plusRoom
          ? "登録なしで始められます。お金がかかるのは、学習の記録を残して続けるための部屋と、受験の書類・面接の添削だけ。必要になったときに、おうちの人が決められます。"
          : "登録なしで始められます。お金がかかるのは、受験の書類・面接の添削や、入試直前の伴走など一部だけ。必要になったときに、おうちの人が決められます。"}
      </p>

      <ul className="m-0 mt-4 grid list-none grid-cols-3 gap-2 p-0">
        {[
          [String(d.numbers.lecture), "単元", "図解の授業"],
          [String(d.numbers.moshi), "単元", "単元模試"],
          ["0", "円", "登録なしで開ける"],
        ].map(([n, unit, label]) => (
          <li key={label} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-1.5 py-2 text-center">
            <b className="block text-[22px] font-black leading-tight tabular-nums">
              {n}
              <span className="ml-0.5 text-[12px]">{unit}</span>
            </b>
            <span className="block text-[11.5px] font-bold leading-snug text-[#3A3D55]">{label}</span>
          </li>
        ))}
      </ul>

      <h2 id="dare-h" className="m-0 mt-6 text-[18px] font-black">
        だれが使いますか
      </h2>
      <p className="m-0 mt-0.5 text-[13px] text-[#3A3D55]">えらぶと、きょうの1歩が出ます。</p>
      <div role="group" aria-labelledby="dare-h" className="mt-2.5 grid grid-cols-3 gap-2">
        {WHO.map((w) => {
          const on = w.key === who;
          return (
            <button key={w.key} type="button" aria-pressed={on} aria-controls="dare-panel" onClick={() => choose(w.key)} className={`${chip} ${on ? "bg-[#15172B] text-white shadow-[3px_3px_0_#1533B8]" : "bg-white text-[#15172B]"}`}>
              {w.label}
            </button>
          );
        })}
        <Link
          href="/donyu"
          onClick={() => {
            trackEvent("start_pick", { variant: v, who: "sensei" });
            cta("sensei_donyu");
          }}
          className={`${chip} flex items-center justify-center gap-1 bg-white text-[#15172B] no-underline`}
        >
          先生 <span aria-hidden="true">→</span>
        </Link>
      </div>
      <p className="m-0 mt-1.5 text-right text-[11.5px] text-[#5A5D73]">「先生」は、塾・学校への導入のご案内へ進みます。</p>

      <div id="dare-panel" aria-live="polite" className="mt-2 grid gap-3">
        {(who === "sho" || who === "chu" || who === "ko") && <StudentPanel g={who} d={d} v={v} cta={cta} toDocs={() => choose("docs")} />}

        {who === "docs" && (
          <div className={panel}>
            <p className="m-0 text-[12.5px] font-black text-[#1533B8]">書類と面接（総合型選抜・学校推薦型選抜）</p>
            <p className="m-0 mt-0.5 text-[20px] font-black leading-snug">まず、書いた文章を貼ってみる</p>
            <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">志望理由書・小論文を貼ると、直すところが3つ返ります。登録は要りません。</p>
            <Link href="/tensaku" onClick={() => cta("docs_tensaku")} className={`${yellowBtn} mt-3`}>
              書いた文章を貼ってみる <span aria-hidden="true">→</span>
            </Link>
            {d.docs && <SceneCard scene={d.docs} face="parent" place="start_d" stepLabel="添削をためす" className="mt-4" />}
            <Link href="/" onClick={() => cta("docs_top")} className="mt-2 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
              面接の練習・志望理由書の構成づくりは、トップページから →
            </Link>
          </div>
        )}

        {who === "oya" && (
          <div className={panel}>
            <p className="m-0 text-[12.5px] font-black text-[#1533B8]">保護者の方</p>
            <p className="m-0 mt-0.5 text-[20px] font-black leading-snug">お子さんの勉強は、無料。払うのは、必要なときだけ。</p>
            <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#3A3D55]">お子さんがすること・保護者の方に届くもの・お金がかかる場面を、1ページにまとめています（授業・テスト・プリントは無料。一部の機能は有料）。</p>
            <Link href={d.parentsHref} onClick={() => cta("oya_page")} className={`${yellowBtn} mt-3`}>
              保護者の方のページへ <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}

      </div>

      {(who === "sho" || who === "chu" || who === "ko") && (
        <section aria-labelledby="miseru-h" className="mt-3 rounded-[20px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4">
          <h2 id="miseru-h" className="m-0 text-[16px] font-black">
            おうちの人に見せる
          </h2>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">「こういうのを使ってる」と見せるだけで大丈夫です。お金の話は、おうちの人のページにまとめています。</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <a
              href={`https://line.me/R/share?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                cta("share_parent_line");
                trackEvent("show_parent", { place: "start_d", method: "line" });
              }}
              className="flex min-h-[48px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#06C755] px-2 text-[14.5px] font-black text-white no-underline"
            >
              LINEで送る
            </a>
            <button type="button" onClick={() => void copy()} className="flex min-h-[48px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-2 text-[14.5px] font-black text-[#15172B]">
              リンクをコピー
            </button>
          </div>
          {done && (
            <p role="status" className="m-0 mt-1.5 text-[12.5px] font-bold text-[#11643A]">
              {done}
            </p>
          )}
        </section>
      )}
    </>
  );
}

function StudentPanel({ g, d, v, cta, toDocs }: { g: Grade; d: ChooserData; v: StartVariant; cta: (what: string) => void; toDocs: () => void }) {
  const t = STUDENT[g];
  const s = d.samples[g];
  const season = g === "sho" ? null : d.season[g];
  return (
    <>
      <div className={panel}>
        <p className="m-0 text-[12.5px] font-black text-[#1533B8]">{t.label}</p>
        <p className="m-0 mt-0.5 text-[20px] font-black leading-snug">{t.title}</p>
        <ol className="m-0 mt-3 grid list-none grid-cols-3 gap-1.5 p-0">
          {[
            ["ためす", "読む前に3問"],
            ["わかる", "図と短い文"],
            ["教える", "AIの生徒に"],
          ].map(([a, b], i) => (
            <li key={a} className="rounded-[12px] bg-[#EEF1FF] px-1 py-2 text-center">
              <span aria-hidden="true" className="mx-auto flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#1533B8] text-[11px] font-black text-white">
                {i + 1}
              </span>
              <b className="mt-0.5 block text-[14.5px] font-black">{a}</b>
              <span className="block text-[11px] leading-snug text-[#3A3D55]">{b}</span>
            </li>
          ))}
        </ol>
        <MiniTry level={s.level} name={s.name} q={s.q} className="mt-2" />
        <p className="m-0 mt-1 text-[11px] text-[#5A5D73]">画面の見本（{s.level}「{s.name}」の、確認の問いの1問め）</p>
        <Link href={`/learn/school#${g}`} onClick={() => cta(`${g}_school`)} className={`${yellowBtn} mt-3`}>
          教科をえらんで、1単元やってみる <span aria-hidden="true">→</span>
        </Link>
        <ul className="m-0 mt-3 grid list-none gap-1.5 p-0">
          {t.rows.map(([a, b, href]) => (
            <li key={href}>
              <Link href={href} onClick={() => cta(`${g}_${href.split("/").pop()}`)} className="flex min-h-[52px] items-center justify-between gap-2 rounded-[12px] bg-[#F7F6F1] px-3.5 py-2 text-[#15172B] no-underline">
                <span>
                  <b className="block text-[14px] font-black">{a}</b>
                  <span className="block text-[12.5px] leading-snug text-[#3A3D55]">{b}</span>
                </span>
                <span className={freeTag}>無料</span>
              </Link>
            </li>
          ))}
        </ul>
        {g === "ko" && (
          <button type="button" onClick={toDocs} className="mt-2 inline-flex min-h-[44px] items-center text-left text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
            総合型選抜・学校推薦型選抜を受ける人は「書類と面接」へ →
          </button>
        )}
      </div>
      {season && (
        <div onClickCapture={() => sendStartEvent(v, "cta")}>
          <SceneCard scene={season} face="student" place={`start_d_${g}`} when={`いまの季節：${season.when}`} className="!rounded-[20px] !bg-[#EEF1FF] !p-4" />
        </div>
      )}
    </>
  );
}
