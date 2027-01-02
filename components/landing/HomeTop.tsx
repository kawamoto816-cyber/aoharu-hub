import Link from "next/link";
import { HeaderAccount } from "@/components/HeaderAccount";
import { PricingTable } from "@/components/PricingTable";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { TrackedLink } from "@/components/TrackedLink";
import { TokiBand } from "@/components/course/TokiBand";
import { rowsFor, Spines } from "@/components/learn/top/Spines";
import { PriceScenes } from "@/components/toc/PriceScenes";
import { MAX_OPEN } from "@/lib/billing/sale";
import { TRIAL } from "@/lib/donyu/content";
import { HOME_STATS } from "@/lib/home/stats";
import { COURSE_NAME, COURSE_TOTAL } from "@/lib/juku/course";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { PLUS } from "@/lib/plus/config";
import { JISHU, jishuHomeHref } from "@/lib/station/brand";
import { COURSES } from "@/lib/station/course-kinds";
import { paidWatch, plusPriceLine } from "@/lib/station/paid";
import { PLAN_NAME, SEAT_KEYS, SEATS, yen } from "@/lib/team-pass/pricing";
import { TOC_LIVE } from "@/lib/toc/flags";
import { examCountdown } from "@/lib/toc/scenes";
import type { HomeSeason } from "@/lib/toc/season";
import { DemoButton } from "./DemoButton";
import { ExamBand } from "./ExamBand";
import { ExamHero } from "./ExamHero";
import { klee, zen } from "./fonts";
import { LoopVideo } from "./LoopVideo";
import { AI_COUNT, AI_STAGES, SOGO_STEPS } from "./sogo-data";

// アオハルOS：ログインしていない人の表紙（/）。2027-01-02 じゅんさんの依頼：
//   「このページを最新状況に基づいて、最適化してください。『人は何者にでもなれる。勉強をすべての人へ』をメインコピーにして」
//
// 前の表紙（Landing.tsx。総合型選抜・学校推薦型選抜の添削が主役）は、教科の教材・入試の模試・アオハル プラスルーム・教室版ができる前の形だった。
// この表紙の仕事は2つ：①アオハルOSが何かを、最初の画面で言う（メインコピーと、ひらいている本棚）②来た人を、自分の入口へ送る。
//   上から：帯（入試まであと何日）→ メインコピー → 入口6つ → 入試の直前（12月29日〜3月15日だけ）→ 無料でひらいているもの →
//           総合型選抜・学校推薦型選抜（添削・面接・11のAI）→ 保護者の方へ・料金 → 先生の方へ（教室版）→ 思い → よくある質問
// 見た目は、前の表紙と同じ「赤ペンの入ったノート」（方眼の紙・濃い青・蛍光ペンの黄・添削の赤）。本棚の絵は、/learn の表紙と同じ部品（Spines）。
//
// 書き方の決まり：
//  - 事実だけ。成績・合格・順位は書かない。ほかの会社の名前を出さない。くらべる言い方（「◯◯の何分の1」など）をしない。
//  - 「無料」「0円」には「一部の機能は有料」を添える。値段には（税込）。値段を書くのは、「保護者の方へ」「先生へ」の欄と、料金の欄だけ。
//  - 数は、教材のデータから引く（lib/home/stats.ts。scripts/check-home-top.ts が、いまの教材と同じかを確かめる）。
//  - アオハルOSを「塾」「個別指導」とは呼ばない。
// 計測：新しく足したのは home_top_click（part＝fact・door・shelf・teacher、to＝行き先）。ほかは、前の表紙と同じ名前（learn_entry_click・home_exam_click・
//   segment_click・parents_cta_click・jishu_link_click・try_entry_click・sign_up_click）。
// 前の形にもどすときは、lib/toc/flags.ts の TOC_LIVE.homeMission を false にする（前の表紙は /top/v2 で見られる）。
// 入試の直前ではない時期（3月16日〜12月28日）の形は、/top/v3 で見られる。

const paper =
  "bg-[#F7F6F1] [background-image:linear-gradient(#E4E2D8_1px,transparent_1px),linear-gradient(90deg,#E4E2D8_1px,transparent_1px)] [background-size:28px_28px]";
const mark = "bg-[linear-gradient(transparent_58%,#FFE45C_58%)]";
const btnPrimary =
  "inline-flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#1533B8] px-6 py-3.5 text-[16.5px] font-bold text-white no-underline shadow-[0_4px_0_#0B1F7A] transition-transform hover:-translate-y-px hover:bg-[#1A3BD0]";
const btnSecondary =
  "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-2 border-[#15172B] bg-white px-6 py-3.5 text-[16.5px] font-bold text-[#15172B] no-underline transition-colors hover:bg-[#FFF6C4]";
const card = "rounded-[18px] border-[1.5px] border-[#15172B] bg-white";
const wrap = "mx-auto max-w-[1200px] px-4 sm:px-6";
const eyebrow = "m-0 text-sm font-bold text-[#1533B8]";
const h2 = "m-0 mt-2 text-[min(6.4vw,25px)] font-black leading-[1.4] sm:text-[34px]";
const textLink = "font-bold text-[#1533B8] underline underline-offset-2 hover:text-[#0E2380]";
/** 文の外に1つずつ置くリンクを、指で押しやすい高さにする */
const tap = "inline-flex min-h-[40px] items-center";
const footLink = "inline-flex min-h-[36px] items-center text-[#5A5D73] underline underline-offset-2";

/** メインコピー（じゅんさんの言葉。変えるときは、ここと app/page.tsx の題・docs/home-top.md を直す） */
export const HOME_COPY = ["人は何者にでもなれる。", "勉強をすべての人へ"] as const;

const SHELF_W = 420;

/** 本棚の絵（1冊＝1単元。小学校・中学校・高校）。/learn への入口 */
function Shelf() {
  return (
    <div className="relative min-w-0 flex-[1_1_380px]">
      <p className={`${klee.className} absolute -top-5 right-4 z-10 m-0 rotate-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 py-1.5 text-[14px] text-[#15172B]`}>ひらいています</p>
      <TrackedLink
        href="/learn"
        event="learn_entry_click"
        params={{ location: "hero_shelf" }}
        className="block rounded-[20px] border-[1.5px] border-[#15172B] bg-[#FBF6E6] p-4 text-[#15172B] no-underline shadow-[8px_8px_0_#15172B] hover:bg-[#FFF8DC] sm:p-5"
      >
        <span className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="text-[13px] font-black text-[#1533B8]">アオハルラーンの本棚</span>
          <span className="text-[11.5px] text-[#5A5D73]">1冊＝1単元。色は教科です</span>
        </span>
        {HOME_STATS.shelves.map((s) => (
          <span key={s.level} className="mt-2.5 block">
            <span className="flex items-baseline justify-between gap-2">
              <b className="text-[14px] font-black">{s.level}</b>
              <span className="text-[12px] font-bold tabular-nums text-[#3A3D55]">{s.n}単元</span>
            </span>
            <span className="mt-1 block rounded-[10px] bg-white px-2 pt-1.5">
              <Spines subjects={s.subjects} w={SHELF_W} rows={rowsFor(s.n, SHELF_W)} />
            </span>
          </span>
        ))}
        <span className="mt-3 flex items-center justify-between gap-2 border-t-[1.5px] border-dashed border-[#9A9CB0] pt-3 text-[15px] font-black">
          <span>図解の授業 全{HOME_STATS.units}単元を、ひらく</span>
          <span aria-hidden="true" className="flex-none text-[18px]">
            →
          </span>
        </span>
      </TrackedLink>
    </div>
  );
}

const DEMO = { webm: "/demo/tensakun-demo.webm", mp4: "/demo/tensakun-demo.mp4", poster: "/demo/tensakun-demo.jpg" };

export function HomeTop({ season = "sogo" }: { /** nyushi＝入試の直前（12月29日〜3月15日。lib/toc/season.ts） */ season?: HomeSeason }) {
  const exam = season === "nyushi";
  const count = exam ? examCountdown() : null;
  const PAID = paidWatch();
  const plus = TOC_LIVE.plusRoom;
  const jishuNote = PAID.moved
    ? `${JISHU.free}は無料（一部の機能は有料）。入室と学習の記録がメールで届く「${PAID.name}」は、${PLUS.full}（${PAID.priceIn}）にふくまれます`
    : `${JISHU.free}は無料（一部の機能は有料）。入室と学習の記録がメールで届く「${PAID.name}」は${PAID.price}${PAID.closed ? "。お申し込みは準備中です" : "・いつでも解約できます"}`;
  const nyushiHref = exam ? "#nyushi" : "/learn#row-nyushi";
  const S = HOME_STATS;
  const seatFrom = Math.min(...SEAT_KEYS.map((k) => SEATS[k].price));

  const facts = [
    { n: S.units, unit: "単元", label: "図解の授業（小1〜高校）", href: "/learn", place: "units" },
    { n: S.kokoPrefs, unit: "都道府県", label: "公立高校入試の型の模試", href: "/learn/koko-moshi", place: "koko" },
    { n: S.univ, unit: "大学", label: "大学別模試", href: "/learn/daigaku-moshi", place: "univ" },
    { n: AI_COUNT, unit: "のAI", label: "書類・面接・進路えらび", href: "#sogo", place: "ai" },
  ];

  const doors: { key: string; who: string; title: string; text: string; free?: boolean; href?: string; links?: { label: string; href: string; key: string }[] }[] = [
    { key: "manabu", who: "小学生・中学生・高校生", title: "授業を読む・テストでたしかめる", text: `図解の授業 全${S.units}単元。学年と教科からえらべます。登録なしで読めます。`, free: true, href: "/learn" },
    { key: "nyushi", who: "中学3年生・高校3年生", title: "入試の形の模試で、力をためす", text: `公立高校入試（${S.kokoPrefs}都道府県の型）・共通テスト・大学別（${S.univ}大学）。登録なしで1回分、無料登録で何回でも。`, free: true, href: nyushiHref },
    { key: "sogo", who: "高校生｜総合型選抜・学校推薦型選抜", title: "書類の添削と、面接の練習", text: "志望理由書・小論文に、登録なしで3つ指摘。無料登録で、添削は月2本まで。", free: true, href: "#sogo" },
    { key: "parents", who: "保護者の方", title: "家での学習を、見える形に", text: plus ? `学びの記録が残る「${PLUS.full}」と、お金がかかる場面をまとめています。` : "家での見守り方と、お金がかかる場面をまとめています。", href: "/parents" },
    { key: "sensei", who: "塾・学校の先生", title: `授業で配る・映す／${PLAN_NAME}`, text: `図解とプリントは、そのまま授業で使えます。生徒の進み具合を見るなら、${PLAN_NAME}。`, href: "#sensei" },
    {
      key: "otona",
      who: "大学生・社会人",
      title: "ES・職務経歴書と、面接の練習",
      text: "就活・転職の書類の添削と、面接の練習。高校で使ったアカウントのまま使えます。",
      links: [
        { label: "就活向け", href: "/try?for=student", key: "student" },
        { label: "転職向け", href: "/try?for=career", key: "career" },
      ],
    },
  ];

  const shelf: { key: string; name: string; num: string; text: string; href: string }[] = [
    { key: "lecture", name: "図解の授業", num: `${S.units}単元`, text: "「なぜそうなるか」を、図と短い文で。小1から高校まで。", href: "/learn" },
    { key: "jugyo", name: "ちょっと待った授業", num: `${S.voice}単元`, text: "2人のキャラが図を見ながら話す、声の授業。とちゅうで止まって「ここで問題」。", href: "/learn/jugyo" },
    { key: "moshi", name: "単元模試・定期テスト模試", num: `${S.moshi}単元`, text: "テストの範囲の単元をえらんで、本番の形で解く。小問ごとに、図つきの解き方。", href: "/learn/moshi" },
    { key: "worksheet", name: "穴うめプリント", num: `${S.units}枚`, text: "単元ごとに1枚。答えつきで、印刷できます。", href: "/learn/worksheet" },
    { key: "koko", name: "公立高校入試の模試", num: `${S.kokoPrefs}都道府県`, text: "5教科を、各50分・100点で。都道府県ごとの型の模試（オリジナル問題）も。", href: "/learn/koko-moshi" },
    { key: "kyotsu", name: "共通テスト模試", num: "7教科", text: "マーク式で、時間を計って解く（オリジナル問題）。英語のリスニングは、読み上げの音声つき。", href: "/learn/kyotsu-moshi" },
    { key: "daigaku", name: "大学別模試", num: `${S.univ}大学`, text: "大学ごとの大問の構成・時間・問い方に寄せた模試（オリジナル問題）。", href: "/learn/daigaku-moshi" },
    { key: "jishu", name: `${JISHU.name}「${JISHU.free}」`, num: "小学生〜高校生", text: "無料登録で、いつでも入れる自習室。", href: JISHU.room },
  ];

  const faq: { q: string; a: string }[] = [
    {
      q: "何が無料ですか？",
      a: "小学校から高校までの授業・単元模試・入試の模試・プリントは、無料です（一部の機能は有料）。お金がかかる場面は、このページの「料金」にまとめています。申し込まないかぎり、請求はありません。",
    },
    {
      q: "登録は必要ですか？",
      a: "授業・単元模試・プリントは、登録なしで使えます。入試の形の模試は、登録なしで1回分、無料登録をすると何回でも解けます。志望理由書・小論文の添削（月2本まで）や面接の練習にも、無料登録が要ります。クレジットカードは要りません。",
    },
    {
      q: "AIが書いた文章をそのまま出してもいいですか？",
      a: "おすすめしません。アオハルOSは、あなたが書いた文章のどこを直すかを示す道具です。最後は自分の言葉で書き直し、出願前に学校の先生にも確認してもらいましょう。AIの使い方の決まりは大学ごとにちがうので、募集要項も確かめてください。",
    },
    {
      q: "スマホだけで使えますか？",
      a: "使えます。授業も模試も、スマホの画面で読めます。添削は、書いた文章を貼り付けるだけです。",
    },
    {
      q: "学校や塾の授業で使えますか？",
      a: `使えます。図解の授業とプリントは、教室で映す・配ることができます（無料。一部の機能は有料）。生徒の進み具合を先生の画面で見たいときは、${PLAN_NAME}があります。くわしくは「先生の方へ」のページに書いています。`,
    },
  ];

  return (
    <main className={`${zen.className} flex-1 bg-[#F7F6F1] text-[#15172B]`}>
      {/* ヘッダー（右上は、レイアウト共通の「無料登録してはじめる」ボタンが重なるので空けておく） */}
      <header className="sticky top-0 z-40 border-b border-[#E4E2D8] bg-[#F7F6F1]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-7 gap-y-2 px-4 py-3 sm:px-6 sm:pr-[230px]">
          <Link href="/" className="flex items-center gap-2.5 text-[#15172B] no-underline">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#1533B8] text-lg font-black text-white">ア</span>
            <span className="text-xl font-black tracking-wide">アオハルOS</span>
          </Link>
          <TrackedLink href="/learn" event="learn_entry_click" params={{ location: "lp_nav" }} className="rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 py-1 text-sm font-black text-[#15172B] no-underline hover:bg-[#FFD92E]">
            まなぶ
          </TrackedLink>
          <HeaderAccount />
          <nav aria-label="このページの中" className="hidden flex-wrap gap-5 text-sm font-medium md:flex">
            <a href={nyushiHref} className="text-[#15172B] hover:text-[#1533B8]">
              入試
            </a>
            <a href="#sogo" className="text-[#15172B] hover:text-[#1533B8]">
              総合型・推薦
            </a>
            <TrackedLink href="/parents" event="segment_click" params={{ segment: "parents", location: "lp_nav" }} className="text-[#15172B] hover:text-[#1533B8]">
              保護者の方へ
            </TrackedLink>
            <a href="#sensei" className="text-[#15172B] hover:text-[#1533B8]">
              先生の方へ
            </a>
            <a href="#pricing" className="text-[#15172B] hover:text-[#1533B8]">
              料金
            </a>
          </nav>
        </div>
      </header>
      {exam ? (
        <ExamBand
          lead={count ? `${count.label} あと${count.days}日。` : "高校入試まで、あと何日？"}
          text={count ? "模試で診断して、きょうやることを決める" : "入試の日を入れると、きょうやることが出ます"}
          href={count?.href ?? COURSES.koko.href}
        />
      ) : (
        <TokiBand />
      )}

      {/* メインコピー */}
      <section className={`${paper} border-b border-[#E4E2D8]`}>
        <div className={`${wrap} pb-12 pt-10 sm:pb-16 sm:pt-[68px]`}>
          <div className="flex flex-wrap items-center gap-x-14 gap-y-12">
            <div className="min-w-0 flex-[1_1_520px]">
              <p className="m-0 inline-block rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 py-1.5 text-[13px] font-bold">アオハルOS｜小学生から高校生、その先へ</p>
              <h1 className="m-0 mt-5 text-[min(8vw,36px)] font-black leading-[1.32] tracking-tight sm:text-[46px] sm:leading-[1.25] xl:text-[56px]">
                <span className="block whitespace-nowrap">{HOME_COPY[0]}</span>
                <span className="block whitespace-nowrap">
                  <span className={mark}>{HOME_COPY[1]}</span>
                </span>
              </h1>
              <p className="m-0 mt-6 max-w-[34em] text-[15px] leading-[1.9] text-[#3A3D55] sm:text-[17px]">
                小学校から高校までの授業・テスト・入試の形の模試を、無料でひらいています（一部の機能は有料）。授業は、登録なしで、そのまま読めます。志望理由書の添削と面接の練習は、AIが相手をします。
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <TrackedLink href="/learn" event="learn_entry_click" params={{ location: "hero" }} className={btnPrimary}>
                  授業をひらく
                </TrackedLink>
                <TrackedLink href={nyushiHref} event="home_exam_click" params={{ place: "hero_btn" }} className={btnSecondary}>
                  入試の模試を見る
                </TrackedLink>
              </div>
              <p className="m-0 mt-3.5 text-[13px] text-[#5A5D73]">授業を読むのに、登録もクレジットカードも要りません。</p>
              <p className="m-0 mt-3 flex flex-wrap gap-x-5 text-[14.5px]">
                <a href="#sogo" className={`${textLink} ${tap}`}>
                  総合型選抜・推薦の書類と面接 →
                </a>
                <TrackedLink href="/parents" event="parents_cta_click" params={{ location: "lp_hero" }} className={`${textLink} ${tap}`}>
                  保護者の方へ →
                </TrackedLink>
                <a href="#sensei" className={`${textLink} ${tap}`}>
                  塾・学校の先生へ →
                </a>
              </p>
            </div>
            <Shelf />
          </div>

          {/* 数で見る（どれも、教材のデータから数えたもの） */}
          <ul className="m-0 mt-10 grid list-none grid-cols-2 gap-2.5 p-0 sm:mt-12 lg:grid-cols-4">
            {facts.map((f) => (
              <li key={f.place}>
                <TrackedLink
                  href={f.href}
                  event="home_top_click"
                  params={{ part: "fact", to: f.place }}
                  className="flex h-full flex-col justify-between gap-1 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-3 text-[#15172B] no-underline hover:bg-[#FFFBE6] sm:px-4"
                >
                  <span className="flex items-baseline gap-1">
                    <b className="text-[30px] font-black leading-none tabular-nums text-[#1533B8] sm:text-[36px]">{f.n}</b>
                    <span className="text-[13px] font-black sm:text-[14px]">{f.unit}</span>
                  </span>
                  <span className="text-[12.5px] font-bold leading-snug text-[#3A3D55] sm:text-[13.5px]">{f.label}</span>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 入口 */}
      <section id="iriguchi" className="scroll-mt-20 border-b border-[#E4E2D8] bg-[#F7F6F1]">
        <div className={`${wrap} py-14 sm:py-[72px]`}>
          <p className={eyebrow}>入口</p>
          <h2 className={h2}>どこから、はじめますか。</h2>
          <ul className="m-0 mt-7 grid list-none gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {doors.map((d) => {
              const body = (
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[12.5px] font-black text-[#1533B8]">{d.who}</span>
                    {d.free && <span className="flex-none rounded-full bg-[#E7F6EC] px-2 py-0.5 text-[11px] font-black text-[#11643A]">無料</span>}
                  </span>
                  <span className="mt-1 block text-[17.5px] font-black leading-snug">{d.title}</span>
                  <span className="mt-1 block text-[13.5px] leading-[1.7] text-[#3A3D55]">{d.text}</span>
                </span>
              );
              const box = "flex h-full rounded-[16px] border-[1.5px] border-[#15172B] bg-white px-4 py-3.5 text-[#15172B] shadow-[4px_4px_0_#15172B] sm:px-5 sm:py-4";
              return (
                <li key={d.key}>
                  {d.href ? (
                    <TrackedLink href={d.href} event="home_top_click" params={{ part: "door", to: d.key }} className={`${box} items-center gap-3 no-underline hover:bg-[#FFFBE6]`}>
                      {body}
                      <span aria-hidden="true" className="flex-none text-[18px] font-black">
                        →
                      </span>
                    </TrackedLink>
                  ) : (
                    <div className={`${box} flex-col`}>
                      {body}
                      <span className="flex flex-wrap gap-2 pt-2.5">
                        {d.links?.map((l) => (
                          <TrackedLink
                            key={l.key}
                            href={l.href}
                            event="segment_click"
                            params={{ segment: l.key, location: "lp_doors" }}
                            className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline hover:bg-[#FFF6C4]"
                          >
                            {l.label} →
                          </TrackedLink>
                        ))}
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="m-0 mt-4 text-[12.5px] leading-relaxed text-[#5A5D73]">
            「無料」と書いたものも、一部の機能は有料です。お金がかかる場面は、
            <a href="#pricing" className={textLink}>
              下の「料金」
            </a>
            にまとめています。
          </p>
        </div>
      </section>

      {/* 入試の直前（1月〜3月なかば）。題は h2 */}
      {exam && <ExamHero as="h2" />}

      {/* 無料でひらいているもの（アオハルラーン） */}
      <section id="manabu" className={`scroll-mt-20 border-b border-[#E4E2D8] ${exam ? "bg-[#F7F6F1]" : "bg-white"}`}>
        <div className={`${wrap} py-14 sm:py-[80px]`}>
          <p className={eyebrow}>アオハルラーン</p>
          <h2 className={h2}>
            <span className="whitespace-nowrap">授業も、テストも、模試も。</span>
            <wbr />
            <span className="whitespace-nowrap">
              はじめから、<span className={mark}>ひらいています</span>。
            </span>
          </h2>
          <p className="m-0 mt-3 max-w-[44em] text-[15px] leading-[1.85] text-[#3A3D55]">
            授業・単元模試・プリントは、登録なしで、そのまま使えます。入試の形の模試は、登録なしで1回分、無料登録をすると何回でも解けます。どれも無料です（一部の機能は有料）。
          </p>
          <ul className="m-0 mt-7 grid list-none grid-cols-2 gap-2.5 p-0 sm:gap-3.5 lg:grid-cols-4">
            {shelf.map((b) => (
              <li key={b.key}>
                <TrackedLink
                  href={b.href}
                  event="home_top_click"
                  params={{ part: "shelf", to: b.key }}
                  className={`flex h-full flex-col rounded-[14px] border-[1.5px] border-[#15172B] px-3.5 py-3 text-[#15172B] no-underline hover:bg-[#FFFBE6] sm:px-4 sm:py-3.5 ${exam ? "bg-white" : "bg-[#F7F6F1]"}`}
                >
                  <span className="text-[12px] font-black tabular-nums text-[#1533B8]">{b.num}</span>
                  <span className="mt-0.5 flex items-start justify-between gap-1.5">
                    <span className="text-[15px] font-black leading-snug sm:text-[17px]">{b.name}</span>
                    <span aria-hidden="true" className="flex-none text-[15px] font-black leading-snug sm:text-[17px]">
                      →
                    </span>
                  </span>
                  {/* 説明は、広い画面でだけ出す（スマホでは、名前と数で分かるので、たたんで短くする） */}
                  <span className="mt-1.5 hidden text-[13px] leading-[1.7] text-[#3A3D55] sm:block">{b.text}</span>
                </TrackedLink>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-5 text-[14.5px]">
            ほかにも、英単語・漢字・古文単語、つまずきの根っこをさがす道、アート鑑賞の技法（名作 {S.art}点）など。
            <TrackedLink href="/learn" event="learn_entry_click" params={{ location: "lp_manabu" }} className={`${textLink} ml-1`}>
              本棚を、ぜんぶ見る（アオハルラーン）→
            </TrackedLink>
          </p>
        </div>
      </section>

      {/* 総合型選抜・学校推薦型選抜 */}
      <section id="sogo" className={`${paper} scroll-mt-20 border-b border-[#E4E2D8]`}>
        <div className={`${wrap} py-14 sm:py-[80px]`}>
          <div className="flex flex-wrap items-center gap-x-14 gap-y-12">
            <div className="min-w-0 flex-[1_1_460px]">
              <p className="m-0 inline-block rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 py-1.5 text-[13px] font-bold">総合型選抜・学校推薦型選抜の書類と面接</p>
              <h2 className="m-0 mt-5 text-[28px] font-black leading-[1.3] tracking-tight sm:text-[40px] sm:leading-[1.25]">
                志望理由書に、
                <br />
                <span className={`${mark} sm:whitespace-nowrap`}>今夜、赤ペンが入る。</span>
              </h2>
              <p className="m-0 mt-5 max-w-[34em] text-[15px] leading-[1.85] text-[#3A3D55] sm:text-[17px]">
                書いた文章を貼るだけ。AIが観点ごとに読み、どこを・どう直すかを返します。構成づくりも、面接の練習も、ひとつのアカウントで。
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <SmartSignUpButton analyticsLocation="hero" className={btnPrimary}>
                  無料で添削してみる
                </SmartSignUpButton>
                <TrackedLink href="/tensaku" event="try_entry_click" params={{ app: "tensaku_preview", location: "hero" }} className={btnSecondary}>
                  登録なしで3つ指摘してもらう
                </TrackedLink>
              </div>
              <p className="m-0 mt-4 text-[13px] text-[#5A5D73]">登録だけ・クレジットカード不要／添削は月2本まで無料（3本目からは有料）／いつでも解約</p>
            </div>

            {/* 実際の画面（テンサクンの操作動画から、貼り付け→採点レポートの部分を約20秒に切り出したもの） */}
            <figure className="relative m-0 min-w-0 flex-[1_1_420px]">
              <div className={`${card} -rotate-[1.2deg] p-3 shadow-[10px_10px_0_#15172B] sm:p-4`}>
                <div className="flex items-center justify-between px-1 pb-2.5 pt-6 text-xs text-[#5A5D73]">
                  <span>テンサクン｜小論文の添削</span>
                  <span className="flex items-center gap-1.5 font-bold text-[#D9341F]">
                    <span className="h-2 w-2 rounded-full bg-[#D9341F]" aria-hidden="true" />
                    実際の画面
                  </span>
                </div>
                <LoopVideo webm={DEMO.webm} mp4={DEMO.mp4} poster={DEMO.poster} label="テンサクンの操作画面。小論文を提出すると、採点レポートと改善点が表示される" />
              </div>
              <p className={`${klee.className} absolute -top-6 left-3 z-10 m-0 -rotate-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2 text-[15px] text-[#15172B] sm:-left-3`}>貼るだけで、ここまで返ってくる。</p>
              <figcaption className="mt-5 text-xs text-[#5A5D73]">音声なし・約20秒。操作の流れの一部を切り出しています。</figcaption>
            </figure>
          </div>

          {/* 出願までの3ステップ */}
          <p className={`${eyebrow} mt-14`}>出願までの3ステップ</p>
          <h3 className="m-0 mt-1.5 text-[21px] font-black sm:text-[26px]">白紙から、面接の日まで。</h3>
          <div className="mt-5 grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
            {SOGO_STEPS.map((s) => (
              <article key={s.no} className={`${card} flex flex-col gap-2 p-4 sm:gap-2.5 sm:p-6`}>
                <h4 className="m-0 flex items-baseline gap-2.5 text-[18px] font-black sm:text-[19px]">
                  <span aria-hidden="true" className="text-[28px] font-black leading-none sm:text-[34px]" style={{ color: s.color }}>
                    {s.no}
                  </span>
                  {s.title}
                </h4>
                <p className="m-0 text-[14px] leading-[1.75] text-[#3A3D55] sm:text-[14.5px]">{s.text}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-1.5">
                  <Link href={`/tutorial/${s.app}`} className="inline-flex min-h-[44px] items-center text-[14.5px] font-bold text-[#1533B8] hover:text-[#0E2380]">
                    使い方と効果を見る →
                  </Link>
                  <DemoButton src={s.video} title={s.name} app={s.app} />
                </div>
              </article>
            ))}
          </div>

          {/* 11のAI */}
          <div id="apps" className={`${card} mt-8 scroll-mt-20 p-5 sm:p-8`}>
            <h3 className="m-0 text-[20px] font-black leading-[1.4] sm:text-[24px]">自分を知るところから、本番まで。{AI_COUNT}のAI。</h3>
            <div className="mt-6 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
              {AI_STAGES.map((st) => (
                <div key={st.title} className="border-t-4 pt-3.5" style={{ borderColor: st.color }}>
                  <p className="m-0 text-[13px] font-bold" style={{ color: st.labelColor }}>
                    {st.title}
                  </p>
                  <ul className="m-0 mt-2.5 flex list-none flex-col gap-2 p-0 text-[14.5px]">
                    {st.apps.map((a) => (
                      <li key={a.name}>
                        <a href={a.url} className="font-bold text-[#15172B] hover:text-[#1533B8]">
                          {a.name}
                        </a>
                        <span className="text-[#3A3D55]">　{a.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a
              href="https://bluespring.co.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-xl border-[1.5px] border-[#15172B] px-5 text-[14.5px] font-bold text-[#15172B] no-underline transition-colors hover:bg-[#FFF6C4]"
            >
              {AI_COUNT}のAIを、動く画面で見る（ブルースプリング公式サイト）↗
            </a>
          </div>
        </div>
      </section>

      {/* 保護者の方へ */}
      <section id="hogosha" className="scroll-mt-20 bg-[#F7F6F1]">
        <div className={`${wrap} pt-14 sm:pt-[80px]`}>
          <div className={`${card} p-5 sm:p-10`}>
            <p className={eyebrow}>保護者の方へ</p>
            <h2 className={h2}>
              <span className="whitespace-nowrap">家での学習を、</span>
              <wbr />
              <span className="whitespace-nowrap">見える形に。</span>
            </h2>
            <p className="m-0 mt-3 max-w-[42em] text-[15px] leading-[1.9] text-[#3A3D55]">
              授業と模試は、お子さんがそのまま使えます（無料。一部の機能は有料）。{plus ? `学習の記録を残して、週のまとめをメールで受け取りたいときは、${PLUS.full}があります。` : ""}申し込まないかぎり、請求はありません。
            </p>
            <div className="mt-5 grid gap-3 lg:grid-cols-2">
              {plus && (
                <TrackedLink
                  href={PLUS.parentPath}
                  event="parents_cta_click"
                  params={{ location: "lp_plus" }}
                  className="flex items-center justify-between gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#EEF1FF] px-4 py-3.5 text-[#15172B] no-underline hover:bg-[#E2E7FF]"
                >
                  <span className="min-w-0">
                    <span className="block text-[12px] font-black text-[#1533B8]">小学生〜高校生の保護者の方へ｜{PLUS.full}</span>
                    <span className="block text-[16px] font-black leading-snug">{PLUS.tagline}。</span>
                    <span className="mt-0.5 block text-[13px] leading-relaxed text-[#3A3D55]">
                      学習の記録が残り、週のまとめが、保護者の方にメールで届きます。{plusPriceLine()}。はじめの{PLUS.trialDays}日は、お試しです（カードの登録は要りません）
                    </span>
                  </span>
                  <span aria-hidden="true" className="flex-none text-[18px] font-black text-[#1533B8]">
                    →
                  </span>
                </TrackedLink>
              )}
              <TrackedLink
                href={jishuHomeHref()}
                event="jishu_link_click"
                params={{ location: "lp_parents" }}
                className="flex items-center justify-between gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-4 py-3.5 text-[#15172B] no-underline hover:bg-[#FFF3B8]"
              >
                <span className="min-w-0">
                  <span className="block text-[12px] font-black text-[#1533B8]">小学生〜高校生の保護者の方へ｜{JISHU.name}</span>
                  <span className="block text-[16px] font-black leading-snug">{JISHU.line}</span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-[#3A3D55]">
                    {jishuNote}
                  </span>
                </span>
                <span aria-hidden="true" className="flex-none text-[18px] font-black text-[#1533B8]">
                  →
                </span>
              </TrackedLink>
            </div>
            <p className="m-0 mt-4 text-[14.5px]">
              <TrackedLink href="/parents" event="parents_cta_click" params={{ location: "lp_parents" }} className={textLink}>
                保護者の方へのご案内を読む →
              </TrackedLink>
            </p>
          </div>
        </div>

        {/* 料金（メールや添削の画面の「料金とプラン」/#pricing は、ここへ飛ぶ） */}
        <div id="pricing" className={`${wrap} scroll-mt-20 py-14 sm:py-[72px]`}>
          <p className={eyebrow}>料金</p>
          <PriceScenes place="lp" className="mt-2" />
          <details className="mt-8 rounded-[18px] border-[1.5px] border-[#15172B] bg-white px-5 py-4">
            <summary className="min-h-[32px] cursor-pointer text-[15px] font-black">プランの名前で見る（Free・{MAX_OPEN ? "Pro・Max・受験シーズンパス" : "Pro・受験シーズンパス"}）</summary>
            <PricingTable />
          </details>
          <p className="m-0 mt-3.5 text-xs text-[#5A5D73]">表示価格は税込です。月額のプランは、いつでも変更・解約できます。</p>
        </div>
      </section>

      {/* 塾・学校の先生へ */}
      <section id="sensei" className="scroll-mt-20 bg-[#15172B] text-white">
        <div className={`${wrap} py-14 sm:py-[80px]`}>
          <p className="m-0 text-sm font-bold text-[#FFE45C]">塾・学校の先生へ</p>
          <h2 className={h2}>
            <span className="whitespace-nowrap">授業で配る・映すは、0円。</span>
            <wbr />
            <span className="whitespace-nowrap">進み具合を見るなら、{PLAN_NAME}。</span>
          </h2>
          <p className="m-0 mt-3 max-w-[44em] text-[15px] leading-[1.9] text-[#C9CBDA]">
            図解の授業とプリントは、登録なしで、教室で映す・配ることができます（一部の機能は有料）。{PLAN_NAME}は、先生のためのしくみです。アオハルOSは、対面での指導は行っていません。
          </p>
          <div className="mt-7 grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
            {[
              { key: "jugyo", label: "授業で使う", title: "映す・配る・宿題にする", text: "図解の授業、単元ごとのプリント、宿題セット。使い方を1枚にまとめています。", cta: "先生の方へのページ", href: "/learn/sensei", bg: "bg-[#FFE45C]" },
              {
                key: "juku",
                label: `${PLAN_NAME}｜塾・教室`,
                title: "生徒ごとの学習を、一覧で見る",
                text: `招待コードを配ると、生徒ごとの学習が先生用のページに出ます。課題・確認テスト・月ごとの学習レポートも。生徒1人 月${yen(seatFrom)}から（税込）・先生は無料。`,
                cta: `${PLAN_NAME}の内容と料金`,
                href: "/juku",
                bg: "bg-white",
              },
              {
                // 2027-01-02：コースは3つになった。行き先を、「コースの席」で何ができるかのページ（/juku/course/seki）にした。
                //   公立高校対策・共通テスト対策の名前は、ここに直に書く（lib/juku/koko-course.ts などは、模試のデータを読むので、表紙では読みこまない。点検は scripts/check-juku-shiryo.ts）。
                key: "course",
                label: `${SEATS.course.name}｜受験の学年`,
                title: "3つの対策コースを、名簿と先生カードで",
                text: `${COURSE_NAME}（全${COURSE_TOTAL}回）と、公立高校対策コース・共通テスト対策コース。コースの名簿・回ごとの先生カード・入試の日からの逆算まで使える席です（生徒1人 月${yen(SEATS.course.price)}・税込）。`,
                cta: `${SEATS.course.name}で、できること`,
                href: SEKI_HREF,
                bg: "bg-white",
              },
              { key: "gakko", label: "学校", title: "学校での導入", text: `${TRIAL.days}日間の無料お試し（生徒${TRIAL.students}人＋先生${TRIAL.teachers}人。お支払いの登録は要りません）から始められます。`, cta: "学校向けのご案内", href: "/donyu/gakko", bg: "bg-white" },
            ].map((t) => (
              <TrackedLink
                key={t.key}
                href={t.href}
                event="home_top_click"
                params={{ part: "teacher", to: t.key }}
                className={`${t.bg} flex flex-col gap-1.5 rounded-2xl p-5 text-[#15172B] no-underline transition-transform hover:-translate-y-0.5`}
              >
                <span className="text-[12.5px] font-black text-[#1533B8]">{t.label}</span>
                <span className="text-[18px] font-black leading-snug">{t.title}</span>
                <span className="text-[13.5px] leading-[1.75] text-[#3A3D55]">{t.text}</span>
                <span className="mt-auto pt-2 text-[14px] font-black">{t.cta} →</span>
              </TrackedLink>
            ))}
          </div>
        </div>
      </section>

      {/* 思い */}
      <section id="omoi" className={`${paper} scroll-mt-20 border-b border-[#E4E2D8]`}>
        <div className="mx-auto max-w-[880px] px-4 py-14 sm:px-6 sm:py-[80px]">
          <p className={eyebrow}>アオハルOSの考え</p>
          <h2 className={h2}>
            <span className={mark}>{HOME_COPY[0]}</span>
          </h2>
          <p className="m-0 mt-5 text-[15.5px] leading-[2] text-[#3A3D55] sm:text-[17px]">
            住んでいる場所や、家の事情で、学べることが変わらないように。授業と模試は、だれでも開ける形で置いています。勉強は、なりたい自分に近づくための道具だと、私たちは考えています。
          </p>
          <p className="m-0 mt-4 text-[14px] text-[#3A3D55]">
            株式会社ブルースプリング
            <a href="https://bluespring.co.jp/" target="_blank" rel="noopener noreferrer" className={`${textLink} ml-3`}>
              会社のページ ↗
            </a>
          </p>
        </div>
      </section>

      {/* よくある質問 */}
      <section className="mx-auto max-w-[880px] px-4 py-14 sm:px-6 sm:py-[80px]">
        <h2 className="m-0 text-[25px] font-black sm:text-[32px]">よくある質問</h2>
        <div className="mt-6 flex flex-col gap-3">
          {faq.map((f) => (
            <details key={f.q} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-[22px] py-[18px]">
              <summary className="cursor-pointer text-base font-bold">{f.q}</summary>
              <p className="mb-0 mt-3 text-[15px] leading-[1.85] text-[#3A3D55]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 最後のCTA */}
      <section className="bg-[#1533B8] text-white">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-[64px]`}>
          <h2 className="m-0 text-[27px] font-black leading-[1.4] sm:text-[36px]">
            まずは、
            <br className="sm:hidden" />
            きょうの1単元から。
          </h2>
          <div className="flex flex-wrap gap-3">
            <TrackedLink
              href="/learn"
              event="learn_entry_click"
              params={{ location: "bottom_cta" }}
              className="inline-flex min-h-[56px] items-center justify-center rounded-[14px] bg-[#FFE45C] px-7 py-4 text-[17px] font-black text-[#15172B] no-underline shadow-[0_4px_0_#0B1F7A] transition-transform hover:-translate-y-px"
            >
              授業をひらく
            </TrackedLink>
            <SmartSignUpButton analyticsLocation="bottom_cta" className="inline-flex min-h-[56px] items-center justify-center rounded-[14px] border-2 border-white px-7 py-4 text-[17px] font-black text-white transition-colors hover:bg-white/10">
              無料登録する
            </SmartSignUpButton>
          </div>
        </div>
      </section>

      <footer className={`${wrap} pb-28 pt-8 text-[12.5px] text-[#5A5D73] sm:pb-10`}>
        <nav aria-label="サイトの中" className="flex flex-wrap gap-x-5">
          <Link href="/learn" className={footLink}>
            アオハルラーン
          </Link>
          <TrackedLink href={jishuHomeHref()} event="jishu_link_click" params={{ location: "lp_footer" }} className={footLink}>
            {JISHU.name}
          </TrackedLink>
          {plus && (
            <Link href={PLUS.parentPath} className={footLink}>
              {PLUS.full}（保護者の方へ）
            </Link>
          )}
          <Link href="/parents" className={footLink}>
            保護者の方へ
          </Link>
          <Link href="/learn/sensei" className={footLink}>
            先生の方へ
          </Link>
          <Link href="/juku" className={footLink}>
            {PLAN_NAME}（塾・教室）
          </Link>
          <Link href="/donyu" className={footLink}>
            導入のご案内
          </Link>
          <Link href={SHIRYO_HREF} className={footLink}>
            資料・しおり（先生へ）
          </Link>
        </nav>
        <p className="m-0 mt-2 flex flex-wrap items-center gap-x-5">
          <span>株式会社ブルースプリング</span>
          <Link href="/legal/terms" className={footLink}>
            利用規約
          </Link>
          <Link href="/legal/privacy" className={footLink}>
            プライバシーポリシー
          </Link>
          <Link href="/legal/tokushoho" className={footLink}>
            特定商取引法に基づく表記
          </Link>
        </p>
      </footer>

      {/* スマホだけ画面下に固定するボタン */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E2D8] bg-white/95 px-4 pb-5 pt-3 backdrop-blur sm:hidden">
        {exam ? (
          <TrackedLink href="#nyushi" event="home_exam_click" params={{ place: "sticky" }} className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#1533B8] text-base font-bold text-white no-underline">
            模試で診断する（登録なしで1回）
          </TrackedLink>
        ) : (
          <TrackedLink href="/learn" event="learn_entry_click" params={{ location: "sticky_mobile" }} className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#1533B8] text-base font-bold text-white no-underline">
            授業をひらく（登録なし）
          </TrackedLink>
        )}
      </div>
    </main>
  );
}
